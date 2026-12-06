import { useState, type ReactNode } from "react";
import {
  Check,
  Clock,
  Copy,
  Download as DownloadIcon,
  ExternalLink,
  FileArchive,
  ShieldAlert,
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
import { ButtonLink } from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">{label}</dt>
      <dd className="mt-1 text-[0.85rem] leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

export function Download() {
  const [copied, setCopied] = useState(false);

  const copyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(release.installerSha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="download" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,180,0.55),transparent_70%)] blur-3xl" />
      </div>

      <div className="shell">
        <SectionHeading
          eyebrow="Download"
          title="Bring one home."
          description="One installer, no account, no bundled extras. Install it for your user, pick a companion, and get back to your day."
          align="center"
        />

        <Stagger className="mt-12 grid gap-5 lg:grid-cols-[1.32fr_1fr]" step={0.07}>
          <StaggerItem className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-5xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-[0.68rem] font-bold tracking-[0.12em] text-brand-700 uppercase">
                  Version {release.version}
                </span>
                <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] font-semibold text-muted">
                  {platforms.join(" · ")}
                </span>
                {isDownloadVerified ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-[0.68rem] font-bold tracking-[0.12em] text-green-700 uppercase">
                    <Check className="size-3" aria-hidden="true" />
                    Available
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[0.68rem] font-bold tracking-[0.12em] text-brand-700 uppercase">
                    <Clock className="size-3" aria-hidden="true" />
                    Release preparation
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-[1.7rem] leading-tight font-semibold text-ink">
                Desktop Buddy for Windows
              </h3>
              <p className="mt-2 max-w-md text-[0.9rem] leading-relaxed text-muted">
                Installs for the current user only — no administrator rights required. Your
                documents and other applications are left untouched.
              </p>

              <div className="mt-6">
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
                      <span className="hidden font-normal text-white/75 sm:inline">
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
                            className="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 transition-colors hover:decoration-brand-500"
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
                        className="font-semibold text-ink-soft underline decoration-line underline-offset-4 transition-colors hover:text-brand-700 hover:decoration-brand-300"
                        rel="noreferrer noopener"
                      >
                        Open the installer link directly
                      </a>
                      , then check the SHA-256 below after it finishes.
                    </p>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-5">
                    <button
                      type="button"
                      disabled
                      className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-brand-600/40 px-6 py-3.5 text-[0.95rem] font-semibold text-white sm:w-auto"
                    >
                      <DownloadIcon className="size-[1.05rem]" aria-hidden="true" />
                      {release.status === "withdrawn" ? "Download withdrawn" : "Download coming soon"}
                    </button>
                    <p className="mt-3 max-w-md text-[0.8rem] leading-relaxed text-brand-700">
                      {release.status === "withdrawn"
                        ? `The ${release.version} build has been withdrawn while an issue is investigated. The previous instructions and checksums stay here so anyone who already downloaded it can verify what they have.`
                        : `The ${release.version} build has not been published as a downloadable release yet. This page switches to a real download link only once the installer and its checksum are published together.`}
                    </p>
                  </div>
                )}
              </div>

              <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-line-soft pt-6 sm:grid-cols-2">
                <MetaRow label="Installer file">
                  <span className="flex items-start gap-1.5 font-mono text-[0.78rem] break-all">
                    <FileArchive
                      className="mt-0.5 size-3.5 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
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
                      <code className="rounded-xl bg-paper px-3 py-2 font-mono text-[0.7rem] leading-relaxed break-all text-ink-soft">
                        {release.installerSha256 || checksumShort}
                      </code>
                      <button
                        type="button"
                        onClick={copyChecksum}
                        disabled={!release.installerSha256}
                        className={cn(
                          "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[0.72rem] font-semibold transition-[background-color,border-color,color,transform] duration-[180ms] ease-out-soft active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
                          copied
                            ? "border-green-200 bg-green-50 text-green-700"
                            : "border-line bg-white text-ink-soft hover:border-brand-200 hover:text-brand-700",
                        )}
                      >
                        {copied ? (
                          <Check className="size-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="size-3.5" aria-hidden="true" />
                        )}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    </span>
                  </MetaRow>
                  <p className="mt-1.5 text-[0.7rem] text-muted" aria-live="polite">
                    {copied
                      ? "Checksum copied to the clipboard."
                      : "Compare it after downloading with Get-FileHash."}
                  </p>
                </div>
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
                <p className="text-[0.78rem] leading-relaxed text-amber-900">
                  <strong className="font-bold">
                    {release.codeSigned ? "Signed installer." : "Unsigned installer."}
                  </strong>{" "}
                  {release.codeSigned
                    ? "This build carries a code-signing certificate, so Windows will not warn about the publisher."
                    : `${release.version} is not Authenticode-signed. Windows SmartScreen may warn about an unrecognised publisher — check the filename and checksum above before choosing “Run anyway”.`}
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="h-full">
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-5xl border border-line bg-paper p-6 sm:p-8">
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

              <div className="flex flex-1 flex-col rounded-5xl border border-line bg-white p-6 sm:p-8">
                <h3 className="font-display text-[1.35rem] font-semibold text-ink">Installing it</h3>
                <ol className="mt-5 space-y-5">
                  {installSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-3.5">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream text-[0.72rem] font-bold text-brand-700">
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
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.1}>
          <div className="mt-5 rounded-5xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                What&apos;s in {release.version}
              </h3>
              <span className="text-[0.72rem] font-semibold text-muted">
                {release.releaseDate ? releaseDateLabel : "First public release"}
              </span>
            </div>
            <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {releaseNotes.map((note) => (
                <li key={note.title}>
                  <p className="flex items-start gap-2 text-[0.88rem] font-bold text-ink">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand-500"
                    />
                    {note.title}
                  </p>
                  <p className="mt-1.5 pl-3.5 text-[0.8rem] leading-relaxed text-muted">
                    {note.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
