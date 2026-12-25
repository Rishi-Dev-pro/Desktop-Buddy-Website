import { useEffect, useRef, useState } from "react";

type InViewOptions = {
  /** Stop observing after the first intersection (default: true). */
  once?: boolean;
  rootMargin?: string;
  threshold?: number | number[];
};

/**
 * Lightweight IntersectionObserver hook used to:
 * - lazy-mount character rigs and below-the-fold artwork,
 * - pause decorative scene animations while they are off screen.
 */
export function useInView<T extends Element>({
  once = true,
  rootMargin = "320px 0px",
  threshold = 0.05,
}: InViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView };
}
