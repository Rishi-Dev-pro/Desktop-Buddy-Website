import { Instagram, Linkedin, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export const developer = {
  name: "Rishi Kumar Shaw",
  role: "Creator & Developer of Desktop Buddy",
  email: "rishishaw23022006@gmail.com",
  linkedin: "https://www.linkedin.com/in/rishi-shaw-389800389/",
  instagram: "https://www.instagram.com/stf.rishi_/",
} as const;

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
};

const contacts: ContactLink[] = [
  {
    label: "Email",
    value: developer.email,
    href: `mailto:${developer.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "in/rishi-shaw-389800389",
    href: developer.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: "Instagram",
    value: "@stf.rishi_",
    href: developer.instagram,
    icon: Instagram,
    external: true,
  },
];

export function Developer() {
  return (
    <section
      id="developer"
      className="relative overflow-hidden border-y border-line/70 bg-paper py-20 sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 right-0 size-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,214,180,0.6),transparent_68%)] blur-3xl" />
        <div className="absolute bottom-0 -left-24 size-[22rem] rounded-full bg-[radial-gradient(circle,rgba(255,227,203,0.75),transparent_68%)] blur-3xl" />
      </div>

      <div className="shell relative">
        <SectionHeading
          eyebrow="About"
          title="Meet the Developer"
          description="Desktop Buddy is a small, independent project — designed, built and maintained by one person who wanted a calmer kind of desktop companion."
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
          <Reveal delay={0.04} className="min-w-0">
            <div className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-5xl border border-line bg-white p-7 shadow-soft sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-10 size-48 rounded-full bg-[radial-gradient(circle,rgba(255,201,163,0.55),transparent_70%)] blur-2xl"
              />
              <div className="relative flex min-w-0 items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-16 shrink-0 place-items-center rounded-3xl bg-peach font-display text-[1.35rem] font-semibold tracking-tight text-brand-700 shadow-[inset_0_0_0_1px_rgba(242,107,33,0.18)] sm:size-[4.5rem] sm:text-[1.5rem]"
                >
                  RK
                </span>
                <div className="min-w-0">
                  <p className="text-[0.72rem] font-semibold tracking-[0.12em] text-brand-600 uppercase">
                    {developer.role}
                  </p>
                  <p className="mt-1.5 font-display text-[1.6rem] leading-tight font-semibold text-ink sm:text-[1.85rem]">
                    {developer.name}
                  </p>
                </div>
              </div>

              <p className="relative mt-6 text-[0.92rem] leading-relaxed text-muted">
                Have a question, an idea for a companion, or found something that feels off? Reach
                out directly — the same person who builds Desktop Buddy answers.
              </p>

              <p className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-ivory px-3 py-1.5 text-[0.72rem] font-semibold text-ink-soft">
                <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                Independent project
              </p>
            </div>
          </Reveal>

          <Stagger className="grid min-w-0 gap-3" step={0.06}>
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <StaggerItem key={contact.label} className="h-full">
                  <a
                    href={contact.href}
                    {...(contact.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex h-full items-center gap-4 rounded-3xl border border-line bg-white/85 px-5 py-4 transition-[background-color,border-color,box-shadow,transform] duration-[240ms] ease-out-soft hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-soft"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-line bg-cream text-brand-700 transition-colors duration-[240ms] ease-out-soft group-hover:border-brand-200 group-hover:bg-brand-50">
                      <Icon className="size-[1.05rem]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.68rem] font-bold tracking-[0.14em] text-muted uppercase">
                        {contact.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.92rem] font-semibold text-ink">
                        {contact.value}
                      </span>
                    </span>
                    <span className="ml-auto text-[0.68rem] font-semibold text-muted transition-colors duration-[180ms] ease-out-soft group-hover:text-brand-700">
                      {contact.external ? "Open" : "Write"}
                      <span aria-hidden="true" className="ml-1">
                        →
                      </span>
                    </span>
                  </a>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
