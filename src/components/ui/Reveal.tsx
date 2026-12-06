import { createContext, useContext, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fade, rise, sequence, stagger, tween, unmask } from "../../lib/motion";

type RevealVariant = "rise" | "fade" | "mask";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  variant?: RevealVariant;
};

const reducedContext = createContext(false);

function reducedFallback(reduce: boolean, duration: number) {
  return reduce ? { duration: 0.24, ease: "linear" as const } : tween(duration);
}

/**
 * Scroll entrance. Reduced-motion users get a plain fade with no movement and
 * no stagger — calm, but never missing content.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  variant = "rise",
}: RevealProps) {
  const reduce = useReducedMotion();

  const hidden =
    variant === "mask" ? { opacity: 0, y: 8, clipPath: "inset(0 0 100% 0)" } : { opacity: 0, y };
  const shown =
    variant === "mask"
      ? { opacity: 1, y: 0, clipPath: "inset(-8% -2% -8% -2%)" }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : hidden}
      whileInView={reduce ? { opacity: 1 } : shown}
      viewport={{ once: true, margin: "-72px" }}
      transition={{
        ...reducedFallback(!!reduce, variant === "mask" ? 0.6 : 0.55),
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

type StaggerProps = {
  children: ReactNode;
  className?: string;
  step?: number;
  delay?: number;
};

/**
 * One observer, one orchestrated entrance for a group of items. Use instead of
 * wrapping every card in its own Reveal so reveals read as a single gesture.
 */
export function Stagger({
  children,
  className,
  step = stagger.base,
  delay = 0,
}: StaggerProps) {
  const reduce = useReducedMotion();

  return (
    <reducedContext.Provider value={!!reduce}>
      <motion.div
        className={className}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-72px" }}
        variants={sequence(step, delay)}
      >
        {children}
      </motion.div>
    </reducedContext.Provider>
  );
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
};

export function StaggerItem({ children, className, variant = "rise" }: StaggerItemProps) {
  const reduce = useContext(reducedContext);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={variant === "mask" ? unmask : variant === "fade" ? fade : rise}
    >
      {children}
    </motion.div>
  );
}
