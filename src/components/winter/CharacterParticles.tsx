import { useMemo, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import type { MotionParticle } from "../../data/motionProfiles";

type CharacterParticlesProps = {
  type: MotionParticle;
  count?: number;
  active: boolean;
};

type ParticleSeed = {
  left: number;
  bottom: number;
  dx: number;
  dy: number;
  delay: number;
  duration: number;
  scale: number;
  rotate: number;
  opacity: number;
};

const COLORS: Record<MotionParticle, string[]> = {
  sparkle: ["#ffe4a8", "#f4d18a", "#bfe9ff"],
  snow: ["#ffffff", "#d9eeff", "#b9dcff"],
  bubbles: ["rgba(160,225,255,0.85)", "rgba(200,240,255,0.7)", "rgba(130,200,255,0.75)"],
  wisps: ["rgba(185,178,239,0.7)", "rgba(160,190,255,0.55)", "rgba(210,205,255,0.6)"],
  hearts: ["#ffb3c7", "#ff93b2", "#ffc9d6"],
  butterflies: ["#c5a6ff", "#9be4ff", "#e4c8ff"],
  petals: ["#ffb3cc", "#ffd0dd", "#9ed9a8"],
  pixels: ["#8ff0e0", "#6fd8c8", "#bfefff"],
  confetti: ["#ff8fa8", "#ffe3a1", "#9fe4ff", "#b5f0c0"],
  starlight: ["#fff2c8", "#ffe0a0", "#e8f3ff"],
  bells: ["#f2cc85", "#d84c60", "#bfe9ff"],
  ripples: ["rgba(150,205,255,0.8)", "rgba(190,230,255,0.65)", "rgba(120,180,255,0.7)"],
};

function shape(type: MotionParticle, color: string, size: number) {
  switch (type) {
    case "hearts":
      return (
        <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true">
          <path
            d="M6 10.6C3.1 8.6 1 6.8 1 4.4A2.6 2.6 0 0 1 5.7 2.9L6 3.3l.3-.4A2.6 2.6 0 0 1 11 4.4c0 2.4-2.1 4.2-5 6.2Z"
            fill={color}
          />
        </svg>
      );
    case "butterflies":
      return (
        <svg viewBox="0 0 14 14" width={size * 1.15} height={size * 1.15} aria-hidden="true">
          <path d="M7 7C4 2.4.6 2.6 1.4 6c.5 2 3.2 2.4 5.6 1Z" fill={color} opacity="0.85" />
          <path d="M7 7c3-4.6 6.4-4.4 5.6-1-.5 2-3.2 2.4-5.6 1Z" fill={color} opacity="0.85" />
          <path d="M7 7c-2.8 4.2-5.8 4-5 .8.4-1.8 2.8-2.2 5-.8Z" fill={color} opacity="0.55" />
          <path d="M7 7c2.8 4.2 5.8 4 5 .8-.4-1.8-2.8-2.2-5-.8Z" fill={color} opacity="0.55" />
          <path d="M7 4.6v5.2" stroke="#fff" strokeWidth="0.7" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case "petals":
      return (
        <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true">
          <path d="M6 1c3 2.4 4.5 5 3.4 7.6C8.5 10.7 6.9 11 6 11s-2.5-.3-3.4-2.4C1.5 6 3 3.4 6 1Z" fill={color} />
        </svg>
      );
    case "pixels":
      return <span style={{ width: size, height: size, background: color, display: "block", borderRadius: 1 }} />;
    case "confetti":
      return (
        <span
          style={{
            width: size * 1.4,
            height: size * 0.55,
            background: color,
            display: "block",
            borderRadius: 2,
          }}
        />
      );
    case "bubbles":
    case "ripples":
      return (
        <span
          style={{
            width: size,
            height: size,
            border: `1.5px solid ${color}`,
            borderRadius: "999px",
            display: "block",
            background: type === "bubbles" ? "rgba(190,235,255,0.12)" : "transparent",
          }}
        />
      );
    case "wisps":
      return (
        <span
          style={{
            width: size * 1.6,
            height: size,
            background: color,
            display: "block",
            borderRadius: "999px",
            filter: "blur(3px)",
          }}
        />
      );
    case "bells":
      return (
        <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true">
          <path d="M6 1.4a3.4 3.4 0 0 0-3.4 3.4c0 2.4-1 3.4-1.2 4.2h9.2c-.2-.8-1.2-1.8-1.2-4.2A3.4 3.4 0 0 0 6 1.4Z" fill={color} />
          <circle cx="6" cy="10.2" r="1.1" fill={color} />
        </svg>
      );
    case "snow":
      return (
        <span
          style={{
            width: size,
            height: size,
            background: color,
            display: "block",
            borderRadius: "999px",
            filter: "blur(0.3px)",
          }}
        />
      );
    case "starlight":
      return (
        <svg viewBox="0 0 16 16" width={size * 1.3} height={size * 1.3} aria-hidden="true">
          <path d="M8 0.6l1.7 5.7L15.4 8l-5.7 1.7L8 15.4l-1.7-5.7L.6 8l5.7-1.7Z" fill={color} />
        </svg>
      );
    case "sparkle":
    default:
      return (
        <svg viewBox="0 0 16 16" width={size * 1.2} height={size * 1.2} aria-hidden="true">
          <path d="M8 1l1.4 5.6L15 8l-5.6 1.4L8 15l-1.4-5.6L1 8l5.6-1.4Z" fill={color} />
        </svg>
      );
  }
}

/**
 * Small purposeful particles around one hovered companion. Each character
 * profile picks a different motif (butterflies for Shinobu, petals for
 * Mitsuri and Nezuko, pixels for Byte and Steve, bells for Holly, and so on).
 */
export function CharacterParticles({ type, count = 5, active }: CharacterParticlesProps) {
  const reduce = useReducedMotion();

  const seeds = useMemo<ParticleSeed[]>(() => {
    const base = type.length * 17 + count * 7;
    return Array.from({ length: count }, (_, index) => {
      const n = index + 1;
      const seed = (n * 37 + base) % 97;
      const seed2 = (n * 53 + base * 3) % 89;
      return {
        left: 8 + ((seed * 3) % 82),
        bottom: 10 + ((seed2 * 2) % 30),
        dx: (index % 2 === 0 ? -1 : 1) * (10 + ((seed + n * 5) % 26)),
        dy: -(38 + ((seed2 + n * 7) % 44)),
        delay: (index * 0.19) % 1.1,
        duration: 1.5 + ((seed % 9) * 0.12),
        scale: 0.7 + ((seed2 % 7) * 0.08),
        rotate: (seed * 5) % 70 - 35,
        opacity: 0.65 + ((seed % 4) * 0.08),
      };
    });
  }, [count, type]);

  if (reduce || !active) return null;

  const colors = COLORS[type];

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
      {seeds.map((seed, index) => {
        const color = colors[index % colors.length];
        const size = 7 + (index % 4) * 2;
        const style = {
          left: `${seed.left}%`,
          bottom: `${seed.bottom}%`,
          "--p-x": `${seed.dx}px`,
          "--p-y": `${seed.dy}px`,
          "--p-delay": `${seed.delay}s`,
          "--p-dur": `${seed.duration}s`,
          "--p-scale": seed.scale,
          "--p-rot": `${seed.rotate}deg`,
          "--p-opacity": seed.opacity,
        } as CSSProperties;
        return (
          <span key={index} className="particle absolute block" style={style}>
            {shape(type, color, size)}
          </span>
        );
      })}
    </span>
  );
}
