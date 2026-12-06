import type { Transition, Variants } from "framer-motion";

/**
 * One motion language for the whole site.
 *
 * Everything that moves uses a value from this file so timing stays coherent:
 * press < hover < interface < panel < reveal. Movement is limited to transform
 * and opacity (plus clip-path for headline reveals), so animation never
 * touches layout.
 */

/** Strong ease-out: fast start, long settle. The house curve. */
export const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Softer ease-out for small UI changes that should not snap. */
export const easeOutQuiet: [number, number, number, number] = [0.33, 1, 0.68, 1];

export const duration = {
  /** Button press. */
  press: 0.12,
  /** Nav / link / card hover. */
  hover: 0.18,
  /** Tabs, icons, small state changes. */
  ui: 0.24,
  /** Showcase panel swap. */
  panel: 0.34,
  /** Section and headline reveals. */
  reveal: 0.55,
  /** Hero entrance pieces that need a little longer. */
  entrance: 0.72,
} as const;

export const stagger = {
  tight: 0.045,
  base: 0.06,
  loose: 0.08,
} as const;

export const tween = (seconds: number): Transition => ({ duration: seconds, ease: easeOut });

export const transitions = {
  hover: tween(duration.hover),
  ui: tween(duration.ui),
  panel: tween(duration.panel),
  reveal: tween(duration.reveal),
  entrance: tween(duration.entrance),
} as const;

/** Shared card/section entrance: a short rise, never a long drift. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: tween(duration.reveal) },
};

/** Headline entrance: the line is uncovered from its own baseline. */
export const unmask: Variants = {
  hidden: { opacity: 0, y: 8, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(-8% -2% -8% -2%)",
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: tween(0.4) },
};

export const sequence = (step: number = stagger.base, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});
