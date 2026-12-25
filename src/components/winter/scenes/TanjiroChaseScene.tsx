import { cn } from "../../../lib/cn";
import { useInView } from "../../../lib/useInView";
import { RigCharacter } from "../RigCharacter";
import { SceneShell } from "./SceneShell";

const FLAKES = Array.from({ length: 16 }, (_, index) => ({
  left: `${(index * 37 + 5) % 96}%`,
  delay: `${((index * 23) % 50) / 10}s`,
  duration: `${4.2 + ((index * 13) % 30) / 10}s`,
  size: 2 + (index % 3),
  opacity: 0.4 + (index % 4) * 0.12,
  drift: -18 - (index % 5) * 10,
}));

function PineRow() {
  return (
    <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
      <path d="M0 92 C70 74 130 94 200 84 C270 74 330 94 410 82 C480 72 540 90 600 80 L600 130 L0 130 Z" fill="#b9cdea" opacity="0.85" />
      <path d="M0 92 C70 74 130 94 200 84 C270 74 330 94 410 82 C480 72 540 90 600 80 L600 100 C540 106 480 92 410 100 C330 110 270 92 200 100 C130 108 70 94 0 106 Z" fill="#e8f2ff" opacity="0.5" />
      {[30, 96, 170, 246, 318, 392, 462, 528, 584].map((x, index) => (
        <g key={x} transform={`translate(${x} ${104 + (index % 2) * 6}) scale(${0.78 + (index % 3) * 0.1})`}>
          <path d="M0 -58 L16 -32 L8 -32 L23 -10 L-23 -10 L-8 -32 L-16 -32 Z" fill="#10284a" />
          <path d="M0 -58 L16 -32 L10 -28 L2 -40 L-4 -28 L-16 -32 Z" fill="#e8f2ff" opacity="0.35" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Scene A — Tanjiro chases Nezuko along a snowy lantern-lit path.
 * Uses the app's real layered rigs: running body bob, swinging arms, hair
 * secondary motion, snow puffs and a scrolling winter treeline.
 */
export function TanjiroChaseScene() {
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin: "0px", threshold: 0.1 });

  return (
    <SceneShell
      id="scene-tanjiro"
      index="01"
      eyebrow="Winter tales"
      title={
        <>
          A playful chase
          <br className="hidden sm:block" /> through the snow.
        </>
      }
      copy="Nezuko darts ahead down the lantern-lit path, snow flying behind her. Tanjiro follows with a warm laugh, never quite catching up — the two siblings turning a quiet winter evening into a game."
      caption="Animated interlude built from the application's layered Tanjiro and Nezuko rigs."
    >
      <div ref={ref} className={cn("absolute inset-0", !inView && "scene-paused")}>
        <div className="scene-sky absolute inset-0" />

        {/* moon and winter sky */}
        <div className="absolute top-[10%] right-[12%] size-10 rounded-full bg-[radial-gradient(circle_at_36%_32%,#ffffff,#e9f2ff_48%,#bcd3f4_80%)] shadow-[0_0_26px_8px_rgba(185,216,255,0.3)] sm:size-14" />
        <div className="absolute inset-x-0 top-0 h-[46%] bg-[linear-gradient(180deg,rgba(6,12,26,0.2),transparent)]" />

        {/* drifting treeline: duplicated strip scrolls seamlessly */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[24%] h-[34%] overflow-hidden">
          <div className="scene-scroll-strip flex h-full w-[200%]">
            <div className="h-full w-1/2 opacity-90">
              <PineRow />
            </div>
            <div className="h-full w-1/2 opacity-90">
              <PineRow />
            </div>
          </div>
        </div>

        {/* snowy path */}
        <div className="scene-ground absolute inset-x-0 bottom-0 h-[34%]" />
        <svg
          viewBox="0 0 600 80"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[16%] w-full"
          aria-hidden="true"
        >
          <path d="M0 44 C120 30 240 52 360 40 C450 31 530 44 600 36 L600 80 L0 80 Z" fill="#e8f2ff" opacity="0.4" />
          <path d="M0 58 C140 46 260 66 400 54 C490 46 550 58 600 52 L600 80 L0 80 Z" fill="#8aa1c8" opacity="0.55" />
          <path d="M60 30 C180 18 300 60 490 30" stroke="#ffffff" strokeWidth="2" strokeDasharray="5 9" fill="none" opacity="0.4" />
        </svg>

        {/* Nezuko leads on the right */}
        <div className="absolute right-[12%] bottom-[19%] w-[31%] max-w-[215px] sm:right-[15%] sm:w-[27%]">
          <div className="scene-runner" style={{ animationDelay: "-0.12s" }}>
            <RigCharacter
              characterId="nezuko"
              alt="Nezuko running playfully ahead through the snow"
              pose="run"
              expression="playful"
              eager
              breathSeconds={3.6}
            />
          </div>
          <span
            className="scene-puff absolute bottom-[4%] left-[8%] size-3 rounded-full bg-white/80"
            style={{ ["--puff-x" as string]: "-34px", ["--puff-y" as string]: "-20px" }}
          />
          <span
            className="scene-puff absolute bottom-[2%] left-[34%] size-2.5 rounded-full bg-white/70"
            style={{ ["--puff-x" as string]: "-42px", ["--puff-y" as string]: "-14px", animationDelay: "0.45s" }}
          />
        </div>

        {/* Tanjiro follows on the left */}
        <div className="absolute left-[7%] bottom-[17%] w-[34%] max-w-[240px] sm:left-[12%] sm:w-[29%]">
          <div className="scene-runner" style={{ animationDelay: "-0.3s" }}>
            <RigCharacter
              characterId="tanjiro"
              alt="Tanjiro chasing after Nezuko with a warm smile"
              pose="run"
              expression="happy"
              eager
              breathSeconds={3.6}
            />
          </div>
          <span
            className="scene-puff absolute bottom-[4%] right-[10%] size-3 rounded-full bg-white/80"
            style={{ ["--puff-x" as string]: "-30px", ["--puff-y" as string]: "-22px", animationDelay: "0.2s" }}
          />
          <span
            className="scene-puff absolute bottom-[2%] right-[36%] size-2 rounded-full bg-white/70"
            style={{ ["--puff-x" as string]: "-38px", ["--puff-y" as string]: "-12px", animationDelay: "0.65s" }}
          />
        </div>

        {/* soft snow in the foreground */}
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
              ["--snow-y" as string]: "300px",
              ["--snow-opacity" as string]: flake.opacity,
            }}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 rounded-[1.55rem] shadow-[inset_0_0_60px_rgba(3,8,18,0.55)]" />
      </div>
    </SceneShell>
  );
}
