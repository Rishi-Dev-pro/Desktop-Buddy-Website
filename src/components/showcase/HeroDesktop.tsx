import { motion, useReducedMotion } from "framer-motion";
import { Crosshair } from "lucide-react";
import { AnimatedSprite } from "../ui/AnimatedSprite";

/** A composed desktop scene built from the app's own artwork and layout ideas. */
export function HeroDesktop() {
  const reduce = useReducedMotion();

  const float = reduce
    ? {}
    : {
        animate: { y: [0, -9, 0] },
        transition: { duration: 6.5, repeat: Infinity, ease: "easeInOut" as const },
      };

  return (
    <div className="relative mx-auto w-full max-w-[35rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3.5rem] bg-linear-to-br from-brand-200/50 via-cream to-blush opacity-80 blur-3xl"
      />

      <div className="relative rounded-[2.4rem] border border-[#3a332c]/40 bg-[#2b2621] p-2 shadow-window sm:p-2.5">
        <div className="relative overflow-hidden rounded-[1.9rem] bg-linear-to-b from-[#fff7ec] via-[#ffeede] to-[#ffe0c9]">
          {/* wallpaper detail */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-16 -right-10 size-56 rounded-full bg-white/50 blur-2xl" />
            <div className="absolute top-24 -left-12 size-44 rounded-full bg-brand-200/50 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(150,104,60,0.18)_0.6px,transparent_0.6px)] [background-size:16px_16px]" />
          </div>

          <div className="relative flex aspect-[4/3.4] flex-col justify-between p-4 sm:p-6">
            {/* focus widget */}
            <motion.div
              {...float}
              className="w-[10.5rem] rounded-2xl border border-white/80 bg-white/85 p-3 shadow-soft backdrop-blur-sm"
            >
              <div className="flex items-center gap-1.5 text-[0.625rem] font-bold tracking-[0.12em] text-brand-600 uppercase">
                <Crosshair className="size-3" aria-hidden="true" />
                Focus session
              </div>
              <div className="mt-1.5 flex items-baseline gap-1">
                <span className="font-display text-2xl font-semibold text-ink tabular-nums">24:36</span>
                <span className="text-[0.625rem] font-medium text-muted">left</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full w-[58%] rounded-full bg-brand-500" />
              </div>
            </motion.div>

            {/* companion + speech */}
            <div className="relative mt-auto flex items-end justify-end pb-1">
              <motion.div
                initial={reduce ? undefined : { opacity: 0, scale: 0.9, y: 14 }}
                animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative -mr-1 flex flex-col items-end sm:mr-2"
              >
                <div className="relative mb-1 mr-6 max-w-[11.5rem] rounded-2xl rounded-br-md border border-line bg-white px-3.5 py-2.5 shadow-soft">
                  <p className="text-[0.8rem] leading-snug font-medium text-ink">
                    Hi! I&apos;m Mochi. I&apos;ll keep you company.
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 right-6 size-3 rotate-45 border-r border-b border-line bg-white"
                  />
                </div>

                <motion.div {...(reduce ? {} : float)}>
                  <AnimatedSprite
                    characterId="mochi"
                    frames={4}
                    frameMs={240}
                    playing
                    alt="Mochi, a small cream-coloured cat companion, drawn in soft pastel colours"
                    size={188}
                    className="h-36 w-36 drop-shadow-[0_14px_18px_rgba(120,78,40,0.18)] sm:h-44 sm:w-44"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* taskbar */}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/70 bg-white/60 px-2 py-1.5 backdrop-blur-sm">
              <div className="flex items-center gap-1.5">
                <span className="grid size-6 place-items-center rounded-md bg-brand-500/90">
                  <span className="size-2.5 rounded-[3px] bg-white/90" />
                </span>
                <span className="hidden h-6 w-16 rounded-md bg-white/80 sm:block" />
                <span className="size-6 rounded-md bg-white/60" />
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="/icons/desktop_buddy.ico"
                  alt=""
                  aria-hidden="true"
                  className="size-4 opacity-80"
                />
                <span className="text-[0.625rem] font-semibold text-ink-soft tabular-nums">
                  9:41 AM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
