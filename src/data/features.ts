import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Crosshair,
  MessagesSquare,
  Monitor,
  MoonStar,
  Shapes,
  Smile,
  Timer,
} from "lucide-react";

export type Feature = {
  id: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  span: "wide" | "normal";
};

/** Only capabilities the shipped application documents are listed here. */
export const features: Feature[] = [
  {
    id: "desktop",
    title: "A buddy that lives on your desktop",
    copy: "A frameless, always-on-top companion that floats beside your work, remembers where it was and never steals focus.",
    icon: Monitor,
    span: "wide",
  },
  {
    id: "chat",
    title: "Chat with personality",
    copy: "Two-way, fully offline conversation with starter prompts, a mood badge and a polite way to say you're busy.",
    icon: MessagesSquare,
    span: "normal",
  },
  {
    id: "mood",
    title: "Moods and real reactions",
    copy: "Ten moods — from excitable to sleepy — shift your buddy's animation, tone and little floating effects.",
    icon: Smile,
    span: "normal",
  },
  {
    id: "timers",
    title: "Timers, alarms and tasks",
    copy: "Countdowns that keep running in the tray, plus a quiet task list that survives restarts.",
    icon: Timer,
    span: "normal",
  },
  {
    id: "focus",
    title: "Focus sessions",
    copy: "Start a sprint, let your buddy settle into its working state and keep interruptions out until the bell.",
    icon: Crosshair,
    span: "normal",
  },
  {
    id: "notifications",
    title: "Notifications that know when to hush",
    copy: "Tray alerts and gentle chimes that respect Do Not Disturb, Quiet Hours and Busy Mode.",
    icon: BellRing,
    span: "normal",
  },
  {
    id: "busy",
    title: "Busy Mode and quiet periods",
    copy: "Pause for five, fifteen or sixty minutes — or until you turn it back on. Nothing piles up while you're away.",
    icon: MoonStar,
    span: "normal",
  },
  {
    id: "collection",
    title: "A collection you can grow",
    copy: "Switch between five built-in companions, then import your own .zip character packs, validated and stored locally.",
    icon: Shapes,
    span: "wide",
  },
];
