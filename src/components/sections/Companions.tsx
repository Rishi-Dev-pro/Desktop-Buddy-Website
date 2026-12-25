import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { cn } from "../../lib/cn";
import { easeOut } from "../../lib/motion";
import {
  characterFilters,
  expansionCharacters,
  featuredCharacter,
  matchesCharacterFilter,
  originalPrimaryCharacters,
  type Character,
  type CharacterFilter,
} from "../../data/characters";
import { fallbackMotion, motionProfiles } from "../../data/motionProfiles";
import { AnimatedSprite } from "../ui/AnimatedSprite";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { CharacterParticles } from "../winter/CharacterParticles";
import { RigCharacter } from "../winter/RigCharacter";

const animationStates = [
  "idle",
  "happy",
  "excited",
  "sad",
  "thinking",
  "sleeping",
  "talking",
  "typing",
  "watching",
  "listening",
  "hugging",
  "walking",
];

/** Shared hover / focus / touch-press state with a short touch linger. */
function useActiveInteraction() {
  const [active, setActive] = useState(false);
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const enable = () => {
    clearTimer();
    setActive(true);
  };

  const disable = () => {
    clearTimer();
    setActive(false);
  };

  const tap = (event: React.PointerEvent) => {
    if (event.pointerType === "mouse") return;
    enable();
    clearTimer();
    timer.current = window.setTimeout(() => setActive(false), 1900);
  };

  useEffect(() => clearTimer, []);

  return {
    active,
    hoverProps: {
      onMouseEnter: enable,
      onMouseLeave: disable,
      onFocus: enable,
      onBlur: disable,
    },
    tapProps: { onPointerDown: tap },
  };
}

function hoverTarget(profile: (typeof fallbackMotion)) {
  return {
    y: profile.hover.y ?? 0,
    x: profile.hover.x ?? 0,
    rotate: profile.hover.rotate ?? 0,
    scale: profile.hover.scale ?? 1,
    ...(profile.hover.skewX !== undefined ? { skewX: profile.hover.skewX } : {}),
  };
}

const REST = { y: 0, x: 0, rotate: 0, scale: 1, skewX: 0 };

export function Companions() {
  const [filterId, setFilterId] = useState<CharacterFilter>("all");
  const filtered = expansionCharacters.filter((character) =>
    matchesCharacterFilter(character, filterId),
  );

  return (
    <section id="companions" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Meet the companions"
            title={
              <>
                Eighteen little personalities.
                <br className="hidden sm:block" /> One winter desktop.
              </>
            }
            description="Every buddy shares the same animation engine and personality framework, but each one has its own art, voice and way of keeping you company. Hover, tap or focus a card to wake it up."
            className="max-w-2xl"
          />
          <Reveal delay={0.12}>
            <p className="max-w-xs text-sm leading-relaxed text-muted lg:text-right">
              Five original companions, six Demon Slayer fan-tributes and seven seasonal and guest
              friends — all included in v2.0.0.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 flex items-center gap-3">
          <h3 className="font-display text-[1.35rem] font-semibold text-ink">The original five</h3>
          <span className="hairline-gold hidden flex-1 sm:block" />
          <span className="text-[0.7rem] font-semibold tracking-[0.12em] text-muted uppercase">
            Desktop Buddy originals
          </span>
        </div>

        {/* Original five — preserve the existing card presentation and featured layout. */}
        <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:gap-6" step={0.06}>
          {originalPrimaryCharacters.map((character) => (
            <StaggerItem key={character.id} className="h-full">
              <OriginalCard character={character} />
            </StaggerItem>
          ))}
        </Stagger>

        <FeaturedCutie />

        {/* Expansion library — all thirteen new companions from v2.0.0. */}
        <div id="character-library" className="mt-16 scroll-mt-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Character library</p>
              <h3 className="mt-3 text-[1.85rem] leading-tight font-semibold text-ink sm:text-[2.3rem]">
                Thirteen new arrivals.
              </h3>
              <p className="mt-3 max-w-xl text-[0.94rem] leading-relaxed text-muted">
                All eighteen companions live in Desktop Buddy v2.0.0. These thirteen use the
                application&apos;s layered 2.5D rigs — hover or tap a card for its own reaction,
                and open the details to read more.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter the new companions"
            >
              {characterFilters.map((filter) => {
                const selected = filterId === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFilterId(filter.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.72rem] font-semibold transition-colors duration-[180ms] ease-out-soft",
                      selected
                        ? "border-[#f4d18a]/60 bg-[#f4d18a]/[0.14] text-[#ffe2a8]"
                        : "border-white/12 bg-white/[0.03] text-ink-soft hover:border-[#9fdcff]/35 hover:text-white",
                    )}
                  >
                    {filter.label}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[0.6rem] tabular-nums",
                        selected ? "bg-[#f4d18a]/20 text-[#ffe2a8]" : "bg-white/[0.06] text-muted",
                      )}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((character, index) => (
                <motion.div
                  key={character.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.26, ease: easeOut }}
                  className={cn("h-full", index % 4 === 0 && "sm:col-span-2")}
                >
                  <ExpansionCard character={character} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
            Demon Slayer characters are unofficial fan-tribute companions. Steve is an unofficial
            Minecraft fan tribute. See the{" "}
            <a
              href="#credits"
              className="font-semibold text-[#f4d18a] underline decoration-[#f4d18a]/30 underline-offset-4 hover:decoration-[#f4d18a]"
            >
              credits and disclaimer
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

function OriginalCard({ character }: { character: Character }) {
  const profile = motionProfiles[character.id] ?? fallbackMotion;
  const reduce = useReducedMotion();
  const { active, hoverProps, tapProps } = useActiveInteraction();

  return (
    <article
      {...hoverProps}
      {...tapProps}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-4xl border p-6 transition-[transform,box-shadow,border-color] duration-[280ms] ease-out-soft hover:-translate-y-1 hover:shadow-lift focus-within:shadow-lift sm:p-7",
        character.accent.surface,
        character.accent.border,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-linear-to-b to-transparent opacity-60 blur-2xl",
          character.accent.glow,
        )}
      />
      <CharacterParticles
        type={profile.particle}
        count={profile.particleCount}
        active={active && !reduce}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[1.65rem] leading-tight font-semibold text-ink">
            {character.name}
          </h3>
          <p
            className={cn(
              "mt-1 text-[0.7rem] font-bold tracking-[0.14em] uppercase",
              character.accent.text,
            )}
          >
            {character.species}
          </p>
        </div>
        <span aria-hidden="true" className={cn("mt-1.5 size-2.5 rounded-full", character.accent.dot)} />
      </div>

      <div className="relative my-5 flex flex-1 items-center justify-center">
        <div
          className="card-float"
          style={{
            ["--float-y" as string]: `${profile.idle.y}px`,
            ["--float-r" as string]: `${profile.idle.rotate}deg`,
            ["--idle-duration" as string]: `${profile.idle.duration}s`,
          }}
        >
          <motion.div
            animate={active && !reduce ? hoverTarget(profile) : REST}
            transition={{
              type: "spring",
              stiffness: profile.hover.stiffness,
              damping: profile.hover.damping,
            }}
          >
            <AnimatedSprite
              characterId={character.spriteDir}
              frames={character.idleFrames}
              frameMs={character.idleFrameMs}
              playing={active}
              alt={`${character.name}, ${character.species.toLowerCase()} companion from Desktop Buddy`}
              size={192}
              className="h-40 w-40 drop-shadow-[0_16px_24px_rgba(0,0,0,0.45)] transition-transform duration-[420ms] ease-out-soft group-hover:scale-[1.03] sm:h-44 sm:w-44"
            />
          </motion.div>
        </div>
      </div>

      <p className="relative text-[0.9rem] leading-relaxed text-ink-soft/85">{character.tagline}</p>

      <ul className="relative mt-4 flex flex-wrap gap-1.5">
        {character.traits.map((trait) => (
          <li
            key={trait}
            className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.7rem] font-semibold text-ink-soft"
          >
            {trait}
          </li>
        ))}
      </ul>

      <p className="relative mt-3 text-[0.64rem] font-semibold tracking-[0.1em] text-muted/80 uppercase">
        {character.originLabel}
      </p>
    </article>
  );
}

function FeaturedCutie() {
  const reduce = useReducedMotion();
  const profile = motionProfiles[featuredCharacter.id] ?? fallbackMotion;
  const { active, hoverProps, tapProps } = useActiveInteraction();

  return (
    <Reveal delay={0.06} className="mt-6">
      <article
        {...hoverProps}
        {...tapProps}
        className="relative overflow-hidden rounded-5xl border border-[#f287a8]/25 bg-linear-to-br from-[#2e1a2e] via-[#1a1a35] to-[#111a33] p-7 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,190,215,0.25)_0.8px,transparent_0.8px)] [background-size:18px_18px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(242,135,168,0.3),transparent_65%)] blur-2xl"
        />
        <CharacterParticles
          type={profile.particle}
          count={profile.particleCount}
          active={active && !reduce}
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f287a8]/35 bg-white/[0.06] px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-[#ffc1d8] uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Handmade, stitch by stitch
            </span>

            <h3 className="font-display mt-5 text-[2.1rem] leading-none font-semibold text-ink sm:text-[2.6rem]">
              {featuredCharacter.name}
            </h3>
            <p className="mt-2 text-[0.72rem] font-bold tracking-[0.16em] text-[#ffc1d8] uppercase">
              {featuredCharacter.species}
            </p>

            <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft/90">
              {featuredCharacter.description}
            </p>

            <p className="mt-4 max-w-lg text-[0.92rem] leading-relaxed text-muted">
              Crocheted from soft pink yarn and animated frame by frame, she is the original
              companion with the complete set of twelve states — she will walk across your screen,
              listen while you type, and curl up when it gets late.
            </p>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {animationStates.map((state) => (
                <li
                  key={state}
                  className="rounded-full border border-[#f287a8]/25 bg-white/[0.05] px-2.5 py-1 text-[0.68rem] font-semibold text-[#ffc9da]"
                >
                  {state}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="absolute size-64 rounded-full border border-dashed border-[#f287a8]/35 sm:size-80"
            />
            <span
              aria-hidden="true"
              className="absolute size-48 rounded-full bg-[#f287a8]/10 blur-md sm:size-60"
            />
            <div className="relative">
              <div
                className="card-float"
                style={{
                  ["--float-y" as string]: `${profile.idle.y}px`,
                  ["--float-r" as string]: `${profile.idle.rotate}deg`,
                  ["--idle-duration" as string]: `${profile.idle.duration}s`,
                }}
              >
                <motion.div
                  animate={active && !reduce ? hoverTarget(profile) : REST}
                  transition={{
                    type: "spring",
                    stiffness: profile.hover.stiffness,
                    damping: profile.hover.damping,
                  }}
                >
                  <AnimatedSprite
                    characterId={featuredCharacter.spriteDir}
                    frames={featuredCharacter.idleFrames}
                    frameMs={featuredCharacter.idleFrameMs}
                    playing={active}
                    alt="cutie gadhi, a pink crocheted octopus companion with a smiling embroidered face"
                    size={320}
                    className="relative h-56 w-56 drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)] sm:h-64 sm:w-64"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </article>
    </Reveal>
  );
}

const FLOURISH_CLASS: Record<string, string> = {
  squish: "flourish-squish",
  wobble: "flourish-wobble",
  jiggle: "flourish-jiggle",
  spin: "flourish-spin",
  glow: "flourish-glow",
};

function ExpansionCard({ character, index }: { character: Character; index: number }) {
  const profile = motionProfiles[character.id] ?? fallbackMotion;
  const reduce = useReducedMotion();
  const [expanded, setExpanded] = useState(false);
  const { active, hoverProps, tapProps } = useActiveInteraction();
  const wide = index % 4 === 0;
  const detailId = `character-detail-${character.id}`;
  const flourishClass = FLOURISH_CLASS[profile.flourish];

  return (
    <motion.article
      layout
      {...hoverProps}
      {...tapProps}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-4xl border p-5 shadow-[0_18px_44px_-30px_rgba(0,0,0,0.9)] transition-[border-color] duration-300 hover:border-[#9fdcff]/35 sm:p-6",
        character.accent.surface,
        character.accent.border,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-linear-to-b to-transparent opacity-55 blur-2xl",
          character.accent.glow,
        )}
      />
      <CharacterParticles
        type={profile.particle}
        count={profile.particleCount}
        active={active && !reduce}
      />

      <div
        className={cn(
          "relative flex h-full flex-col",
          wide && "sm:flex-row sm:items-center sm:gap-5",
        )}
      >
        <div className={cn("relative flex flex-col", wide && "sm:w-[45%] sm:shrink-0")}>
          <div className="flex items-start justify-between gap-3">
            <span
              className={cn(
                "inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.58rem] font-bold tracking-[0.1em] uppercase",
                character.accent.text,
              )}
            >
              {character.originLabel}
            </span>
            <span className="font-display text-xs text-white/25 tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <div className="relative my-3 flex flex-1 items-center justify-center sm:my-2">
            <div
              className="card-float"
              style={{
                ["--float-y" as string]: `${profile.idle.y}px`,
                ["--float-r" as string]: `${profile.idle.rotate}deg`,
                ["--idle-duration" as string]: `${profile.idle.duration}s`,
              }}
            >
              <motion.div
                animate={active && !reduce ? hoverTarget(profile) : REST}
                transition={{
                  type: "spring",
                  stiffness: profile.hover.stiffness,
                  damping: profile.hover.damping,
                }}
              >
                <div className={cn(active && !reduce && flourishClass)}>
                  <RigCharacter
                    characterId={character.appId}
                    alt={`${character.name}, ${character.species.toLowerCase()} companion from Desktop Buddy`}
                    active={active}
                    expressions={profile.expressions}
                    expressionMs={profile.expressionMs}
                    eager={index < 4}
                    className="h-40 w-40 drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)] sm:h-44 sm:w-44"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className={cn("relative flex flex-col", wide && "sm:flex-1")}>
          <h3 className="font-display text-[1.5rem] leading-tight font-semibold text-ink">
            {character.name}
          </h3>
          <p
            className={cn(
              "mt-0.5 text-[0.68rem] font-bold tracking-[0.13em] uppercase",
              character.accent.text,
            )}
          >
            {character.species}
          </p>
          <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-soft/85">
            {character.tagline}
          </p>

          <ul className="mt-3 flex flex-wrap gap-1.5">
            {character.traits.slice(0, wide ? 3 : 2).map((trait) => (
              <li
                key={trait}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.66rem] font-semibold text-ink-soft"
              >
                {trait}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls={detailId}
            className="mt-3.5 inline-flex w-fit items-center gap-1.5 rounded-full text-[0.7rem] font-semibold text-ink-soft transition-colors duration-[180ms] hover:text-white"
          >
            {expanded ? "Hide details" : `More about ${character.name}`}
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform duration-200",
                expanded && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                id={detailId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: easeOut }}
                className="overflow-hidden"
              >
                <div className="mt-3 border-t border-white/10 pt-3">
                  <p className="text-[0.82rem] leading-relaxed text-ink-soft/80">
                    {character.description}
                  </p>
                  <dl className="mt-3 grid grid-cols-2 gap-2.5 text-[0.72rem]">
                    <div>
                      <dt className="text-[0.58rem] font-bold tracking-[0.1em] text-muted uppercase">
                        Category
                      </dt>
                      <dd className="mt-0.5 text-ink-soft">{character.category}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.58rem] font-bold tracking-[0.1em] text-muted uppercase">
                        World
                      </dt>
                      <dd className="mt-0.5 text-ink-soft">{character.world}</dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[0.58rem] font-bold tracking-[0.1em] text-muted uppercase">
                        App character ID
                      </dt>
                      <dd className="mt-0.5 font-mono text-[0.68rem] text-ink-soft/80">
                        {character.appId}
                      </dd>
                    </div>
                  </dl>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.article>
  );
}

