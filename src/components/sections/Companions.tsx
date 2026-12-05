import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "../../lib/cn";
import { characters, primaryCharacters, featuredCharacter } from "../../data/characters";
import { AnimatedSprite } from "../ui/AnimatedSprite";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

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

export function Companions() {
  return (
    <section id="companions" className="relative py-20 sm:py-24 lg:py-28">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Meet the companions"
            title={
              <>
                Five little personalities.
                <br className="hidden sm:block" /> One desktop.
              </>
            }
            description="Every buddy shares the same animation engine and personality framework, but each one has its own art, voice and way of keeping you company. Hover a card to wake it up."
            className="max-w-2xl"
          />
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-muted lg:text-right">
              Switch buddies any time from the tray, and your nickname, tasks and running timers
              come with you.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {primaryCharacters.map((character, index) => (
            <CharacterCard key={character.id} characterId={character.id} index={index} />
          ))}
        </div>

        <FeaturedCharacter />
      </div>
    </section>
  );
}

type CharacterCardProps = {
  characterId: string;
  index: number;
};

function CharacterCard({ characterId, index }: CharacterCardProps) {
  const character = characters.find((entry) => entry.id === characterId);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  if (!character) return null;

  return (
    <Reveal delay={index * 0.06}>
      <motion.article
        onMouseEnter={() => setPlaying(true)}
        onMouseLeave={() => setPlaying(false)}
        onFocus={() => setPlaying(true)}
        onBlur={() => setPlaying(false)}
        whileHover={reduce ? undefined : { y: -5 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-4xl border p-6 transition-shadow duration-300 hover:shadow-lift sm:p-7",
          character.accent.surface,
          character.accent.border,
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-linear-to-b to-transparent opacity-70 blur-2xl",
            character.accent.glow,
          )}
        />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-[1.65rem] leading-tight font-semibold text-ink">
              {character.name}
            </h3>
            <p className={cn("mt-1 text-[0.7rem] font-bold tracking-[0.14em] uppercase", character.accent.text)}>
              {character.species}
            </p>
          </div>
          <span
            aria-hidden="true"
            className={cn("mt-1.5 size-2.5 rounded-full", character.accent.dot)}
          />
        </div>

        <div className="relative my-5 flex flex-1 items-center justify-center">
          <AnimatedSprite
            characterId={character.id}
            frames={character.idleFrames}
            frameMs={character.idleFrameMs}
            playing={playing}
            alt={`${character.name}, ${character.species.toLowerCase()} companion from Desktop Buddy`}
            size={192}
            className="h-40 w-40 drop-shadow-[0_16px_20px_rgba(110,72,38,0.14)] transition-transform duration-500 group-hover:scale-[1.04] sm:h-44 sm:w-44"
          />
        </div>

        <p className="relative text-[0.9rem] leading-relaxed text-ink-soft">{character.tagline}</p>

        <ul className="relative mt-4 flex flex-wrap gap-1.5">
          {character.traits.map((trait) => (
            <li
              key={trait}
              className="rounded-full border border-white/80 bg-white/70 px-2.5 py-1 text-[0.7rem] font-semibold text-ink-soft"
            >
              {trait}
            </li>
          ))}
        </ul>
      </motion.article>
    </Reveal>
  );
}

function FeaturedCharacter() {
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();

  return (
    <Reveal delay={0.08}>
      <article
        onMouseEnter={() => setPlaying(true)}
        onMouseLeave={() => setPlaying(false)}
        onFocus={() => setPlaying(true)}
        onBlur={() => setPlaying(false)}
        className="relative mt-6 overflow-hidden rounded-5xl border border-[#f6cfdb] bg-[#fff3f7] p-7 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(226,124,158,0.16)_0.8px,transparent_0.8px)] [background-size:18px_18px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 size-[24rem] rounded-full bg-[radial-gradient(circle,rgba(255,196,215,0.85),transparent_65%)] blur-2xl"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f2bfd0] bg-white/80 px-3 py-1 text-[0.68rem] font-bold tracking-[0.14em] text-[#b03a66] uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Handmade, stitch by stitch
            </span>

            <h3 className="font-display mt-5 text-[2.1rem] leading-none font-semibold text-ink sm:text-[2.6rem]">
              {featuredCharacter.name}
            </h3>
            <p className="mt-2 text-[0.72rem] font-bold tracking-[0.16em] text-[#b03a66] uppercase">
              {featuredCharacter.species}
            </p>

            <p className="mt-5 max-w-lg text-[0.98rem] leading-relaxed text-ink-soft">
              {featuredCharacter.description}
            </p>

            <p className="mt-4 max-w-lg text-[0.92rem] leading-relaxed text-muted">
              Crocheted from soft pink yarn and animated frame by frame, she is the only companion
              with the complete set of twelve states — she will walk across your screen, listen
              while you type, and curl up when it gets late.
            </p>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {animationStates.map((state) => (
                <li
                  key={state}
                  className="rounded-full border border-[#f2c3d2] bg-white/75 px-2.5 py-1 text-[0.68rem] font-semibold text-[#8f3557]"
                >
                  {state}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0] }}
            transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="absolute size-64 rounded-full border border-dashed border-[#eab3c6] sm:size-80"
            />
            <span
              aria-hidden="true"
              className="absolute size-48 rounded-full bg-white/60 blur-md sm:size-60"
            />
            <AnimatedSprite
              characterId="cutie-gadhi"
              frames={featuredCharacter.idleFrames}
              frameMs={featuredCharacter.idleFrameMs}
              playing={playing}
              alt="cutie gadhi, a pink crocheted octopus companion with a smiling embroidered face"
              size={320}
              className="relative h-56 w-56 drop-shadow-[0_24px_30px_rgba(176,58,102,0.22)] sm:h-64 sm:w-64"
            />
          </motion.div>
        </div>
      </article>
    </Reveal>
  );
}
