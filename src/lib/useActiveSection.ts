import { useEffect, useState } from "react";

/**
 * Tracks which section currently owns the viewport so the header can show a
 * quiet "you are here" state. Keeps the previous section when the viewport sits
 * between two sections rather than flickering to nothing.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }

        let next: string | null = null;
        let best = 0;
        for (const [id, ratio] of visible) {
          if (ratio > best) {
            best = ratio;
            next = id;
          }
        }

        if (next) setActive(next);
      },
      { rootMargin: "-28% 0px -42% 0px", threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );

    for (const element of elements) observer.observe(element);

    return () => observer.disconnect();
  }, [ids]);

  return active;
}
