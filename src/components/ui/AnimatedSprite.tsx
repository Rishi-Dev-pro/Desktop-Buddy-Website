import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../../lib/cn";
import { spriteFrame } from "../../data/characters";

type AnimatedSpriteProps = {
  characterId: string;
  frames: number;
  frameMs: number;
  playing: boolean;
  alt: string;
  className?: string;
  /** Rendered size in CSS pixels; the source art is 256×256. */
  size?: number;
};

/**
 * Plays the application's real idle animation frames at the same cadence the
 * app uses. Frames are preloaded so switching never flashes an empty image.
 */
export function AnimatedSprite({
  characterId,
  frames,
  frameMs,
  playing,
  alt,
  className,
  size = 256,
}: AnimatedSpriteProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const active = playing && !reduce && frames > 1;

  useEffect(() => {
    if (!active) {
      setIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % frames);
    }, frameMs);

    return () => window.clearInterval(timer);
  }, [active, frameMs, frames]);

  useEffect(() => {
    for (let i = 1; i < frames; i += 1) {
      const image = new Image();
      image.src = spriteFrame(characterId, i);
    }
  }, [characterId, frames]);

  return (
    <img
      src={spriteFrame(characterId, index)}
      alt={alt}
      width={size}
      height={size}
      decoding="async"
      draggable={false}
      className={cn("select-none object-contain", className)}
    />
  );
}
