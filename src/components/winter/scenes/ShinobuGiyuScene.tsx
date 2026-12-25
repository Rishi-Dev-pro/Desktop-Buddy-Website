import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "../../../lib/cn";
import { useInView } from "../../../lib/useInView";
import { RigCharacter } from "../RigCharacter";
import { SceneShell } from "./SceneShell";

const FLAKES = Array.from({ length: 12 }, (_, index) => ({
  left: `${(index * 47 + 11) % 94}%`,
  delay: `${((index * 27) % 50) / 10}s`,
  duration: `${5 + ((index * 9) % 26) / 10}s`,
  size: 2 + (index % 3) * 0.8,
  opacity: 0.32 + (index % 4) * 0.1,
  drift: -14 - (index % 4) * 8,
}));

function Guitar() {
  return (
    <svg viewBox="0 0 130 170" className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="guitar-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d99a5c" />
          <stop offset="55%" stopColor="#b8783f" />
          <stop offset="100%" stopColor="#8a542a" />
        </linearGradient>
        <linearGradient id="guitar-neck" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5b3a22" />
          <stop offset="100%" stopColor="#3c2516" />
        </linearGradient>
      </defs>
      {/* neck + headstock */}
      <rect x="57" y="6" width="12" height="86" rx="2" fill="url(#guitar-neck)" />
      <path d="M54 3 L72 3 L69 22 L57 22 Z" fill="#4a2e1b" />
      <circle cx="57" cy="8" r="2" fill="#e7bd77" />
      <circle cx="69" cy="8" r="2" fill="#e7bd77" />
      <circle cx="57" cy="15" r="2" fill="#e7bd77" />
      <circle cx="69" cy="15" r="2" fill="#e7bd77" />
      {/* frets */}
      {[30, 40, 50, 60, 70, 80].map((y) => (
        <line key={y} x1="58" y1={y} x2="68" y2={y} stroke="#e9c48f" strokeWidth="1" opacity="0.6" />
      ))}
      {/* body */}
      <path
        d="M62 92 C40 92 26 104 27 122 C28 134 38 140 38 148 C38 159 49 167 63 167 C78 167 89 159 89 148 C89 140 99 134 100 122 C101 104 87 92 65 92 Z"
        fill="url(#guitar-wood)"
        stroke="#f0c78f"
        strokeWidth="1.4"
        strokeOpacity="0.55"
      />
      <circle cx="64" cy="130" r="12" fill="#2a1a12" opacity="0.92" />
      <circle cx="64" cy="130" r="7" fill="#1a0f0a" />
      {/* bridge */}
      <rect x="53" y="150" width="22" height="5" rx="2" fill="#3c2516" />
      {/* strings */}
      {[-4, -1.5, 1.5, 4].map((offset) => (
        <line
          key={offset}
          x1={62 + offset}
          y1="10"
          x2={63 + offset}
          y2="153"
          stroke="#fff3d6"
          strokeWidth="0.8"
          opacity="0.75"
        />
      ))}
      {/* decorative soundhole rings */}
      <circle cx="64" cy="130" r="16" fill="none" stroke="#ffe7b3" strokeWidth="0.9" opacity="0.45" />
    </svg>
  );
}

function ImpactBurst() {
  return (
    <svg viewBox="0 0 120 120" className="h-auto w-full overflow-visible" aria-hidden="true">
      <polygon
        points="60,4 70,38 102,18 84,50 118,60 84,70 102,102 70,82 60,116 50,82 18,102 36,70 2,60 36,50 18,18 50,38"
        fill="#ffe7b3"
        stroke="#ffb26b"
        strokeWidth="2"
      />
      <polygon
        points="60,28 66,50 88,44 72,60 88,76 66,70 60,92 54,70 32,76 48,60 32,44 54,50"
        fill="#fff7e3"
      />
      <circle cx="60" cy="60" r="9" fill="#d84c60" />
      <path d="M60 45 L64 56 L76 60 L64 64 L60 75 L56 64 L44 60 L56 56 Z" fill="#ffe7b3" />
    </svg>
  );
}

/**
 * Scene C — Shinobu's playful guitar bonks and Giyu's unshakeable calm.
 * One shared 3.8s cycle: anticipation, swing, impact, Giyu's recoil, recovery.
 * A JS timer keeps Giyu's surprised expression layer in step with the swing.
 */
export function ShinobuGiyuScene() {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin: "0px", threshold: 0.1 });
  const [hit, setHit] = useState(false);

  useEffect(() => {
    if (reduce || !inView) {
      setHit(false);
      return;
    }
    let flashTimer = 0;
    const first = window.setTimeout(() => {
      setHit(true);
      flashTimer = window.setTimeout(() => setHit(false), 800);
    }, 1480);
    const loop = window.setInterval(() => {
      setHit(true);
      window.clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => setHit(false), 800);
    }, 3800);

    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
      window.clearTimeout(flashTimer);
      setHit(false);
    };
  }, [inView, reduce]);

  return (
    <SceneShell
      id="scene-shinobu"
      index="03"
      eyebrow="Winter tales"
      title={
        <>
          The great
          <br className="hidden sm:block" /> guitar bonk.
        </>
      }
      copy="Shinobu winds up with a sweet smile and a wooden guitar, while Giyu stands perfectly still in the snow. The bonk is loud, the snow puffs up, and somehow Giyu's expression barely changes — until it does."
      caption="Playful slapstick interlude built from the application's layered Shinobu and Giyu rigs."
      flip
    >
      <div ref={ref} className={cn("absolute inset-0", !inView && "scene-paused")}>
        <div className="scene-sky absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-[50%] bg-[radial-gradient(65%_60%_at_78%_22%,rgba(190,155,255,0.16),transparent_70%)]" />

        {/* distant pines + snow */}
        <svg
          viewBox="0 0 600 160"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-x-0 bottom-[24%] h-[34%] w-full opacity-75"
          aria-hidden="true"
        >
          {[36, 104, 170, 462, 530, 586].map((x, index) => (
            <g key={x} transform={`translate(${x} ${150 + (index % 2) * 4}) scale(${0.7 + (index % 3) * 0.1})`}>
              <path d="M0 -68 L18 -36 L10 -36 L27 -8 L-27 -8 L-10 -36 L-18 -36 Z" fill="#10284a" />
              <path d="M0 -68 L18 -36 L11 -32 L2 -46 L-4 -32 L-18 -36 Z" fill="#e8f2ff" opacity="0.32" />
            </g>
          ))}
        </svg>

        <div className="scene-ground absolute inset-x-0 bottom-0 h-[32%]" />
        <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[12%] w-full" aria-hidden="true">
          <path d="M0 34 C120 22 240 42 360 30 C450 22 530 34 600 26 L600 60 L0 60 Z" fill="#e8f2ff" opacity="0.38" />
          <path d="M0 48 C140 36 260 54 400 44 C490 38 550 48 600 42 L600 60 L0 60 Z" fill="#8aa1c8" opacity="0.5" />
        </svg>

        {/* hanging paper lantern for atmosphere */}
        <div className="absolute top-0 left-[8%] flex flex-col items-center">
          <div className="h-8 w-px bg-[#3a4d70]" />
          <div className="relative">
            <div className="lantern-glow absolute -inset-7 rounded-full bg-[radial-gradient(circle,rgba(255,216,138,0.36),transparent_68%)] blur-md" />
            <div className="lantern-glow relative h-10 w-8 rounded-[45%] bg-linear-to-b from-[#ffe6ab] via-[#f6c66e] to-[#e29a45] shadow-[0_0_22px_6px_rgba(255,205,120,0.38)]" />
            <div className="absolute -top-1 left-1/2 h-2 w-5 -translate-x-1/2 rounded-full bg-[#2e405f]" />
            <div className="absolute -bottom-1 left-1/2 h-2 w-3 -translate-x-1/2 rounded-full bg-[#b74a55]" />
          </div>
        </div>

        {/* Shinobu with the guitar */}
        <div className="absolute bottom-[17%] left-[9%] w-[34%] max-w-[235px] sm:left-[12%] sm:w-[31%]">
          <div className="scene-shinobu-swing">
            <RigCharacter
              characterId="shinobu"
              alt="Shinobu smiling as she swings a wooden guitar"
              pose="idle"
              expression="playful"
              eager
              breathSeconds={2.6}
            />
          </div>
          {/* guitar held at Shinobu's right hand, swinging around its lower-left corner */}
          <div className="pointer-events-none absolute bottom-[10%] left-[46%] z-20 w-[60%] max-w-[145px]">
            <div className="scene-guitar-swing drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]">
              <Guitar />
            </div>
          </div>
        </div>

        {/* Giyu bearing the bonk */}
        <div className="absolute right-[9%] bottom-[17%] w-[34%] max-w-[235px] sm:right-[12%] sm:w-[31%]">
          <div className="scene-giyu-recoil">
            <RigCharacter
              characterId="giyu"
              alt="Giyu standing calmly in the snow, surprised by Shinobu's guitar"
              pose="idle"
              expression={hit ? "surprised" : "neutral"}
              eager
              breathSeconds={3.2}
            />
          </div>
        </div>

        {/* comic impact burst between them */}
        <div className="absolute bottom-[46%] left-[43%] w-[17%] max-w-[104px] sm:left-[45%]">
          <div className="scene-impact">
            <ImpactBurst />
          </div>
        </div>

        {/* little impact snow puffs */}
        <span
          className="scene-puff absolute bottom-[24%] right-[26%] size-2.5 rounded-full bg-white/80"
          style={{ ["--puff-x" as string]: "22px", ["--puff-y" as string]: "-18px", animationDelay: "1.62s" }}
        />
        <span
          className="scene-puff absolute bottom-[21%] right-[34%] size-2 rounded-full bg-white/70"
          style={{ ["--puff-x" as string]: "-20px", ["--puff-y" as string]: "-16px", animationDelay: "1.68s" }}
        />

        {FLAKES.map((flake, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="scene-snowfall absolute top-0 rounded-full bg-white"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              ["--snow-dur" as string]: flake.duration,
              ["--snow-delay" as string]: flake.delay,
              ["--snow-x" as string]: `${flake.drift}px`,
              ["--snow-y" as string]: "280px",
              ["--snow-opacity" as string]: flake.opacity,
            }}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 rounded-[1.55rem] shadow-[inset_0_0_60px_rgba(3,8,18,0.5)]" />
      </div>
    </SceneShell>
  );
}
