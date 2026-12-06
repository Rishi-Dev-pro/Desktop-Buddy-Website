import { useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Crosshair, Download, MoonStar, Send, Sparkles, Upload } from "lucide-react";
import { cn } from "../../lib/cn";
import { characters } from "../../data/characters";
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
          description="Everything happens in small, warm windows over your wallpaper — a chat that answers, a focus sprint, a row of buddies to choose from."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Product views"
              className="flex flex-wrap justify-center gap-1 rounded-full border border-line bg-white/80 p-1.5 shadow-soft"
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
                      selected ? "text-white" : "text-muted hover:text-ink",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="showcase-tab"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-ink"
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
          <div className="relative mt-8 overflow-hidden rounded-5xl border border-line bg-linear-to-b from-paper to-cream p-5 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(150,104,60,0.14)_0.6px,transparent_0.6px)] [background-size:18px_18px]"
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
    <div className="relative overflow-hidden rounded-3xl border border-line bg-linear-to-b from-[#fff8ee] via-[#ffeedd] to-[#ffdfc7] p-5 sm:p-7">
      <div className="flex items-start justify-between">
        <div className="rounded-2xl border border-white/80 bg-white/80 px-3 py-2 shadow-soft">
          <p className="text-[0.6rem] font-bold tracking-[0.12em] text-brand-600 uppercase">
            Next up
          </p>
          <p className="mt-0.5 text-[0.8rem] font-semibold text-ink">Stand-up at 10:30</p>
        </div>
        <div className="rounded-2xl border border-white/80 bg-white/80 px-3 py-2 text-right shadow-soft">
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
          <div className="mb-2 rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-2 shadow-soft">
            <p className="text-[0.8rem] font-medium text-ink">Want to start a focus sprint?</p>
          </div>
          <AnimatedSprite
            characterId="byte"
            frames={4}
            frameMs={260}
            playing
            alt="Byte the robot companion hovering above the taskbar"
            size={176}
            className="mx-auto h-32 w-32 drop-shadow-[0_16px_18px_rgba(120,78,40,0.18)] sm:h-40 sm:w-40"
          />
        </motion.div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl border border-white/70 bg-white/60 px-2 py-1.5">
        <div className="flex items-center gap-1.5">
          <span className="grid size-6 place-items-center rounded-md bg-brand-500/90">
            <span className="size-2.5 rounded-[3px] bg-white/90" />
          </span>
          <span className="h-6 w-14 rounded-md bg-white/80" />
          <span className="size-6 rounded-md bg-white/60" />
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
          <span className="size-1.5 rounded-full bg-[#8fce9f]" aria-hidden="true" />
          mood: happy
        </span>
      }
    >
      <div className="space-y-3 bg-[#fffaf3] p-4 sm:p-5">
        <p className="mx-auto w-fit rounded-full bg-cream px-3 py-1 text-[0.65rem] font-semibold text-muted">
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
          <p className="max-w-[80%] rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-2.5 text-[0.82rem] leading-relaxed text-ink">
            You opened fourteen tabs again. Bold strategy. Want a five-minute reset?
          </p>
        </div>
        <p className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-md bg-brand-600 px-3.5 py-2.5 text-[0.82rem] leading-relaxed font-medium text-white">
          Give me ten minutes and then hide my notifications.
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {["Start a timer", "How's your day?", "I'm busy right now"].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-line-soft bg-white px-3 py-2.5">
        <div className="flex flex-1 items-center rounded-full border border-line bg-paper px-3.5 py-2 text-[0.8rem] text-muted">
          Say something to Mochi…
        </div>
        <span className="grid size-9 place-items-center rounded-full bg-brand-600 text-white">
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
        <div className="flex flex-col items-center gap-4 bg-[#fffaf3] p-6">
          <div className="relative grid size-40 place-items-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#f0e2d2" strokeWidth="8" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#c94e12"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="327"
                strokeDashoffset="104"
              />
            </svg>
            <div className="text-center">
              <p className="font-display text-3xl font-semibold text-ink tabular-nums">18:12</p>
              <p className="mt-0.5 text-[0.65rem] font-semibold tracking-[0.12em] text-muted uppercase">
                remaining
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.75rem] font-semibold text-ink-soft">
              Pause
            </span>
            <span className="rounded-full bg-ink px-3.5 py-1.5 text-[0.75rem] font-semibold text-white">
              End session
            </span>
          </div>
        </div>
      </AppWindow>

      <div className="flex flex-col items-center justify-center rounded-3xl border border-line bg-[#eef8fb] p-6 text-center">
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
          Your buddy settles into a working animation and stays quiet until the sprint ends.
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.65rem] font-semibold text-[#17667a]">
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
      subtitle="Switch any time — your tasks, timers and nickname stay"
    >
      <div className="grid grid-cols-2 gap-3 bg-[#fffaf3] p-4 sm:grid-cols-3 sm:p-5">
        {characters.map((character, index) => (
          <div
            key={character.id}
            className={cn(
              "relative flex flex-col items-center rounded-2xl border p-3 transition-colors duration-[240ms] ease-out-soft",
              index === 0
                ? "border-brand-400 bg-white shadow-soft"
                : "border-line bg-white/70 hover:border-brand-200",
            )}
          >
            <img
              src={`/characters/${character.id}/idle/frame_001.png`}
              alt=""
              aria-hidden="true"
              width={96}
              height={96}
              className="size-20 object-contain"
            />
            <p className="mt-1 text-[0.75rem] font-semibold text-ink">{character.name}</p>
            {index === 0 ? (
              <span className="mt-1 rounded-full bg-brand-50 px-2 py-0.5 text-[0.58rem] font-bold tracking-[0.1em] text-brand-700 uppercase">
                active
              </span>
            ) : null}
          </div>
        ))}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white/40 p-3 text-center">
          <span className="grid size-9 place-items-center rounded-full bg-white text-brand-600">
            <Upload className="size-4" aria-hidden="true" />
          </span>
          <p className="mt-2 text-[0.7rem] font-semibold text-ink-soft">Import a .zip pack</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line-soft bg-white px-4 py-2.5 text-[0.68rem] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="size-3 text-brand-500" aria-hidden="true" />
          Custom packs are validated before import
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MoonStar className="size-3 text-brand-500" aria-hidden="true" />
          Stored locally
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Download className="size-3 text-brand-500" aria-hidden="true" />
          Five built in
        </span>
      </div>
    </AppWindow>
  );
}
