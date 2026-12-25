/**
 * Individual hover/tap motion profiles for every companion.
 *
 * One shared interaction system (see Companions.tsx and RigCharacter.tsx) reads
 * these values so each character moves in its own way instead of running the
 * same bounce with a different colour. Keys are site character ids.
 */

export type MotionParticle =
  | "sparkle"
  | "snow"
  | "bubbles"
  | "wisps"
  | "hearts"
  | "butterflies"
  | "petals"
  | "pixels"
  | "confetti"
  | "starlight"
  | "bells"
  | "ripples";

export type MotionProfile = {
  /** Sprung transform applied while a card is hovered, focused or tapped. */
  hover: {
    y?: number;
    x?: number;
    rotate?: number;
    scale?: number;
    skewX?: number;
    stiffness: number;
    damping: number;
  };
  /** Slow resting float (CSS transform only, disabled for reduced motion). */
  idle: { y: number; rotate: number; duration: number };
  /** Emote sequence for rig characters while hovered. */
  expressions: string[];
  /** Milliseconds between emote swaps (default 900). */
  expressionMs?: number;
  /** Small accent particles around the stage while hovered. */
  particle: MotionParticle;
  particleCount?: number;
  /** Extra character-specific flourish handled by the card. */
  flourish:
    | "none"
    | "squish"
    | "wobble"
    | "shimmer"
    | "float"
    | "tilt"
    | "hop"
    | "giggle"
    | "sway"
    | "blush"
    | "peek"
    | "jiggle"
    | "spin"
    | "glow"
    | "clumsy";
};

export const motionProfiles: Record<string, MotionProfile> = {
  mochi: {
    hover: { y: -12, rotate: -3, scale: 1.07, stiffness: 340, damping: 13 },
    idle: { y: 4, rotate: 0.6, duration: 4.8 },
    expressions: ["happy"],
    particle: "hearts",
    particleCount: 5,
    flourish: "squish",
  },
  byte: {
    hover: { y: -5, x: 3, rotate: 2, scale: 1.05, stiffness: 520, damping: 18 },
    idle: { y: 2, rotate: 0, duration: 5.6 },
    expressions: ["happy"],
    particle: "pixels",
    particleCount: 6,
    flourish: "shimmer",
  },
  bubbles: {
    hover: { y: -9, rotate: 4, scale: 1.08, stiffness: 260, damping: 9 },
    idle: { y: 3, rotate: -0.8, duration: 3.6 },
    expressions: ["happy"],
    particle: "bubbles",
    particleCount: 6,
    flourish: "wobble",
  },
  boo: {
    hover: { y: -15, rotate: 1.5, scale: 1.05, stiffness: 150, damping: 16 },
    idle: { y: 6, rotate: -1, duration: 6.4 },
    expressions: ["happy"],
    particle: "wisps",
    particleCount: 5,
    flourish: "float",
  },
  "cutie-gadhi": {
    hover: { y: -7, rotate: -4, scale: 1.06, stiffness: 220, damping: 12 },
    idle: { y: 4, rotate: 1.4, duration: 5.2 },
    expressions: ["happy"],
    particle: "hearts",
    particleCount: 4,
    flourish: "sway",
  },
  snowman: {
    hover: { y: -14, rotate: 2, scale: 1.07, stiffness: 300, damping: 10 },
    idle: { y: 3, rotate: 0.4, duration: 4.4 },
    expressions: ["happy", "laughing"],
    particle: "snow",
    particleCount: 7,
    flourish: "hop",
  },
  minecraft_steve: {
    hover: { y: -8, x: 2, rotate: -2.5, scale: 1.04, stiffness: 460, damping: 17 },
    idle: { y: 2, rotate: 0, duration: 5.4 },
    expressions: ["happy"],
    particle: "pixels",
    particleCount: 6,
    flourish: "tilt",
  },
  shinobu: {
    hover: { y: -10, x: -2, rotate: -2, scale: 1.05, stiffness: 170, damping: 15 },
    idle: { y: 5, rotate: 0.8, duration: 6.2 },
    expressions: ["petting", "playful"],
    expressionMs: 1100,
    particle: "butterflies",
    particleCount: 6,
    flourish: "float",
  },
  mitsuri: {
    hover: { y: -13, rotate: 3.5, scale: 1.07, stiffness: 240, damping: 10 },
    idle: { y: 4, rotate: -1.2, duration: 3.9 },
    expressions: ["happy", "laughing"],
    expressionMs: 900,
    particle: "petals",
    particleCount: 7,
    flourish: "giggle",
  },
  obanai: {
    hover: { y: -4, x: 3, rotate: 1.5, scale: 1.03, stiffness: 500, damping: 20 },
    idle: { y: 1.5, rotate: 0, duration: 6.8 },
    expressions: ["shy"],
    particle: "sparkle",
    particleCount: 3,
    flourish: "tilt",
  },
  giyu: {
    hover: { y: -6, rotate: -1, scale: 1.035, stiffness: 210, damping: 20 },
    idle: { y: 3, rotate: 0.3, duration: 6.6 },
    expressions: ["blink"],
    particle: "ripples",
    particleCount: 4,
    flourish: "none",
  },
  tanjiro: {
    hover: { y: -10, rotate: 2, scale: 1.06, stiffness: 280, damping: 13 },
    idle: { y: 3.5, rotate: -0.8, duration: 4.9 },
    expressions: ["happy", "laughing"],
    expressionMs: 1000,
    particle: "sparkle",
    particleCount: 5,
    flourish: "sway",
  },
  nezuko: {
    hover: { y: -11, rotate: -3.5, scale: 1.07, stiffness: 230, damping: 9 },
    idle: { y: 4.5, rotate: 1.2, duration: 3.8 },
    expressions: ["playful", "happy"],
    expressionMs: 900,
    particle: "petals",
    particleCount: 5,
    flourish: "giggle",
  },
  yuki: {
    hover: { y: -7, x: -3, rotate: -2, scale: 0.97, stiffness: 320, damping: 16 },
    idle: { y: 2.5, rotate: 0.6, duration: 5.8 },
    expressions: ["shy", "curious"],
    expressionMs: 1200,
    particle: "snow",
    particleCount: 6,
    flourish: "peek",
  },
  ginger: {
    hover: { y: -12, rotate: 4, scale: 1.07, stiffness: 380, damping: 9 },
    idle: { y: 4, rotate: -1, duration: 3.4 },
    expressions: ["happy", "laughing"],
    expressionMs: 800,
    particle: "confetti",
    particleCount: 8,
    flourish: "jiggle",
  },
  peppermint: {
    hover: { y: -10, rotate: 5, scale: 1.08, stiffness: 270, damping: 11 },
    idle: { y: 4.5, rotate: 1.6, duration: 4.1 },
    expressions: ["playful", "happy"],
    expressionMs: 850,
    particle: "confetti",
    particleCount: 8,
    flourish: "spin",
  },
  lumi: {
    hover: { y: -12, rotate: 1, scale: 1.04, stiffness: 130, damping: 17 },
    idle: { y: 6, rotate: -0.5, duration: 7.2 },
    expressions: ["happy", "shy"],
    expressionMs: 1400,
    particle: "starlight",
    particleCount: 6,
    flourish: "glow",
  },
  holly: {
    hover: { y: -11, x: 4, rotate: 6, scale: 1.07, stiffness: 300, damping: 8 },
    idle: { y: 3.5, rotate: -1.5, duration: 3.7 },
    expressions: ["happy", "laughing"],
    expressionMs: 850,
    particle: "bells",
    particleCount: 6,
    flourish: "clumsy",
  },
};

export const fallbackMotion: MotionProfile = {
  hover: { y: -8, rotate: 2, scale: 1.05, stiffness: 300, damping: 14 },
  idle: { y: 3, rotate: 0.5, duration: 5 },
  expressions: ["happy"],
  particle: "sparkle",
  particleCount: 4,
  flourish: "none",
};
