import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

import {
  isAllowedReleaseUrl,
  isSafeInstallerFilename,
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
});
