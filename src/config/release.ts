/**
 * Single source of truth for everything the site says about the release.
 *
 * The download is only treated as live when `status` is "available" *and* every
 * asset value below has been checked against the real GitHub Release:
 *   1. the release tag exists and is published,
 *   2. the installer asset is attached to that release,
 *   3. its byte size and SHA-256 match the local build,
 *   4. the installer was code-signed before publication.
 *
 * As of this build the application repository has no Git remote configured and
 * no GitHub Release has been published, so the site presents an honest
 * "release preparation" state instead of a dead or invented download link.
 */

export type ReleaseStatus = "preparing" | "available";

export type ReleaseConfig = {
  version: string;
  releaseTag: string;
  installerFilename: string;
  installerBytes: number;
  installerSha256: string;
  status: ReleaseStatus;
  /** Set once the real repository exists and is verified. */
  repositoryUrl: string | null;
  releaseUrl: string | null;
  downloadUrl: string | null;
  releaseDate: string | null;
  codeSigned: boolean;
  platforms: string[];
};

export const release: ReleaseConfig = {
  version: "0.1.0",
  releaseTag: "v0.1.0",
  installerFilename: "DesktopBuddy-Setup-0.1.0-win64.exe",
  installerBytes: 32_971_195,
  installerSha256: "9968f1d469d8c81e6495c8357b62ea2ec0a9baaac9d94122d1c874becb641c9c",
  status: "preparing",
  repositoryUrl: null,
  releaseUrl: null,
  downloadUrl: null,
  releaseDate: null,
  codeSigned: false,
  platforms: ["Windows 10 (64-bit)", "Windows 11 (64-bit)"],
};

/** A download is offered only when the URL was verified to resolve. */
export const isDownloadVerified: boolean =
  release.status === "available" &&
  release.downloadUrl !== null &&
  release.releaseUrl !== null;

export const installerSizeLabel: string = `${(release.installerBytes / 1_000_000).toFixed(1)} MB`;

export const checksumShort: string = `${release.installerSha256.slice(0, 12)}…${release.installerSha256.slice(-8)}`;

export const releaseNotes: { title: string; body: string }[] = [
  {
    title: "Five companions, one engine",
    body: "Mochi the cat, Byte the robot, Bubbles the slime, Boo the ghost and cutie gadhi the crocheted octopus — each with its own animation set and personality.",
  },
  {
    title: "A companion that answers",
    body: "An offline two-way chat with mood badges, starter prompts and a polite “I'm busy right now” pause. No account, no cloud round-trip.",
  },
  {
    title: "Utilities that stay out of the way",
    body: "Countdown timers and alarms, focus sessions, tasks, timed breaks and Do Not Disturb, all kept alive while the app is tucked into the tray.",
  },
  {
    title: "Quiet by default",
    body: "Tray notifications honour Busy Mode, Quiet Hours and focus sessions. Activity awareness reads idle time and keyboard headers only — never what you type.",
  },
  {
    title: "Your files, your machine",
    body: "Settings, tasks, conversation history and imported characters stay in your own Windows user-data folder, with verified local backup and restore.",
  },
];

export const installSteps: { title: string; body: string }[] = [
  {
    title: "Download the installer",
    body: "Save DesktopBuddy-Setup-0.1.0-win64.exe somewhere you can find it again.",
  },
  {
    title: "Allow the unsigned app to run",
    body: "Windows SmartScreen may warn about an unrecognised publisher. Choose “More info”, confirm the filename, then “Run anyway”.",
  },
  {
    title: "Install for your user only",
    body: "The installer needs no administrator rights. It places the app in your local Programs folder and adds a Start Menu shortcut — your documents are untouched.",
  },
  {
    title: "Meet your buddy",
    body: "Pick a companion during onboarding and the little one appears near the bottom-right of your screen. Optional: start it with Windows from the installer task or later in Settings.",
  },
];
