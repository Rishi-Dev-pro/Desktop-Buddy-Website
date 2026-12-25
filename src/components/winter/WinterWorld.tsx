import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Deterministic star field: positions are stable across renders. */
const STARS = Array.from({ length: 44 }, (_, index) => {
  const a = (index * 73 + 17) % 100;
  const b = (index * 37 + 11) % 58;
  const size = index % 6 === 0 ? 2.2 : index % 3 === 0 ? 1.5 : 1;
  return {
    left: `${a}%`,
    top: `${b}%`,
    size,
    delay: `${((index * 13) % 50) / 10}s`,
    duration: `${2.2 + ((index * 7) % 26) / 10}s`,
    warm: index % 5 === 0,
  };
});

const TREE_LIGHTS = [
  [38, 142, "#ffd98a"],
  [72, 128, "#ff9fb5"],
  [101, 150, "#9fdcff"],
  [56, 176, "#ffd98a"],
  [118, 178, "#ffe7b3"],
  [82, 204, "#ff9fb5"],
  [40, 232, "#9fdcff"],
  [126, 230, "#ffd98a"],
  [64, 258, "#ffb3c7"],
  [108, 266, "#ffe7b3"],
  [88, 290, "#9fdcff"],
  [52, 304, "#ffd98a"],
  [122, 306, "#ff9fb5"],
  [80, 330, "#ffe7b3"],
  [100, 344, "#ffd98a"],
] as const;

function Pine({
  x,
  y,
  scale,
  fill,
  snow = 0.24,
}: {
  x: number;
  y: number;
  scale: number;
  fill: string;
  snow?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-2.5} y={-8} width={5} height={12} fill="#0a1428" />
      <path d="M0 -74 L21 -40 L10 -40 L29 -12 L14 -12 L33 12 L-33 12 L-14 -12 L-29 -12 L-10 -40 L-21 -40 Z" fill={fill} />
      <path
        d="M0 -74 L21 -40 L14 -36 L4 -52 L-2 -34 L-10 -40 Z M8 -34 L29 -12 L19 -8 L7 -24 L-1 -8 L-14 -12 Z"
        fill="#e8f2ff"
        opacity={snow}
      />
    </g>
  );
}

function SantaSvg() {
  return (
    <svg viewBox="0 0 250 96" className="w-full overflow-visible" aria-hidden="true">
      {/* rein harness */}
      <path d="M104 58 C132 48 154 48 178 55" stroke="#b28a4a" strokeWidth="1.3" fill="none" opacity="0.8" />
      <path d="M104 63 C128 72 150 68 166 60" stroke="#b28a4a" strokeWidth="1" fill="none" opacity="0.6" />

      {/* lead reindeer */}
      <g transform="translate(178 26)">
        <path d="M2 30 C-4 20 2 12 12 13 L34 13 C43 13 48 19 48 26 L46 42 L42 42 L40 31 L12 31 L8 46 L4 46 L6 28 C0 30 -1 32 2 30 Z" fill="#40608f" />
        <path d="M14 31 L10 45 M40 31 L42 44" stroke="#2c456e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M46 20 L56 16 L57 22 L47 25 Z" fill="#4b6d9e" />
        <path d="M52 16 L50 7 M54 16 L58 8 M49 11 L45 5 M58 11 L63 7" stroke="#7897c4" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <circle cx="57" cy="20" r="1.7" fill="#ff6b6b" />
        <circle cx="53" cy="17.5" r="1.1" fill="#ffdd97" />
      </g>

      {/* sleigh + Santa */}
      <g transform="translate(8 24)">
        <path d="M2 36 C2 46 9 52 24 52 L70 52 C80 52 86 46 86 38 L80 38 C78 44 72 47 64 47 L20 47 C11 47 8 42 8 35 Z" fill="#8f2f3f" />
        <path d="M8 35 C8 28 14 24 24 24 L64 24 C72 24 78 29 80 36 L8 36 Z" fill="#b03a4a" />
        <path d="M6 54 L88 54 M88 54 C94 54 96 49 96 44" stroke="#e7bd77" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <path d="M8 40 L80 40" stroke="#f4d18a" strokeWidth="1" opacity="0.5" />

        {/* sack */}
        <path d="M20 24 C16 14 22 6 32 8 C40 10 40 18 36 24 Z" fill="#5c6f8f" />
        <path d="M22 11 C26 15 32 15 36 12" stroke="#ffd98a" strokeWidth="1.6" fill="none" />

        {/* Santa */}
        <g transform="translate(42 2)">
          <path d="M4 36 C4 24 10 18 20 18 C30 18 36 24 36 36 L34 42 L6 42 Z" fill="#b03a4a" />
          <path d="M6 42 L34 42" stroke="#f2f7ff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="20" cy="13" r="8.5" fill="#f6d9c4" />
          <path d="M11 12 C11 3 20 -2 28 2 L29 6 C36 8 34 16 30 17 C26 12 18 10 13 16 Z" fill="#b03a4a" />
          <path d="M10 11 C10 16 14 20 20 21 C26 20 29 16 29 12 C25 17 16 15 10 11 Z" fill="#f2f7ff" />
          <circle cx="35" cy="7" r="2.4" fill="#f2f7ff" />
          <circle cx="17" cy="14" r="1" fill="#22304a" />
          {/* lantern */}
          <circle cx="38" cy="30" r="8" fill="#ffcf7a" opacity="0.18" className="lantern-glow" />
          <circle cx="38" cy="30" r="2.6" fill="#ffe3a1" className="lantern-glow" />
        </g>
      </g>
    </svg>
  );
}

/**
 * The living winter world that sits behind every section.
 * Layer order: night sky -> moon -> distant snow mountains -> mid-ground
 * pines, village roofs, lanterns and the Christmas tree -> foreground fog and
 * snow bank. Santa and the reindeer drift across the sky on a slow loop.
 */
export function WinterWorld() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const farY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  // Santa and the moon belong to the hero sky; they fade to distant silhouettes
  // once you scroll so fixed scenery never fights the section content.
  const santaOpacity = useTransform(scrollY, [0, 460], [0.92, 0.22]);
  const moonOpacity = useTransform(scrollY, [0, 340], [1, 0.2]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#050a16_0%,#081126_28%,#0b1730_58%,#091226_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[65vh] bg-[radial-gradient(60%_60%_at_72%_0%,rgba(120,170,255,0.18),transparent_70%)]" />

      <div className="absolute inset-0">
        {STARS.map((star, index) => (
          <span
            key={index}
            className="twinkle absolute rounded-full"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              background: star.warm ? "#ffe3a8" : "#d8eaff",
              boxShadow: star.warm
                ? "0 0 6px rgba(255,220,150,0.75)"
                : "0 0 5px rgba(190,220,255,0.65)",
              ["--twinkle-delay" as string]: star.delay,
              ["--twinkle-dur" as string]: star.duration,
            }}
          />
        ))}
      </div>

      {/* Moon — desktop only, tucked into the sky gap below the header */}
      <motion.div
        style={{ opacity: moonOpacity }}
        className="absolute top-[10vh] left-[41%] hidden lg:block"
      >
        <div className="intro-glow absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(198,225,255,0.28),transparent_66%)] blur-2xl" />
        <div className="relative size-20 rounded-full bg-[radial-gradient(circle_at_36%_32%,#ffffff_0%,#e9f2ff_46%,#bcd3f4_78%,#93b1da_100%)] shadow-[0_0_46px_14px_rgba(185,216,255,0.3)]" />
        <div className="absolute top-4 left-6 size-4 rounded-full bg-[#c7dcf5]/50 blur-[1px]" />
        <div className="absolute top-12 left-14 size-3 rounded-full bg-[#c7dcf5]/40 blur-[1px]" />
      </motion.div>

      {/* Distant snow mountains */}
      <motion.div
        style={{ y: farY }}
        className="absolute inset-x-0 bottom-0 h-[76vh] min-h-[460px] opacity-80"
      >
        <svg
          viewBox="0 0 1440 620"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="mtn-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22386a" />
              <stop offset="55%" stopColor="#15264a" />
              <stop offset="100%" stopColor="#0d1932" />
            </linearGradient>
            <linearGradient id="mtn-near" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#192d55" />
              <stop offset="100%" stopColor="#0b1730" />
            </linearGradient>
            <linearGradient id="snowcap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8f3ff" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#a8c4ec" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* far ridge */}
          <path
            d="M0 430 L80 372 L150 405 L252 300 L330 366 L420 322 L520 398 L628 342 L742 408 L864 338 L966 392 L1088 314 L1188 390 L1312 334 L1440 404 L1440 620 L0 620 Z"
            fill="url(#mtn-far)"
            opacity="0.85"
          />
          <path
            d="M252 300 L292 348 L272 352 L252 332 L232 356 L210 350 Z M420 322 L456 362 L438 366 L420 348 L402 370 L384 364 Z M864 338 L904 378 L884 382 L864 362 L846 384 L826 378 Z M1088 314 L1130 356 L1110 360 L1088 340 L1068 362 L1048 356 Z M1312 334 L1352 374 L1332 378 L1312 358 L1294 380 L1274 374 Z"
            fill="url(#snowcap)"
          />
          <path
            d="M0 480 L110 430 L220 470 L340 410 L470 462 L600 418 L740 474 L880 424 L1000 470 L1140 420 L1270 468 L1380 432 L1440 456 L1440 620 L0 620 Z"
            fill="url(#mtn-near)"
            opacity="0.96"
          />
          <path
            d="M340 410 L384 448 L360 452 L340 434 L318 456 L296 450 Z M600 418 L642 454 L620 458 L600 442 L580 462 L558 456 Z M880 424 L920 460 L898 464 L880 448 L860 468 L840 462 Z M1140 420 L1182 456 L1160 460 L1140 444 L1120 462 L1100 456 Z"
            fill="url(#snowcap)"
            opacity="0.8"
          />

          {/* distant pines */}
          <g opacity="0.85">
            {[40, 95, 150, 480, 530, 590, 650, 720, 770, 940, 1000, 1060, 1210, 1265, 1320, 1380, 1420].map(
              (x, index) => (
                <Pine
                  key={x}
                  x={x}
                  y={594 + (index % 3) * 6}
                  scale={0.82 + ((index * 7) % 5) * 0.08}
                  fill={index % 2 === 0 ? "#0b1930" : "#0e1e3a"}
                  snow={0.16}
                />
              ),
            )}
          </g>
        </svg>
      </motion.div>

      {/* Mid-ground: village, lanterns, Christmas tree, drifting fog */}
      <motion.div
        style={{ y: midY }}
        className="absolute inset-x-0 bottom-0 h-[66vh] min-h-[420px] opacity-75"
      >
        <svg
          viewBox="0 0 1440 540"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <radialGradient id="lantern-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#ffb85c" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ffb85c" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="window-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe3a1" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#ffe3a1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="tree-green" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b4a43" />
              <stop offset="100%" stopColor="#0d2b2a" />
            </linearGradient>
            <linearGradient id="snow-bank" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dcebff" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0a142a" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* mid pines */}
          <Pine x={470} y={512} scale={1.45} fill="#0b1c34" snow={0.2} />
          <Pine x={530} y={520} scale={1.1} fill="#0d2038" snow={0.2} />
          <Pine x={1360} y={520} scale={1.5} fill="#0b1c34" snow={0.2} />
          <Pine x={1298} y={522} scale={1.05} fill="#0d2038" snow={0.2} />
          <Pine x={720} y={526} scale={1.2} fill="#0c1d35" snow={0.18} />

          {/* Christmas tree */}
          <g transform="translate(150 0)">
            <ellipse cx={0} cy={482} rx={78} ry={12} fill="#050b16" opacity="0.55" />
            <rect x={-7} y={448} width={14} height={34} rx={3} fill="#3a2a1e" />
            <path d="M0 92 L58 176 L30 174 L78 264 L44 262 L102 366 L54 362 L120 466 L-120 466 L-54 362 L-102 366 L-44 262 L-78 264 L-30 174 L-58 176 Z" fill="url(#tree-green)" />
            <path d="M0 92 L58 176 L38 174 L4 132 L-22 168 L-30 174 L-58 176 Z M30 174 L78 264 L56 260 L22 208 L-6 248 L-44 262 L-44 262 L-30 240 L-78 264 L-30 174 Z M62 262 L102 366 L78 360 L38 296 L2 346 L-54 362 L-54 362 L-36 320 L-102 366 L-44 262 Z" fill="#dcecff" opacity="0.2" />
            {/* lights */}
            {TREE_LIGHTS.map(([x, y, color], index) => (
              <g key={index}>
                <circle cx={x - 150} cy={y} r={5} fill={color} opacity="0.18" />
                <circle
                  cx={x - 150}
                  cy={y}
                  r={2.6}
                  fill={color}
                  className="twinkle"
                  style={{
                    ["--twinkle-delay" as string]: `${(index * 0.37) % 2.4}s`,
                    ["--twinkle-dur" as string]: `${2.2 + (index % 4) * 0.5}s`,
                  }}
                />
              </g>
            ))}
            {/* star */}
            <g transform="translate(-150 78)">
              <circle cx={0} cy={0} r={20} fill="#ffd98a" opacity="0.16" className="lantern-glow" />
              <path d="M0 -13 L3.4 -4.2 L12.6 0 L3.4 4.2 L0 13 L-3.4 4.2 L-12.6 0 L-3.4 -4.2 Z" fill="#ffe4a6" />
            </g>
          </g>

          {/* village roofs (right) */}
          <g>
            {/* house 1 */}
            <g transform="translate(1010 388)">
              <circle cx={60} cy={52} r={34} fill="url(#window-glow)" />
              <rect x={16} y={38} width={88} height={64} rx={3} fill="#1b2c4d" />
              <path d="M4 42 L60 4 L116 42 Z" fill="#9dbbe0" />
              <path d="M4 42 L60 4 L116 42 L108 42 L60 12 L12 42 Z" fill="#e8f3ff" opacity="0.55" />
              <rect x={30} y={54} width={16} height={20} rx={1.5} fill="#ffd98a" opacity="0.9" />
              <rect x={66} y={54} width={16} height={20} rx={1.5} fill="#ffd98a" opacity="0.75" />
              <rect x={48} y={78} width={18} height={24} rx={1.5} fill="#0e1930" />
              <path d="M16 38 L104 38" stroke="#dbeafe" strokeWidth="3" opacity="0.55" />
            </g>
            {/* house 2 */}
            <g transform="translate(1136 410)">
              <circle cx={48} cy={44} r={26} fill="url(#window-glow)" />
              <rect x={12} y={34} width={72} height={52} rx={3} fill="#172846" />
              <path d="M2 38 L48 8 L94 38 Z" fill="#8fadd4" />
              <path d="M2 38 L48 8 L94 38 L86 38 L48 16 L10 38 Z" fill="#e8f3ff" opacity="0.5" />
              <rect x={26} y={46} width={13} height={16} rx={1} fill="#ffd98a" opacity="0.85" />
              <rect x={54} y={46} width={13} height={16} rx={1} fill="#ffcf7a" opacity="0.7" />
              <rect x={36} y={66} width={14} height={20} rx={1} fill="#0d1830" />
            </g>
            {/* house 3 */}
            <g transform="translate(1244 398)">
              <circle cx={44} cy={40} r={24} fill="url(#window-glow)" />
              <rect x={10} y={32} width={68} height={50} rx={3} fill="#1a2b4b" />
              <path d="M0 36 L44 6 L88 36 Z" fill="#a7c3e6" />
              <path d="M0 36 L44 6 L88 36 L80 36 L44 14 L8 36 Z" fill="#eef6ff" opacity="0.55" />
              <rect x={24} y={44} width={14} height={16} rx={1} fill="#ffd98a" opacity="0.85" />
              <rect x={50} y={44} width={14} height={16} rx={1} fill="#ffd98a" opacity="0.7" />
              <rect x={32} y={62} width={14} height={20} rx={1} fill="#0c1730" />
            </g>
          </g>

          {/* lantern posts */}
          {[
            { x: 386, y: 330, s: 1 },
            { x: 676, y: 372, s: 0.86 },
            { x: 940, y: 396, s: 0.74 },
          ].map((post, index) => (
            <g key={index} transform={`translate(${post.x} ${post.y}) scale(${post.s})`}>
              <circle cx={0} cy={34} r={52} fill="url(#lantern-glow)" className="lantern-glow" />
              <rect x={-2} y={40} width={4} height={150} fill="#23365a" />
              <path d="M-20 30 L20 30 L12 20 L-12 20 Z" fill="#263a60" />
              <rect x={-9} y={30} width={18} height={24} rx={4} fill="#ffd98a" opacity="0.95" />
              <path d="M-12 30 L12 30 M-8 55 L8 55 M0 20 L0 55" stroke="#3a2a1e" strokeWidth="1.6" opacity="0.6" />
              <path d="M-16 56 L16 56 L20 62 L-20 62 Z" fill="#e8f3ff" opacity="0.55" />
            </g>
          ))}

          {/* snow banks */}
          <path d="M0 470 C140 452 240 480 380 470 C540 458 660 486 820 474 C980 462 1120 480 1260 468 C1350 460 1400 466 1440 462 L1440 540 L0 540 Z" fill="url(#snow-bank)" />
          <path d="M0 506 C180 492 330 516 500 504 C700 490 860 516 1040 504 C1200 494 1330 508 1440 500 L1440 540 L0 540 Z" fill="#07101f" opacity="0.85" />
        </svg>
      </motion.div>

      {/* soft fog + bottom vignette */}
      <div className="absolute inset-x-0 bottom-0 h-[36vh] bg-[linear-gradient(180deg,transparent,rgba(159,220,255,0.05)_42%,rgba(5,10,22,0.6))]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_20%,transparent_55%,rgba(4,8,18,0.55)_100%)]" />

      {/* Santa and reindeer crossing the distant sky */}
      {!reduce && (
        <motion.div style={{ opacity: santaOpacity }} className="absolute inset-0">
          <div className="santa-sled absolute top-[7.5vh] left-0 w-[170px] max-w-[36vw] sm:top-[11vh] sm:w-[210px]">
            <div className="santa-bob">
              <SantaSvg />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
