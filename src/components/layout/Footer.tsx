import { ExternalLink, Github, Play, Snowflake } from "lucide-react";
import { release } from "../../config/release";
import { christmasEdition } from "../../config/christmasEdition";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Companions", href: "#companions" },
      { label: "Edition", href: "#edition" },
      { label: "Winter tales", href: "#scene-tanjiro" },
      { label: "Features", href: "#features" },
      { label: "Showcase", href: "#showcase" },
      { label: "Download", href: "#download" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Credits & disclaimer", href: "#credits" },
      { label: "Meet the developer", href: "#developer" },
    ],
  },
];

const linkClass =
  "relative w-fit text-sm text-muted transition-colors duration-[180ms] ease-out-soft hover:text-[#f4d18a] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[220ms] after:ease-out-soft hover:after:scale-x-100";

type FooterProps = {
  introEnabled: boolean;
  onToggleIntro: (enabled: boolean) => void;
  onReplayIntro: () => void;
};

export function Footer({ introEnabled, onToggleIntro, onReplayIntro }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#9fdcff]/10 bg-[#060d1c]/85">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#f4d18a]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[42rem] max-w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.12),transparent_68%)] blur-3xl"
      />

      <div className="shell relative py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.45fr_1fr_1fr] lg:gap-14">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Expressive little companions, useful utilities and a bit of winter personality for
              your Windows desktop. Local-first, offline by design.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#f4d18a]/25 bg-[#f4d18a]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#ffe2a8]">
              <Snowflake className="size-3.5" aria-hidden="true" />
              v{christmasEdition.version} · Christmas × Demon Slayer Edition
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                role="switch"
                aria-checked={introEnabled}
                onClick={() => onToggleIntro(!introEnabled)}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors duration-[180ms] hover:border-[#9fdcff]/35 hover:text-white"
              >
                <span
                  aria-hidden="true"
                  className={
                    introEnabled
                      ? "relative h-4 w-7 rounded-full bg-[#f4d18a] transition-colors"
                      : "relative h-4 w-7 rounded-full bg-white/15 transition-colors"
                  }
                >
                  <span
                    className={
                      introEnabled
                        ? "absolute top-0.5 left-[0.9rem] size-3 rounded-full bg-[#1b1408] transition-all"
                        : "absolute top-0.5 left-0.5 size-3 rounded-full bg-white/70 transition-all"
                    }
                  />
                </span>
                Opening intro {introEnabled ? "on" : "off"}
              </button>
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors duration-[180ms] hover:border-[#f4d18a]/45 hover:text-white"
              >
                <Play className="size-3" aria-hidden="true" />
                Replay intro
              </button>
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-xs font-bold tracking-[0.16em] text-[#f4d18a] uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={`flex ${linkClass}`}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/[0.08] pt-6 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={release.repositoryUrl ?? christmasEdition.repositoryUrl}
              className="inline-flex items-center gap-1.5 transition-colors duration-[180ms] hover:text-[#f4d18a]"
              rel="noreferrer noopener"
              target="_blank"
            >
              <Github className="size-3.5" aria-hidden="true" />
              GitHub repository
            </a>
            <a
              href={christmasEdition.releaseUrl}
              className="inline-flex items-center gap-1.5 transition-colors duration-[180ms] hover:text-[#f4d18a]"
              rel="noreferrer noopener"
              target="_blank"
            >
              <ExternalLink className="size-3.5" aria-hidden="true" />
              {christmasEdition.releaseTag} release
            </a>
            <a
              href="#credits"
              className="inline-flex items-center gap-1.5 transition-colors duration-[180ms] hover:text-[#f4d18a]"
            >
              Credits & disclaimer
            </a>
            <span>
              Classic download: v{release.version}
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Desktop Buddy. An independent fan-made project — not
              affiliated with the Demon Slayer rights holders, Mojang or Microsoft.
            </p>
            <p className="shrink-0 text-muted/80">Made for Windows desktops.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
