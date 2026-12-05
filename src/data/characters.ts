export type Character = {
  id: string;
  name: string;
  species: string;
  tagline: string;
  description: string;
  traits: string[];
  idleFrames: number;
  idleFrameMs: number;
  accent: {
    surface: string;
    border: string;
    text: string;
    dot: string;
    glow: string;
  };
};

/**
 * Copy is taken from the shipped character manifests (character.json) so the
 * site never advertises a personality the application does not have.
 */
export const characters: Character[] = [
  {
    id: "mochi",
    name: "Mochi",
    species: "Desktop cat",
    tagline: "Sweet & playful cat ready to keep you company.",
    description:
      "Warm, affectionate and just a little bit mischievous. Mochi is the buddy you meet first — the one who naps in the corner of your screen and wakes up when you come back.",
    traits: ["Affectionate", "Playful", "Warm"],
    idleFrames: 4,
    idleFrameMs: 240,
    accent: {
      surface: "bg-[#FFF1F3]",
      border: "border-[#F8D6DD]",
      text: "text-[#B23A57]",
      dot: "bg-[#F7A8B8]",
      glow: "from-[#FFD9E1]",
    },
  },
  {
    id: "byte",
    name: "Byte",
    species: "Retro robot",
    tagline: "Clever & witty robot companion who loves focus sprints.",
    description:
      "A curious little machine with snappy LED expressions and an opinion about your tab count. Byte treats every focus session like a small, satisfying mission.",
    traits: ["Clever", "Curious", "Witty"],
    idleFrames: 4,
    idleFrameMs: 260,
    accent: {
      surface: "bg-[#ECF7FA]",
      border: "border-[#C9E9F0]",
      text: "text-[#17667A]",
      dot: "bg-[#4CC3D9]",
      glow: "from-[#CDF1F7]",
    },
  },
  {
    id: "bubbles",
    name: "Bubbles",
    species: "Glossy slime",
    tagline: "Energetic & cheerful slime who loves small wins and games.",
    description:
      "Bubbles celebrates everything — finishing a task, surviving a meeting, remembering to drink water. Slightly wobbly, permanently delighted.",
    traits: ["Energetic", "Expressive", "Cheering"],
    idleFrames: 4,
    idleFrameMs: 200,
    accent: {
      surface: "bg-[#ECF6FC]",
      border: "border-[#CBE6F6]",
      text: "text-[#15628A]",
      dot: "bg-[#4FB8E8]",
      glow: "from-[#D3EEFB]",
    },
  },
  {
    id: "boo",
    name: "Boo",
    species: "Moonlight ghost",
    tagline: "Quiet & soothing ghost who keeps company softly.",
    description:
      "Boo drifts in when the room gets quiet. No demands, no chatter — just a gentle presence, soft encouragement and a companion for the late hours.",
    traits: ["Quiet", "Gentle", "Soothing"],
    idleFrames: 4,
    idleFrameMs: 320,
    accent: {
      surface: "bg-[#F3F1FD]",
      border: "border-[#DDD9F6]",
      text: "text-[#53499B]",
      dot: "bg-[#B9B2EF]",
      glow: "from-[#E1DDFB]",
    },
  },
  {
    id: "cutie-gadhi",
    name: "cutie gadhi",
    species: "Crocheted octopus",
    tagline: "Gentle handmade crocheted pink octopus companion.",
    description:
      "Handmade, stitch by stitch: a pink crocheted octopus with cozy expressions and soft yarn charm. cutie gadhi arrived with the most complete animation set of any buddy — twelve states, from walking to hugging.",
    traits: ["Handmade", "Gentle", "Cozy"],
    idleFrames: 6,
    idleFrameMs: 280,
    accent: {
      surface: "bg-[#FFF0F4]",
      border: "border-[#F9D3DF]",
      text: "text-[#B03A66]",
      dot: "bg-[#F287A8]",
      glow: "from-[#FFDCE7]",
    },
  },
];

export const primaryCharacters = characters.filter((character) => character.id !== "cutie-gadhi");
export const featuredCharacter = characters[characters.length - 1];

export function spriteFrame(characterId: string, index: number): string {
  const frame = String(index + 1).padStart(3, "0");
  return `/characters/${characterId}/idle/frame_${frame}.png`;
}
