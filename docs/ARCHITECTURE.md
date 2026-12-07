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
        │ (URLs + size + SHA-256)  │        │ scripts/build_windows.py  │
        │                          │        │ packaging/*.iss           │
        └───────────┬──────────────┘        └───────────┬───────────────┘
                    │ git push                          │ tag → GH Actions
                    ▼                                   ▼
              Vercel build                        GitHub Release
        (verify-release → vite build)     (installer + SHA256SUMS.txt)
                    │                                   ▲
                    └──── downloadUrl links to ─────────┘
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
  "installerBytes": 33616320,
  "installerSha256": "<64 hex chars>",
  "installedBytes": 103723311,
  "host": "remote",               // "remote" (GitHub Releases) | "static" (legacy, this site)
  "downloadUrl": "https://github.com/<owner>/<repo>/releases/download/v0.1.0/DesktopBuddy-Setup-0.1.0-win64.exe",
  "releaseUrl": "https://github.com/<owner>/<repo>/releases/tag/v0.1.0",
  "repositoryUrl": "https://github.com/<owner>/<repo>",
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
3. **`scripts/verify-release.mjs`** fails `npm run build` on any mismatch. For a
   GitHub-hosted release it proves the download URL is the asset for this exact
   tag and filename, that the release page and repository match, and that no
   duplicate `.exe` is still shipped from `public/downloads/`. For a legacy
   self-hosted release it re-hashes the local installer and rejects stale
   siblings.

`status: "withdrawn"` is the kill switch: the CTA disappears, the checksum and
instructions stay visible for anyone who already downloaded, and no deploy of
the binary is required to withdraw it.

## 3. Download hosting: the decision

| Option | Assessment |
| --- | --- |
| **A. Serve from `public/downloads/` on Vercel** (legacy) | The installer is ~33 MB, comfortably under Vercel's static upload limit, and same-origin `<a download>` works. Cost: the binary lives in Git history, every release bloats the repo, and a Vercel copy can silently diverge from the published build. |
| **B. GitHub Releases — chosen** | Immutable release assets, per-release notes, checksums published alongside the binary, and no binary in the website repository. The build verifier proves the manifest points at the official asset for the exact tag and filename. |
| **C. A separate CDN/S3 host** | A third account, credential and failure mode for a file GitHub already hosts. Not justified. |

**Chosen: B.** The canonical installer for a release is the GitHub Release
asset:

```text
https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v0.1.0/DesktopBuddy-Setup-0.1.0-win64.exe
```

`release.manifest.json` records `host: "remote"`, that `downloadUrl`, the
matching `releaseUrl` tag page, and the `repositoryUrl`. The site renders the
same download button, but the browser goes straight to GitHub, so there is no
second copy to drift and no ~33 MB binary in every site deployment.

`public/downloads/` is intentionally empty. `verify-release.mjs` fails the
build if a `.exe` reappears there while `host` is `"remote"`, so the two
distribution models cannot both be active at once.

`host: "static"` remains supported for local/offline verification, but is not
used by this repository. The URL host allow-list (`https://github.com`) and the
HTTPS-only rule apply to both models.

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
