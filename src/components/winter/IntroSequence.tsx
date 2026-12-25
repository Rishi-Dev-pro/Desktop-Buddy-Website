import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronsRight, Snowflake } from "lucide-react";
import { cn } from "../../lib/cn";
import { easeOut } from "../../lib/motion";

type IntroSequenceProps = {
  open: boolean;
  onDone: () => void;
};

const SCENES = [
  { id: "merry", ms: 3300 },
  { id: "welcome", ms: 3100 },
  { id: "edition", ms: 4300 },
] as const;

const EASE_EXIT: [number, number, number, number] = [0.4, 0, 1, 1];

/* -------------------------------------------------------------------------- */
/* Deterministic scene data (no hydration jitter, no random per render)       */
/* -------------------------------------------------------------------------- */

function makeRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

type SnowSpec = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
};

type SnowConfig = {
  count: number;
  seed: number;
  minSize: number;
  maxSize: number;
  minDuration: number;
  maxDuration: number;
  minOpacity: number;
  maxOpacity: number;
  minDrift: number;
  maxDrift: number;
};

function makeSnow({
  count,
  seed,
  minSize,
  maxSize,
  minDuration,
  maxDuration,
  minOpacity,
  maxOpacity,
  minDrift,
  maxDrift,
}: SnowConfig): SnowSpec[] {
  const random = makeRandom(seed);
  return Array.from({ length: count }, () => {
    const duration = +(minDuration + random() * (maxDuration - minDuration)).toFixed(2);
    return {
      left: +(random() * 100).toFixed(2),
      size: +(minSize + random() * (maxSize - minSize)).toFixed(2),
      duration,
      delay: -+(random() * duration).toFixed(2),
      opacity: +(minOpacity + random() * (maxOpacity - minOpacity)).toFixed(2),
      drift: Math.round(minDrift + random() * (maxDrift - minDrift)),
    };
  });
}

const SNOW_FAR = makeSnow({
  count: 22,
  seed: 11,
  minSize: 1.2,
  maxSize: 2.4,
  minDuration: 16,
  maxDuration: 26,
  minOpacity: 0.25,
  maxOpacity: 0.55,
  minDrift: -46,
  maxDrift: -18,
});

const SNOW_MID = makeSnow({
  count: 20,
  seed: 29,
  minSize: 2.4,
  maxSize: 4.2,
  minDuration: 9,
  maxDuration: 15,
  minOpacity: 0.45,
  maxOpacity: 0.8,
  minDrift: -130,
  maxDrift: -54,
});

const SNOW_FRONT = makeSnow({
  count: 5,
  seed: 47,
  minSize: 2,
  maxSize: 3.6,
  minDuration: 5.5,
  maxDuration: 9,
  minOpacity: 0.45,
  maxOpacity: 0.7,
  minDrift: -190,
  maxDrift: -110,
});

const SNOW_BOKEH = makeSnow({
  count: 5,
  seed: 73,
  minSize: 9,
  maxSize: 17,
  minDuration: 5.5,
  maxDuration: 8.5,
  minOpacity: 0.18,
  maxOpacity: 0.32,
  minDrift: -230,
  maxDrift: -120,
});

type StarSpec = { left: number; top: number; size: number; duration: number; delay: number };

function makeStars(count: number, seed: number): StarSpec[] {
  const random = makeRandom(seed);
  return Array.from({ length: count }, () => ({
    left: +(2 + random() * 94).toFixed(2),
    top: +(2 + random() * 50).toFixed(2),
    size: +(1 + random() * 1.4).toFixed(2),
    duration: +(2.8 + random() * 3.4).toFixed(2),
    delay: -+(random() * 5).toFixed(2),
  }));
}

const STARS = makeStars(30, 5);

type MoteSpec = {
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  color: string;
  opacity: number;
};

function makeMotes(count: number, seed: number): MoteSpec[] {
  const random = makeRandom(seed);
  const colors = ["#ffe2a8", "#bfe6ff", "#ffd0a0", "#cfe4ff"];
  return Array.from({ length: count }, (_, index) => {
    const duration = +(6 + random() * 5).toFixed(2);
    return {
      left: +(6 + random() * 88).toFixed(2),
      top: +(42 + random() * 44).toFixed(2),
      size: +(2 + random() * 2.4).toFixed(2),
      duration,
      delay: -+(random() * duration).toFixed(2),
      drift: Math.round(-34 + random() * 68),
      color: colors[index % colors.length],
      opacity: +(0.35 + random() * 0.35).toFixed(2),
    };
  });
}

const MOTES = makeMotes(9, 83);

type GustBlob = {
  top: number;
  size: number;
  blur: number;
  y: number;
  duration: number;
  delay: number;
};

const GUST_BLOBS: GustBlob[] = [
  { top: 16, size: 10, blur: 1, y: 26, duration: 0.95, delay: 0.05 },
  { top: 34, size: 16, blur: 2, y: -18, duration: 1.0, delay: 0.02 },
  { top: 52, size: 12, blur: 1.5, y: 34, duration: 0.9, delay: 0.12 },
  { top: 68, size: 20, blur: 3, y: -22, duration: 1.05, delay: 0.08 },
  { top: 24, size: 24, blur: 5, y: 40, duration: 1.1, delay: 0.16 },
  { top: 78, size: 14, blur: 2.5, y: -30, duration: 0.98, delay: 0.18 },
  { top: 46, size: 26, blur: 6, y: 18, duration: 1.12, delay: 0.1 },
];

/* -------------------------------------------------------------------------- */
/* Environment: layered winter night                                          */
/* -------------------------------------------------------------------------- */

function SnowLayer({
  flakes,
  className,
  style,
}: {
  flakes: SnowSpec[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("intro-snow-layer absolute inset-0", className)} style={style}>
      {flakes.map((flake, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="intro-flake absolute top-0 rounded-full bg-[#e8f3ff]"
          style={{
            left: `${flake.left}%`,
            width: flake.size,
            height: flake.size,
            boxShadow:
              flake.size > 4
                ? "0 0 8px rgba(210,235,255,0.5)"
                : "0 0 4px rgba(210,235,255,0.4)",
            ["--flake-dur" as string]: `${flake.duration}s`,
            ["--flake-delay" as string]: `${flake.delay}s`,
            ["--flake-x" as string]: `${flake.drift}px`,
            ["--flake-opacity" as string]: flake.opacity,
          }}
        />
      ))}
    </div>
  );
}

function PineShape({
  x,
  y,
  scale,
  delay = 0,
  snowy = true,
}: {
  x: number;
  y: number;
  scale: number;
  delay?: number;
  snowy?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="intro-pine" style={{ animationDelay: `${delay}s` }}>
        <rect x="-3" y="-8" width="6" height="12" fill="#04101f" />
        <path
          d="M0 -84 L-21 -48 L-11 -48 L-28 -20 L-14 -20 L-35 2 L35 2 L14 -20 L28 -20 L11 -48 L21 -48 Z"
          fill="#061a2c"
        />
        {snowy ? (
          <path
            d="M0 -84 L-21 -48 L-12 -48 L-6 -60 L0 -50 L7 -61 L13 -48 L21 -48 Z M-11 -48 L-28 -20 L-18 -20 L-12 -31 L-6 -23 L0 -33 L8 -22 L14 -20 L28 -20 L11 -48 L4 -39 L-2 -47 Z M-14 -20 L-35 2 L-24 2 L-17 -8 L-10 0 L-3 -9 L5 0 L12 -8 L19 0 L24 2 L35 2 L14 -20 L6 -11 L0 -18 L-6 -10 Z"
            fill="#cfe4ff"
            opacity="0.42"
          />
        ) : null}
      </g>
    </g>
  );
}

function HouseShape({
  x,
  y,
  scale = 1,
  delay = 0,
  windows = 2,
}: {
  x: number;
  y: number;
  scale?: number;
  delay?: number;
  windows?: number;
}) {
  const windowXs = windows === 1 ? [-5] : [-13, 5];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-22" y="-26" width="44" height="27" fill="#08172c" />
      <rect x="14" y="-44" width="6" height="12" fill="#08172c" />
      <path d="M-29 -26 L0 -48 L29 -26 Z" fill="#0b203e" />
      <path d="M-29 -26 L0 -48 L29 -26 L24 -26 L0 -43 L-24 -26 Z" fill="#cfe4ff" opacity="0.4" />
      {windowXs.map((wx, index) => (
        <rect
          key={wx}
          className="intro-window"
          x={wx}
          y="-18"
          width="8"
          height="9"
          rx="1"
          fill="#ffd78a"
          style={{ animationDelay: `${delay + index * 0.9}s` }}
        />
      ))}
    </g>
  );
}

function ChristmasTreeShape({ x, y, scale, delay = 0 }: { x: number; y: number; scale: number; delay?: number }) {
  const ornaments = [
    { cx: 0, cy: -94, r: 3, color: "#ffe2a8" },
    { cx: -14, cy: -68, r: 2.4, color: "#ff8d99" },
    { cx: 12, cy: -64, r: 2.2, color: "#bfe6ff" },
    { cx: -22, cy: -40, r: 2.6, color: "#ffe2a8" },
    { cx: 2, cy: -44, r: 2.2, color: "#ff8d99" },
    { cx: 20, cy: -36, r: 2.6, color: "#bfe6ff" },
    { cx: -12, cy: -18, r: 2.4, color: "#ffe2a8" },
    { cx: 12, cy: -16, r: 2.4, color: "#ff8d99" },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="1" rx="42" ry="7" fill="#04101f" opacity="0.6" />
      <rect x="-4" y="-8" width="8" height="12" fill="#04121f" />
      <path
        d="M0 -104 L-24 -60 L-13 -60 L-33 -26 L-18 -26 L-40 2 L40 2 L18 -26 L33 -26 L13 -60 L24 -60 Z"
        fill="#082a22"
      />
      <path
        d="M0 -104 L-24 -60 L-15 -60 L-8 -74 L0 -64 L8 -75 L15 -60 L24 -60 Z M-13 -60 L-33 -26 L-22 -26 L-15 -38 L-8 -29 L0 -40 L9 -29 L16 -38 L22 -26 L33 -26 L13 -60 L5 -49 L-2 -58 Z"
        fill="#cfe4ff"
        opacity="0.34"
      />
      <g className="intro-tree-star" style={{ animationDelay: `${delay}s` }}>
        <path
          d="M0 -124 L4 -113 L15 -113 L6 -105 L9 -94 L0 -101 L-9 -94 L-6 -105 L-15 -113 L-4 -113 Z"
          fill="#ffe2a8"
        />
      </g>
      {ornaments.map((ornament, index) => (
        <circle
          key={index}
          className="intro-ornament"
          cx={ornament.cx}
          cy={ornament.cy}
          r={ornament.r}
          fill={ornament.color}
          style={{ animationDelay: `${delay + 0.4 + index * 0.35}s` }}
        />
      ))}
    </g>
  );
}

function IntroLandscape() {
  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[54vh] max-h-[560px] w-full"
    >
      <defs>
        <linearGradient id="intro-mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#182c55" />
          <stop offset="100%" stopColor="#0a1730" />
        </linearGradient>
        <linearGradient id="intro-ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#102143" />
          <stop offset="100%" stopColor="#081428" />
        </linearGradient>
        <linearGradient id="intro-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b3562" />
          <stop offset="55%" stopColor="#102445" />
          <stop offset="100%" stopColor="#08172e" />
        </linearGradient>
      </defs>

      {/* Far mountains */}
      <path
        d="M0 302 L108 220 L206 268 L338 158 L452 236 L592 130 L722 224 L852 150 L982 236 L1110 146 L1232 224 L1342 174 L1440 236 L1440 420 L0 420 Z"
        fill="url(#intro-mtn)"
      />
      <path
        d="M283 204 L338 158 L405 204 M316 180 L338 162 L358 182 M526 180 L592 130 L661 180 M570 150 L592 134 L612 152 M771 196 L852 150 L922 196 M830 166 L852 153 L872 168 M1042 194 L1110 146 L1185 194 M1088 164 L1110 149 L1130 166"
        fill="none"
        stroke="#dcebff"
        strokeOpacity="0.32"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 332 L120 274 L250 314 L400 244 L540 304 L690 252 L830 312 L980 262 L1130 314 L1280 266 L1440 306 L1440 420 L0 420 Z"
        fill="url(#intro-ridge)"
      />

      {/* Snowfield */}
      <path
        d="M0 348 C170 326 320 352 500 338 C690 322 870 352 1060 336 C1220 322 1340 342 1440 330 L1440 420 L0 420 Z"
        fill="url(#intro-field)"
      />
      <path
        d="M0 348 C170 326 320 352 500 338 C690 322 870 352 1060 336 C1220 322 1340 342 1440 330"
        fill="none"
        stroke="#dcebff"
        strokeOpacity="0.22"
        strokeWidth="2"
      />

      {/* Distant tree line */}
      <PineShape x={40} y={370} scale={0.46} delay={0.2} />
      <PineShape x={96} y={366} scale={0.4} delay={0.9} />
      <PineShape x={282} y={368} scale={0.48} delay={0.5} />
      <PineShape x={340} y={364} scale={0.42} delay={1.1} />
      <PineShape x={694} y={364} scale={0.44} delay={0.3} />
      <PineShape x={716} y={368} scale={0.5} delay={0.8} />
      <PineShape x={900} y={364} scale={0.42} delay={0.6} />
      <PineShape x={1088} y={366} scale={0.46} delay={0.1} />
      <PineShape x={1160} y={368} scale={0.4} delay={1.0} />
      <PineShape x={1392} y={370} scale={0.48} delay={0.4} />

      {/* Midground pines */}
      <PineShape x={80} y={392} scale={1.3} delay={0} />
      <PineShape x={122} y={381} scale={0.9} delay={0.7} />
      <PineShape x={262} y={380} scale={0.85} delay={0.3} />
      <PineShape x={322} y={374} scale={0.6} delay={1.0} />
      <PineShape x={388} y={386} scale={1.05} delay={0.5} />
      <PineShape x={430} y={376} scale={0.65} delay={1.3} />
      <PineShape x={524} y={372} scale={0.55} delay={0.4} />
      <PineShape x={690} y={386} scale={0.95} delay={0.8} />
      <PineShape x={880} y={376} scale={0.7} delay={0.2} />
      <PineShape x={944} y={388} scale={1.1} delay={0.9} />
      <PineShape x={1020} y={374} scale={0.6} delay={0.6} />
      <PineShape x={1120} y={386} scale={0.95} delay={0.1} />
      <PineShape x={1178} y={376} scale={0.62} delay={1.1} />
      <PineShape x={1360} y={392} scale={1.3} delay={0.5} />

      {/* Village with warm windows */}
      <HouseShape x={150} y={374} scale={1.05} delay={0.2} windows={2} />
      <HouseShape x={214} y={368} scale={0.72} delay={1.1} windows={1} />
      <HouseShape x={470} y={372} scale={0.95} delay={0.6} windows={2} />
      <HouseShape x={760} y={370} scale={1.15} delay={0.9} windows={2} />
      <HouseShape x={826} y={366} scale={0.75} delay={0.3} windows={1} />
      <HouseShape x={1225} y={372} scale={1.0} delay={0.5} windows={2} />
      <HouseShape x={1304} y={368} scale={0.8} delay={1.4} windows={1} />

      {/* Christmas tree */}
      <ChristmasTreeShape x={600} y={386} scale={1.05} delay={0.3} />

      {/* Foreground snow bank + framing pines */}
      <path
        d="M0 398 C180 380 340 404 540 392 C740 380 930 404 1130 390 C1280 380 1370 396 1440 388 L1440 420 L0 420 Z"
        fill="#04101f"
        opacity="0.88"
      />
      <PineShape x={18} y={438} scale={2.1} delay={0.1} />
      <PineShape x={1424} y={440} scale={2.2} delay={0.9} />
      <PineShape x={932} y={420} scale={1.3} delay={0.6} />
    </svg>
  );
}

function IntroWorld({ phase, calm = false }: { phase: number; calm?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-phase={phase}
      className="intro-world pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#02050e_0%,#061024_36%,#0c1b3c_68%,#091730_100%)]" />

      {/* Stars */}
      <div className="absolute inset-0">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="intro-star absolute rounded-full bg-[#e6f2ff]"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              ["--star-dur" as string]: `${star.duration}s`,
              ["--star-delay" as string]: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Moon, halo and volumetric rays */}
      <div className="absolute top-[7%] right-[7%] sm:top-[9%] sm:right-[11%]">
        <div className="intro-moon-halo absolute top-1/2 left-1/2 size-[24rem] max-w-[86vw] rounded-full bg-[radial-gradient(circle,rgba(200,225,255,0.4),rgba(140,190,255,0.12)_42%,transparent_70%)] blur-2xl" />
        <div className="relative size-16 rounded-full bg-[radial-gradient(circle_at_36%_32%,#ffffff,#e9f2ff_46%,#bcd3f4_78%,#93b1da)] shadow-[0_0_60px_18px_rgba(185,216,255,0.3)] sm:size-24" />
        <div className="absolute top-1/2 left-1/2 h-0 w-0">
          <div
            className="intro-ray"
            style={{
              ["--ray-rot" as string]: "-36deg",
              ["--ray-dur" as string]: "14s",
              ["--ray-delay" as string]: "-3s",
            }}
          />
          <div
            className="intro-ray"
            style={{
              ["--ray-rot" as string]: "-14deg",
              ["--ray-dur" as string]: "11s",
              ["--ray-delay" as string]: "-6s",
            }}
          />
          <div
            className="intro-ray"
            style={{
              ["--ray-rot" as string]: "12deg",
              ["--ray-dur" as string]: "16s",
              ["--ray-delay" as string]: "-1s",
            }}
          />
        </div>
      </div>

      <div className="intro-fog intro-fog-a" />
      <IntroLandscape />
      <div className="intro-fog intro-fog-b" />

      {/* Drifting light motes */}
      <div className="absolute inset-0">
        {MOTES.map((mote, index) => (
          <span
            key={index}
            className="intro-mote absolute rounded-full"
            style={{
              left: `${mote.left}%`,
              top: `${mote.top}%`,
              width: mote.size,
              height: mote.size,
              background: mote.color,
              boxShadow: `0 0 10px 2px ${mote.color}`,
              ["--mote-dur" as string]: `${mote.duration}s`,
              ["--mote-delay" as string]: `${mote.delay}s`,
              ["--mote-drift" as string]: `${mote.drift}px`,
              ["--mote-opacity" as string]: mote.opacity,
            }}
          />
        ))}
      </div>

      {/* Lighting states: scene one opens in the dark, scene two turns icy, scene three goes crimson and gold */}
      <motion.div
        className="absolute inset-0 bg-[#02050c]"
        initial={{ opacity: calm ? 0 : 0.94 }}
        animate={{ opacity: calm ? 0 : phase === 0 ? 0.06 : 0 }}
        transition={{ duration: phase === 0 ? 2.3 : 0.9, ease: easeOut, delay: phase === 0 && !calm ? 0.2 : 0 }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_102%,rgba(244,190,105,0.36),rgba(244,190,105,0.08)_42%,transparent_68%)]"
        animate={{ opacity: calm ? 0.75 : phase === 0 ? 1 : phase === 1 ? 0.42 : 0.72 }}
        transition={{ duration: 1.5, ease: easeOut }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(95%_75%_at_76%_6%,rgba(159,220,255,0.36),rgba(120,170,255,0.1)_46%,transparent_72%)]"
        animate={{ opacity: calm ? 0.7 : phase === 1 ? 1 : phase === 2 ? 0.22 : 0.32 }}
        transition={{ duration: 1.2, ease: easeOut }}
      />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(100%_85%_at_50%_48%,rgba(216,76,96,0.3),rgba(244,190,105,0.15)_46%,transparent_72%)]"
        animate={{ opacity: phase === 2 ? 1 : 0 }}
        transition={{ duration: 1.2, ease: easeOut }}
      />

      <SnowLayer
        flakes={SNOW_FAR}
        className="intro-snow-far"
        style={{ ["--gust-dur" as string]: "15s", ["--gust-delay" as string]: "-4s" }}
      />
      <SnowLayer
        flakes={SNOW_MID}
        className="intro-snow-mid"
        style={{ ["--gust-dur" as string]: "11s", ["--gust-delay" as string]: "-7s" }}
      />

      <div className="absolute inset-0 opacity-20 grain" />
      <div className="absolute inset-0 bg-[radial-gradient(105%_80%_at_50%_46%,transparent_50%,rgba(2,5,12,0.74)_100%)]" />
    </div>
  );
}

function IntroFrontSnow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <SnowLayer flakes={SNOW_FRONT} />
      <SnowLayer flakes={SNOW_BOKEH} className="intro-snow-bokeh hidden sm:block" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene transitions                                                          */
/* -------------------------------------------------------------------------- */

function SceneTransition({ kind }: { kind: "sweep" | "gust" }) {
  if (kind === "sweep") {
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 overflow-hidden mix-blend-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 1.05, times: [0, 0.2, 0.62, 1], ease: "easeInOut" }}
      >
        <motion.div
          className="absolute -inset-y-[18%] left-0 w-[38vw] min-w-[220px] rotate-[14deg] bg-[linear-gradient(90deg,transparent_0%,rgba(180,224,255,0.28)_28%,rgba(255,255,255,0.85)_50%,rgba(159,220,255,0.3)_72%,transparent_100%)] blur-2xl"
          initial={{ x: "-45vw" }}
          animate={{ x: "115vw" }}
          transition={{ duration: 1.05, ease: [0.3, 0, 0.2, 1] }}
        />
        <motion.div
          className="absolute -inset-y-[10%] left-0 w-[10vw] min-w-[70px] rotate-[14deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.75),transparent)] blur-md"
          initial={{ x: "-20vw" }}
          animate={{ x: "125vw" }}
          transition={{ duration: 0.95, delay: 0.05, ease: [0.3, 0, 0.2, 1] }}
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.15, times: [0, 0.18, 0.62, 1], ease: "easeInOut" }}
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(85%_70%_at_28%_45%,rgba(255,226,190,0.26),rgba(180,215,255,0.1)_45%,transparent_74%)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.4, 0] }}
        transition={{ duration: 1.15, times: [0, 0.25, 0.6, 1] }}
      />
      <motion.div
        className="absolute -inset-y-[12%] left-0 w-[26vw] rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgba(235,245,255,0.34)_45%,rgba(255,255,255,0.62)_52%,transparent_90%)] blur-2xl"
        initial={{ x: "-35vw" }}
        animate={{ x: "120vw" }}
        transition={{ duration: 0.95, delay: 0.06, ease: [0.32, 0, 0.24, 1] }}
      />
      {GUST_BLOBS.map((blob, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full bg-white/45"
          style={{
            top: `${blob.top}%`,
            left: 0,
            width: blob.size,
            height: blob.size,
            filter: `blur(${blob.blur}px)`,
          }}
          initial={{ x: "-12vw", y: 0, opacity: 0 }}
          animate={{ x: "114vw", y: blob.y, opacity: [0, 0.85, 0.8, 0] }}
          transition={{
            duration: blob.duration,
            delay: blob.delay,
            times: [0, 0.14, 0.72, 1],
            ease: [0.3, 0, 0.35, 1],
          }}
        />
      ))}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Titles                                                                     */
/* -------------------------------------------------------------------------- */

function GradientLetters({
  text,
  shineClass,
  letterClass,
  delay = 0,
  step = 0.05,
  mode = "bloom",
}: {
  text: string;
  shineClass: string;
  letterClass?: string;
  delay?: number;
  step?: number;
  mode?: "bloom" | "rise";
}) {
  return (
    <span aria-hidden="true" className="inline-block whitespace-nowrap">
      {Array.from(text).map((letter, index) => {
        if (letter === " ") {
          return <span key={`space-${index}`} className="inline-block w-[0.3em]" />;
        }
        const letterDelay = delay + index * step;
        if (mode === "rise") {
          return (
            <span
              key={`${letter}-${index}`}
              className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom"
            >
              <motion.span
                className={cn("inline-block", shineClass, letterClass)}
                style={{ animationDelay: `${letterDelay + 0.75}s` }}
                initial={{ y: "112%", opacity: 0, rotate: 3 }}
                animate={{ y: "0%", opacity: 1, rotate: 0 }}
                transition={{ delay: letterDelay, duration: 0.85, ease: easeOut }}
              >
                {letter}
              </motion.span>
            </span>
          );
        }
        return (
          <motion.span
            key={`${letter}-${index}`}
            className={cn("inline-block", shineClass, letterClass)}
            style={{ animationDelay: `${letterDelay + 0.85}s` }}
            initial={{ opacity: 0, y: 26, scale: 1.2, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: letterDelay, duration: 0.95, ease: easeOut }}
          >
            {letter}
          </motion.span>
        );
      })}
    </span>
  );
}

function TitleMerry() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeOut } }}
      exit={{ opacity: 0, scale: 1.035, transition: { duration: 0.45, ease: EASE_EXIT } }}
      className="relative z-10 flex w-full flex-col items-center px-5 text-center sm:px-6"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scaleX: 0.3 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.28, duration: 1.0, ease: easeOut }}
        className="mb-6 flex items-center gap-3 text-[#f4d18a]"
      >
        <span className="h-px w-10 bg-linear-to-r from-transparent to-[#f4d18a]/75 sm:w-20" />
        <Snowflake className="intro-snowflake size-4" />
        <span className="h-px w-10 bg-linear-to-l from-transparent to-[#f4d18a]/75 sm:w-20" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.7, ease: easeOut }}
        className="text-[0.66rem] font-semibold tracking-[0.34em] text-[#cfe4ff]/80 uppercase sm:text-xs"
      >
        Desktop Buddy · Winter 2026
      </motion.p>

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 1.6, ease: easeOut }}
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[20rem] w-[34rem] max-w-[96vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,190,105,0.28),rgba(244,190,105,0.08)_45%,transparent_70%)] blur-3xl"
      />

      <h1 className="relative mt-5 font-display text-[clamp(2rem,8.4vw,6.6rem)] leading-[1.04] font-semibold tracking-[0.04em] drop-shadow-[0_10px_38px_rgba(237,193,115,0.3)]">
        <span className="sr-only">MERRY CHRISTMAS</span>
        <GradientLetters text="MERRY CHRISTMAS" shineClass="intro-gold-shine" mode="bloom" delay={0.42} step={0.052} />
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.85, ease: easeOut }}
        className="mt-5 max-w-md text-sm leading-relaxed text-[#d4e0f5]/80 sm:text-base"
      >
        A little winter magic is on its way to your desktop.
      </motion.p>
    </motion.div>
  );
}

function TitleWelcome() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: easeOut } }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.45, ease: EASE_EXIT } }}
      className="relative z-10 flex w-full flex-col items-center px-5 text-center sm:px-6"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scaleX: 0.2 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.12, duration: 1.3, ease: easeOut }}
        className="pointer-events-none absolute top-[44%] left-1/2 -z-10 h-px w-[min(88vw,52rem)] -translate-x-1/2 bg-linear-to-r from-transparent via-[#bfe6ff]/80 to-transparent shadow-[0_0_38px_8px_rgba(159,220,255,0.45)]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 1.5, ease: easeOut }}
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[22rem] w-[30rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.24),rgba(140,190,255,0.08)_45%,transparent_70%)] blur-3xl"
      />

      <motion.p
        initial={{ opacity: 0, y: 10, letterSpacing: "0.6em" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "0.42em" }}
        transition={{ delay: 0.14, duration: 0.75, ease: easeOut }}
        className="text-[0.68rem] font-semibold text-[#9fdcff]/85 uppercase sm:text-xs"
      >
        Welcome to
      </motion.p>

      <h1 className="mt-4 font-display text-[clamp(1.85rem,8.2vw,6.2rem)] leading-[1.06] font-semibold tracking-[0.015em] drop-shadow-[0_12px_40px_rgba(140,200,255,0.28)]">
        <span className="sr-only">DESKTOP BUDDY</span>
        <GradientLetters text="DESKTOP BUDDY" shineClass="intro-ice-shine" mode="rise" delay={0.26} step={0.042} />
      </h1>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ delay: 0.72, duration: 0.85, ease: easeOut }}
        className="hairline-ice mt-6 w-56 sm:w-80"
      />

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.88, duration: 0.75, ease: easeOut }}
        className="mt-5 max-w-md text-sm leading-relaxed text-[#d4e0f5]/80 sm:text-base"
      >
        Eighteen little companions, one snowy little world.
      </motion.p>
    </motion.div>
  );
}

function TitleEdition() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.035 }}
      animate={{ opacity: 1, scale: 1, transition: { duration: 0.58, ease: easeOut } }}
      exit={{ opacity: 0, scale: 0.985, transition: { duration: 0.55, ease: easeOut } }}
      className="relative z-10 flex w-full flex-col items-center px-5 text-center sm:px-6"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.3, ease: easeOut }}
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[26rem] w-[44rem] max-w-[98vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,76,96,0.26),rgba(244,193,115,0.14)_48%,transparent_72%)] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.55 }}
        animate={{ opacity: [0, 0.8, 0], scale: [0.55, 1.3, 1.55] }}
        transition={{ delay: 1.3, duration: 0.95, ease: "easeOut", times: [0, 0.28, 1] }}
        className="pointer-events-none absolute top-[47%] left-1/2 -z-10 h-64 w-[min(90vw,48rem)] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,transparent_58%,rgba(255,214,160,0.3)_72%,rgba(216,76,96,0.12)_86%,transparent_100%)] blur-md"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.42, 0] }}
        transition={{ delay: 1.32, duration: 0.75, times: [0, 0.22, 1], ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-[-10%] top-1/2 -z-10 h-[18rem] -translate-y-1/2 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(255,220,180,0.36),transparent_72%)] blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, scaleX: 0.3 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.1, duration: 0.9, ease: easeOut }}
        className="flex items-center gap-3 text-[#ffd7a8]"
      >
        <span aria-hidden="true" className="hairline-gold w-8 sm:w-14" />
        <p className="text-[0.64rem] font-semibold tracking-[0.36em] text-[#ffd7a8]/85 uppercase sm:text-xs">
          The special edition
        </p>
        <span aria-hidden="true" className="hairline-gold w-8 sm:w-14" />
      </motion.div>

      <h1 className="mt-4 font-display leading-[0.98] font-semibold">
        <span className="sr-only">CHRISTMAS × DEMON SLAYER UPDATE</span>

        <span
          aria-hidden="true"
          className="block font-display text-[clamp(1.9rem,7.4vw,5.6rem)] leading-[1.02] tracking-[0.035em] drop-shadow-[0_10px_38px_rgba(237,193,115,0.28)]"
        >
          <GradientLetters text="CHRISTMAS" shineClass="intro-gold-shine" mode="bloom" delay={0.2} step={0.045} />
        </span>

        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scaleX: 0.2 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.55, duration: 0.8, ease: easeOut }}
          className="my-1.5 flex items-center justify-center gap-4 sm:my-2"
        >
          <span className="hairline-gold w-12 sm:w-28" />
          <motion.span
            initial={{ rotate: -35, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.62, duration: 0.8, ease: easeOut }}
            className="font-display text-[clamp(1.3rem,4vw,2.6rem)] text-[#ff9aa8] drop-shadow-[0_0_18px_rgba(255,140,150,0.5)]"
          >
            ×
          </motion.span>
          <span className="hairline-gold w-12 sm:w-28" />
        </motion.span>

        <span
          aria-hidden="true"
          className="block font-display text-[clamp(1.75rem,7vw,5.2rem)] leading-[1.02] tracking-[0.02em]"
        >
          <motion.span
            className="inline-block whitespace-nowrap drop-shadow-[0_10px_30px_rgba(216,76,96,0.28)]"
            initial={{ scale: 1.08 }}
            animate={{ scale: [1.08, 1, 1.045, 1] }}
            transition={{ delay: 0.38, duration: 2.05, times: [0, 0.36, 0.58, 0.86], ease: easeOut }}
          >
            <GradientLetters text="DEMON SLAYER" shineClass="intro-crimson-shine" mode="rise" delay={0.38} step={0.038} />
          </motion.span>
        </span>

        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, letterSpacing: "0.2em", y: 8 }}
          animate={{ opacity: 1, letterSpacing: "0.48em", y: 0 }}
          transition={{ delay: 0.92, duration: 0.9, ease: easeOut }}
          className="mt-3 block pl-[0.48em] text-[clamp(0.68rem,1.7vw,1rem)] font-semibold text-[#cfe4ff]/90"
        >
          UPDATE
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.55, duration: 0.8, ease: easeOut }}
        className="mt-6 max-w-xl px-2 text-[0.72rem] leading-relaxed text-[#d4e0f5]/80 sm:text-sm"
      >
        18 companions · Offline personality · Offline voices · Winter Wonderland
      </motion.p>
    </motion.div>
  );
}

/**
 * Three-scene cinematic opening. Each scene has its own title treatment, the
 * winter-night world stays animated behind them, and transitions use one
 * controlled effect per cut. Skippable at any time with the visible button or
 * Escape, locks page scroll while active, and fades into the live site.
 * With reduced motion enabled the replay shows a calm static card instead of
 * the animated sequence.
 */
export function IntroSequence({ open, onDone }: IntroSequenceProps) {
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [transition, setTransition] = useState<"sweep" | "gust" | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const finish = useCallback(() => {
    doneRef.current();
  }, []);

  // Timeline
  useEffect(() => {
    if (!open) return;
    setScene(0);
    setTransition(null);
    if (reduce) return;

    const timers: number[] = [];
    let elapsed = 0;
    for (let index = 1; index < SCENES.length; index += 1) {
      elapsed += SCENES[index - 1].ms;
      const nextScene = index;
      const kind: "sweep" | "gust" = nextScene === 1 ? "sweep" : "gust";
      timers.push(
        window.setTimeout(() => {
          setScene(nextScene);
          setTransition(kind);
          timers.push(
            window.setTimeout(() => {
              setTransition((current) => (current === kind ? null : current));
            }, 1250),
          );
        }, elapsed),
      );
    }
    const total = SCENES.reduce((sum, entry) => sum + entry.ms, 0);
    timers.push(window.setTimeout(() => finish(), total));

    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [finish, open, reduce]);

  // Scroll lock, Escape to skip, focus the skip control for keyboard users.
  useEffect(() => {
    if (!open) return;
    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => skipRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [finish, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Desktop Buddy Christmas intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: easeOut } }}
          className="fixed inset-0 z-[200] flex touch-none flex-col items-center justify-center overflow-hidden bg-[#03070f] text-white"
          onWheel={(event) => event.preventDefault()}
          onTouchMove={(event) => event.preventDefault()}
        >
          <IntroWorld phase={scene} calm={reduce === true} />

          {/* Readability scrim under the titles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[8] bg-[radial-gradient(64%_48%_at_50%_50%,rgba(2,6,15,0.55),transparent_100%)]"
          />

          {!reduce && <IntroFrontSnow />}

          {!reduce && (
            <AnimatePresence>
              {transition ? <SceneTransition key={transition} kind={transition} /> : null}
            </AnimatePresence>
          )}

          {/* Skip intro */}
          <button
            ref={skipRef}
            type="button"
            onClick={finish}
            className="absolute top-4 right-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[0.76rem] font-semibold text-[#dbe8ff] backdrop-blur-md transition-colors duration-200 hover:border-[#f4d18a]/50 hover:bg-white/10 hover:text-white focus-visible:outline-[#9fdcff] sm:top-6 sm:right-6"
          >
            Skip intro
            <ChevronsRight className="size-3.5" aria-hidden="true" />
          </button>

          {reduce ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 flex flex-col items-center px-6 text-center"
            >
              <p className="text-[0.68rem] font-semibold tracking-[0.32em] text-[#9fdcff]/80 uppercase">
                Christmas × Demon Slayer Update
              </p>
              <h1 className="gold-gradient-text mt-4 font-display text-[clamp(2.1rem,7vw,4.8rem)] leading-tight font-semibold">
                Desktop Buddy
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#c7d5ee]/80">
                Welcome to the Christmas × Demon Slayer Edition. Eighteen companions are waiting
                in the snow.
              </p>
              <button
                type="button"
                onClick={finish}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#edc173] px-6 py-3 text-sm font-bold text-[#1b1408] transition-colors hover:bg-[#ffe2a8]"
              >
                Enter the winter world
              </button>
            </motion.div>
          ) : (
            <div
              aria-live="polite"
              className="relative z-10 flex min-h-[52vh] w-full items-center justify-center"
            >
              <AnimatePresence mode="wait" initial={false}>
                {scene === 0 ? <TitleMerry key="merry" /> : null}
                {scene === 1 ? <TitleWelcome key="welcome" /> : null}
                {scene === 2 ? <TitleEdition key="edition" /> : null}
              </AnimatePresence>
            </div>
          )}

          {/* scene progress */}
          {!reduce && (
            <div className="absolute bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5">
              {SCENES.map((entry, index) => (
                <span
                  key={entry.id}
                  aria-hidden="true"
                  className={
                    index === scene
                      ? "h-1.5 w-7 rounded-full bg-[#f4d18a] transition-all duration-500"
                      : index < scene
                        ? "h-1.5 w-4 rounded-full bg-[#f4d18a]/45 transition-all duration-500"
                        : "h-1.5 w-1.5 rounded-full bg-white/20 transition-all duration-500"
                  }
                />
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
