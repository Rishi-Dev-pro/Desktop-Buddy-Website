import { EyeOff, KeyboardOff, SlidersHorizontal, WifiOff, X } from "lucide-react";
import { christmasEdition } from "../../config/christmasEdition";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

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
    <section
      id="privacy"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#050b18]/85 py-20 text-white sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.14),transparent_65%)] blur-3xl" />
        <div className="absolute bottom-0 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(216,76,96,0.12),transparent_65%)] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.16] [background-image:radial-gradient(rgba(190,218,255,0.4)_0.6px,transparent_0.6px)] [background-size:20px_20px]" />
      </div>

      <div className="shell relative">
        <SectionHeading
          eyebrow="Privacy"
          tone="dark"
          title={
            <>
              Your desktop.
              <br /> Your data. Nothing else.
            </>
          }
          description="A companion should feel like company, not a subscription with a microphone. Desktop Buddy was built to work without an account and without sending your day anywhere."
          className="max-w-2xl"
        />

        <Stagger className="mt-12 grid gap-4 md:grid-cols-3" step={0.06}>
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title} className="h-full">
                <div className="night-panel flex h-full flex-col rounded-3xl p-6 transition-[border-color,background-color] duration-[240ms] ease-out-soft hover:border-[#9fdcff]/30">
                  <span className="grid size-10 place-items-center rounded-2xl border border-[#9fdcff]/20 bg-[#9fdcff]/[0.07] text-[#9fdcff]">
                    <Icon className="size-[1.15rem]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[1.02rem] font-bold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-[0.875rem] leading-relaxed text-white/65">{pillar.copy}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal delay={0.08}>
          <div className="night-panel-strong mt-6 grid gap-6 rounded-4xl p-6 sm:p-8 md:grid-cols-2 md:gap-10">
            <div>
              <h3 className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.16em] text-white/55 uppercase">
                <KeyboardOff className="size-3.5 text-[#f4d18a]" aria-hidden="true" />
                Never read
              </h3>
              <ul className="mt-4 space-y-2.5">
                {neverRead.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-[0.9rem] text-white/80">
                    <X className="mt-0.5 size-4 shrink-0 text-[#ff9aa8]" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.16em] text-white/55 uppercase">
                <WifiOff className="size-3.5 text-[#f4d18a]" aria-hidden="true" />
                Kept on your own PC
              </h3>
              <ul className="mt-4 space-y-2.5">
                {keptLocally.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5 text-[0.9rem] text-white/80">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[#9fdcff]"
                    />
                    {entry}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.78rem] leading-relaxed text-white/45">
                Nothing above is a promise about future versions. This page describes how the
                shipped v{christmasEdition.version} build behaves today.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
