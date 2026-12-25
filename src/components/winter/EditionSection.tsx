import { ArrowRight, ExternalLink, Snowflake } from "lucide-react";
import { christmasEdition, editionHighlights } from "../../config/christmasEdition";
import { ButtonLink } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { RigCharacter } from "./RigCharacter";

const STAGE_SNOW = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 41 + 13) % 94}%`,
  delay: `${((index * 19) % 50) / 10}s`,
  duration: `${5 + ((index * 11) % 30) / 10}s`,
  size: 2 + (index % 3) * 0.9,
  opacity: 0.35 + (index % 4) * 0.1,
  drift: -12 - (index % 4) * 8,
}));

function WinterTrioStage() {
  return (
    <div className="relative h-[19rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,#081226_0%,#102348_58%,#1b3462_100%)] sm:h-[23rem]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-[10%] right-[10%] size-12 rounded-full bg-[radial-gradient(circle_at_36%_32%,#ffffff,#e9f2ff_48%,#bcd3f4_80%)] shadow-[0_0_30px_10px_rgba(185,216,255,0.28)]" />
        <div className="absolute inset-0 opacity-30 grain" />
        <svg
          viewBox="0 0 600 190"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[50%] w-full"
          aria-hidden="true"
        >
          <path
            d="M0 100 C90 78 160 102 250 86 C340 72 420 100 510 82 C550 74 580 84 600 78 L600 190 L0 190 Z"
            fill="#0a1832"
          />
          <path
            d="M0 114 C90 92 160 116 250 100 C340 86 420 114 510 96 C550 88 580 98 600 92 L600 126 C560 132 510 118 460 126 C380 140 310 118 240 132 C160 146 90 126 0 140 Z"
            fill="#dcebff"
            opacity="0.24"
          />
          <path
            d="M0 150 C130 134 240 160 370 144 C460 132 540 148 600 140 L600 190 L0 190 Z"
            fill="#071226"
            opacity="0.8"
          />
        </svg>
        {STAGE_SNOW.map((flake, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="scene-snowfall absolute top-0 rounded-full bg-white"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              ["--snow-dur" as string]: flake.duration,
              ["--snow-delay" as string]: flake.delay,
              ["--snow-x" as string]: `${flake.drift}px`,
              ["--snow-y" as string]: "360px",
              ["--snow-opacity" as string]: flake.opacity,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[radial-gradient(ellipse_at_center,rgba(244,209,138,0.16),transparent_70%)]" />

      <div className="absolute bottom-[7%] left-[3%] z-[1] w-[32%] max-w-[170px]">
        <div
          className="card-float"
          style={{
            ["--float-y" as string]: "3px",
            ["--float-r" as string]: "0.4deg",
            ["--idle-duration" as string]: "4.4s",
          }}
        >
          <RigCharacter
            characterId="snowman"
            alt="Snowball, the cheerful Christmas snowman companion"
            expression="happy"
            className="drop-shadow-[0_16px_22px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>

      <div className="absolute bottom-[4%] left-[29%] z-10 w-[43%] max-w-[230px]">
        <div
          className="card-float"
          style={{
            ["--float-y" as string]: "4.5px",
            ["--float-r" as string]: "1.2deg",
            ["--idle-duration" as string]: "3.8s",
          }}
        >
          <RigCharacter
            characterId="nezuko"
            alt="Nezuko, the playful bamboo-muzzle companion from Demon Slayer"
            expression="playful"
            className="drop-shadow-[0_20px_26px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>

      <div className="absolute right-[2%] bottom-[7%] z-[1] w-[33%] max-w-[175px]">
        <div
          className="card-float"
          style={{
            ["--float-y" as string]: "5px",
            ["--float-r" as string]: "0.8deg",
            ["--idle-duration" as string]: "6.2s",
          }}
        >
          <RigCharacter
            characterId="shinobu"
            alt="Shinobu, the composed butterfly swordswoman companion from Demon Slayer"
            expression="happy"
            className="drop-shadow-[0_16px_22px_rgba(0,0,0,0.45)]"
          />
        </div>
      </div>

      <span className="absolute top-3 left-3 z-20 rounded-full border border-white/10 bg-[#081226]/70 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.12em] text-[#cfe4ff]/80 uppercase">
        Snowball · Nezuko · Shinobu
      </span>
    </div>
  );
}

/**
 * Christmas × Demon Slayer Edition announcement: an editorial feature panel
 * plus a four-chapter timeline. Every claim below is documented in the
 * shipped v2.0.0 changelog.
 */
export function EditionSection() {
  return (
    <section id="edition" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-5xl border border-[#f4d18a]/20 bg-linear-to-br from-[#1a2444] via-[#0f1c38] to-[#0a142b] p-7 shadow-[0_36px_90px_-46px_rgba(0,0,0,0.95)] sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.14),transparent_66%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 bottom-0 size-[22rem] rounded-full bg-[radial-gradient(circle,rgba(216,76,96,0.12),transparent_66%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25 grain"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#f4d18a]/35 bg-[#f4d18a]/[0.09] px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-[#ffe2a8] uppercase">
                  <Snowflake className="size-3.5" aria-hidden="true" />
                  Christmas × Demon Slayer Edition
                </span>

                <h2 className="mt-5 font-display text-[2rem] leading-[1.05] font-semibold text-ink sm:text-[2.6rem]">
                  A whole winter world,
                  <br />
                  <span className="gold-gradient-text italic">under one roof.</span>
                </h2>

                <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft/85">
                  Version {christmasEdition.version} is the biggest Desktop Buddy update yet. The
                  companion collection more than triples, the personality engine moves fully offline
                  with its own bundled runtime, and every companion gains an offline voice.
                </p>

                <dl className="mt-7 grid max-w-md grid-cols-3 gap-4">
                  {[
                    { value: "18", label: "companions in the library" },
                    { value: "13", label: "new layered 2.5D rigs" },
                    { value: "100%", label: "offline by design" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <dt className="font-display text-[1.7rem] leading-none font-semibold text-[#ffe2a8]">
                        {stat.value}
                      </dt>
                      <dd className="mt-1.5 text-[0.68rem] leading-snug text-muted">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                  <ButtonLink href="#download" size="lg" className="group justify-center gap-2">
                    Download v{christmasEdition.version}
                    <ArrowRight
                      className="size-4 transition-transform duration-[180ms] ease-out-soft group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ButtonLink>
                  <a
                    href={christmasEdition.releaseUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-[0.82rem] font-semibold text-ink-soft transition-colors hover:border-[#9fdcff]/35 hover:text-white"
                  >
                    Read the release notes
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <WinterTrioStage />
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.32fr_0.68fr] lg:gap-12">
          <Reveal>
            <p className="eyebrow">Edition notes</p>
            <h3 className="mt-3 text-[1.7rem] leading-tight font-semibold text-ink sm:text-[2rem]">
              Everything new in {christmasEdition.version}.
            </h3>
            <p className="mt-3 max-w-sm text-[0.9rem] leading-relaxed text-muted">
              Four chapters of the winter update — the roster, the personality engine, the voice
              system and the new interface. Everything listed here is shipped; nothing is a
              roadmap promise.
            </p>
            <p className="mt-4 max-w-sm text-[0.78rem] leading-relaxed text-muted/80">
              Full technical notes live in the release&apos;s CHANGELOG.md and
              THIRD_PARTY_NOTICES.md.
            </p>
          </Reveal>

          <ol className="border-t border-white/[0.08]">
            {editionHighlights.map((item, index) => (
              <li
                key={item.era}
                className="grid gap-3 border-b border-white/[0.08] py-7 sm:grid-cols-[auto_1fr] sm:gap-6"
              >
                <span className="font-display text-[1.6rem] leading-none text-[#f4d18a]/55 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[0.66rem] font-bold tracking-[0.16em] text-[#9fdcff] uppercase">
                    {item.era}
                  </p>
                  <h4 className="mt-1.5 font-display text-[1.3rem] leading-snug font-semibold text-ink">
                    {item.title}
                  </h4>
                  <p className="mt-2 max-w-2xl text-[0.88rem] leading-relaxed text-ink-soft/80">
                    {item.body}
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] font-semibold text-ink-soft"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
