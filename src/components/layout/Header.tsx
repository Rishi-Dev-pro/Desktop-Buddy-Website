import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useActiveSection } from "../../lib/useActiveSection";
import { duration, easeOut } from "../../lib/motion";
import { cn } from "../../lib/cn";
import { ButtonLink } from "../ui/Button";
import { Logo } from "./Logo";

const links = [
  { href: "#top", label: "Home", ids: ["top"] },
  { href: "#companions", label: "Companions", ids: ["companions"] },
  { href: "#edition", label: "Edition", ids: ["edition"] },
  {
    href: "#scene-tanjiro",
    label: "Winter tales",
    ids: ["scene-tanjiro", "scene-mitsuri", "scene-shinobu"],
  },
  { href: "#features", label: "Features", ids: ["features"] },
  { href: "#developer", label: "About", ids: ["developer"] },
];

// Showcase, privacy, download and credits are observed too, so the nav
// highlight clears once the reader is past the sections it links to.
const sectionIds = [
  ...links.flatMap((link) => link.ids),
  "privacy",
  "showcase",
  "download",
  "credits",
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const activeLink = links.find((link) => link.ids.includes(active ?? ""));
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,box-shadow,border-color] duration-[260ms] ease-out-soft",
          scrolled
            ? "border-b border-[#9fdcff]/10 bg-[#070e1d]/80 shadow-[0_12px_36px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.75rem]">
          <a
            href="#top"
            className="rounded-full transition-opacity duration-[180ms] ease-out-soft hover:opacity-85"
            aria-label="Desktop Buddy home"
          >
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex lg:gap-1">
            {links.map((link) => {
              const isActive = activeLink === link;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-full px-2.5 py-2 text-[0.78rem] font-medium whitespace-nowrap transition-colors duration-[180ms] ease-out-soft lg:px-3.5 lg:text-[0.84rem]",
                    isActive ? "text-white" : "text-ink-soft hover:text-white",
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-linear-to-r from-[#f4d18a] to-[#9fdcff] transition-transform duration-[220ms] ease-out-soft lg:inset-x-3.5",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ButtonLink href="#download" size="md" className="group gap-2">
              <Download
                className="size-4 transition-transform duration-[180ms] ease-out-soft group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-ink transition-colors duration-[180ms] ease-out-soft hover:bg-white/10 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0.15 : duration.ui, ease: easeOut }}
            className="md:hidden"
          >
            <div className="shell pt-2">
              <nav
                aria-label="Mobile"
                className="rounded-3xl border border-[#9fdcff]/12 bg-[#081226]/95 p-3 shadow-lift backdrop-blur-xl"
              >
                <ul className="flex flex-col">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={activeLink === link ? "true" : undefined}
                        className={cn(
                          "block rounded-2xl px-4 py-3 text-[0.95rem] font-medium transition-colors duration-[180ms] ease-out-soft hover:bg-white/[0.06] hover:text-white",
                          activeLink === link ? "text-white" : "text-ink-soft",
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t border-white/[0.07] p-2">
                  <ButtonLink
                    href="#download"
                    onClick={() => setOpen(false)}
                    className="w-full gap-2"
                    size="lg"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    Download for Windows
                  </ButtonLink>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
