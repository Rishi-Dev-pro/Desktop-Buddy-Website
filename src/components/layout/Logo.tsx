import { cn } from "../../lib/cn";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
  compact?: boolean;
};

export function Logo({ className, tone = "light", compact = false }: LogoProps) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-[#9fdcff]/25 bg-[#101d3a] shadow-[0_0_0_3px_rgba(159,220,255,0.05)]">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(159,220,255,0.28),transparent_62%)]"
        />
        <img
          src="/characters/mochi/idle/frame_001.png"
          alt=""
          width={36}
          height={36}
          aria-hidden="true"
          className="relative size-8 translate-y-0.5 object-contain"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.05rem] font-semibold tracking-tight whitespace-nowrap",
              tone === "dark" ? "text-white" : "text-ink",
            )}
          >
            Desktop Buddy
          </span>
          <span
            className={cn(
              "mt-1 text-[0.625rem] font-semibold tracking-[0.16em] whitespace-nowrap uppercase",
              tone === "dark" ? "text-white/50" : "text-[#f4d18a]/80",
            )}
          >
            Winter Edition
          </span>
        </span>
      )}
    </span>
  );
}
