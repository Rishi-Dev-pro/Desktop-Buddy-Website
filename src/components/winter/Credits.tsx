import { ExternalLink, ShieldCheck } from "lucide-react";
import { christmasEdition } from "../../config/christmasEdition";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const thirdPartyNoticesUrl =
  "https://github.com/Rishi-Dev-pro/Desktop-Buddy/blob/main/THIRD_PARTY_NOTICES.md";

const credits = [
  {
    tag: "Fan-tribute characters",
    title: "Demon Slayer: Kimetsu no Yaiba",
    body: "Shinobu, Mitsuri, Obanai, Giyu, Tanjiro and Nezuko are unofficial fan-tribute companions inspired by Demon Slayer: Kimetsu no Yaiba. These are the project's own chibi interpretations — they are not official artwork, and no anime footage, voice recordings or official character assets are included or redistributed.",
    rights:
      "Demon Slayer: Kimetsu no Yaiba is an existing copyrighted franchise created by Koyoharu Gotouge, serialized in Shueisha's Weekly Shonen Jump and published by Shueisha. The anime is produced by ufotable, and the official rights notice is © Koyoharu Gotoge / Shueisha, Aniplex, ufotable. All rights in the franchise, its characters and official artwork remain with their respective rights holders, including Koyoharu Gotouge, Shueisha, Aniplex and ufotable.",
  },
  {
    tag: "Guest fan-tribute character",
    title: "Minecraft Steve",
    body: "Steve (minecraft_steve) is an unofficial fan-tribute blocky companion inspired by Minecraft. He is not an official Minecraft character asset and is not endorsed by or affiliated with the game's creators or publisher.",
    rights:
      "Minecraft is developed by Mojang Studios and published by Xbox Game Studios, part of Microsoft. Minecraft, Steve and associated names and artwork belong to their respective rights holders, including Mojang AB and Microsoft.",
  },
  {
    tag: "Original characters",
    title: "Desktop Buddy companions",
    body: "Mochi, Byte, Bubbles, Boo, cutie gadhi, Snowball, Yuki, Ginger, Peppermint, Lumi and Holly are original Desktop Buddy project creations. Desktop Buddy is an independent project built, designed and maintained by Rishi Kumar Shaw.",
    rights:
      "The open-source software licenses used by the application (including Python, Qt/PySide6, Node.js, OpenSSL and PyInstaller) cover the software runtime and libraries only. They do not grant any rights to third-party fictional characters or artwork. See THIRD_PARTY_NOTICES.md in the Desktop Buddy repository for the full component notices.",
  },
  {
    tag: "No affiliation",
    title: "An independent fan-made project",
    body: "Desktop Buddy is not affiliated with, sponsored by, licensed by, endorsed by or officially connected to Koyoharu Gotouge, Shueisha, Aniplex, ufotable, Mojang, Microsoft or any other Demon Slayer or Minecraft rights holder. This site and the application do not claim ownership of any third-party characters, artwork or franchise assets, and nothing on this page grants or implies a license or permission. Rights holders may request the removal or replacement of tribute characters at any time.",
    rights: "",
  },
];

/**
 * Professional credits and IP disclaimer. Wording follows the application's
 * own THIRD_PARTY_NOTICES.md and the official Demon Slayer staff/copyright
 * credits; it does not invent permissions, licenses or endorsements.
 */
export function Credits() {
  return (
    <section
      id="credits"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050b18]/85 py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 right-0 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(159,220,255,0.1),transparent_66%)] blur-3xl" />
        <div className="absolute bottom-0 -left-20 size-[22rem] rounded-full bg-[radial-gradient(circle,rgba(216,76,96,0.1),transparent_66%)] blur-3xl" />
      </div>

      <div className="shell relative">
        <SectionHeading
          eyebrow="Credits & disclaimer"
          title="Made with respect for the originals."
          description="Desktop Buddy is an independent fan-made project. It celebrates characters it loves as unofficial fan tributes and does not claim ownership of them."
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <Reveal>
            <div className="night-panel-strong sticky top-28 rounded-4xl p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-2xl border border-[#f4d18a]/25 bg-[#f4d18a]/[0.09] text-[#f4d18a]">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[1.35rem] leading-snug font-semibold text-ink">
                Fan-tribute notice
              </h3>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-soft/85">
                Demon Slayer characters included in Desktop Buddy are unofficial fan-tribute
                integrations. Their original characters and associated intellectual property belong
                to their respective rights holders. Desktop Buddy claims no ownership of them.
              </p>
              <ul className="mt-5 space-y-2.5 text-[0.8rem] text-ink-soft/80">
                {[
                  "Not affiliated with, endorsed by or officially connected to the rights holders.",
                  "Not code-signed or certified by any franchise owner.",
                  "No official voicebanks or copyrighted studio/game assets included.",
                  "Tribute characters can be removed or replaced at a rights holder's request.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-[#9fdcff]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={thirdPartyNoticesUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-6 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-[#ffe2a8] underline decoration-[#f4d18a]/30 underline-offset-4 transition-colors hover:decoration-[#f4d18a]"
              >
                Full third-party notices
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
              <p className="mt-4 text-[0.7rem] leading-relaxed text-muted">
                Applies to Desktop Buddy v{christmasEdition.version} and this website.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-white/[0.08]">
            {credits.map((entry) => (
              <Reveal key={entry.title}>
                <article className="border-b border-white/[0.08] py-7">
                  <p className="text-[0.64rem] font-bold tracking-[0.16em] text-[#9fdcff] uppercase">
                    {entry.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-[1.35rem] leading-snug font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-[0.88rem] leading-relaxed text-ink-soft/82">
                    {entry.body}
                  </p>
                  {entry.rights ? (
                    <p className="mt-3 max-w-2xl rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-[0.78rem] leading-relaxed text-muted">
                      {entry.rights}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
