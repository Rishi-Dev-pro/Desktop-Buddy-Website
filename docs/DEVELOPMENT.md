# Development

## 1. Prerequisites

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | 22.x (Vite 7 requires ≥ 20.19) | website |
| Python | 3.12 with a local `.venv` | desktop app, installer build |
| Inno Setup | 6 or 7 (`ISCC.exe` on `PATH` or in the default install folder) | installer build |
| GitHub CLI | latest | publishing a release (optional) |

## 2. Website

Repository: `D:\projects 2.0\main\Desktop-Buddy-Website`

```bash
npm ci
npm run dev            # http://127.0.0.1:5173
npm run typecheck      # tsc --noEmit
npm run verify:release # manifest ↔ installer integrity
npm run build          # typecheck + verify:release + vite build
npm run preview        # serve dist/ on 127.0.0.1:4173
```

`npm run build` is deliberately strict: a manifest whose download URL, tag,
filename or host disagrees with the official GitHub Release fails the build, so
a broken or unofficial download can't be deployed. The installer is not in this
repository; `public/downloads/` stays empty.

## 3. Desktop application

Repository: `D:\projects 2.0\main\D-buddy`

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -e ".[dev,build]"

python -m desktop_buddy.main          # run the app
python -m pytest -q                   # regression suite (Qt runs offscreen)
```

## 4. Build the Windows installer

```powershell
.\scripts\build_windows.py --mode onedir --build-installer
```

Outputs:

- `dist\onedir\Desktop Buddy\` — the PyInstaller one-folder payload
- `dist\installer\DesktopBuddy-Setup-<version>-win64.exe` — the Inno Setup installer

`build_windows.py` verifies the bundle before compiling: all five companions,
`cutie_gadhi/preview.png`, the app icon, `qwindows.dll`, the `qgif/qico/qjpeg`
image plugins, and the absence of `tests/`, `.venv/`, `settings.json` and log
files.

## 5. Publish a release

### 5.1 Bump the version

Change the version in **all four** places (the publish script refuses to run if
they disagree):

| File | Field |
| --- | --- |
| `src/desktop_buddy/core/constants.py` | `APP_VERSION` |
| `pyproject.toml` | `version` |
| `packaging/version_info.txt` | `filevers` / `prodvers` / `FileVersion` / `ProductVersion` |
| `packaging/desktop_buddy.iss` | `#define MyAppVersion` |

Then update the "What's in …" copy in the website's `src/config/release.ts`
(`releaseNotes`, `installSteps`) if the release changes what the site claims.

### 5.2 Build and stage

```powershell
python scripts/publish_release.py
```

This builds the bundle and installer, writes `dist\release\` containing the
installer, `SHA256SUMS.txt` and `release.manifest.json`, and prints a summary.

### 5.3 Point the website at the GitHub Release

Publish the GitHub Release first (section 5.4), then write the manifest:

```powershell
python scripts/publish_release.py --skip-build --host github --repository Rishi-Dev-pro/Desktop-Buddy --site ..\Desktop-Buddy-Website
```

This sets `host: "remote"` and writes the `downloadUrl`, `releaseUrl` and
`repositoryUrl` for the release, plus the installer's size and SHA-256. It does
not copy the installer. Then:

```bash
cd ..\Desktop-Buddy-Website
npm run verify:release
```

The site serves only metadata; the binary lives on GitHub. Do not add the
installer back to `public/downloads/` — the build rejects a local copy while
`host` is `"remote"`, because the two would be different distribution sources.

### 5.4 Publish the GitHub Release (canonical distribution)

```powershell
python scripts/publish_release.py --skip-build --host github --repository owner/name --print-gh-command
```

prints the exact `gh release create` command; run it yourself when you intend
to publish. Alternatively push a tag:

```bash
git tag v0.1.0
git push origin v0.1.0        # triggers .github/workflows/release.yml
```

The workflow runs the test suite, builds the installer on a clean
`windows-latest` runner, attaches the installer and `SHA256SUMS.txt` to the
release, and uploads the artefacts. It refuses to run unless the tag is exactly
`v<APP_VERSION>` (`publish_release.py --check --check-tag`), so a mismatched
tag cannot publish a release.

### 5.5 Withdraw a release

```powershell
python scripts/publish_release.py --withdraw --site ..\Desktop-Buddy-Website
```

This sets `"status": "withdrawn"`, clears `downloadUrl`, and deletes every
`.exe` from `public/downloads/` so a deep link cannot keep serving the withdrawn
installer. `npm run build` fails if a withdrawn (or preparing) manifest still
ships an installer. Restore `"available"` with a fresh `publish_release.py` run
to re-list it.

## 6. How the website discovers the release

Build-time, not runtime. `release.manifest.json` is imported by
`src/config/release.ts` and inlined into the bundle, so:

- no extra network request, no CORS, no cache staleness;
- the deployed page always describes exactly the installer in that deployment;
- changing the release always requires a commit and a deploy, which is the
  audit trail you want for a binary download.

## 7. Checks before committing

```bash
npm run build                     # website
npm run verify:release            # website
cd ../D-buddy && python -m pytest -q && python scripts/publish_release.py --check
```
