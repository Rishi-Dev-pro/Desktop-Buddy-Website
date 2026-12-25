import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";
import { Reveal } from "../../ui/Reveal";

type SceneShellProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  copy: string;
  caption: string;
  flip?: boolean;
  children: ReactNode;
};

/** Shared editorial frame for the three animated Demon Slayer interludes. */
export function SceneShell({
  id,
  index,
  eyebrow,
  title,
  copy,
  caption,
  flip = false,
  children,
}: SceneShellProps) {
  return (
    <section id={id} className="relative overflow-hidden py-14 sm:py-18 lg:py-24">
      <div className="shell grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
        <Reveal className={cn("min-w-0", flip && "lg:order-2")}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-[1.85rem] leading-[1.08] font-semibold text-ink sm:text-[2.35rem]">
            {title}
          </h2>
          <p className="mt-4 max-w-md text-[0.96rem] leading-relaxed text-ink-soft">{copy}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#9fdcff]/15 bg-white/[0.04] px-3 py-1.5 text-[0.7rem] font-semibold text-muted">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#f4d18a]" />
            Winter tale {index}
          </p>
          <p className="mt-3 max-w-sm text-[0.74rem] leading-relaxed text-muted">{caption}</p>
        </Reveal>

        <Reveal delay={0.08} className={cn("min-w-0", flip && "lg:order-1")}>
          <div className="relative rounded-4xl border border-[#9fdcff]/15 bg-[#081226]/80 p-2.5 shadow-[0_30px_70px_-34px_rgba(0,0,0,0.9)]">
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-[#9fdcff]/35 to-transparent" />
            <div className="scene-stage relative aspect-[16/10] overflow-hidden rounded-[1.55rem] border border-white/[0.06] bg-[#071026] sm:aspect-[16/9]">
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
