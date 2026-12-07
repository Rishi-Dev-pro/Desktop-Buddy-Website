import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

import {
  isAllowedReleaseUrl,
  isSafeInstallerFilename,
  parseGitHubReleaseDownload,
  verifyRelease,
} from "./verify-release.mjs";

const roots = [];
after(() => {
  for (const root of roots) rmSync(root, { recursive: true, force: true });
});

const FILENAME = "DesktopBuddy-Setup-0.1.0-win64.exe";

function makeSite({ manifest = {}, exe = undefined, extraFiles = {} } = {}) {
  const root = mkdtempSync(join(tmpdir(), "buddy-site-"));
  roots.push(root);
  mkdirSync(join(root, "public", "downloads"), { recursive: true });

  // `exe: false` means "no installer file on disk" while keeping a positive
  // declared size/checksum so the manifest still passes the basic shape checks.
  const bytes = exe === false ? Buffer.from("declared-but-not-written") : (exe ?? Buffer.from("MZ-installer-bytes"));
  const sha = createHash("sha256").update(bytes).digest("hex");
  const base = {
    schemaVersion: 1,
    status: "available",
    version: "0.1.0",
    releaseTag: "v0.1.0",
    releaseDate: "2026-12-07",
    platform: "windows-x64",
    platformLabel: "Windows 10 & 11 · 64-bit",
    installerFilename: FILENAME,
    installerBytes: bytes.length,
    installerSha256: sha,
    installedBytes: 1000,
    host: "static",
    downloadUrl: `/downloads/${FILENAME}`,
    releaseUrl: null,
    repositoryUrl: null,
    codeSigned: false,
  };
  const merged = { ...base, ...manifest };

  if (exe !== false) {
    writeFileSync(join(root, "public", "downloads", FILENAME), bytes);
  }
  writeFileSync(join(root, "release.manifest.json"), JSON.stringify(merged));
  for (const [name, data] of Object.entries(extraFiles)) {
    writeFileSync(join(root, "public", "downloads", name), data);
  }
  return { root, manifest: merged };
}

function problemsFor(options) {
  return verifyRelease(makeSite(options)).problems;
}

test("accepts a consistent self-hosted release", () => {
  assert.deepEqual(problemsFor({ exe: Buffer.from("installer") }), []);
});

test("rejects a tag that does not match the version", () => {
  const problems = problemsFor({ manifest: { releaseTag: "v0.1.1" }, exe: Buffer.from("x") });
  assert.ok(problems.some((problem) => problem.includes("releaseTag")), problems.join("\n"));
});

test("rejects a filename that does not contain the version", () => {
  const problems = problemsFor({
    manifest: { installerFilename: "DesktopBuddy-Setup-9.9.9-win64.exe" },
    exe: Buffer.from("x"),
  });
  assert.ok(problems.some((problem) => problem.includes("must contain the version")));
});

test("rejects an unsafe installer filename and path traversal", () => {
  const problems = problemsFor({
    manifest: { installerFilename: "../../evil.exe", downloadUrl: "/downloads/../../evil.exe" },
    exe: false,
  });
  assert.ok(problems.some((problem) => problem.includes("installerFilename")));
});

test("rejects a download URL with path traversal", () => {
  const problems = problemsFor({
    manifest: { downloadUrl: "/downloads/../DesktopBuddy-Setup-0.1.0-win64.exe" },
    exe: Buffer.from("x"),
  });
  assert.ok(problems.some((problem) => problem.includes("downloadUrl")), problems.join("\n"));
});

test("rejects a withdrawn release that still ships an installer (M3)", () => {
  const problems = problemsFor({ manifest: { status: "withdrawn" }, exe: Buffer.from("x") });
  assert.ok(
    problems.some((problem) => problem.includes("withdrawn") && problem.includes("downloadable")),
    problems.join("\n"),
  );
});

test("allows a withdrawn release with no downloadable installer", () => {
  assert.deepEqual(problemsFor({ manifest: { status: "withdrawn" }, exe: false }), []);
});

test("allows an allow-listed remote download (M4)", () => {
  const problems = problemsFor({
    exe: false,
    manifest: {
      host: "remote",
      downloadUrl: `https://github.com/owner/name/releases/download/v0.1.0/${FILENAME}`,
      releaseUrl: "https://github.com/owner/name/releases/tag/v0.1.0",
      repositoryUrl: "https://github.com/owner/name",
    },
  });
  assert.deepEqual(problems, []);
});

test("rejects a remote download outside the allow-list (M4)", () => {
  const problems = problemsFor({
    exe: false,
    manifest: {
      host: "remote",
      downloadUrl: `https://evil.example/${FILENAME}`,
      releaseUrl: "https://github.com/owner/name/releases/tag/v0.1.0",
    },
  });
  assert.ok(problems.some((problem) => problem.includes("downloadUrl")), problems.join("\n"));
});

test("rejects a remote download over plain HTTP (M4)", () => {
  const problems = problemsFor({
    exe: false,
    manifest: {
      host: "remote",
      downloadUrl: `http://github.com/owner/name/releases/download/v0.1.0/${FILENAME}`,
      releaseUrl: "https://github.com/owner/name/releases/tag/v0.1.0",
    },
  });
  assert.ok(problems.some((problem) => problem.includes("downloadUrl")), problems.join("\n"));
});

test("rejects a javascript: release URL (M4)", () => {
  const problems = problemsFor({
    exe: false,
    manifest: {
      host: "remote",
      downloadUrl: "javascript:alert(1)",
      releaseUrl: "https://github.com/owner/name/releases/tag/v0.1.0",
    },
  });
  assert.ok(problems.some((problem) => problem.includes("downloadUrl")));
});

const GITHUB_REPOSITORY = "https://github.com/Rishi-Dev-pro/Desktop-Buddy";
const GITHUB_DOWNLOAD = `${GITHUB_REPOSITORY}/releases/download/v0.1.0/${FILENAME}`;

function officialRemoteSite(manifest = {}) {
  return {
    exe: false,
    manifest: {
      host: "remote",
      installerBytes: 33616320,
      installerSha256: "85d712d7616967fa8531a4d8ec61de1592094ce7d3344780af86ccaf947ff623",
      downloadUrl: GITHUB_DOWNLOAD,
      releaseUrl: `${GITHUB_REPOSITORY}/releases/tag/v0.1.0`,
      repositoryUrl: GITHUB_REPOSITORY,
      ...manifest,
    },
  };
}

test("accepts the official GitHub Releases distribution model", () => {
  assert.deepEqual(problemsFor(officialRemoteSite()), []);
});

test("rejects a remote download tagged for another release", () => {
  const problems = problemsFor(
    officialRemoteSite({
      downloadUrl: `${GITHUB_REPOSITORY}/releases/download/v0.1.1/${FILENAME}`,
    }),
  );
  assert.ok(problems.some((problem) => problem.includes("downloadUrl tag")), problems.join("\n"));
});

test("rejects a remote download for another asset filename", () => {
  const problems = problemsFor(
    officialRemoteSite({
      downloadUrl: `${GITHUB_REPOSITORY}/releases/download/v0.1.0/Other-Setup-0.1.0-win64.exe`,
    }),
  );
  assert.ok(
    problems.some((problem) => problem.includes("downloadUrl asset")),
    problems.join("\n"),
  );
});

test("rejects a release page that does not match the download", () => {
  const problems = problemsFor(
    officialRemoteSite({ releaseUrl: `${GITHUB_REPOSITORY}/releases/tag/v0.0.9` }),
  );
  assert.ok(problems.some((problem) => problem.includes("releaseUrl")), problems.join("\n"));
});

test("rejects a remote download that is not a GitHub Release asset", () => {
  const problems = problemsFor(
    officialRemoteSite({ downloadUrl: `${GITHUB_REPOSITORY}/archive/refs/tags/v0.1.0.zip` }),
  );
  assert.ok(
    problems.some((problem) => problem.includes("GitHub Release asset URL")),
    problems.join("\n"),
  );
});

test("rejects a static host pointing at a remote URL", () => {
  const problems = problemsFor(
    officialRemoteSite({ host: "static", downloadUrl: GITHUB_DOWNLOAD }),
  );
  assert.ok(problems.some((problem) => problem.includes('host is "static"')), problems.join("\n"));
});

test("rejects a remote host serving a local /downloads/ path", () => {
  const problems = problemsFor(
    officialRemoteSite({ downloadUrl: `/downloads/${FILENAME}` }),
  );
  assert.ok(problems.some((problem) => problem.includes('host is "remote"')), problems.join("\n"));
});

test("rejects a remote release that keeps a duplicate local installer", () => {
  const problems = problemsFor({
    ...officialRemoteSite(),
    exe: Buffer.from("duplicate-local-copy"),
  });
  assert.ok(
    problems.some((problem) => problem.includes("still ships a local installer")),
    problems.join("\n"),
  );
});

test("rejects a stale sibling installer", () => {
  const problems = problemsFor({
    exe: Buffer.from("current"),
    extraFiles: { "DesktopBuddy-Setup-0.0.9-win64.exe": Buffer.from("old") },
  });
  assert.ok(problems.some((problem) => problem.includes("Stale installer")), problems.join("\n"));
});

test("rejects a byte-size mismatch", () => {
  const problems = problemsFor({ manifest: { installerBytes: 999 }, exe: Buffer.from("x") });
  assert.ok(problems.some((problem) => problem.includes("installerBytes")));
});

test("rejects a checksum mismatch", () => {
  const problems = problemsFor({
    manifest: { installerSha256: "a".repeat(64) },
    exe: Buffer.from("x"),
  });
  assert.ok(problems.some((problem) => problem.includes("SHA-256 mismatch")));
});

test("rejects an unsupported schema version", () => {
  const problems = problemsFor({ manifest: { schemaVersion: 2 }, exe: Buffer.from("x") });
  assert.ok(problems.some((problem) => problem.includes("schemaVersion")));
});

test("URL and filename helpers reject malformed values", () => {
  assert.equal(isAllowedReleaseUrl("https://github.com/owner/name"), true);
  assert.equal(isAllowedReleaseUrl("/downloads/installer.exe"), true);
  assert.equal(isAllowedReleaseUrl("http://github.com/owner/name"), false);
  assert.equal(isAllowedReleaseUrl("https://evil.example/x"), false);
  assert.equal(isAllowedReleaseUrl("https://github.com.evil.example/x"), false);
  assert.equal(isAllowedReleaseUrl("javascript:alert(1)"), false);
  assert.equal(isAllowedReleaseUrl("/downloads/../secret.exe"), false);
  assert.equal(isAllowedReleaseUrl("/downloads/sub/dir.exe"), false);

  assert.equal(isSafeInstallerFilename(FILENAME), true);
  assert.equal(isSafeInstallerFilename("../evil.exe"), false);
  assert.equal(isSafeInstallerFilename("sub/evil.exe"), false);
  assert.equal(isSafeInstallerFilename(""), false);

  assert.deepEqual(parseGitHubReleaseDownload(GITHUB_DOWNLOAD), {
    owner: "Rishi-Dev-pro",
    repo: "Desktop-Buddy",
    tag: "v0.1.0",
    asset: FILENAME,
  });
  assert.equal(parseGitHubReleaseDownload("/downloads/installer.exe"), null);
  assert.equal(parseGitHubReleaseDownload("https://github.com/owner/name"), null);
  assert.equal(
    parseGitHubReleaseDownload("http://github.com/owner/name/releases/download/v0.1.0/x.exe"),
    null,
  );
});
