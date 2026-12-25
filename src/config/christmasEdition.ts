/**
 * Desktop Buddy v2.0.0 — Christmas × Demon Slayer Edition.
 *
 * Facts mirror the public GitHub Release at
 * https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/tag/v2.0.0 and its
 * published SHA256SUMS.txt (verified 2026-12-25). Both the installer and the
 * portable ZIP are the real published assets and are unsigned.
 */

export const christmasEdition = {
  version: "2.0.0",
  releaseTag: "v2.0.0",
  edition: "Christmas × Demon Slayer Edition",
  title: "Desktop Buddy v2.0.0 — Christmas × Demon Slayer Edition",
  releaseDate: "2026-12-25",
  releaseUrl: "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/tag/v2.0.0",
  repositoryUrl: "https://github.com/Rishi-Dev-pro/Desktop-Buddy",
  checksumsUrl:
    "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v2.0.0/SHA256SUMS.txt",
  codeSigned: false,
  companionCount: 18,
  platformLabel: "Windows 10 & 11 · 64-bit",
  installer: {
    label: "Windows installer",
    filename: "DesktopBuddy-Setup-2.0.0-win64.exe",
    bytes: 74000589,
    sha256: "5341c69a0d5b17bc703b7a1c7b775b422a9d33babfbe5abe19d9ed7e4d76b0e3",
    url: "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v2.0.0/DesktopBuddy-Setup-2.0.0-win64.exe",
    note: "Installs for the current user only — no administrator rights required.",
  },
  portable: {
    label: "Portable ZIP",
    filename: "DesktopBuddy-Portable-2.0.0-win64.zip",
    bytes: 99674217,
    sha256: "ba5ab68d7728ee9e895526e858d391d383057dfa20f06fa5cdd104d7e323dd74",
    url: "https://github.com/Rishi-Dev-pro/Desktop-Buddy/releases/download/v2.0.0/DesktopBuddy-Portable-2.0.0-win64.zip",
    note: "Extract anywhere and run Desktop Buddy.exe — no installer needed.",
  },
} as const;

export type EditionAsset = {
  label: string;
  filename: string;
  bytes: number;
  sha256: string;
  url: string;
  note: string;
};

export const editionAssets: EditionAsset[] = [
  christmasEdition.installer,
  christmasEdition.portable,
];

export function formatBytes(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

/** Facts used by the "What's new in v2.0.0" editorial timeline. */
export const editionHighlights: {
  era: string;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    era: "The roster",
    title: "18 companions in one collection",
    body: "The five original Desktop Buddy buddies are joined by thirteen redesigned 2.5D animated companions — including six Demon Slayer fan-tribute characters and a full set of Christmas originals.",
    points: [
      "Character Library discovery and preview",
      "Custom .zip character pack import",
      "Opt-in seasonal Christmas outfits (off by default)",
    ],
  },
  {
    era: "The personality",
    title: "An offline personality engine",
    body: "A bundled TypeScript personality engine and its own Node runtime ship inside the Windows bundle, so multi-turn memory, dialogue planning, grounding and character voices work natively without installing anything else. A Python fallback takes over if the bundled runtime is missing.",
    points: [
      "Bundled runtime — no Node.js or Python setup",
      "Multi-turn memory and dialogue planning",
      "Strictly offline intelligence",
    ],
  },
  {
    era: "The voice",
    title: "Character voices, fully offline",
    body: "Native Windows speech gives each companion its own voice profile. Three automatic speech modes — Off, Replies Only and All — follow Quiet Mode, Busy Mode, Do Not Disturb, Quiet Hours and paused or hidden states.",
    points: [
      "Windows OneCore / SAPI5 speech",
      "Per-character voice profiles",
      "Respects quiet and busy states",
    ],
  },
  {
    era: "The world",
    title: "A Winter Wonderland interface",
    body: "Desktop Buddy's interface moves into a unified winter theme with companion-coloured chat accents and collision-free popups that stay out of your companion's way.",
    points: [
      "Anime winter UI theme",
      "Companion-coloured chat accents",
      "Collision-aware speech bubbles and menus",
    ],
  },
];
