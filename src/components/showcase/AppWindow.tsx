import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

type AppWindowProps = {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** A quiet winter application window frame used by the showcase views. */
export function AppWindow({ title, subtitle, children, className }: AppWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-white/10 bg-[#0c1830] shadow-window",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.07] bg-white/[0.035] px-4 py-3">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-ink">{title}</p>
          {subtitle ? <div className="mt-0.5 text-[0.68rem] text-muted">{subtitle}</div> : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#b74a55]" />
          <span className="size-2.5 rounded-full bg-[#e7bd77]" />
          <span className="size-2.5 rounded-full bg-[#6fbf98]" />
        </div>
      </div>
      {children}
    </div>
  );
}
