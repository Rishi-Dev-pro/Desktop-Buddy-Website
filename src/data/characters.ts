export type CharacterOrigin = "original" | "seasonal" | "demon-slayer" | "minecraft";
export type CharacterRender = "sprite" | "rig";

export type CharacterAccent = {
  surface: string;
  border: string;
  text: string;
  dot: string;
  glow: string;
};

export type Character = {
  /** Site slug, also the public asset folder for sprite companions. */
  id: string;
  /** Canonical character_id from the desktop app manifests (character.json). */
  appId: string;
  name: string;
  species: string;
  tagline: string;
  description: string;
  traits: string[];
  origin: CharacterOrigin;
  category: string;
  originLabel: string;
  world: string;
  render: CharacterRender;
  spriteDir: string;
  idleFrames: number;
  idleFrameMs: number;
  featured?: boolean;
  accent: CharacterAccent;
};

/**
 * All 18 companions shipped in Desktop Buddy v2.0.0.
 *
 * The first five use the site's original sprite implementations. The thirteen
 * expansion companions use the application's layered 2.5D rig artwork
 * (assets/redesign_rigs) and are rendered by the web rig renderer.
 *
 * Copy is taken from the shipped character manifests (character.json) so the
 * site never advertises a personality the application does not have.
 */
export const characters: Character[] = [
  {
    id: "mochi",
    appId: "default_buddy",
    name: "Mochi",
    species: "Desktop cat",
    tagline: "Sweet & playful cat ready to keep you company.",
    description:
      "Warm, affectionate and just a little bit mischievous. Mochi is the buddy you meet first — the one who naps in the corner of your screen and wakes up when you come back.",
    traits: ["Affectionate", "Playful", "Warm"],
    origin: "original",
    category: "Original companion",
    originLabel: "Desktop Buddy Original",
    world: "Desktop Buddy",
    render: "sprite",
    spriteDir: "mochi",
    idleFrames: 4,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#2c1d31] to-[#131a33]",
      border: "border-[#ffb6c9]/25",
      text: "text-[#ffc3d3]",
      dot: "bg-[#ff9db5]",
      glow: "from-[#ff9db5]/30",
    },
  },
  {
    id: "byte",
    appId: "byte",
    name: "Byte",
    species: "Retro robot",
    tagline: "Clever & witty robot companion who loves focus sprints.",
    description:
      "A curious little machine with snappy LED expressions and an opinion about your tab count. Byte treats every focus session like a small, satisfying mission.",
    traits: ["Clever", "Curious", "Witty"],
    origin: "original",
    category: "Original companion",
    originLabel: "Desktop Buddy Original",
    world: "Desktop Buddy",
    render: "sprite",
    spriteDir: "byte",
    idleFrames: 4,
    idleFrameMs: 260,
    accent: {
      surface: "bg-linear-to-b from-[#12283a] to-[#101a32]",
      border: "border-[#7fd8ee]/25",
      text: "text-[#a6e7f5]",
      dot: "bg-[#4cc3d9]",
      glow: "from-[#4cc3d9]/30",
    },
  },
  {
    id: "bubbles",
    appId: "bubbles",
    name: "Bubbles",
    species: "Glossy slime",
    tagline: "Energetic & cheerful slime who loves small wins and games.",
    description:
      "Bubbles celebrates everything — finishing a task, surviving a meeting, remembering to drink water. Slightly wobbly, permanently delighted.",
    traits: ["Energetic", "Expressive", "Cheering"],
    origin: "original",
    category: "Original companion",
    originLabel: "Desktop Buddy Original",
    world: "Desktop Buddy",
    render: "sprite",
    spriteDir: "bubbles",
    idleFrames: 4,
    idleFrameMs: 200,
    accent: {
      surface: "bg-linear-to-b from-[#10283d] to-[#101a34]",
      border: "border-[#75ccf5]/25",
      text: "text-[#a3dcfa]",
      dot: "bg-[#4fb8e8]",
      glow: "from-[#4fb8e8]/30",
    },
  },
  {
    id: "boo",
    appId: "boo",
    name: "Boo",
    species: "Moonlight ghost",
    tagline: "Quiet & soothing ghost who keeps company softly.",
    description:
      "Boo drifts in when the room gets quiet. No demands, no chatter — just a gentle presence, soft encouragement and a companion for the late hours.",
    traits: ["Quiet", "Gentle", "Soothing"],
    origin: "original",
    category: "Original companion",
    originLabel: "Desktop Buddy Original",
    world: "Desktop Buddy",
    render: "sprite",
    spriteDir: "boo",
    idleFrames: 4,
    idleFrameMs: 320,
    accent: {
      surface: "bg-linear-to-b from-[#211d3c] to-[#111a33]",
      border: "border-[#b9b2ef]/25",
      text: "text-[#d3ceff]",
      dot: "bg-[#b9b2ef]",
      glow: "from-[#b9b2ef]/30",
    },
  },
  {
    id: "cutie-gadhi",
    appId: "cutie_gadhi",
    name: "cutie gadhi",
    species: "Crocheted octopus",
    tagline: "Gentle handmade crocheted pink octopus companion.",
    description:
      "Handmade, stitch by stitch: a pink crocheted octopus with cozy expressions and soft yarn charm. cutie gadhi arrived with the most complete animation set of any buddy — twelve states, from walking to hugging.",
    traits: ["Handmade", "Gentle", "Cozy"],
    origin: "original",
    category: "Original companion",
    originLabel: "Desktop Buddy Original",
    world: "Desktop Buddy",
    render: "sprite",
    spriteDir: "cutie-gadhi",
    idleFrames: 6,
    idleFrameMs: 280,
    featured: true,
    accent: {
      surface: "bg-linear-to-b from-[#321d31] to-[#151a33]",
      border: "border-[#f7a3c3]/25",
      text: "text-[#ffc1d8]",
      dot: "bg-[#f287a8]",
      glow: "from-[#f287a8]/30",
    },
  },

  // ---------------------------------------------------------------------------
  // Expansion companions — Desktop Buddy Christmas originals
  // ---------------------------------------------------------------------------
  {
    id: "snowman",
    appId: "snowman",
    name: "Snowball",
    species: "Christmas snowman",
    tagline: "Cheerful snowman companion ready for cozy desk adventures.",
    description:
      "Cheerful, innocent and playful, Snowball brings crisp frosty charm to the desk. A carrot nose, a red scarf and a happy little hop make every task feel like a snow day.",
    traits: ["Cheerful", "Innocent", "Playful"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "snowman",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#16304a] to-[#101a33]",
      border: "border-[#9fe0ff]/25",
      text: "text-[#bdeaff]",
      dot: "bg-[#9fe0ff]",
      glow: "from-[#9fe0ff]/30",
    },
  },
  {
    id: "yuki",
    appId: "yuki",
    name: "Yuki",
    species: "Snow fox girl",
    tagline: "Curious snow fox companion nestled beside your screen.",
    description:
      "Shy, sweet and playfully curious: a snow fox girl with fluffy silver-white ears, a soft winter kimono and ice-blue eyes that peek out when she wants to say hello.",
    traits: ["Shy", "Sweet", "Curious"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "yuki",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#1a2a47] to-[#111a34]",
      border: "border-[#c6d8ff]/25",
      text: "text-[#dbe7ff]",
      dot: "bg-[#bcd2ff]",
      glow: "from-[#bcd2ff]/30",
    },
  },
  {
    id: "ginger",
    appId: "ginger",
    name: "Ginger",
    species: "Gingerbread girl",
    tagline: "Bouncy gingerbread companion bringing bright holiday mischief.",
    description:
      "Playful, funny and high-spirited, Ginger is a gingerbread companion full of festive sparks. Her icing hair and gumdrop apron bounce along with every idea.",
    traits: ["Playful", "Funny", "High-spirited"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "ginger",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#33231b] to-[#151a33]",
      border: "border-[#f5b277]/25",
      text: "text-[#ffd0a3]",
      dot: "bg-[#f5b277]",
      glow: "from-[#f5b277]/30",
    },
  },
  {
    id: "peppermint",
    appId: "peppermint",
    name: "Peppermint",
    species: "Candy fairy",
    tagline: "Bubbly candy companion sprinkling a little festive sparkle.",
    description:
      "A bubbly candy fairy with a sweet tooth for tiny joys. Peppermint flutters in with candy-coloured sparkle, turning small wins into little celebrations.",
    traits: ["Bubbly", "Magical", "Sweet"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "peppermint",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#341b2a] to-[#151a33]",
      border: "border-[#ff9fb5]/25",
      text: "text-[#ffc3d1]",
      dot: "bg-[#ff8fa8]",
      glow: "from-[#ff8fa8]/30",
    },
  },
  {
    id: "lumi",
    appId: "lumi",
    name: "Lumi",
    species: "Winter angel",
    tagline: "Peaceful winter angel bringing serene focus and gentle rest cues.",
    description:
      "Peaceful and gentle, Lumi is a winter angel who radiates quiet comfort. A soft halo and warm presence make late-night work feel a little calmer.",
    traits: ["Peaceful", "Gentle", "Serene"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "lumi",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#2c2942] to-[#131a33]",
      border: "border-[#ffe6ab]/25",
      text: "text-[#ffeec4]",
      dot: "bg-[#ffe0a0]",
      glow: "from-[#ffe0a0]/30",
    },
  },
  {
    id: "holly",
    appId: "holly",
    name: "Holly",
    species: "Reindeer girl",
    tagline: "Spirited reindeer companion cheering every task adventure.",
    description:
      "Adventurous, energetic and charmingly clumsy, Holly is a reindeer companion with jingle bells and a crimson dress. She cheers every task like it is the next big adventure.",
    traits: ["Adventurous", "Energetic", "Clumsy"],
    origin: "seasonal",
    category: "Seasonal companion",
    originLabel: "Desktop Buddy Original · Christmas",
    world: "Desktop Buddy Christmas",
    render: "rig",
    spriteDir: "holly",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#331c28] to-[#141a33]",
      border: "border-[#ff9dae]/25",
      text: "text-[#ffc0cb]",
      dot: "bg-[#ef8094]",
      glow: "from-[#ef8094]/30",
    },
  },

  // ---------------------------------------------------------------------------
  // Expansion companions — Demon Slayer fan-tribute characters
  // ---------------------------------------------------------------------------
  {
    id: "shinobu",
    appId: "shinobu",
    name: "Shinobu",
    species: "Butterfly swordswoman",
    tagline: "Composed, gentle companion offering steady focus beside your screen.",
    description:
      "Quiet, composed and gently observant, Shinobu carries graceful butterfly poise. Her violet eyes and butterfly haori bring a calm, elegant rhythm to the desktop.",
    traits: ["Composed", "Gentle", "Observant"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "shinobu",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#2a1b3f] to-[#131a33]",
      border: "border-[#c5a6ff]/25",
      text: "text-[#dcc9ff]",
      dot: "bg-[#b691ff]",
      glow: "from-[#b691ff]/30",
    },
  },
  {
    id: "mitsuri",
    appId: "mitsuri",
    name: "Mitsuri",
    species: "Love pillar",
    tagline: "Warm, affectionate companion who celebrates every little win.",
    description:
      "Enthusiastic, affectionate and endlessly warm. Mitsuri's pink-and-green braids and bright eyes turn ordinary tasks into moments worth cheering for.",
    traits: ["Enthusiastic", "Affectionate", "Warm"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "mitsuri",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#331d33] to-[#151a33]",
      border: "border-[#ffb1c8]/25",
      text: "text-[#ffc9da]",
      dot: "bg-[#ff9dbb]",
      glow: "from-[#ff9dbb]/30",
    },
  },
  {
    id: "obanai",
    appId: "obanai",
    name: "Obanai",
    species: "Serpent pillar",
    tagline: "Reserved companion with quiet, steadfast loyalty.",
    description:
      "Reserved and quietly loyal with a hint of tsundere pride. Obanai keeps his distance at first, then stays close with a calm, steady presence.",
    traits: ["Reserved", "Loyal", "Quiet"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "obanai",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#142c33] to-[#111a33]",
      border: "border-[#7fd8c8]/25",
      text: "text-[#a9ecdf]",
      dot: "bg-[#6fd3c1]",
      glow: "from-[#6fd3c1]/30",
    },
  },
  {
    id: "giyu",
    appId: "giyu",
    name: "Giyu",
    species: "Water pillar",
    tagline: "Steady, quiet companion keeping calm company beside you.",
    description:
      "Introverted, quiet and steadfastly loyal. Giyu's calm presence and split-patterned haori are a quiet reminder to take one steady step at a time.",
    traits: ["Calm", "Introverted", "Steadfast"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "giyu",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#14233e] to-[#111a33]",
      border: "border-[#8fb7ff]/25",
      text: "text-[#b9d2ff]",
      dot: "bg-[#7ea9ff]",
      glow: "from-[#7ea9ff]/30",
    },
  },
  {
    id: "tanjiro",
    appId: "tanjiro",
    name: "Tanjiro",
    species: "Checkered-haori swordsman",
    tagline: "Kindhearted companion encouraging steady effort beside you.",
    description:
      "Earnest, supportive and emotionally attentive. Tanjiro notices when a task feels heavy and offers a warm nudge to keep moving forward.",
    traits: ["Kindhearted", "Earnest", "Encouraging"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "tanjiro",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#2c1b1e] to-[#111a33]",
      border: "border-[#7ec9a6]/25",
      text: "text-[#b1e7cb]",
      dot: "bg-[#6bbf98]",
      glow: "from-[#6bbf98]/30",
    },
  },
  {
    id: "nezuko",
    appId: "nezuko",
    name: "Nezuko",
    species: "Bamboo-muzzle demon girl",
    tagline: "Adorable, playful companion who loves calm company and warm moments.",
    description:
      "Adorable, playful and quietly persistent. Nezuko's gentle pink eyes and wavy hair make the desk feel a little softer, even on the busiest days.",
    traits: ["Adorable", "Playful", "Caring"],
    origin: "demon-slayer",
    category: "Demon Slayer fan-tribute",
    originLabel: "Demon Slayer · Fan Tribute",
    world: "Demon Slayer: Kimetsu no Yaiba",
    render: "rig",
    spriteDir: "nezuko",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#331d2c] to-[#141a33]",
      border: "border-[#ffa9c4]/25",
      text: "text-[#ffc4d7]",
      dot: "bg-[#ff96b6]",
      glow: "from-[#ff96b6]/30",
    },
  },

  // ---------------------------------------------------------------------------
  // Expansion companions — Guest fan-tribute character
  // ---------------------------------------------------------------------------
  {
    id: "minecraft_steve",
    appId: "minecraft_steve",
    name: "Steve",
    species: "Blocky adventurer",
    tagline: "Practical blocky companion ready to build and problem-solve together.",
    description:
      "Helpful and practical, Steve is an adventurous blocky best-friend who is always ready to build, fix and problem-solve a little more calmly.",
    traits: ["Helpful", "Practical", "Adventurous"],
    origin: "minecraft",
    category: "Guest fan-tribute",
    originLabel: "Minecraft · Fan Tribute",
    world: "Minecraft (fan tribute)",
    render: "rig",
    spriteDir: "minecraft_steve",
    idleFrames: 1,
    idleFrameMs: 240,
    accent: {
      surface: "bg-linear-to-b from-[#1a2d32] to-[#111a33]",
      border: "border-[#8fdcc4]/25",
      text: "text-[#b5ecdc]",
      dot: "bg-[#79d2b8]",
      glow: "from-[#79d2b8]/30",
    },
  },
];

export const primaryCharacters = characters.filter((character) => !character.featured);
export const featuredCharacter = characters.find((character) => character.featured) ?? characters[4];
export const originalCharacters = characters.filter((character) => character.origin === "original");
export const expansionCharacters = characters.filter((character) => character.origin !== "original");
export const demonSlayerCharacters = characters.filter((character) => character.origin === "demon-slayer");
export const seasonalAndGuestCharacters = characters.filter(
  (character) => character.origin === "seasonal" || character.origin === "minecraft",
);

export type CharacterFilter = "all" | "original" | "demon-slayer" | "seasonal-guest";

export const characterFilters: { id: CharacterFilter; label: string; count: number }[] = [
  { id: "all", label: "All 13 new", count: expansionCharacters.length },
  { id: "demon-slayer", label: "Demon Slayer", count: demonSlayerCharacters.length },
  { id: "seasonal-guest", label: "Seasonal & guests", count: seasonalAndGuestCharacters.length },
];

export function matchesCharacterFilter(character: Character, filter: CharacterFilter): boolean {
  if (filter === "all") return true;
  if (filter === "original") return character.origin === "original";
  if (filter === "demon-slayer") return character.origin === "demon-slayer";
  return character.origin === "seasonal" || character.origin === "minecraft";
}

export const originalPrimaryCharacters = originalCharacters.filter(
  (character) => !character.featured,
);

/** Sprite-sheet frame path for the original five companions. */
export function spriteFrame(characterId: string, index: number, state = "idle"): string {
  const frame = String(index + 1).padStart(3, "0");
  return `/characters/${characterId}/${state}/frame_${frame}.png`;
}

/** A single representative image for any character (sprite or rig). */
export function characterImage(character: Character, state = "idle", index = 0): string {
  if (character.render === "sprite") {
    return spriteFrame(character.spriteDir, index, state);
  }
  return `/characters/${character.spriteDir}/preview.png`;
}

export function characterById(id: string): Character | undefined {
  return characters.find((character) => character.id === id || character.appId === id);
}
