import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { cn } from "../../lib/cn";
import { ButtonLink } from "../ui/Button";
import { Logo } from "./Logo";

const links = [
  { href: "#top", label: "Home" },
  { href: "#companions", label: "Companions" },
  { href: "#features", label: "Features" },
  { href: "#privacy", label: "Privacy" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
          "transition-[background-color,box-shadow,border-color,padding] duration-300 ease-out",
          scrolled
            ? "border-b border-line/80 bg-ivory/85 shadow-[0_10px_30px_-24px_rgba(60,40,20,0.5)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.75rem]">
          <a
            href="#top"
            className="rounded-full transition-opacity hover:opacity-80"
            aria-label="Desktop Buddy home"
          >
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[0.82rem] font-medium whitespace-nowrap text-ink-soft transition-colors hover:bg-cream hover:text-ink lg:px-4 lg:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ButtonLink href="#download" size="md" className="gap-2">
              <Download className="size-4" aria-hidden="true" />
              Download
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-full border border-line bg-white/80 text-ink transition-colors hover:bg-white md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden"
          >
            <div className="shell pt-2">
              <nav
                aria-label="Mobile"
                className="rounded-3xl border border-line bg-ivory/95 p-3 shadow-lift backdrop-blur-xl"
              >
                <ul className="flex flex-col">
                  {links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-[0.95rem] font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t border-line-soft p-2">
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
