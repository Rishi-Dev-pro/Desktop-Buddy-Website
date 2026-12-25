import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Crosshair, Snowflake } from "lucide-react";
import { AnimatedSprite } from "../ui/AnimatedSprite";

const spriteFrames = [
  "/characters/mochi/idle/frame_001.png",
  "/characters/mochi/idle/frame_002.png",
  "/characters/mochi/idle/frame_003.png",
  "/characters/mochi/idle/frame_004.png",
];

/** A composed winter desktop scene built from the app's own artwork. */
export function HeroDesktop() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);

  // The scene idles on its own, once the artwork has actually decoded — no
  // drifting empty space on a cold load.
  useEffect(() => {
    let cancelled = false;
    const images = spriteFrames.map((src) => {
      const image = new Image();
      image.src = src;
      return image;
    });
    void Promise.all(
      images.map(
        (image) =>
          new Promise<void>((resolve) => {
            if (image.complete) resolve();
            else image.onload = () => resolve();
          }),
      ),
    ).then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const drift = reduce || !ready ? {} : { y: [0, -6, 0] };
  const driftTransition = { duration: 8, repeat: Infinity, ease: "easeInOut" as const };
  const spriteDrift = reduce || !ready ? {} : { y: [0, -4, 0] };
  const spriteTransition = { duration: 6, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div className="relative mx-auto w-full max-w-[35rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[3.5rem] bg-[radial-gradient(ellipse_at_center,rgba(159,220,255,0.22),rgba(237,193,115,0.1)_46%,transparent_72%)] blur-3xl"
      />

      <div className="relative rounded-[2.4rem] border border-[#9fdcff]/15 bg-[#080f20] p-2 shadow-window sm:p-2.5">
        {/* depth: a hairline highlight along the top edge of the frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-1 h-px bg-white/15"
        />
        <div className="relative overflow-hidden rounded-[1.9rem] bg-[linear-gradient(180deg,#0a1730_0%,#102348_55%,#1b3462_100%)]">
          {/* winter wallpaper detail */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-14 -right-8 size-44 rounded-full bg-[radial-gradient(circle_at_38%_34%,#f7fbff,#c9def8_58%,#8fb0da_100%)] opacity-90 shadow-[0_0_46px_14px_rgba(185,216,255,0.28)]" />
            <div className="absolute top-20 -left-12 size-44 rounded-full bg-[rgba(159,220,255,0.16)] blur-3xl" />
            <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(226,240,255,0.5)_0.6px,transparent_0.6px)] [background-size:18px_18px]" />
            <svg
              viewBox="0 0 560 180"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-0 h-[46%] w-full"
            >
              <path
                d="M0 96 C80 68 150 92 230 78 C320 62 400 92 480 74 C520 66 544 76 560 70 L560 180 L0 180 Z"
                fill="#0b1a35"
              />
              <path
                d="M0 104 C80 78 150 100 230 86 C320 72 400 100 480 82 C520 74 544 84 560 78 L560 112 C520 118 480 106 430 114 C350 126 290 106 220 118 C140 130 80 112 0 124 Z"
                fill="#dcebff"
                opacity="0.24"
              />
              <path
                d="M0 136 C120 122 220 144 340 130 C430 120 500 134 560 126 L560 180 L0 180 Z"
                fill="#071226"
                opacity="0.75"
              />
            </svg>
          </div>

          <div className="relative flex aspect-[4/3.4] flex-col justify-between p-4 sm:p-6">
            {/* focus widget */}
            <div className="flex items-start justify-between gap-3">
              <motion.div
                animate={drift}
                transition={driftTransition}
                className="w-[10.5rem] rounded-2xl border border-white/12 bg-[#0d1b38]/90 p-3 shadow-soft"
              >
                <div className="flex items-center gap-1.5 text-[0.625rem] font-bold tracking-[0.12em] text-[#f4d18a] uppercase">
                  <Crosshair className="size-3" aria-hidden="true" />
                  Focus session
                </div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="font-display text-2xl font-semibold text-white tabular-nums">
                    24:36
                  </span>
                  <span className="text-[0.625rem] font-medium text-muted">left</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-[58%] rounded-full bg-linear-to-r from-[#9fdcff] to-[#f4d18a]" />
                </div>
              </motion.div>

              <span className="hidden items-center gap-1.5 rounded-full border border-[#9fdcff]/20 bg-[#0d1b38]/80 px-2.5 py-1 text-[0.6rem] font-semibold text-[#cfe4ff] sm:inline-flex">
                <Snowflake className="size-3 text-[#9fdcff]" aria-hidden="true" />
                Winter mode
              </span>
            </div>

            {/* companion + speech */}
            <div className="relative mt-auto flex items-end justify-end pb-1">
              <img
                src="/characters/snowman/preview.png"
                alt=""
                aria-hidden="true"
                width={96}
                height={96}
                loading="lazy"
                className="pointer-events-none absolute bottom-1 left-2 h-20 w-20 object-contain opacity-90 drop-shadow-[0_10px_14px_rgba(0,0,0,0.4)] sm:h-24 sm:w-24"
              />
              <div className="relative -mr-1 flex flex-col items-end sm:mr-2">
                <motion.div
                  initial={reduce ? undefined : { opacity: 0, y: 6 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  transition={{ delay: 0.95, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="relative mb-1 mr-6 max-w-[11.5rem] rounded-2xl rounded-br-md border border-white/12 bg-[#0e1c3a]/95 px-3.5 py-2.5 shadow-soft"
                >
                  <p className="text-[0.8rem] leading-snug font-medium text-ink">
                    Hi! I&apos;m Mochi. There&apos;s snow outside — shall we focus?
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 right-6 size-3 rotate-45 border-r border-b border-white/12 bg-[#0e1c3a]"
                  />
                </motion.div>

                <motion.div animate={spriteDrift} transition={spriteTransition}>
                  <AnimatedSprite
                    characterId="mochi"
                    frames={4}
                    frameMs={240}
                    playing={ready}
                    alt="Mochi, a small cream-coloured cat companion, drawn in soft pastel colours"
                    size={188}
                    className="h-36 w-36 drop-shadow-[0_14px_18px_rgba(0,0,0,0.4)] sm:h-44 sm:w-44"
                  />
                </motion.div>
              </div>
            </div>

            {/* taskbar */}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-[#0b1730]/75 px-2 py-1.5">
              <div className="flex items-center gap-1.5">
                <span className="grid size-6 place-items-center rounded-md bg-linear-to-b from-[#f7d996] to-[#e2b25c]">
                  <span className="size-2.5 rounded-[3px] bg-[#1b1408]/80" />
                </span>
                <span className="hidden h-6 w-16 rounded-md bg-white/10 sm:block" />
                <span className="size-6 rounded-md bg-white/[0.06]" />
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
