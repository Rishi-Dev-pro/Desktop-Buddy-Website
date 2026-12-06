import { useState } from "react";
import { Check, Copy, Download as DownloadIcon, FileArchive, ShieldAlert, Clock } from "lucide-react";
import { cn } from "../../lib/cn";
import {
  installSteps,
  installerSizeLabel,
  isDownloadVerified,
  release,
  releaseNotes,
} from "../../config/release";
import { ButtonLink } from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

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

        <Stagger className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_1fr]" step={0.07}>
          <StaggerItem className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-5xl border border-line bg-white p-6 shadow-soft sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-[0.68rem] font-bold tracking-[0.12em] text-brand-700 uppercase">
                  Version {release.version}
                </span>
                <span className="rounded-full border border-line px-3 py-1 text-[0.68rem] font-semibold text-muted">
                  {release.platforms.join(" · ")}
                </span>
                {!isDownloadVerified && (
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
                {isDownloadVerified && release.downloadUrl ? (
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <ButtonLink href={release.downloadUrl} size="lg" className="gap-2.5">
                      <DownloadIcon className="size-[1.05rem]" aria-hidden="true" />
                      Download {installerSizeLabel}
                    </ButtonLink>
                    <a
                      href={release.releaseUrl ?? "#download"}
                      className="text-center text-[0.78rem] font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-brand-700"
                      rel="noreferrer noopener"
                      target="_blank"
                    >
                      Release notes on GitHub
                    </a>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/60 p-5">
                    <button
                      type="button"
                      disabled
                      className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full bg-brand-600/40 px-6 py-3.5 text-[0.95rem] font-semibold text-white sm:w-auto"
                    >
                      <DownloadIcon className="size-[1.05rem]" aria-hidden="true" />
                      Download coming soon
                    </button>
                    <p className="mt-3 max-w-md text-[0.8rem] leading-relaxed text-brand-700">
                      The {release.version} build is compiled and validated, but it has not been
                      published to a GitHub Release yet. This page will switch to a real download
                      link only once that release exists and its file size and checksum have been
                      verified.
                    </p>
                  </div>
                )}
              </div>

              <dl className="mt-7 grid gap-x-6 gap-y-4 border-t border-line-soft pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">
                    Installer file
                  </dt>
                  <dd className="mt-1 flex items-start gap-1.5 font-mono text-[0.78rem] break-all text-ink">
                    <FileArchive className="mt-0.5 size-3.5 shrink-0 text-brand-500" aria-hidden="true" />
                    {release.installerFilename}
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">
                    Size
                  </dt>
                  <dd className="mt-1 text-[0.85rem] font-semibold text-ink">
                    {installerSizeLabel}
                    <span className="ml-1 font-normal text-muted">
                      ({release.installerBytes.toLocaleString("en-US")} bytes)
                    </span>
                  </dd>
                  <p className="mt-1 text-[0.7rem] text-muted">About 108 MB installed</p>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[0.65rem] font-bold tracking-[0.14em] text-muted uppercase">
                    SHA-256
                  </dt>
                  <dd className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-start">
                    <code className="rounded-xl bg-paper px-3 py-2 font-mono text-[0.7rem] leading-relaxed break-all text-ink-soft">
                      {release.installerSha256}
                    </code>
                    <button
                      type="button"
                      onClick={copyChecksum}
                      className={cn(
                        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[0.72rem] font-semibold transition-[background-color,border-color,color,transform] duration-[180ms] ease-out-soft active:scale-[0.98]",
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
                  </dd>
                  <p className="mt-1.5 text-[0.7rem] text-muted" aria-live="polite">
                    {copied ? "Checksum copied to the clipboard." : "Verify the file after downloading."}
                  </p>
                </div>
              </dl>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-600" aria-hidden="true" />
                <p className="text-[0.78rem] leading-relaxed text-amber-900">
                  <strong className="font-bold">Unsigned installer.</strong> {release.version} is
                  not Authenticode-signed. Windows SmartScreen may warn about an unrecognised
                  publisher — check the filename and checksum above before choosing “Run anyway”.
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="h-full">
            <div className="flex h-full flex-col rounded-5xl border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">Installing it</h3>
              <ol className="mt-5 space-y-5">
                {installSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3.5">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-[0.72rem] font-bold text-brand-700 shadow-soft">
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
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.1}>
          <div className="mt-5 rounded-5xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-[1.35rem] font-semibold text-ink">
                What&apos;s in {release.version}
              </h3>
              <span className="text-[0.72rem] font-semibold text-muted">
                {release.releaseDate ?? "First public release"}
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
