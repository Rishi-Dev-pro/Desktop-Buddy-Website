import { useState, type ReactNode } from "react";
import {
  Check,
  Clock,
  Copy,
  Download as DownloadIcon,
  ExternalLink,
  FileArchive,
  ShieldAlert,
  Snowflake,
} from "lucide-react";
import { cn } from "../../lib/cn";
import {
  checksumShort,
  downloadHref,
  installSteps,
  installedSizeLabel,
  installerSizeExact,
  installerSizeLabel,
  isDownloadVerified,
  isSelfHosted,
  platforms,
  release,
  releaseDateLabel,
  releaseNotes,
  systemRequirements,
} from "../../config/release";
import {
  christmasEdition,
  editionAssets,
  formatBytes,
  type EditionAsset,
} from "../../config/christmasEdition";
import { ButtonLink } from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { CharacterParticles } from "../winter/CharacterParticles";

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-[0.85rem] leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <span className="flex flex-col gap-1">
      <button
        type="button"
        onClick={copy}
        disabled={!value}
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[0.72rem] font-semibold transition-[background-color,border-color,color,transform] duration-[180ms] ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
          copied
            ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-200"
            : "border-white/12 bg-white/[0.04] text-ink-soft hover:border-[#f4d18a]/45 hover:text-[#ffe2a8]",
        )}
      >
        {copied ? (
          <Check className="size-3.5" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
        {copied ? "Copied" : label}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Checksum copied to the clipboard." : ""}
      </span>
    </span>
  );
}

const editionDateLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(`${christmasEdition.releaseDate}T00:00:00Z`));

function ChristmasDownloadButton({ asset }: { asset: EditionAsset }) {
  return (
    <div className="relative mt-5 w-full sm:w-fit">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,209,138,0.38),rgba(159,220,255,0.22)_50%,transparent_74%)] blur-lg"
      />
      <CharacterParticles type="snow" count={7} active />
      <a
        href={asset.url}
        download={asset.filename}
        rel="noreferrer noopener"
        aria-label={`Download ${asset.filename} (${asset.label}, ${formatBytes(asset.bytes)})`}
        className="group relative z-10 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#fff3d4]/60 bg-linear-to-r from-[#ffe7b3] via-[#f2c66f] to-[#dfa84a] px-6 py-4 text-center text-[0.95rem] leading-tight font-extrabold text-[#1b1408] shadow-[0_16px_36px_-14px_rgba(237,193,115,0.9)] transition-[transform,box-shadow] duration-200 ease-out-soft hover:-translate-y-0.5 hover:shadow-[0_22px_46px_-14px_rgba(237,193,115,1)] active:translate-y-0 active:scale-[0.985] sm:w-auto"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <Snowflake
          className="relative size-4.5 shrink-0 transition-transform duration-300 group-hover:rotate-45"
          aria-hidden="true"
        />
        <span className="relative">Download Christmas Edition</span>
        <span className="relative hidden text-[0.78rem] font-bold text-[#1b1408]/65 md:inline">
          · {asset.label} · {formatBytes(asset.bytes)}
        </span>
      </a>
    </div>
  );
}

function ChristmasEditionCard() {
  const [assetKey, setAssetKey] = useState<"installer" | "portable">("installer");
  const asset = assetKey === "installer" ? christmasEdition.installer : christmasEdition.portable;
  const otherAsset = assetKey === "installer" ? christmasEdition.portable : christmasEdition.installer;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-5xl border border-[#f4d18a]/30 bg-linear-to-b from-[#1c2647] via-[#101d3a] to-[#0b1730] p-6 shadow-[0_36px_90px_-42px_rgba(237,193,115,0.4)] sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 size-72 rounded-full bg-[radial-gradient(circle,rgba(244,209,138,0.22),transparent_66%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-10 h-px w-40 bg-linear-to-r from-transparent via-[#f4d18a]/70 to-transparent"
      />

      <div className="relative flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4d18a]/45 bg-[#f4d18a]/[0.12] px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-[#ffe2a8] uppercase">
          <Snowflake className="size-3" aria-hidden="true" />
          New edition
        </span>
        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[0.66rem] font-semibold text-ink-soft">
          Version {christmasEdition.version}
        </span>
        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[0.66rem] font-semibold text-ink-soft">
          Full 18-companion edition
        </span>
      </div>

      <h3 className="relative mt-5 font-display text-[1.75rem] leading-tight font-semibold text-ink sm:text-[2rem]">
        Christmas × Demon Slayer Edition
      </h3>
      <p className="relative mt-2 max-w-lg text-[0.9rem] leading-relaxed text-ink-soft/85">
        The special winter release. Eighteen companions — five originals, six Demon Slayer
        fan-tributes and seven seasonal and guest friends — with an offline personality engine,
        offline character voices and a Winter Wonderland interface.
      </p>

      <div className="relative mt-5 flex flex-wrap gap-1.5">
        {["18 companions", "Offline personality + voices", "Winter UI", "No account"].map(
          (chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
            >
              {chip}
            </span>
          ),
        )}
      </div>

      <div className="relative mt-6">
        <p className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">
          Choose a format
        </p>
        <div
          role="group"
          aria-label="Choose download format"
          className="mt-2.5 grid gap-2 sm:grid-cols-2"
        >
          {editionAssets.map((option) => {
            const key = option.filename.includes("Portable") ? "portable" : "installer";
            const selected = assetKey === key;
            return (
              <button
                key={option.filename}
                type="button"
                aria-pressed={selected}
                onClick={() => setAssetKey(key)}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border p-3 text-left transition-[border-color,background-color] duration-[180ms] ease-out-soft",
                  selected
                    ? "border-[#f4d18a]/60 bg-[#f4d18a]/[0.1]"
                    : "border-white/10 bg-white/[0.03] hover:border-[#9fdcff]/35",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border",
                    selected ? "border-[#f4d18a] bg-[#f4d18a]" : "border-white/30",
                  )}
                >
                  {selected ? <span className="size-1.5 rounded-full bg-[#1b1408]" /> : null}
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[0.82rem] font-bold text-ink">{option.label}</span>
                    <span className="text-[0.68rem] font-semibold text-muted">
                      {formatBytes(option.bytes)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[0.7rem] leading-relaxed text-muted">
                    {option.note}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <ChristmasDownloadButton asset={asset} />

        <p className="relative mt-3 text-[0.78rem] leading-relaxed text-ink-soft/75">
          {asset.filename}
          {" · "}
          <a
            href={christmasEdition.releaseUrl}
            className="font-semibold text-[#ffe2a8] underline decoration-[#f4d18a]/30 underline-offset-4 transition-colors hover:decoration-[#f4d18a]"
            rel="noreferrer noopener"
            target="_blank"
          >
            v{christmasEdition.version} release notes
            <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
          </a>
          {" · "}
          <a
            href={christmasEdition.checksumsUrl}
            className="font-semibold text-[#ffe2a8] underline decoration-[#f4d18a]/30 underline-offset-4 transition-colors hover:decoration-[#f4d18a]"
            rel="noreferrer noopener"
            target="_blank"
          >
            SHA256SUMS.txt
            <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
          </a>
        </p>
        <p className="relative mt-1 text-[0.72rem] leading-relaxed text-muted">
          {assetKey === "installer" ? "Prefer no installer? " : "Prefer the installer? "}
          <a
            href={otherAsset.url}
            download={otherAsset.filename}
            aria-label={`Download ${otherAsset.filename} (${otherAsset.label}, ${formatBytes(otherAsset.bytes)})`}
            className="font-semibold text-ink-soft underline decoration-white/20 underline-offset-4 hover:text-[#ffe2a8]"
            rel="noreferrer noopener"
          >
            Download the {otherAsset.label} ({otherAsset.filename})
          </a>
          .
        </p>
      </div>

      <dl className="relative mt-6 grid gap-x-6 gap-y-4 border-t border-white/10 pt-5 sm:grid-cols-2">
        <MetaRow label="Selected file">
          <span className="flex items-start gap-1.5 font-mono text-[0.76rem] break-all">
            <FileArchive className="mt-0.5 size-3.5 shrink-0 text-[#f4d18a]" aria-hidden="true" />
            {asset.filename}
          </span>
        </MetaRow>
        <MetaRow label="Download size">
          <span className="font-semibold">{formatBytes(asset.bytes)}</span>
          <span className="ml-1 font-normal text-muted">
            ({asset.bytes.toLocaleString("en-US")} bytes)
          </span>
        </MetaRow>
        <MetaRow label="Released">{editionDateLabel}</MetaRow>
        <MetaRow label="Signature">{christmasEdition.codeSigned ? "Authenticode signed" : "Unsigned build"}</MetaRow>
        <div className="sm:col-span-2">
          <MetaRow label="SHA-256">
            <span className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <code className="rounded-xl border border-white/10 bg-[#081226]/80 px-3 py-2 font-mono text-[0.68rem] leading-relaxed break-all text-ink-soft">
                {asset.sha256}
              </code>
              <CopyButton value={asset.sha256} label="Copy SHA-256" />
            </span>
          </MetaRow>
          <p className="mt-1.5 text-[0.7rem] text-muted">
            Compare it after downloading with{" "}
            <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[0.68rem] text-ink-soft">
              Get-FileHash .\{asset.filename} -Algorithm SHA256
            </code>
          </p>
        </div>
      </dl>

      <div className="relative mt-6 flex items-start gap-3 rounded-2xl border border-[#f4d18a]/25 bg-[#f4d18a]/[0.06] p-4">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-[#f4d18a]" aria-hidden="true" />
        <p className="text-[0.78rem] leading-relaxed text-[#ffe7c4]">
          <strong className="font-bold">Unsigned Windows build.</strong> v{christmasEdition.version}{" "}
          is not Authenticode-signed, so Windows SmartScreen may warn about an unrecognised
          publisher. Check the filename and SHA-256 above before choosing “More info” → “Run
          anyway”.
        </p>
      </div>
    </div>
  );
}

function ClassicEditionCard() {
  return (
    <div className="night-panel-strong relative flex h-full flex-col overflow-hidden rounded-5xl p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.14),transparent_66%)] blur-2xl"
      />

      <div className="relative flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9fdcff]/30 bg-[#9fdcff]/[0.08] px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-[#cfe4ff] uppercase">
          Classic edition
        </span>
        <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[0.66rem] font-semibold text-ink-soft">
          Version {release.version}
        </span>
        <span className="hidden rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[0.66rem] font-semibold text-ink-soft sm:inline">
          {platforms.join(" · ")}
        </span>
        {isDownloadVerified ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-emerald-200 uppercase">
            <Check className="size-3" aria-hidden="true" />
            Available
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f4d18a]/30 bg-[#f4d18a]/[0.08] px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-[#ffe2a8] uppercase">
            <Clock className="size-3" aria-hidden="true" />
            Release preparation
          </span>
        )}
      </div>

      <h3 className="relative mt-5 font-display text-[1.65rem] leading-tight font-semibold text-ink">
        Classic Edition
      </h3>
      <p className="relative mt-2 max-w-md text-[0.9rem] leading-relaxed text-ink-soft/80">
        The original Desktop Buddy download, kept exactly as it was. Same release, same installer,
        same destination — for anyone who prefers the previous build or wants to re-download it.
      </p>

      <div className="relative mt-6">
        {downloadHref ? (
          <div className="flex flex-col gap-3">
            <ButtonLink
              href={downloadHref}
              download={isSelfHosted ? release.installerFilename : undefined}
              rel="noreferrer noopener"
              size="lg"
              className="group w-full justify-center gap-2.5 sm:w-auto sm:self-start"
            >
              <DownloadIcon
                className="size-[1.05rem] transition-transform duration-[180ms] ease-out-soft group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download for Windows
              <span className="hidden font-semibold text-[#1b1408]/65 sm:inline">
                · {installerSizeLabel}
              </span>
            </ButtonLink>
            <p className="text-[0.78rem] leading-relaxed text-muted">
              {release.installerFilename}
              {release.releaseUrl ? (
                <>
                  {" · "}
                  <a
                    href={release.releaseUrl}
                    className="font-semibold text-[#cfe4ff] underline decoration-[#9fdcff]/30 underline-offset-4 transition-colors hover:decoration-[#9fdcff]"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    Release notes
                    <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
                  </a>
                </>
              ) : null}
            </p>
            <p className="text-[0.75rem] leading-relaxed text-muted">
              Download not starting?{" "}
              <a
                href={downloadHref}
                className="font-semibold text-ink-soft underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#ffe2a8] hover:decoration-[#f4d18a]/50"
                rel="noreferrer noopener"
              >
                Open the installer link directly
              </a>
              , then check the SHA-256 below after it finishes.
            </p>
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#f4d18a]/30 bg-[#f4d18a]/[0.05] p-5">
            <button
              type="button"
              disabled
              className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-[#f4d18a]/30 px-6 py-3.5 text-[0.95rem] font-semibold text-[#1b1408] sm:w-auto"
            >
              <DownloadIcon className="size-[1.05rem]" aria-hidden="true" />
              {release.status === "withdrawn" ? "Download withdrawn" : "Download coming soon"}
            </button>
            <p className="mt-3 max-w-md text-[0.8rem] leading-relaxed text-[#ffe7c4]">
              {release.status === "withdrawn"
                ? `The ${release.version} build has been withdrawn while an issue is investigated. The previous instructions and checksums stay here so anyone who already downloaded it can verify what they have.`
                : `The ${release.version} build has not been published as a downloadable release yet. This page switches to a real download link only once the installer and its checksum are published together.`}
            </p>
          </div>
        )}
      </div>

      <dl className="relative mt-7 grid gap-x-6 gap-y-4 border-t border-white/10 pt-6 sm:grid-cols-2">
        <MetaRow label="Installer file">
          <span className="flex items-start gap-1.5 font-mono text-[0.76rem] break-all">
            <FileArchive className="mt-0.5 size-3.5 shrink-0 text-[#9fdcff]" aria-hidden="true" />
            {release.installerFilename}
          </span>
        </MetaRow>
        <MetaRow label="Download size">
          <span className="font-semibold">{installerSizeLabel}</span>
          <span className="ml-1 font-normal text-muted">({installerSizeExact} bytes)</span>
          {installedSizeLabel ? (
            <span className="mt-0.5 block text-[0.72rem] font-normal text-muted">
              About {installedSizeLabel} once installed
            </span>
          ) : null}
        </MetaRow>
        <MetaRow label="Released">{releaseDateLabel}</MetaRow>
        <MetaRow label="Signature">
          {release.codeSigned ? "Authenticode signed" : "Unsigned build"}
        </MetaRow>
        <div className="sm:col-span-2">
          <MetaRow label="SHA-256">
            <span className="flex flex-col gap-2 sm:flex-row sm:items-start">
              <code className="rounded-xl border border-white/10 bg-[#081226]/80 px-3 py-2 font-mono text-[0.68rem] leading-relaxed break-all text-ink-soft">
                {release.installerSha256 || checksumShort}
              </code>
              <CopyButton value={release.installerSha256} label="Copy" />
            </span>
          </MetaRow>
          <p className="mt-1.5 text-[0.7rem] text-muted">
            Compare it after downloading with Get-FileHash.
          </p>
        </div>
      </dl>

      <details className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[0.8rem] text-ink-soft">
        <summary className="cursor-pointer list-none font-semibold text-ink marker:hidden">
          Classic Edition notes (v{release.version})
          <span aria-hidden="true" className="ml-1 text-muted">
            +
          </span>
        </summary>
        <ul className="mt-4 space-y-3">
          {releaseNotes.map((note) => (
            <li key={note.title}>
              <p className="flex items-start gap-2 text-[0.82rem] font-bold text-ink">
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[#9fdcff]"
                />
                {note.title}
              </p>
              <p className="mt-1 pl-3.5 text-[0.78rem] leading-relaxed text-muted">{note.body}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export function Download() {
  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[26rem] w-[42rem] max-w-[95vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.12),transparent_70%)] blur-3xl" />
      </div>

      <div className="shell">
        <SectionHeading
          eyebrow="Download"
          title="Choose your edition."
          description="Two clear choices, both free and account-free. The new Christmas × Demon Slayer Edition brings all 18 companions and the winter update; the Classic Edition keeps the previous download exactly as it was."
          align="center"
        />

        <Stagger className="mt-12 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]" step={0.07}>
          <StaggerItem className="h-full">
            <ChristmasEditionCard />
          </StaggerItem>
          <StaggerItem className="h-full">
            <ClassicEditionCard />
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.08}>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="night-panel rounded-5xl p-6 sm:p-8">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                What you&apos;ll need
              </h3>
              <ul className="mt-5 space-y-4">
                {systemRequirements.map((item) => (
                  <li key={item.title}>
                    <p className="text-[0.86rem] font-bold text-ink">{item.title}</p>
                    <p className="mt-1 text-[0.79rem] leading-relaxed text-muted">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="night-panel flex flex-col rounded-5xl p-6 sm:p-8">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">Installing it</h3>
              <ol className="mt-5 space-y-5">
                {installSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3.5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#f4d18a]/25 bg-[#f4d18a]/[0.1] text-[0.72rem] font-bold text-[#ffe2a8]">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-[0.88rem] font-bold text-ink">{step.title}</p>
                      <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-auto pt-6 text-[0.72rem] leading-relaxed text-muted">
                Uninstalling removes the app, its shortcuts and Desktop Buddy&apos;s own startup
                entry. Your settings, tasks and imported characters in your user-data folder are
                preserved.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
