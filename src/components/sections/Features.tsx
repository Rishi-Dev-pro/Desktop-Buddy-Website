import { BellRing, Crosshair, MoonStar, Upload } from "lucide-react";
import { cn } from "../../lib/cn";
import { features } from "../../data/features";
import { characters } from "../../data/characters";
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
    <section id="features" className="relative border-y border-line-soft bg-paper py-20 sm:py-24 lg:py-28">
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
                    "group flex h-full flex-col rounded-3xl border border-line p-6 transition-[transform,box-shadow,border-color] duration-[240ms] ease-out-soft hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft",
                    lead
                      ? "border-brand-100 bg-linear-to-br from-white to-brand-50/70 sm:p-7"
                      : "bg-ivory",
                  )}
                >
                  <div>
                    <span className="grid size-10 place-items-center rounded-2xl border border-brand-100 bg-brand-50 text-brand-600 transition-[background-color,border-color,color] duration-[240ms] ease-out-soft group-hover:border-brand-200 group-hover:bg-brand-100 group-hover:text-brand-700">
                      <Icon className="size-[1.15rem]" aria-hidden="true" />
                    </span>
                    <h3
                      className={cn(
                        "mt-4 leading-snug font-bold text-ink",
                        lead ? "max-w-[22rem] text-[1.22rem]" : "text-[1.05rem]",
                      )}
                    >
                      {feature.title}
                    </h3>
                    <p className="mt-2 max-w-[34rem] text-[0.875rem] leading-relaxed text-muted">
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
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-linear-to-r from-cream to-peach/60 px-4 py-3">
          <div className="flex items-end gap-2">
            {characters.slice(0, 3).map((character) => (
              <img
                key={character.id}
                src={`/characters/${character.id}/idle/frame_001.png`}
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="size-11 object-contain"
              />
            ))}
          </div>
          <div className="flex flex-1 items-center gap-2">
            <span className="h-1 flex-1 rounded-full bg-white/80" />
            <img
              src="/icons/desktop_buddy.ico"
              alt=""
              aria-hidden="true"
              className="size-4 opacity-70"
            />
            <span className="text-[0.625rem] font-semibold text-ink-soft tabular-nums">4:20 PM</span>
          </div>
        </div>
      );
    case "chat":
      return (
        <div className="space-y-2">
          <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md border border-line bg-white px-3 py-2 text-[0.75rem] text-ink-soft">
            Long day? I saved you a corner of the screen.
          </p>
          <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-brand-600 px-3 py-2 text-[0.75rem] font-medium text-white">
            You have no idea.
          </p>
        </div>
      );
    case "mood":
      return (
        <div className="flex flex-wrap gap-1.5">
          {["curious", "calm", "sleepy", "playful"].map((mood) => (
            <span
              key={mood}
              className="rounded-full border border-line bg-white px-2.5 py-1 text-[0.68rem] font-semibold text-ink-soft"
            >
              {mood}
            </span>
          ))}
        </div>
      );
    case "timers":
      return (
        <div className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-2.5">
          <div>
            <p className="text-[0.6rem] font-bold tracking-[0.14em] text-muted uppercase">Timer</p>
            <p className="font-display text-xl font-semibold text-ink tabular-nums">24:36</p>
          </div>
          <div className="relative grid size-9 place-items-center">
            <span className="absolute inset-0 rounded-full border-2 border-line" />
            <span className="absolute inset-0 rounded-full border-2 border-brand-500 border-r-transparent border-b-transparent" />
          </div>
        </div>
      );
    case "focus":
      return (
        <div className="rounded-2xl border border-line bg-white px-4 py-3">
          <div className="flex items-center justify-between text-[0.68rem] font-semibold text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Crosshair className="size-3 text-brand-600" aria-hidden="true" />
              Focus
            </span>
            <span className="tabular-nums">18 / 25 min</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
            <div className="h-full w-[72%] rounded-full bg-brand-500" />
          </div>
        </div>
      );
    case "notifications":
      return (
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_8px_18px_-16px_rgba(60,40,20,0.6)]">
          <BellRing className="size-4 shrink-0 text-brand-600" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-[0.75rem] font-semibold text-ink">Focus complete</p>
            <p className="truncate text-[0.68rem] text-muted">Your buddy is proud of you.</p>
          </div>
        </div>
      );
    case "busy":
      return (
        <div className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3">
          <span className="inline-flex items-center gap-2 text-[0.75rem] font-semibold text-ink-soft">
            <MoonStar className="size-3.5 text-brand-600" aria-hidden="true" />
            Busy until 3:30
          </span>
          <span className="flex h-5 w-9 items-center rounded-full bg-brand-600 px-0.5">
            <span className="ml-auto size-4 rounded-full bg-white" />
          </span>
        </div>
      );
    case "collection":
      return (
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-white px-3 py-2.5">
          <div className="flex items-end">
            {characters.slice(0, 4).map((character) => (
              <img
                key={character.id}
                src={`/characters/${character.id}/idle/frame_001.png`}
                alt=""
                aria-hidden="true"
                width={36}
                height={36}
                className="-mr-1 size-8 object-contain last:mr-0"
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line px-2.5 py-1 text-[0.68rem] font-semibold text-muted">
            <Upload className="size-3" aria-hidden="true" />
            .zip
          </span>
        </div>
      );
    default:
      return null;
  }
}
