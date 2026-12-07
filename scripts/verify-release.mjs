#!/usr/bin/env node
/**
 * Verifies that `release.manifest.json` describes the installer that is actually
 * shipped from `public/downloads/`.
 *
 * This runs before every production build (`npm run build`) so a deployment can
 * never advertise a version, filename, size or checksum that does not match the
 * bytes a visitor receives. It also enforces release-safety rules:
 *
 * - exact MAJOR.MINOR.PATCH versions and a matching `v<version>` tag,
 * - an explicit HTTPS host allow-list for remote release URLs,
 * - safe installer filenames (no separators or `..`) and no path traversal,
 * - no downloadable installer may survive a withdrawn or preparing release.
 *
 * Exit codes: 0 = consistent, 1 = inconsistent or missing.
 */

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const ALLOWED_RELEASE_HOSTS = new Set(["github.com"]);

const STATIC_PREFIX = "/downloads/";
const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const SAFE_FILENAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.exe$/i;

/** A filename must be a single `.exe` basename with no separators or `..`. */
export function isSafeInstallerFilename(name) {
  return (
    typeof name === "string" &&
    name.length > 0 &&
    name.length <= 255 &&
    SAFE_FILENAME_RE.test(name) &&
    !name.includes("..")
  );
}

/**
 * Allow site-relative download paths and HTTPS on the explicit host allow-list.
 * Rejects `http:`, other hosts, credentials, whitespace, backslashes and `..`.
 */
export function isAllowedReleaseUrl(url) {
  if (typeof url !== "string" || url.length === 0 || /\s/.test(url) || url.includes("\\")) {
    return false;
  }
  if (url.startsWith(STATIC_PREFIX)) {
    const remainder = url.slice(STATIC_PREFIX.length);
    return remainder.length > 0 && !remainder.includes("/") && !remainder.includes("..");
  }
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  return (
    parsed.protocol === "https:" &&
    ALLOWED_RELEASE_HOSTS.has(parsed.hostname) &&
    parsed.username === "" &&
    parsed.password === ""
  );
}

/**
 * Split a GitHub Release asset URL into its parts, or return null when it is
 * not an `https://github.com/<owner>/<repo>/releases/download/<tag>/<asset>`
 * path. This is what makes a remote download provably official rather than
 * merely allow-listed.
 */
export function parseGitHubReleaseDownload(url) {
  if (typeof url !== "string") return null;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" || parsed.hostname !== "github.com") return null;
  const segments = parsed.pathname.split("/").filter(Boolean);
  if (segments.length !== 6) return null;
  const [owner, repo, releases, download, tag, asset] = segments;
  if (!owner || !repo || releases !== "releases" || download !== "download") return null;
  return { owner, repo, tag, asset };
}

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function hasExeFiles(directory) {
  try {
    return readdirSync(directory).filter((name) => name.toLowerCase().endsWith(".exe"));
  } catch {
    return [];
  }
}

export function verifyRelease({
  root = DEFAULT_ROOT,
  manifestPath = join(root, "release.manifest.json"),
  downloadDir = join(root, "public", "downloads"),
} = {}) {
  const problems = [];
  const notes = [];
  const fail = (message) => problems.push(message);
  const note = (message) => notes.push(message);

  let manifest = null;
  let text;
  try {
    text = readFileSync(manifestPath, "utf8");
  } catch {
    fail(`Missing release manifest: ${manifestPath}`);
    return { manifest, problems, notes };
  }
  try {
    manifest = JSON.parse(text);
  } catch (error) {
    fail(`release.manifest.json is not valid JSON: ${error.message}`);
    return { manifest: null, problems, notes };
  }

  if (manifest.schemaVersion !== 1) {
    fail(`Unsupported manifest schemaVersion: ${JSON.stringify(manifest.schemaVersion)} (expected 1)`);
  }

  const { version, releaseTag, status, installerFilename, installerBytes, installerSha256 } =
    manifest;

  if (typeof version !== "string" || !SEMVER_RE.test(version)) {
    fail(
      `version must be an exact MAJOR.MINOR.PATCH semantic version, received ${JSON.stringify(version)}`,
    );
  }
  if (releaseTag !== `v${version}`) {
    fail(`releaseTag (${JSON.stringify(releaseTag)}) must equal "v${version}"`);
  }
  if (!["available", "preparing", "withdrawn"].includes(status)) {
    fail(`status must be "available", "preparing" or "withdrawn", received ${JSON.stringify(status)}`);
  }
  if (!isSafeInstallerFilename(installerFilename)) {
    fail(
      `installerFilename must be a safe .exe basename with no separators or "..", received ${JSON.stringify(installerFilename)}`,
    );
  } else if (typeof version === "string" && !installerFilename.includes(version)) {
    fail(`installerFilename (${installerFilename}) must contain the version (${version})`);
  }
  if (typeof installerSha256 !== "string" || !/^[a-f0-9]{64}$/.test(installerSha256)) {
    fail("installerSha256 must be 64 lowercase hex characters");
  }
  if (!Number.isInteger(installerBytes) || installerBytes <= 0) {
    fail(`installerBytes must be a positive integer, received ${JSON.stringify(installerBytes)}`);
  }
  if (!["static", "remote"].includes(manifest.host)) {
    fail(`host must be "static" or "remote", received ${JSON.stringify(manifest.host)}`);
  }

  if (problems.length > 0) {
    return { manifest, problems, notes };
  }

  const downloadUrl = manifest.downloadUrl;
  const hostedHere = typeof downloadUrl === "string" && downloadUrl.startsWith(STATIC_PREFIX);

  if (status !== "available") {
    // A withdrawn (or not-yet-published) release must not leave bytes that a
    // visitor can still fetch directly from /downloads/ — a deep link would
    // otherwise keep serving an installer the project has withdrawn.
    const siblings = hasExeFiles(downloadDir);
    if (siblings.length > 0) {
      for (const sibling of siblings) {
        fail(
          `status is "${status}" but an installer is still downloadable at ${STATIC_PREFIX}${sibling}; delete it so a withdrawn release cannot be served`,
        );
      }
    } else {
      note(
        `status is "${status}" — the site shows its graceful unavailable state and no installer is downloadable.`,
      );
    }
    return { manifest, problems, notes };
  }

  if (typeof downloadUrl !== "string" || downloadUrl.length === 0) {
    fail('status is "available" but downloadUrl is empty');
    return { manifest, problems, notes };
  }

  if (manifest.host === "static" && !hostedHere) {
    fail(
      `host is "static" but downloadUrl is not a /downloads/ path, received ${JSON.stringify(downloadUrl)}`,
    );
    return { manifest, problems, notes };
  }

  if (manifest.host === "remote" && hostedHere) {
    fail(
      `host is "remote" but downloadUrl points at this site (${JSON.stringify(downloadUrl)}); use the GitHub Release asset URL`,
    );
    return { manifest, problems, notes };
  }

  if (!hostedHere) {
    if (!isAllowedReleaseUrl(downloadUrl)) {
      fail(
        `downloadUrl must be HTTPS on the allow-list (${[...ALLOWED_RELEASE_HOSTS].join(", ")}) or a /downloads/ path, received ${JSON.stringify(downloadUrl)}`,
      );
    }
    if (!manifest.releaseUrl) {
      fail("A remotely hosted download requires releaseUrl so the site can link to the release page");
    } else if (!isAllowedReleaseUrl(manifest.releaseUrl)) {
      fail(
        `releaseUrl must be HTTPS on the allow-list (${[...ALLOWED_RELEASE_HOSTS].join(", ")}), received ${JSON.stringify(manifest.releaseUrl)}`,
      );
    }
    if (manifest.repositoryUrl && !isAllowedReleaseUrl(manifest.repositoryUrl)) {
      fail(
        `repositoryUrl must be HTTPS on the allow-list (${[...ALLOWED_RELEASE_HOSTS].join(", ")}), received ${JSON.stringify(manifest.repositoryUrl)}`,
      );
    }

    // A remote download must be the official GitHub Release asset for this
    // exact tag and filename, not merely a URL on an allow-listed host.
    const parsedDownload = parseGitHubReleaseDownload(downloadUrl);
    if (parsedDownload === null) {
      fail(
        `downloadUrl must be a GitHub Release asset URL (https://github.com/<owner>/<repo>/releases/download/<tag>/<file>), received ${JSON.stringify(downloadUrl)}`,
      );
    } else {
      const repository = `https://github.com/${parsedDownload.owner}/${parsedDownload.repo}`;
      if (parsedDownload.tag !== releaseTag) {
        fail(
          `downloadUrl tag (${JSON.stringify(parsedDownload.tag)}) must equal releaseTag (${JSON.stringify(releaseTag)})`,
        );
      }
      if (parsedDownload.asset !== installerFilename) {
        fail(
          `downloadUrl asset (${JSON.stringify(parsedDownload.asset)}) must equal installerFilename (${JSON.stringify(installerFilename)})`,
        );
      }
      if (manifest.releaseUrl !== `${repository}/releases/tag/${releaseTag}`) {
        fail(
          `releaseUrl must be ${repository}/releases/tag/${releaseTag}, received ${JSON.stringify(manifest.releaseUrl)}`,
        );
      }
      if (
        manifest.repositoryUrl !== null &&
        manifest.repositoryUrl !== undefined &&
        manifest.repositoryUrl !== repository
      ) {
        fail(
          `repositoryUrl must be ${repository}, received ${JSON.stringify(manifest.repositoryUrl)}`,
        );
      }
    }

    // GitHub Releases is the canonical distribution source; a second copy in
    // public/downloads/ would silently serve a different build from this site.
    for (const local of hasExeFiles(downloadDir)) {
      fail(
        `host is "remote" but ${STATIC_PREFIX}${local} still ships a local installer; the GitHub Release asset is the canonical source`,
      );
    }

    if (problems.length === 0) {
      note(
        `downloadUrl is the official GitHub Release asset (${downloadUrl}); integrity is enforced by the publish step.`,
      );
    }
    return { manifest, problems, notes };
  }

  if (!isAllowedReleaseUrl(downloadUrl)) {
    fail(
      `downloadUrl must be "${STATIC_PREFIX}${installerFilename}" with no path traversal, received ${JSON.stringify(downloadUrl)}`,
    );
    return { manifest, problems, notes };
  }
  if (downloadUrl !== `${STATIC_PREFIX}${installerFilename}`) {
    fail(`downloadUrl must be "${STATIC_PREFIX}${installerFilename}" for a self-hosted installer`);
    return { manifest, problems, notes };
  }

  const resolvedDownloads = resolve(downloadDir);
  const filePath = resolve(resolvedDownloads, installerFilename);
  if (filePath !== join(resolvedDownloads, installerFilename) || !filePath.startsWith(resolvedDownloads + sep)) {
    fail(`Installers must live directly inside ${resolvedDownloads}; received ${installerFilename}`);
    return { manifest, problems, notes };
  }

  let stats;
  try {
    stats = statSync(filePath);
  } catch {
    fail(`Installer referenced by downloadUrl does not exist: ${filePath}`);
    return { manifest, problems, notes };
  }

  if (!stats.isFile()) {
    fail(`Installer path is not a file: ${filePath}`);
    return { manifest, problems, notes };
  }
  if (stats.size !== installerBytes) {
    fail(`installerBytes says ${installerBytes} but ${installerFilename} is ${stats.size} bytes`);
  }

  const actual = sha256(filePath);
  if (actual !== installerSha256) {
    fail(`SHA-256 mismatch for ${installerFilename}: manifest ${installerSha256}, file ${actual}`);
  }

  // Guard against stale installers being deployed alongside the current one.
  const siblings = hasExeFiles(resolvedDownloads);
  for (const sibling of siblings) {
    if (sibling !== installerFilename) {
      fail(`Stale installer in public/downloads: ${sibling} (only ${installerFilename} may ship)`);
    }
  }

  note(`${installerFilename} — ${stats.size.toLocaleString("en-US")} bytes, SHA-256 verified.`);
  return { manifest, problems, notes };
}

const isMain =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  const { manifest, problems, notes } = verifyRelease();

  if (problems.length > 0) {
    console.error("\nrelease verification failed:\n");
    for (const problem of problems) console.error(`  ✗ ${problem}`);
    console.error("\nFix release.manifest.json (or re-run the publish step) before building.\n");
    process.exit(1);
  }

  console.log("release verification passed");
  for (const message of notes) console.log(`  · ${message}`);
  if (manifest) console.log(`  · version ${manifest.version} (${manifest.status})`);
}
