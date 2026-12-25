import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import rigData from "../../data/characterRigs.json";
import { cn } from "../../lib/cn";
import { useInView } from "../../lib/useInView";

type RigPart = {
  image: string | null;
  variants: Record<string, string>;
  defaultVariant: string | null;
  z: number;
  parent: string;
  pivot: [number, number];
  spritePivot: [number, number];
  width: number;
  height: number;
  slot: string | null;
};

type RigDefinition = {
  preview: string;
  logicalWidth: number;
  logicalHeight: number;
  parts: Record<string, RigPart>;
};

const rigs = rigData as unknown as Record<string, RigDefinition>;

const PART_CLASS: Record<string, string> = {
  body: "rig-part-body",
  head: "rig-part-head",
  arm_rest_left: "rig-part-arm-left",
  arm_rest_right: "rig-part-arm-right",
  ground_shadow: "rig-part-shadow",
  back_accessory: "rig-part-back-accessory",
  hair_back: "rig-part-hair-back",
  halo: "rig-part-halo",
};

export type RigPose = "idle" | "run" | "sit";

type RigCharacterProps = {
  characterId: string;
  alt: string;
  expression?: string;
  active?: boolean;
  expressions?: string[];
  expressionMs?: number;
  pose?: RigPose;
  breathSeconds?: number;
  className?: string;
  /** Force immediate mount (used by above-the-fold scenes). */
  eager?: boolean;
  /** Extra class on the animated rig wrapper (scene flourishes). */
  innerClassName?: string;
  style?: CSSProperties;
};

/**
 * Web-compatible 2.5D rig renderer.
 *
 * The desktop app stores each companion as layered 512×512 PNG parts with
 * parent-child pivots. This component paints those same layers in SVG in the
 * manifest's z-order, applies pivot-accurate CSS transforms (blink, breathing,
 * running limbs, hair secondary motion) and swaps the face expression layer.
 * No desktop code is imported — only the exported artwork and rig geometry.
 */
export function RigCharacter({
  characterId,
  alt,
  expression,
  active = false,
  expressions = ["happy"],
  expressionMs = 900,
  pose = "idle",
  breathSeconds = 3.6,
  className,
  eager = false,
  innerClassName,
  style,
}: RigCharacterProps) {
  const rig = rigs[characterId];
  const reduce = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: "380px 0px" });
  const [blinking, setBlinking] = useState(false);
  const [emoteIndex, setEmoteIndex] = useState(0);
  const mounted = eager || inView;

  // Natural blink while idle. Paused while an emote or fixed expression is active.
  useEffect(() => {
    if (reduce || active || expression) return;
    let blinkTimer = 0;
    let openTimer = 0;
    let cancelled = false;

    const schedule = () => {
      blinkTimer = window.setTimeout(
        () => {
          if (cancelled) return;
          setBlinking(true);
          openTimer = window.setTimeout(() => {
            setBlinking(false);
            schedule();
          }, 130);
        },
        3600 + Math.random() * 3200,
      );
    };
    schedule();

    return () => {
      cancelled = true;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(openTimer);
      setBlinking(false);
    };
  }, [active, expression, reduce]);

  useEffect(() => {
    if (!active || expressions.length === 0) {
      setEmoteIndex(0);
      return;
    }
    setEmoteIndex(0);
    if (expressions.length === 1) return;
    const timer = window.setInterval(() => {
      setEmoteIndex((index) => (index + 1) % expressions.length);
    }, expressionMs);
    return () => window.clearInterval(timer);
  }, [active, expressionMs, expressions]);

  const visibleExpression = expression
    ? expression
    : active && expressions.length > 0
      ? expressions[emoteIndex % expressions.length]
      : blinking
        ? "blink"
        : "neutral";

  const tree = useMemo(() => {
    if (!rig) return null;
    const parts = rig.parts;
    const children = new Map<string, string[]>();
    const roots: string[] = [];
    for (const key of Object.keys(parts)) {
      const parent = parts[key].parent;
      if (parent in parts) {
        const list = children.get(parent) ?? [];
        list.push(key);
        children.set(parent, list);
      } else {
        roots.push(key);
      }
    }
    for (const list of children.values()) list.sort((a, b) => parts[a].z - parts[b].z);
    roots.sort((a, b) => parts[a].z - parts[b].z);
    return { children, roots };
  }, [rig]);

  if (!rig || !tree) {
    return (
      <div ref={ref} className={cn("relative aspect-square w-full", className)} style={style}>
        <img
          src={`/characters/${characterId}/preview.png`}
          alt={alt}
          loading="lazy"
          draggable={false}
          className="size-full object-contain"
        />
      </div>
    );
  }

  const { children, roots } = tree;
  const parts = rig.parts;

  const renderPart = (key: string): React.ReactNode => {
    const part = parts[key];
    const kids = children.get(key) ?? [];
    const before = kids.filter((child) => parts[child].z < part.z);
    const after = kids.filter((child) => parts[child].z >= part.z);

    let href = part.image;
    const variantKeys = Object.keys(part.variants);
    if (variantKeys.length > 0) {
      const wanted = key === "face_expr" ? visibleExpression : part.defaultVariant;
      href =
        (wanted ? part.variants[wanted] : undefined) ??
        (part.defaultVariant ? part.variants[part.defaultVariant] : undefined) ??
        Object.values(part.variants)[0] ??
        part.image;
    }

    const x = part.pivot[0] - part.spritePivot[0];
    const y = part.pivot[1] - part.spritePivot[1];

    return (
      <g
        key={key}
        data-part={key}
        className={PART_CLASS[key]}
        style={{
          transformOrigin: `${part.pivot[0]}px ${part.pivot[1]}px`,
          transformBox: "view-box",
        }}
      >
        {before.map(renderPart)}
        {href ? (
          <image
            href={href}
            x={x}
            y={y}
            width={part.width}
            height={part.height}
            preserveAspectRatio="none"
          />
        ) : null}
        {after.map(renderPart)}
      </g>
    );
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label={alt}
      className={cn("relative aspect-square w-full", className)}
      style={style}
    >
      {mounted ? (
        <div className={cn("size-full", innerClassName)}>
          <svg
            viewBox={`0 0 ${rig.logicalWidth} ${rig.logicalHeight}`}
            className="rig-svg"
            data-pose={pose}
            aria-hidden="true"
            style={{ ["--rig-breath" as string]: `${breathSeconds}s` }}
          >
            {roots.map(renderPart)}
          </svg>
        </div>
      ) : null}
    </div>
  );
}
