import type { Variants, Transition } from "motion/react";

export const EASE_OYA: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const softSpring: Transition = {
  type: "spring",
  stiffness: 120,
  damping: 18,
  mass: 0.9,
};

/** Fade + 24px rise — the house section reveal (BRIEF §9). */
export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OYA },
  },
};

/** Container that staggers its children ~80ms. */
export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: EASE_OYA } },
};

/** Viewport options shared by scroll-reveal sections. */
export const inView = { once: true, amount: 0.2 } as const;
