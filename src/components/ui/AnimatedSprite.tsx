import { memo, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { spriteFrame } from "../../data/characters";
import { cn } from "../../lib/cn";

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
 *
 * Memoised: waking one companion must not re-render every other sprite on the
 * page while its frame index ticks.
 */
export const AnimatedSprite = memo(function AnimatedSprite({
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
    if (frames <= 1) return;
    for (let offset = 1; offset < frames; offset += 1) {
      const image = new Image();
      image.src = spriteFrame(characterId, offset);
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
});
