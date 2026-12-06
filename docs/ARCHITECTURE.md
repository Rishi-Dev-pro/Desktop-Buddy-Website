# Architecture

## 1. Shape of the product

Two repositories, one product:

| Piece | Repository | Toolchain | Ships to |
| --- | --- | --- | --- |
| Product site + download portal | `Desktop-Buddy-Website` | React 19, TypeScript, Vite 7, Tailwind 4 | Vercel (static) |
| Windows desktop application | `D-buddy` | Python 3.12, PySide6, PyInstaller, Inno Setup | GitHub Releases (or the site's CDN) |

```text
        ┌──────────────────────────┐        ┌───────────────────────────┐
        │ Desktop-Buddy-Website    │        │ D-buddy (desktop app)     │
        │                          │        │                           │
        │ release.manifest.json ◄──┼────────┤ scripts/publish_release.py│
        │ public/downloads/*.exe ◄─┼────────┤ scripts/build_windows.py  │
        │                          │        │ packaging/*.iss           │
        └───────────┬──────────────┘        └───────────┬───────────────┘
                    │ git push                          │ tag → GH Actions
                    ▼                                   ▼
              Vercel build                       GitHub Release assets
        (verify-release → vite build)          (installer + SHA256SUMS.txt)
```

### Why not one monorepo

The requested `product/apps/{web,desktop}` layout would require moving two
independent Git repositories into subdirectories. Doing that safely means
rewriting both histories (`git filter-repo`, force-push, re-adding every
remote), and it would break every path the two projects document and test:
the app's `packaging/*`, `scripts/*` and `tests/*` references resolve from its
own root, and the site's dev server, `public/` asset paths and Vercel root
directory resolve from its own root.

That risk buys nothing here: the two projects have different toolchains,
different CI, and no shared source code. The integration point is a single
generated JSON file, which works across repository boundaries.

If the repositories are ever merged, the mapping to the requested layout is:

| Requested | Actual |
| --- | --- |
| `product/apps/web/` | `Desktop-Buddy-Website/` |
| `product/apps/desktop/` | `D-buddy/` |
| `product/releases/` | `Desktop-Buddy-Website/public/downloads/` (binaries) + `release.manifest.json` |
| `product/docs/` | `Desktop-Buddy-Website/docs/` (product), `D-buddy/docs/` (packaging) |

## 2. The release contract

`release.manifest.json` (website repository root) is the single source of
truth for every machine-checkable release fact.

```jsonc
{
  "schemaVersion": 1,
  "status": "available",          // "available" | "preparing" | "withdrawn"
  "version": "0.1.0",
  "releaseTag": "v0.1.0",
  "releaseDate": "2026-12-06",    // ISO date
  "platform": "windows-x64",
  "platformLabel": "Windows 10 & 11 · 64-bit",
  "installerFilename": "DesktopBuddy-Setup-0.1.0-win64.exe",
  "installerBytes": 32971195,
  "installerSha256": "<64 hex chars>",
  "installedBytes": 103723311,
  "host": "static",               // "static" (this site) | "remote" (GitHub)
  "downloadUrl": "/downloads/DesktopBuddy-Setup-0.1.0-win64.exe",
  "releaseUrl": null,             // GitHub release page, when it exists
  "repositoryUrl": null,          // shown in the footer when set
  "codeSigned": false
}
```

The file is written only by `D-buddy/scripts/publish_release.py`. It is never
edited by hand, so the version string can't drift from the built installer.

Three layers consume it:

1. **`src/config/release.ts`** validates it defensively (`readManifest`). A
   corrupt manifest degrades to `status: "preparing"` instead of throwing, so
   the page always renders.
2. **`src/components/sections/Download.tsx`** renders the CTA, filename, size,
   checksum, requirements and installation steps. It offers a download only when
   `downloadHref` is non-null.
3. **`scripts/verify-release.mjs`** re-hashes the shipped installer at build
   time and fails `npm run build` on any mismatch, missing file or stale
   sibling `.exe` in `public/downloads/`.

`status: "withdrawn"` is the kill switch: the CTA disappears, the checksum and
instructions stay visible for anyone who already downloaded, and no deploy of
the binary is required to withdraw it.

## 3. Download hosting: the decision

| Option | Assessment |
| --- | --- |
| **A. Serve from `public/downloads/` on Vercel** | Installer is 32,971,195 bytes — comfortably under Vercel's documented 100 MB static upload limit on Hobby (1 GB on Pro) and GitHub's 100 MB per-file limit. Same-origin, so `<a download>` works, caching is ours, and there is no redirect to break. Cost: the binary lives in Git history. |
| **B. GitHub Releases** | The better long-term home (immutable, no repo bloat, per-release notes). Not usable at integration time: neither repository has a Git remote, no release exists, and no publishing credentials are available. |
| **C. A separate CDN/S3 host** | A third account, credential and failure mode for a 33 MB file that already fits on the platform we deploy to. Not justified. |

**Chosen now: A** — because it is the only option that gives visitors a real,
verifiable download today, and it keeps the site fully static (no proxy
function, no signed URLs).

**Supported next: B** — the pipeline already emits everything a GitHub Release
needs (`dist/release/`), the workflow `.github/workflows/release.yml` publishes
on tag, and switching is two flags:

```bash
python scripts/publish_release.py --host github --repository owner/name \
  --site ../Desktop-Buddy-Website
```

which rewrites `downloadUrl`/`releaseUrl`/`repositoryUrl` and sets
`host: "remote"`. No component changes.

Trade-off accepted with A: `.exe` files accumulate in Git history (≈33 MB per
release). Once B is active, delete `public/downloads/*.exe` and the history
stops growing; the site keeps working because the manifest points elsewhere.

## 4. Boundaries

- The site never imports anything from the desktop repository, and the desktop
  repository never imports site code. The manifest JSON is the only contract.
- No desktop-only dependency enters the web build: `package.json` contains only
  React, Framer Motion, Fontsource, Lucide and the Vite/Tailwind toolchain.
- No backend, database, auth, analytics or server function. The only dynamic
  behaviour is client-side clipboard copy for the checksum.
- Installer binaries are never committed to the desktop repository (`dist/` is
  ignored there); exactly one installer is committed to the site, and
  `verify-release.mjs` rejects stale extras.
