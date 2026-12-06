#!/usr/bin/env node
/**
 * Verifies that `release.manifest.json` describes the installer that is actually
 * shipped from `public/downloads/`.
 *
 * This runs before every production build (`npm run build`) so a deployment can
 * never advertise a version, filename, size or checksum that does not match the
 * bytes a visitor receives.
 *
 * Exit codes: 0 = consistent, 1 = inconsistent or missing.
 */

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MANIFEST_PATH = join(ROOT, "release.manifest.json");
const DOWNLOAD_DIR = join(ROOT, "public", "downloads");
const STATIC_PREFIX = "/downloads/";

const problems = [];
const notes = [];

function fail(message) {
  problems.push(message);
}

function note(message) {
  notes.push(message);
}

function readManifest() {
  let text;
  try {
    text = readFileSync(MANIFEST_PATH, "utf8");
  } catch {
    fail(`Missing release manifest: ${MANIFEST_PATH}`);
    return null;
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    fail(`release.manifest.json is not valid JSON: ${error.message}`);
    return null;
  }
}

function sha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function verify(manifest) {
  const { version, releaseTag, status, installerFilename, installerBytes, installerSha256 } = manifest;

  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version)) {
    fail(`version must be a semantic version, received ${JSON.stringify(version)}`);
  }
  if (releaseTag !== `v${version}`) {
    fail(`releaseTag (${JSON.stringify(releaseTag)}) must equal "v${version}"`);
  }
  if (!["available", "preparing", "withdrawn"].includes(status)) {
    fail(`status must be "available", "preparing" or "withdrawn", received ${JSON.stringify(status)}`);
  }
  if (typeof installerFilename !== "string" || !installerFilename.endsWith(".exe")) {
    fail(`installerFilename must be a .exe filename, received ${JSON.stringify(installerFilename)}`);
  } else if (typeof version === "string" && !installerFilename.includes(version)) {
    fail(`installerFilename (${installerFilename}) must contain the version (${version})`);
  }
  if (typeof installerSha256 !== "string" || !/^[a-f0-9]{64}$/.test(installerSha256)) {
    fail("installerSha256 must be 64 lowercase hex characters");
  }
  if (!Number.isInteger(installerBytes) || installerBytes <= 0) {
    fail(`installerBytes must be a positive integer, received ${JSON.stringify(installerBytes)}`);
  }

  if (problems.length > 0) return;

  const downloadUrl = manifest.downloadUrl;
  const hostedHere =
    typeof downloadUrl === "string" && downloadUrl.startsWith(STATIC_PREFIX);

  if (status !== "available") {
    note(`status is "${status}" — the site shows its graceful unavailable state.`);
    if (hostedHere) {
      note(`A local installer is still present at ${downloadUrl}; it is simply not offered.`);
    }
    return;
  }

  if (typeof downloadUrl !== "string" || downloadUrl.length === 0) {
    fail('status is "available" but downloadUrl is empty');
    return;
  }

  if (!hostedHere) {
    // GitHub Releases (or another host) — the build cannot hash a remote file.
    note(`downloadUrl is remote (${downloadUrl}); integrity is enforced by the publish step.`);
    if (!manifest.releaseUrl) {
      fail('A remotely hosted download requires releaseUrl so the site can link to the release page');
    }
    return;
  }

  const expectedName = installerFilename;
  if (downloadUrl !== `${STATIC_PREFIX}${expectedName}`) {
    fail(`downloadUrl must be "${STATIC_PREFIX}${expectedName}" for a self-hosted installer`);
  }

  const filePath = join(ROOT, "public", downloadUrl.slice(1));

  let stats;
  try {
    stats = statSync(filePath);
  } catch {
    fail(`Installer referenced by downloadUrl does not exist: ${filePath}`);
    return;
  }

  if (!stats.isFile()) {
    fail(`Installer path is not a file: ${filePath}`);
    return;
  }
  if (stats.size !== installerBytes) {
    fail(`installerBytes says ${installerBytes} but ${expectedName} is ${stats.size} bytes`);
  }

  const actual = sha256(filePath);
  if (actual !== installerSha256) {
    fail(`SHA-256 mismatch for ${expectedName}: manifest ${installerSha256}, file ${actual}`);
  }

  // Guard against stale installers being deployed alongside the current one.
  let siblings = [];
  try {
    siblings = readdirSync(DOWNLOAD_DIR).filter((name) => name.toLowerCase().endsWith(".exe"));
  } catch {
    fail(`Missing download directory: ${DOWNLOAD_DIR}`);
    return;
  }
  for (const sibling of siblings) {
    if (sibling !== expectedName) {
      fail(`Stale installer in public/downloads: ${sibling} (only ${expectedName} may ship)`);
    }
  }

  note(`${expectedName} — ${stats.size.toLocaleString("en-US")} bytes, SHA-256 verified.`);
}

const manifest = readManifest();
if (manifest) {
  if (manifest.schemaVersion !== 1) {
    fail(`Unsupported manifest schemaVersion: ${JSON.stringify(manifest.schemaVersion)} (expected 1)`);
  }
  verify(manifest);
}

if (problems.length > 0) {
  console.error("\nrelease verification failed:\n");
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  console.error("\nFix release.manifest.json (or re-run the publish step) before building.\n");
  process.exit(1);
}

console.log("release verification passed");
for (const message of notes) console.log(`  · ${message}`);
if (manifest) console.log(`  · version ${manifest.version} (${manifest.status})`);
