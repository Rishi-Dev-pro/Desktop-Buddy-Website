import { cn } from "../../../lib/cn";
import { useInView } from "../../../lib/useInView";
import { RigCharacter } from "../RigCharacter";
import { SceneShell } from "./SceneShell";

const FLAKES = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 43 + 9) % 94}%`,
  delay: `${((index * 31) % 60) / 10}s`,
  duration: `${5 + ((index * 11) % 30) / 10}s`,
  size: 2 + (index % 3) * 0.9,
  opacity: 0.34 + (index % 4) * 0.1,
  drift: -14 - (index % 5) * 8,
}));

/**
 * Scene B — Mitsuri and Obanai share a quiet moment under a warm lamp.
 * Both rigs sit by the snowy bench, blink and sway; every few seconds they
 * lean gently toward each other while the lantern flickers and snow falls.
 */
export function MitsuriObanaiScene() {
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin: "0px", threshold: 0.1 });

  return (
    <SceneShell
      id="scene-mitsuri"
      index="02"
      eyebrow="Winter tales"
      title={
        <>
          A warm lamp
          <br className="hidden sm:block" /> in the quiet snow.
        </>
      }
      copy="Mitsuri and Obanai sit together beneath a glowing lantern, snow gathering softly on the bench. Words are few, but every small lean and shared glance says the evening is exactly right."
      caption="Animated interlude built from the application's layered Mitsuri and Obanai rigs."
      flip
    >
      <div ref={ref} className={cn("absolute inset-0", !inView && "scene-paused")}>
        <div className="scene-sky absolute inset-0" />
        <div className="absolute inset-x-0 top-0 h-[55%] bg-[radial-gradient(70%_65%_at_50%_18%,rgba(255,205,130,0.16),transparent_70%)]" />

        {/* distant trees */}
        <svg
          viewBox="0 0 600 170"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-x-0 bottom-[26%] h-[38%] w-full opacity-80"
          aria-hidden="true"
        >
          {[40, 110, 190, 420, 500, 565].map((x, index) => (
            <g key={x} transform={`translate(${x} ${158 + (index % 2) * 4}) scale(${0.72 + (index % 3) * 0.12})`}>
              <path d="M0 -70 L19 -38 L10 -38 L28 -10 L-28 -10 L-10 -38 L-19 -38 Z" fill="#10284a" />
              <path d="M0 -70 L19 -38 L12 -34 L2 -48 L-4 -34 L-19 -38 Z" fill="#e8f2ff" opacity="0.32" />
            </g>
          ))}
        </svg>

        {/* snow ground */}
        <div className="scene-ground absolute inset-x-0 bottom-0 h-[32%]" />
        <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[12%] w-full" aria-hidden="true">
          <path d="M0 34 C120 22 240 42 360 30 C450 22 530 34 600 26 L600 60 L0 60 Z" fill="#e8f2ff" opacity="0.38" />
          <path d="M0 48 C140 36 260 54 400 44 C490 38 550 48 600 42 L600 60 L0 60 Z" fill="#8aa1c8" opacity="0.5" />
        </svg>

        {/* lamp post with warm hanging lantern */}
        <div className="absolute bottom-[24%] left-[10%] h-[58%] w-[4px] bg-linear-to-b from-[#3a4d70] to-[#1d2c48] sm:left-[13%]">
          <div className="absolute top-0 -left-10 h-[4px] w-12 rounded-full bg-[#3a4d70] sm:-left-14 sm:w-16" />
          <div className="absolute top-[2px] -left-8 sm:-left-12">
            <div className="lantern-glow absolute top-2 -left-9 size-24 rounded-full bg-[radial-gradient(circle,rgba(255,216,138,0.42),transparent_68%)] blur-md" />
            <div className="lantern-glow absolute top-0 left-0 h-8 w-6 rounded-b-[10px] rounded-t-[4px] bg-linear-to-b from-[#ffe6ab] to-[#f2b75e] shadow-[0_0_26px_8px_rgba(255,205,120,0.5)] sm:h-10 sm:w-7" />
            <div className="absolute -top-[3px] -left-1 h-[4px] w-8 rounded-full bg-[#2e405f] sm:w-9" />
            <div className="absolute top-[3px] -left-1 h-[3px] w-8 rounded-full bg-[#ffe7b3]/80 sm:w-9" />
          </div>
        </div>

        {/* bench / snowy seat */}
        <div className="absolute inset-x-[16%] bottom-[17%] sm:inset-x-[20%]">
          <div className="relative mx-auto h-3 w-full rounded-full bg-linear-to-b from-[#5d4636] to-[#2f221d] shadow-[0_10px_20px_rgba(0,0,0,0.45)] sm:h-4" />
          <div className="absolute inset-x-2 top-0 h-1.5 rounded-full bg-linear-to-b from-white/90 to-[#dbeafe]/40" />
          <div className="absolute bottom-[-18px] left-[8%] h-[18px] w-2 rounded-b bg-[#2a1e1a]" />
          <div className="absolute bottom-[-18px] right-[8%] h-[18px] w-2 rounded-b bg-[#2a1e1a]" />
        </div>

        {/* Mitsuri (left) */}
        <div className="absolute bottom-[16%] left-[18%] w-[32%] max-w-[220px] sm:left-[21%] sm:w-[29%]">
          <div className="scene-cozy-sway">
            <div className="scene-lean-a">
              <RigCharacter
                characterId="mitsuri"
                alt="Mitsuri sitting happily under the warm lamp"
                pose="sit"
                expression="happy"
                eager
              />
            </div>
          </div>
        </div>

        {/* Obanai (right) */}
        <div className="absolute right-[18%] bottom-[16%] w-[32%] max-w-[220px] sm:right-[21%] sm:w-[29%]">
          <div className="scene-cozy-sway" style={{ animationDelay: "-1.4s" }}>
            <div className="scene-lean-b">
              <RigCharacter
                characterId="obanai"
                alt="Obanai sitting quietly beside Mitsuri under the lantern"
                pose="sit"
                expression="shy"
                eager
              />
            </div>
          </div>
        </div>

        {/* shared warm light wash */}
        <div className="pointer-events-none absolute inset-x-[18%] bottom-[16%] h-[46%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,214,150,0.16),transparent_66%)] blur-xl" />

        {/* gentle snow */}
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
