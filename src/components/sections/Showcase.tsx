import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Crosshair, Download, MoonStar, Send, Sparkles, Upload } from "lucide-react";
import { cn } from "../../lib/cn";
import { characters, characterImage } from "../../data/characters";
import { AnimatedSprite } from "../ui/AnimatedSprite";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { AppWindow } from "../showcase/AppWindow";
import { duration, easeOut } from "../../lib/motion";

const tabs = [
  { id: "desktop", label: "On your desktop" },
  { id: "chat", label: "Chat" },
  { id: "focus", label: "Focus" },
  { id: "collection", label: "Collection" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function Showcase() {
  const [active, setActive] = useState<TabId>("desktop");
  const reduce = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % tabs.length
        : (index - 1 + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="showcase" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="A closer look"
          title={
            <>
              It looks like a companion.
              <br className="hidden sm:block" /> It feels like one too.
            </>
          }
          description="Everything happens in small, warm windows over your wallpaper — a chat that answers, a focus sprint, a whole library of eighteen buddies to choose from."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Product views"
              className="flex flex-wrap justify-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 shadow-soft backdrop-blur-sm"
            >
              {tabs.map((tab, index) => {
                const selected = active === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(tab.id)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={cn(
                      "group relative rounded-full px-4 py-2 text-[0.82rem] font-semibold transition-colors duration-[180ms] ease-out-soft",
                      selected ? "text-[#1b1408]" : "text-muted hover:text-white",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="showcase-tab"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-linear-to-b from-[#f7d996] to-[#e2b25c]"
                        transition={reduce ? { duration: 0 } : { duration: duration.ui, ease: easeOut }}
                      />
                    )}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="night-panel-strong relative mt-8 overflow-hidden rounded-5xl p-5 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(rgba(160,200,255,0.3)_0.6px,transparent_0.6px)] [background-size:18px_18px]"
            />
            <motion.div
              key={active}
              role="tabpanel"
              id={`panel-${active}`}
              aria-labelledby={`tab-${active}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0.2 : duration.panel,
                ease: easeOut,
              }}
              className="relative mx-auto max-w-3xl"
            >
              {active === "desktop" ? <DesktopView /> : null}
              {active === "chat" ? <ChatView /> : null}
              {active === "focus" ? <FocusView /> : null}
              {active === "collection" ? <CollectionView /> : null}
            </motion.div>
          </div>
        </Reveal>

        <p className="mx-auto mt-5 max-w-xl text-center text-[0.72rem] leading-relaxed text-muted">
          These views are composed from Desktop Buddy&apos;s own character artwork and interface
          structure. They are illustrations, not screenshots of a different product.
        </p>
      </div>
    </section>
  );
}

function DesktopView() {
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-b from-[#0a1730] via-[#102348] to-[#1b3462] p-5 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-8 size-36 rounded-full bg-[radial-gradient(circle_at_38%_34%,#f7fbff,#c9def8_58%,#8fb0da)] opacity-80 shadow-[0_0_40px_12px_rgba(185,216,255,0.25)]"
      />
      <div className="relative flex items-start justify-between">
        <div className="rounded-2xl border border-white/10 bg-[#0d1b38]/90 px-3 py-2 shadow-soft">
          <p className="text-[0.6rem] font-bold tracking-[0.12em] text-[#f4d18a] uppercase">
            Next up
          </p>
          <p className="mt-0.5 text-[0.8rem] font-semibold text-ink">Stand-up at 10:30</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0d1b38]/90 px-3 py-2 text-right shadow-soft">
          <p className="text-[0.6rem] font-bold tracking-[0.12em] text-muted uppercase">Mood</p>
          <p className="mt-0.5 text-[0.8rem] font-semibold text-ink">curious</p>
        </div>
      </div>

      <div className="relative mt-6 flex min-h-[15rem] items-end justify-center">
        <motion.div
          animate={reduce ? undefined : { y: [0, -5, 0] }}
          transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div className="mb-2 rounded-2xl rounded-bl-md border border-white/10 bg-[#0e1c3a] px-3.5 py-2 shadow-soft">
            <p className="text-[0.8rem] font-medium text-ink">Want to start a focus sprint?</p>
          </div>
          <AnimatedSprite
            characterId="byte"
            frames={4}
            frameMs={260}
            playing
            alt="Byte the robot companion hovering above the taskbar"
            size={176}
            className="mx-auto h-32 w-32 drop-shadow-[0_16px_18px_rgba(0,0,0,0.45)] sm:h-40 sm:w-40"
          />
        </motion.div>
      </div>

      <div className="relative mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-[#0b1730]/75 px-2 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="grid size-6 place-items-center rounded-md bg-linear-to-b from-[#f7d996] to-[#e2b25c]">
            <span className="size-2.5 rounded-[3px] bg-[#1b1408]/80" />
          </span>
          <span className="h-6 w-14 rounded-md bg-white/10" />
          <span className="size-6 rounded-md bg-white/[0.06]" />
        </div>
        <div className="flex items-center gap-2">
          <img src="/icons/desktop_buddy.ico" alt="" aria-hidden="true" className="size-4 opacity-80" />
          <span className="text-[0.625rem] font-semibold text-ink-soft tabular-nums">9:41 AM</span>
        </div>
      </div>
    </div>
  );
}

function ChatView() {
  return (
    <AppWindow
      title="Chat with Mochi"
      subtitle={
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#6fbf98]" aria-hidden="true" />
          mood: happy · offline
        </span>
      }
    >
      <div className="space-y-3 bg-[#091428] p-4 sm:p-5">
        <p className="mx-auto w-fit rounded-full bg-white/[0.05] px-3 py-1 text-[0.65rem] font-semibold text-muted">
          Today
        </p>
        <div className="flex items-end gap-2">
          <img
            src="/characters/mochi/idle/frame_001.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="size-8 shrink-0 object-contain"
          />
          <p className="max-w-[80%] rounded-2xl rounded-bl-md border border-white/10 bg-[#0e1c3a] px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-ink">
            You opened fourteen tabs again. Bold strategy. Want a five-minute reset?
          </p>
        </div>
        <p className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-md bg-linear-to-b from-[#f7d996] to-[#e2b25c] px-3.5 py-2.5 text-[0.82rem] leading-relaxed font-semibold text-[#1b1408]">
          Give me ten minutes and then hide my notifications.
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {["Start a timer", "How's your day?", "I'm busy right now"].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-white/[0.07] bg-[#0c1830] px-3 py-2.5">
        <div className="flex flex-1 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[0.8rem] text-muted">
          Say something to Mochi…
        </div>
        <span className="grid size-9 place-items-center rounded-full bg-linear-to-b from-[#f7d996] to-[#e2b25c] text-[#1b1408]">
          <Send className="size-4" aria-hidden="true" />
        </span>
      </div>
    </AppWindow>
  );
}

function FocusView() {
  return (
    <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr]">
      <AppWindow title="Focus session" subtitle="Quiet notifications are on">
        <div className="flex flex-col items-center gap-4 bg-[#091428] p-6">
          <div className="relative grid size-40 place-items-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#f2c66f"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="327"
                strokeDashoffset="104"
              />
            </svg>
            <div className="text-center">
              <p className="font-display text-3xl font-semibold text-white tabular-nums">18:12</p>
              <p className="mt-0.5 text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">
                remaining
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-[0.75rem] font-semibold text-ink-soft">
              Pause
            </span>
            <span className="rounded-full bg-linear-to-b from-[#f7d996] to-[#e2b25c] px-3.5 py-1.5 text-[0.75rem] font-semibold text-[#1b1408]">
              End session
            </span>
          </div>
        </div>
      </AppWindow>

      <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-linear-to-b from-[#12263f] to-[#0d1a34] p-6 text-center">
        <AnimatedSprite
          characterId="byte"
          frames={4}
          frameMs={260}
          playing
          alt="Byte, a small round robot with glowing blue eyes, in its working state"
          size={160}
          className="h-32 w-32"
        />
        <p className="mt-3 text-[0.8rem] font-semibold text-ink">Byte is on it.</p>
        <p className="mt-1 text-[0.72rem] leading-relaxed text-muted">
          Your buddy settles into a working state and stays quiet until the sprint ends.
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-2.5 py-1 text-[0.65rem] font-semibold text-[#a6e7f5]">
          <Crosshair className="size-3" aria-hidden="true" />
          focus mode
        </span>
      </div>
    </div>
  );
}

function CollectionView() {
  return (
    <AppWindow
      title="Choose your buddy"
      subtitle="All 18 companions — switch any time; your tasks, timers and nickname stay"
    >
      <div className="grid grid-cols-3 gap-2.5 bg-[#091428] p-4 sm:grid-cols-6 sm:gap-3 sm:p-5">
        {characters.map((character, index) => (
          <div
            key={character.id}
            className={cn(
              "relative flex flex-col items-center rounded-2xl border p-2 transition-colors duration-[240ms] ease-out-soft sm:p-2.5",
              index === 0
                ? "border-[#f4d18a]/60 bg-white/[0.07] shadow-soft"
                : "border-white/10 bg-white/[0.03] hover:border-[#9fdcff]/30",
            )}
          >
            <img
              src={characterImage(character)}
              alt=""
              aria-hidden="true"
              width={96}
              height={96}
              loading="lazy"
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
            <p className="mt-1 max-w-full truncate text-[0.66rem] font-semibold text-ink">
              {character.name}
            </p>
            {index === 0 ? (
              <span className="mt-1 rounded-full bg-[#f4d18a]/15 px-1.5 py-0.5 text-[0.5rem] font-bold tracking-[0.08em] text-[#ffe2a8] uppercase">
                active
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] bg-[#0c1830] px-4 py-2.5 text-[0.68rem] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="size-3 text-[#f4d18a]" aria-hidden="true" />
          Custom packs are validated before import
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MoonStar className="size-3 text-[#9fdcff]" aria-hidden="true" />
          Stored locally
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Download className="size-3 text-[#f4d18a]" aria-hidden="true" />
          18 built in
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Upload className="size-3 text-[#9fdcff]" aria-hidden="true" />
          .zip import
        </span>
      </div>
    </AppWindow>
  );
}
