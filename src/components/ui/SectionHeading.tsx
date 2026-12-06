import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Stagger, StaggerItem } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  return (
    <Stagger
      step={0.07}
      className={cn(align === "center" && "mx-auto max-w-2xl text-center", className)}
    >
      <StaggerItem variant="fade">
        <p
          className={cn(
            "eyebrow",
            align === "center" && "mx-auto",
            tone === "dark" && "text-brand-300",
          )}
        >
          {eyebrow}
        </p>
      </StaggerItem>
      <StaggerItem variant="mask">
        <h2
          className={cn(
            "mt-3 text-[2rem] leading-[1.08] font-semibold sm:text-[2.6rem] lg:text-[3.1rem]",
            tone === "dark" ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
      </StaggerItem>
      {description ? (
        <StaggerItem>
          <p
            className={cn(
              "mt-5 max-w-xl text-[1.02rem] leading-relaxed",
              align === "center" && "mx-auto",
              tone === "dark" ? "text-white/70" : "text-muted",
            )}
          >
            {description}
          </p>
        </StaggerItem>
      ) : null}
    </Stagger>
  );
}
