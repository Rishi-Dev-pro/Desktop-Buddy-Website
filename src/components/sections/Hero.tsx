import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { ButtonLink } from "../ui/Button";
import { HeroDesktop } from "../showcase/HeroDesktop";
import { characters } from "../../data/characters";
import { release } from "../../config/release";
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
    <section id="top" className="relative overflow-hidden pt-28 pb-10 sm:pt-32 lg:pt-40 lg:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,180,0.75),transparent_65%)] blur-2xl" />
        <div className="absolute top-40 -right-24 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,231,211,0.9),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-full grain opacity-40" />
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
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full border border-brand-200/80 bg-brand-50 px-3.5 py-1.5 text-[0.7rem] font-semibold text-brand-700 transition-colors duration-[180ms] ease-out-soft hover:border-brand-300 hover:bg-brand-100 sm:text-xs"
            >
              <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Version {release.version} for Windows</span>
              <span aria-hidden="true" className="hidden text-brand-300 sm:inline">
                ·
              </span>
              <span className="font-medium whitespace-nowrap text-brand-600">
                {release.status === "available" ? "Out now" : "Release in preparation"}
              </span>
            </a>
          </motion.div>

          <motion.h1
            variants={headline}
            className="mt-6 text-[2.65rem] leading-[1.02] font-semibold text-ink sm:text-[3.5rem] lg:text-[4.05rem]"
          >
            A little{" "}
            <span className="relative inline-block pr-1 text-brand-600 italic">
              company
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-1.5 left-0 h-2.5 w-full text-brand-300"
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
            Desktop Buddy brings expressive little companions, genuinely useful utilities and a
            bit of personality to your Windows desktop. It sits quietly beside your work, keeps
            you on track, and it stays yours alone.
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
              Download for Windows
            </ButtonLink>
            <ButtonLink
              href="#companions"
              variant="secondary"
              size="lg"
              className="group justify-center gap-2"
            >
              Explore companions
              <ArrowRight
                className="size-4 transition-transform duration-[180ms] ease-out-soft group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
          </motion.div>

          <motion.p variants={entrance} className="mt-5 text-[0.8rem] text-muted">
            Free · No account · Offline by default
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

      <div className="shell mt-16 lg:mt-20">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.24 : 0.5, delay: reduce ? 0 : 0.62, ease: easeOut }}
          className="flex flex-col items-center gap-5 border-y border-line-soft py-7 sm:flex-row sm:justify-between"
        >
          <p className="text-center text-[0.8rem] leading-relaxed text-muted sm:text-left">
            Five built-in companions share one lightweight engine.
            <span className="hidden sm:inline"> Meet them all below.</span>
          </p>
          <ul className="flex items-center gap-3 sm:gap-4">
            {characters.map((character) => (
              <li key={character.id}>
                <a
                  href="#companions"
                  className="group flex flex-col items-center gap-1"
                  aria-label={`${character.name} — view companions`}
                >
                  <span className="grid size-12 place-items-center rounded-full border border-line bg-white transition-[transform,border-color,box-shadow] duration-[240ms] ease-out-soft group-hover:-translate-y-1 group-hover:border-brand-200 group-hover:shadow-soft">
                    <img
                      src={`/characters/${character.id}/idle/frame_001.png`}
                      alt=""
                      width={44}
                      height={44}
                      aria-hidden="true"
                      className="size-10 object-contain"
                    />
                  </span>
                  <span className="text-[0.625rem] font-semibold text-muted transition-colors duration-[180ms] ease-out-soft group-hover:text-ink">
                    {character.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
