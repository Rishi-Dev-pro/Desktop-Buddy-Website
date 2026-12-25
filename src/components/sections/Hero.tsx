import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Download, Snowflake } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { HeroDesktop } from "../showcase/HeroDesktop";
import { characters, characterImage } from "../../data/characters";
import { christmasEdition } from "../../config/christmasEdition";
import { duration, easeOut, sequence, stagger } from "../../lib/motion";

const entrance: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.58, ease: easeOut } },
};

const headline: Variants = {
  hidden: { opacity: 0, y: 10, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(-8% -2% -8% -2%)",
    transition: { duration: duration.entrance, ease: easeOut },
  },
};

export function Hero() {
  const reduce = useReducedMotion();
  const run = reduce ? {} : { initial: "hidden" as const, animate: "show" as const };

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-4 left-1/2 h-[26rem] w-[42rem] max-w-[95vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(159,220,255,0.14),transparent_66%)] blur-2xl" />
        <div className="absolute top-36 -right-20 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(237,193,115,0.12),transparent_68%)] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-full grain opacity-25" />
      </div>

      <div className="shell grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <motion.div
          variants={sequence(stagger.loose, 0.08)}
          {...run}
          className="max-w-xl text-center lg:text-left"
        >
          <motion.div variants={entrance}>
            <a
              href="#download"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full border border-[#f4d18a]/30 bg-[#f4d18a]/[0.08] px-3.5 py-1.5 text-[0.7rem] font-semibold text-[#ffe2a8] transition-colors duration-[180ms] ease-out-soft hover:border-[#f4d18a]/55 hover:bg-[#f4d18a]/[0.13] sm:text-xs"
            >
              <Snowflake className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Christmas × Demon Slayer Edition</span>
              <span aria-hidden="true" className="hidden text-[#f4d18a]/60 sm:inline">
                ·
              </span>
              <span className="font-medium whitespace-nowrap text-[#cfe4ff]">
                v{christmasEdition.version} out now
              </span>
            </a>
          </motion.div>

          <motion.h1
            variants={headline}
            className="mt-6 text-[2.65rem] leading-[1.02] font-semibold text-ink sm:text-[3.5rem] lg:text-[4.05rem]"
          >
            A little{" "}
            <span className="gold-gradient-text relative inline-block pr-1 italic">
              company
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-[#f4d18a]/70"
              >
                <motion.path
                  d="M2 8.5C44 3.2 116 2 198 6.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: reduce ? 0 : 0.72, ease: easeOut }}
                />
              </svg>
            </span>{" "}
            for your desktop.
          </motion.h1>

          <motion.p
            variants={entrance}
            className="mt-6 text-[1.06rem] leading-relaxed text-ink-soft sm:text-[1.12rem]"
          >
            Desktop Buddy brings eighteen expressive companions, genuinely useful utilities and a
            little winter magic to your Windows desktop. It sits quietly beside your work, keeps
            you on track, and stays yours alone — offline by design.
          </motion.p>

          <motion.div
            variants={entrance}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <ButtonLink href="#download" size="lg" className="group justify-center gap-2.5">
              <Download
                className="size-[1.05rem] transition-transform duration-[180ms] ease-out-soft group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download Christmas Edition
            </ButtonLink>
            <ButtonLink
              href="#companions"
              variant="secondary"
              size="lg"
              className="group justify-center gap-2"
            >
              Explore 18 companions
              <ArrowRight
                className="size-4 transition-transform duration-[180ms] ease-out-soft group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </motion.div>

          <motion.p variants={entrance} className="mt-5 text-[0.8rem] text-muted">
            Free · No account · Offline by default · Windows 10 &amp; 11
          </motion.p>
        </motion.div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: reduce ? 0.24 : duration.entrance,
            delay: reduce ? 0 : 0.18,
            ease: easeOut,
          }}
          className="relative"
        >
          <HeroDesktop />
        </motion.div>
      </div>

      <div className="shell mt-14 lg:mt-20">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.24 : 0.5, delay: reduce ? 0 : 0.62, ease: easeOut }}
          className="flex flex-col items-center gap-5 border-y border-white/[0.08] py-7 sm:flex-row sm:justify-between"
        >
          <p className="max-w-xs text-center text-[0.82rem] leading-relaxed text-muted sm:text-left">
            Eighteen companions share one lightweight engine — the original five and thirteen new
            winter arrivals. Meet them all below.
          </p>
          <ul className="flex max-w-2xl flex-wrap items-center justify-center gap-2 sm:justify-end">
            {characters.map((character, index) => (
              <li key={character.id}>
                <a
                  href={
                    character.origin === "original" ? "#companions" : "#character-library"
                  }
                  className="group flex flex-col items-center gap-1"
                  aria-label={`${character.name} — view companions`}
                  title={character.name}
                >
                  <span className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-[transform,border-color,box-shadow] duration-[240ms] ease-out-soft group-hover:-translate-y-1 group-hover:border-[#f4d18a]/45 group-hover:shadow-[0_10px_24px_-12px_rgba(237,193,115,0.6)] sm:size-11">
                    <img
                      src={characterImage(character)}
                      alt=""
                      width={36}
                      height={36}
                      loading={index < 6 ? "eager" : "lazy"}
                      decoding="async"
                      aria-hidden="true"
                      className="size-8 object-contain sm:size-9"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <p className="mt-4 text-center text-[0.7rem] text-muted/80">
          Hover or tap a companion card to wake it up.
        </p>
      </div>
    </section>
  );
}
