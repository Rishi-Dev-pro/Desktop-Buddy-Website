import { useCallback, useEffect, useRef, useState } from "react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Companions } from "./components/sections/Companions";
import { Features } from "./components/sections/Features";
import { Privacy } from "./components/sections/Privacy";
import { Showcase } from "./components/sections/Showcase";
import { Developer } from "./components/sections/Developer";
import { Download } from "./components/sections/Download";
import { EditionSection } from "./components/winter/EditionSection";
import { Credits } from "./components/winter/Credits";
import { WinterWorld } from "./components/winter/WinterWorld";
import { Snowfall } from "./components/winter/Snowfall";
import { IntroSequence } from "./components/winter/IntroSequence";
import { TanjiroChaseScene } from "./components/winter/scenes/TanjiroChaseScene";
import { MitsuriObanaiScene } from "./components/winter/scenes/MitsuriObanaiScene";
import { ShinobuGiyuScene } from "./components/winter/scenes/ShinobuGiyuScene";

const INTRO_SEEN_KEY = "db_winter_intro_seen";
const INTRO_PREF_KEY = "db_winter_intro_enabled";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function shouldOpenIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;
  try {
    if (window.localStorage.getItem(INTRO_PREF_KEY) === "0") return false;
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== "1";
  } catch {
    return true;
  }
}

function readIntroEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(INTRO_PREF_KEY) !== "0";
  } catch {
    return true;
  }
}

export default function App() {
  const [introOpen, setIntroOpen] = useState<boolean>(shouldOpenIntro);
  const [introEnabled, setIntroEnabled] = useState<boolean>(readIntroEnabled);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Storage can be blocked in private modes; the intro still closes.
    }
    setIntroOpen(false);
  }, []);

  const replayIntro = useCallback(() => {
    setIntroOpen(true);
  }, []);

  const toggleIntro = useCallback((enabled: boolean) => {
    setIntroEnabled(enabled);
    try {
      window.localStorage.setItem(INTRO_PREF_KEY, enabled ? "1" : "0");
    } catch {
      // Ignore unavailable storage.
    }
  }, []);

  // Hide the page from assistive tech and pointer/keyboard interaction while
  // the cinematic intro covers it.
  useEffect(() => {
    const node = contentRef.current;
    if (!node) return;
    if (introOpen) node.setAttribute("inert", "");
    else node.removeAttribute("inert");
  }, [introOpen]);

  return (
    <div className="relative min-h-screen text-ink">
      <WinterWorld />
      <Snowfall />
      <IntroSequence open={introOpen} onDone={finishIntro} />

      <div ref={contentRef} className="relative z-10">
        <Header />
        <main id="main">
          <Hero />
          <Companions />
          <TanjiroChaseScene />
          <EditionSection />
          <MitsuriObanaiScene />
          <Features />
          <Privacy />
          <Showcase />
          <ShinobuGiyuScene />
          <Developer />
          <Download />
          <Credits />
        </main>
        <Footer
          introEnabled={introEnabled}
          onToggleIntro={toggleIntro}
          onReplayIntro={replayIntro}
        />
      </div>
    </div>
  );
}
