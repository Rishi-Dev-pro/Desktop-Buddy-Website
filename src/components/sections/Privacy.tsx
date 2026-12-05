import { EyeOff, KeyboardOff, SlidersHorizontal, WifiOff, X } from "lucide-react";
import { Reveal } from "../ui/Reveal";

const pillars = [
  {
    icon: WifiOff,
    title: "Offline by design",
    copy: "No account, no sync service, no telemetry pipeline. Your settings, tasks, conversation history and imported characters live in your own Windows user-data folder.",
  },
  {
    icon: EyeOff,
    title: "Awareness, not surveillance",
    copy: "Away-sleep reads the Windows idle timer — how long since your last input, nothing more. The typing mirror inspects keyboard input headers only: no key codes, no characters, no window titles.",
  },
  {
    icon: SlidersHorizontal,
    title: "Every switch is yours",
    copy: "Turn off activity polling, the typing mirror or proactive check-ins whenever you like. Cap local conversation memory at 1–90 days, or clear it in one go.",
  },
];

const neverRead = [
  "Keystrokes or key codes",
  "The text you type",
  "Screenshots or clipboard",
  "Browser history or window titles",
  "Mouse coordinates",
  "Cloud telemetry",
];

const keptLocally = [
  "Settings and preferences",
  "Tasks and running timers",
  "Conversation history you choose to keep",
  "Imported character packs and backups",
];

export function Privacy() {
  return (
    <section id="privacy" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(242,107,33,0.28),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-0 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(185,178,239,0.18),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.35)_0.6px,transparent_0.6px)] [background-size:20px_20px]" />
      </div>

      <div className="shell relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-brand-300">Privacy</p>
            <h2 className="mt-3 text-[2rem] leading-[1.08] font-semibold text-white sm:text-[2.6rem] lg:text-[3.1rem]">
              Your desktop.
              <br />
              Your data. Nothing else.
            </h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-white/70">
              A companion should feel like company, not a subscription with a microphone. Desktop
              Buddy was built to work without an account and without sending your day anywhere.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-brand-400/40 hover:bg-white/[0.07]">
                  <span className="grid size-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-brand-300">
                    <Icon className="size-[1.15rem]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[1.02rem] font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-white/65">{pillar.copy}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-6 rounded-4xl border border-white/10 bg-[#2b2621]/70 p-6 sm:p-8 md:grid-cols-2 md:gap-10">
            <div>
              <h3 className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.16em] text-white/50 uppercase">
                <KeyboardOff className="size-3.5" aria-hidden="true" />
                Never read
              </h3>
              <ul className="mt-4 space-y-2.5">
                {neverRead.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-[0.9rem] text-white/75">
                    <X className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.16em] text-white/50 uppercase">
                <WifiOff className="size-3.5" aria-hidden="true" />
                Kept on your own PC
              </h3>
              <ul className="mt-4 space-y-2.5">
                {keptLocally.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-[0.9rem] text-white/75">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-brand-400"
                    />
                    {entry}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.78rem] leading-relaxed text-white/45">
                Nothing above is a promise about future versions. This page describes how the
                shipped {`0.1.0`} build behaves today.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
