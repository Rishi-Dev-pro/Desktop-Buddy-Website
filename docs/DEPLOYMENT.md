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
- **Download headers** — `/downloads/*` is served as
  `application/octet-stream` with `Content-Disposition: attachment` and
  `Cache-Control: public, max-age=0, must-revalidate` (also
  `Vercel-CDN-Cache-Control`). Rebuilding the same version must never leave a
  client or the CDN serving stale installer bytes, so the installer is
  revalidated (ETag/Last-Modified) instead of cached immutably.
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
3. Deploy. The first build runs `verify-release.mjs`, which hashes the 33 MB
   installer, then `vite build`.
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

## 3. Verify a production download

Run these against the deployed origin:

```bash
# 1. headers: status, content type, disposition, size, caching
curl -sSI https://<domain>/downloads/DesktopBuddy-Setup-0.1.0-win64.exe

# expect: 200, content-type: application/octet-stream,
#         content-disposition: attachment, cache-control: public, max-age=0, must-revalidate
#         content-length: 32971195

# 2. bytes: download and hash
curl -sSL -o /tmp/buddy-setup.exe https://<domain>/downloads/DesktopBuddy-Setup-0.1.0-win64.exe
sha256sum /tmp/buddy-setup.exe
# expect: 9968f1d469d8c81e6495c8357b62ea2ec0a9baaac9d94122d1c874becb641c9c
```

```powershell
# Windows equivalent
Get-FileHash "$env:TEMP\buddy-setup.exe" -Algorithm SHA256
```

Then, in a browser:

1. Open `https://<domain>/#download` and confirm the CTA reads
   `Download for Windows · 33.0 MB` and the card shows version 0.1.0.
2. Click it; the browser must save `DesktopBuddy-Setup-0.1.0-win64.exe`.
3. Confirm `SHA-256` on the page matches the hash above.
4. Check a deep link (`https://<domain>/download`) and a refresh return the site,
   not a 404.

A deployment is only "download verified" once the hash matches. A 200 response
or a successful build is not sufficient evidence.

## 4. Current status of this deployment

- Build, headers and download are verified **locally** (see the final report).
- No Vercel deployment was performed: the CLI is unauthenticated and neither
  repository has a remote. Steps 2 and 3 above remain for the account owner.

## 5. Switching to GitHub Releases

When the desktop repository has a remote and a published release:

```powershell
cd "D:/projects 2.0/main/D-buddy"
python scripts/publish_release.py --skip-build --host github --repository owner/name --site ..\Desktop-Buddy-Website
```

This sets `host: "remote"`, a `downloadUrl` on
`github.com/<owner>/<name>/releases/download/<tag>/<file>` and a `releaseUrl`
for the release page. Commit the manifest, then optionally delete
`public/downloads/*.exe` to stop shipping the binary from Git — run
`npm run verify:release` afterwards, which skips file hashing for remote hosts.

Version synchronisation is handled by the same command: the manifest is
regenerated from the built installer, so the tag, filename and checksum cannot
drift. Re-run it for every release.

## 6. Dashboard checklist

- [ ] Project imported with Root Directory `.` (or `apps/web`)
- [ ] Framework Vite, build `npm run build`, output `dist`, Node 22.x
- [ ] Production branch `master`
- [ ] No environment variables set
- [ ] Domain attached and HTTPS active
- [ ] Vercel Authentication disabled for the production domain (preview
      deployments are protected by default and should stay that way)
- [ ] After the first deploy, repeat the verification in section 3 and confirm
      the checksum matches
