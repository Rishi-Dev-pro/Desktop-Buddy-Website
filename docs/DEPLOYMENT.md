# Deployment

The site is a static Vite build with no server functions, no environment
variables and no runtime dependencies. It deploys to Vercel as-is.

## 1. Vercel project settings

| Setting | Value |
| --- | --- |
| Repository | the repository containing this folder |
| Root Directory | `.` (repository root — this folder is its own repo) |
| Framework Preset | Vite (also pinned in `vercel.json`) |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js Version | 22.x (see `engines` in `package.json`) |
| Environment Variables | none |

If the repository is embedded in a larger one, set Root Directory to the path
of this folder (e.g. `apps/web`) instead of `.`.

`vercel.json` in this folder supplies the rest:

- **SPA rewrite** — any path that is not `assets/`, `characters/`, `icons/`,
  `downloads/` or `favicon.ico` is served `index.html`, so direct navigation
  and refresh work. Static paths are excluded so a missing installer returns
  404 instead of HTML.
- **Download headers** — retained for a legacy same-origin installer under
  `/downloads/*` (`application/octet-stream`, `Content-Disposition: attachment`,
  `Cache-Control: public, max-age=0, must-revalidate`). No installer is deployed
  today: the canonical download is the GitHub Release asset, and this block only
  guards against a stale copy if one is ever committed again.
- **Asset caching** — `/assets/*` immutable; `/characters/*` and `/icons/*`
  for a week; `/index.html` `max-age=0, must-revalidate`.
- **Baseline headers** — `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`,
  `X-Frame-Options: SAMEORIGIN`.

## 2. First deployment

Neither repository currently has a Git remote, so Vercel cannot build from Git
until one exists. Once a remote does exist:

```bash
cd "D:/projects 2.0/main/Desktop-Buddy-Website"
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin master
```

Then, in the Vercel dashboard:

1. **Add New → Project → Import Git Repository** and pick the repository.
2. Set **Root Directory** to `.` (or the sub-path), leave the framework
   detection at **Vite**, and confirm build `npm run build`, output `dist`.
3. Deploy. The first build runs `verify-release.mjs`, which proves the manifest
   points at the official GitHub Release asset for this exact tag and filename
   (allow-list, version/tag, asset name, no duplicate local installer), then
   `vite build`.
4. Production domain: add it under **Settings → Domains** and point DNS as
   instructed.

Every subsequent push to the production branch (Settings → Git → Production
Branch, `master` here) deploys automatically; other branches and pull requests
get preview URLs.

### Manual deploy (no Git connection)

```bash
cd "D:/projects 2.0/main/Desktop-Buddy-Website"
npm ci && npm run build
npx vercel --prod        # requires `vercel login` or VERCEL_TOKEN
```

`npx vercel --prod` uploads `dist/` plus `vercel.json`. The Vercel CLI on this
machine is **not authenticated** — deployment requires the account owner to run
`vercel login` (or supply a token). Do not commit a token.

## 3. Verify the release link

The installer is served by GitHub Releases, not by this site. Verify the
canonical asset directly:

```bash
# 1. the URL resolves and reports the expected size
curl -sSIL "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v0.1.0/DesktopBuddy-Setup-0.1.0-win64.exe" \
  | grep -iE "^HTTP/|content-length"
# expect: 200, content-length: 33616320

# 2. bytes: download and hash
curl -sSL -o /tmp/buddy-setup.exe \
  "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v0.1.0/DesktopBuddy-Setup-0.1.0-win64.exe"
sha256sum /tmp/buddy-setup.exe
# expect: 85d712d7616967fa8531a4d8ec61de1592094ce7d3344780af86ccaf947ff623
```

```powershell
# Windows equivalent
Get-FileHash "$env:TEMP\buddy-setup.exe" -Algorithm SHA256
```

Then, on the deployed site:

1. Open `https://<domain>/#download` and confirm the CTA reads
   `Download for Windows · 33.6 MB` and the card shows version 0.1.0.
2. Click it; the browser must navigate to and download
   `DesktopBuddy-Setup-0.1.0-win64.exe` from GitHub.
3. Confirm the SHA-256 printed on the page matches the hash above.
4. Check that `https://<domain>/downloads/DesktopBuddy-Setup-0.1.0-win64.exe`
   is **gone** (404) — no duplicate copy is deployed.
5. Check a deep link (`https://<domain>/download`) and a refresh return the
   site, not a 404.

A deployment is only "release verified" once the GitHub hash matches the one in
`release.manifest.json` and on the page. A 200 response or a successful build is
not sufficient evidence.

## 4. Current status of this deployment

- The manifest points at the published v0.1.0 GitHub Release asset
  (33,616,320 bytes, SHA-256
  `85d712d7616967fa8531a4d8ec61de1592094ce7d3344780af86ccaf947ff623`).
- `npm run build` verifies the URL shape, tag, asset name, allow-list and the
  absence of a duplicate local installer; no binary ships from Vercel.
- No Vercel deployment was performed: the CLI is unauthenticated and neither
  repository has a remote. Steps 2 and 3 above remain for the account owner.

## 5. Canonical distribution: GitHub Releases

GitHub Releases is the only distribution channel for the installer. The site is
a metadata portal: it publishes the version, size and checksum, and links to the
asset on `github.com`.

Current release (v0.1.0):

```text
download  https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v0.1.0/DesktopBuddy-Setup-0.1.0-win64.exe
release   https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/tag/v0.1.0
size      33,616,320 bytes
sha256    85d712d7616967fa8531a4d8ec61de1592094ce7d3344780af86ccaf947ff623
```

The matching manifest fields are `host: "remote"`, `downloadUrl`,
`releaseUrl` and `repositoryUrl`. `public/downloads/` stays empty.

For the next release:

```powershell
cd "D:/projects 2.0/main/D-buddy"
python scripts/publish_release.py --skip-build --host github --repository Rishi-Dev-pro/Desktop-Buddy --site ..\Desktop-Buddy-Website
```

This rewrites the manifest from the built installer, so the tag, filename, byte
size and checksum cannot drift apart. Then verify and commit:

```bash
cd "D:/projects 2.0/main/Desktop-Buddy-Website"
npm run verify:release
```

Do **not** copy the installer into `public/downloads/`. The build fails if a
local `.exe` is present alongside `host: "remote"`, because two distribution
sources can silently serve different builds.

Version synchronisation is the point of the command: `release.manifest.json`
and the published asset are produced from the same installer, and
`verify-release.mjs` refuses a URL whose tag or asset name disagrees with the
manifest.

## 6. Dashboard checklist

- [ ] Project imported with Root Directory `.` (or `apps/web`)
- [ ] Framework Vite, build `npm run build`, output `dist`, Node 22.x
- [ ] Production branch `master`
- [ ] No environment variables set
- [ ] Domain attached and HTTPS active
- [ ] Vercel Authentication disabled for the production domain (preview
      deployments are protected by default and should stay that way)
- [ ] After the first deploy, repeat the verification in section 3 and confirm
      the page link resolves to the GitHub asset with the matching checksum
- [ ] Confirm `https://<domain>/downloads/` no longer serves an installer
