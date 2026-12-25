import { BellRing, Crosshair, Volume2 } from "lucide-react";
import { cn } from "../../lib/cn";
import { features } from "../../data/features";
import { characters, characterImage } from "../../data/characters";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const spans = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
  "md:col-span-4",
];

export function Features() {
  return (
    <section
      id="features"
      className="relative border-y border-white/[0.06] bg-[#070f1f]/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="What it actually does"
          title="Small utilities, done properly."
          description="Desktop Buddy is not a dashboard. It is a companion and a handful of tools that live where you already work — each one built to be quiet until you need it."
          align="center"
        />

        <Stagger className="mt-12 grid gap-4 md:grid-cols-12" step={0.045}>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const lead = index === 0;
            return (
              <StaggerItem key={feature.id} className={cn("h-full", spans[index])}>
                <article
                  className={cn(
                    "group flex h-full flex-col rounded-3xl border p-6 transition-[transform,box-shadow,border-color] duration-[240ms] ease-out-soft hover:-translate-y-0.5 hover:shadow-lift",
                    lead
                      ? "border-[#f4d18a]/25 bg-linear-to-br from-[#12223f] to-[#0c1830]"
                      : "night-panel hover:border-[#9fdcff]/30",
                  )}
                >
                  <div>
                    <span className="grid size-10 place-items-center rounded-2xl border border-[#f4d18a]/20 bg-[#f4d18a]/[0.08] text-[#f4d18a] transition-[background-color,border-color,color] duration-[240ms] ease-out-soft group-hover:border-[#f4d18a]/45 group-hover:bg-[#f4d18a]/[0.14] group-hover:text-[#ffe2a8]">
                      <Icon className="size-[1.15rem]" aria-hidden="true" />
                    </span>
                    <h3
                      className={cn(
                        "mt-5 leading-snug font-bold text-ink",
                        lead ? "max-w-[22rem] text-[1.22rem]" : "text-[1.05rem]",
                      )}
                    >
                      {feature.title}
                    </h3>
                    <p className="mt-2 max-w-[34rem] text-[0.875rem] leading-relaxed text-ink-soft/85">
                      {feature.copy}
                    </p>
                  </div>
                  <div className="mt-auto pt-5">
                    <Vignette id={feature.id} />
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function Vignette({ id }: { id: string }) {
  switch (id) {
    case "desktop":
      return (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0a1730]/80 px-4 py-3">
          <div className="flex items-end gap-2">
            {characters.slice(0, 3).map((character) => (
              <img
                key={character.id}
                src={characterImage(character)}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                loading="lazy"
                className="size-11 object-contain"
              />
            ))}
          </div>
          <div className="flex flex-1 items-center gap-2">
            <span className="h-1 flex-1 rounded-full bg-white/10" />
            <img
              src="/icons/desktop_buddy.ico"
              alt=""
              aria-hidden="true"
              className="size-4 opacity-80"
            />
            <span className="text-[0.625rem] font-semibold text-ink-soft tabular-nums">4:20 PM</span>
          </div>
        </div>
      );
    case "chat":
      return (
        <div className="space-y-2">
          <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md border border-white/10 bg-[#0b1832] px-3 py-2 text-[0.75rem] text-ink-soft">
            Long day? I saved you a corner of the snow.
          </p>
          <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-linear-to-b from-[#f7d996] to-[#e2b25c] px-3 py-2 text-[0.75rem] font-semibold text-[#1b1408]">
            You have no idea.
          </p>
        </div>
      );
    case "voice":
      return (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0a1730]/80 px-4 py-3">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold text-ink-soft">
            <Volume2 className="size-4 text-[#f4d18a]" aria-hidden="true" />
            <span className="flex items-end gap-[3px]" aria-hidden="true">
              {[8, 14, 20, 11, 17, 9, 15].map((height, index) => (
                <span
                  key={index}
                  className="w-[3px] rounded-full bg-linear-to-t from-[#9fdcff] to-[#f4d18a]"
                  style={{ height, opacity: 0.55 + (index % 3) * 0.15 }}
                />
              ))}
            </span>
          </span>
          <div className="flex gap-1">
            {["Off", "Replies", "All"].map((mode, index) => (
              <span
                key={mode}
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.6rem] font-semibold",
                  index === 1
                    ? "bg-[#f4d18a] text-[#1b1408]"
                    : "border border-white/10 text-muted",
                )}
              >
                {mode}
              </span>
            ))}
          </div>
        </div>
      );
    case "mood":
      return (
        <div className="flex flex-wrap gap-1.5">
          {["curious", "calm", "sleepy", "playful"].map((mood) => (
            <span
              key={mood}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
            >
              {mood}
            </span>
          ))}
        </div>
      );
    case "timers":
      return (
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5">
          <div>
            <p className="text-[0.6rem] font-bold tracking-[0.14em] text-muted uppercase">Timer</p>
            <p className="font-display text-xl font-semibold text-white tabular-nums">24:36</p>
          </div>
          <div className="relative grid size-9 place-items-center">
            <span className="absolute inset-0 rounded-full border-2 border-white/10" />
            <span className="absolute inset-0 rounded-full border-2 border-[#f4d18a] border-r-transparent border-b-transparent" />
          </div>
        </div>
      );
    case "focus":
      return (
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
          <div className="flex items-center justify-between text-[0.68rem] font-semibold text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Crosshair className="size-3 text-[#f4d18a]" aria-hidden="true" />
              Focus
            </span>
            <span className="tabular-nums">18 / 25 min</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[72%] rounded-full bg-linear-to-r from-[#9fdcff] to-[#f4d18a]" />
          </div>
        </div>
      );
    case "notifications":
      return (
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 shadow-[0_8px_18px_-16px_rgba(0,0,0,0.9)]">
          <BellRing className="size-4 shrink-0 text-[#f4d18a]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-[0.75rem] font-semibold text-ink">Focus complete</p>
            <p className="truncate text-[0.68rem] text-muted">Your buddy is proud of you.</p>
          </div>
        </div>
      );
    case "collection":
      return (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
          <div className="flex items-end">
            {characters.slice(0, 6).map((character) => (
              <img
                key={character.id}
                src={characterImage(character)}
                alt=""
                aria-hidden="true"
                width={36}
                height={36}
                loading="lazy"
                className="-mr-1 size-8 object-contain last:mr-0"
              />
            ))}
            <span className="ml-2 text-[0.62rem] font-bold text-[#f4d18a]">+12</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-2.5 py-1 text-[0.65rem] font-semibold text-ink-soft">
            18 built in
          </span>
        </div>
      );
    default:
      return null;
  }
}
