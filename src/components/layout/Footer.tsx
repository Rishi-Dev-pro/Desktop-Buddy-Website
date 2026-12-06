import { Github } from "lucide-react";
import { release } from "../../config/release";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Companions", href: "#companions" },
      { label: "Features", href: "#features" },
      { label: "Showcase", href: "#showcase" },
      { label: "Meet the developer", href: "#developer" },
      { label: "Download", href: "#download" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Privacy", href: "#privacy" },
      { label: "Local data", href: "#privacy" },
      { label: "Activity awareness", href: "#privacy" },
    ],
  },
];

const linkClass =
  "relative w-fit text-sm text-muted transition-colors duration-[180ms] ease-out-soft hover:text-brand-700 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-[220ms] after:ease-out-soft hover:after:scale-x-100";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-14">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Expressive little companions, useful utilities and a bit of personality for the
              Windows desktop. Local-first, offline by design.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft">
              <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              Version {release.version} · {release.status === "available" ? "Available" : "In preparation"}
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-xs font-bold tracking-[0.16em] text-ink uppercase">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={`flex ${linkClass}`}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Desktop Buddy. Made for Windows desktops.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {release.repositoryUrl ? (
              <a
                href={release.repositoryUrl}
                className="inline-flex items-center gap-1.5 transition-colors duration-[180ms] ease-out-soft hover:text-brand-700"
                rel="noreferrer noopener"
                target="_blank"
              >
                <Github className="size-3.5" aria-hidden="true" />
                GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <Github className="size-3.5" aria-hidden="true" />
                Source repository not yet published
              </span>
            )}
            <span>Not affiliated with Microsoft.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
