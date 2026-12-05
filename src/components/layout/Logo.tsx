import { cn } from "../../lib/cn";

type LogoProps = {
  className?: string;
  tone?: "light" | "dark";
  compact?: boolean;
};

export function Logo({ className, tone = "light", compact = false }: LogoProps) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <span className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-white shadow-soft">
        <img
          src="/characters/mochi/idle/frame_001.png"
          alt=""
          width={36}
          height={36}
          aria-hidden="true"
          className="size-8 translate-y-0.5 object-contain"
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
              tone === "dark" ? "text-white/50" : "text-muted",
            )}
          >
            for Windows
          </span>
        </span>
      )}
    </span>
  );
}
