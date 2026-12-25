import type { LucideIcon } from "lucide-react";
import {
  BellRing,
  Crosshair,
  MessagesSquare,
  Monitor,
  Shapes,
  Smile,
  Timer,
  Volume2,
} from "lucide-react";

export type Feature = {
  id: string;
  title: string;
  copy: string;
  icon: LucideIcon;
  span: "wide" | "normal";
};

/** Only capabilities the shipped v2.0.0 application documents are listed here. */
export const features: Feature[] = [
  {
    id: "desktop",
    title: "A buddy that lives on your desktop",
    copy: "A frameless, always-on-top companion that floats beside your work, remembers where it was and never steals focus.",
    icon: Monitor,
    span: "wide",
  },
  {
    id: "collection",
    title: "18 companions in one library",
    copy: "The original five buddies are joined by thirteen redesigned 2.5D companions — including Demon Slayer fan-tributes and Christmas originals. Preview the library, import custom .zip packs and opt into seasonal outfits.",
    icon: Shapes,
    span: "normal",
  },
  {
    id: "chat",
    title: "Offline chat with real memory",
    copy: "Two-way conversation powered by the bundled offline personality engine and its own runtime — multi-turn memory, dialogue planning and a polite “I'm busy right now” pause. No account, no cloud.",
    icon: MessagesSquare,
    span: "normal",
  },
  {
    id: "voice",
    title: "Character voices, fully offline",
    copy: "Native Windows speech gives companions their own voice profiles, with Off, Replies Only and All modes that follow Quiet Mode, Busy Mode, Do Not Disturb and Quiet Hours.",
    icon: Volume2,
    span: "normal",
  },
  {
    id: "mood",
    title: "Moods and real reactions",
    copy: "Ten moods — from excitable to sleepy — shift your buddy's expression, animation, tone and little floating effects.",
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
];
