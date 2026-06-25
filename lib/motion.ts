import type { Transition, Variants } from "framer-motion";

export const unicornEase = [0.16, 1, 0.3, 1] as const;
export const smoothEase = [0.25, 0.1, 0.25, 1] as const;

export const transitions = {
  fast: { duration: 0.22, ease: unicornEase },
  default: { duration: 0.38, ease: unicornEase },
  slow: { duration: 0.6, ease: unicornEase },
  slower: { duration: 0.85, ease: unicornEase },
  spring: { type: "spring", stiffness: 140, damping: 18, mass: 0.9 },
  springBouncy: { type: "spring", stiffness: 160, damping: 14, mass: 0.85 },
  springSnap: { type: "spring", stiffness: 220, damping: 22, mass: 0.85 },
  springGentle: { type: "spring", stiffness: 90, damping: 16, mass: 1 },
} satisfies Record<string, Transition>;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.spring },
};

export const fadeUpFast: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.fast },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.default },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transitions.spring },
};

export const scaleSpring: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: transitions.springBouncy },
};

export const slideUp: Variants = {
  hidden: { y: 32, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: transitions.slow },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: transitions.spring },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  visible: { opacity: 1, x: 0, transition: transitions.spring },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.02,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.spring,
  },
};

export const staggerItemFast: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.fast,
  },
};

export const heroReveal: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: unicornEase, delay: 0.12 },
  },
};

export const textReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: unicornEase },
  },
};

export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.default },
};

export const expandCollapse: Variants = {
  hidden: { height: 0, opacity: 0 },
  visible: { height: "auto", opacity: 1, transition: transitions.spring },
  exit: { height: 0, opacity: 0, transition: transitions.fast },
};

export const cardHover = {
  y: -6,
  scale: 1.01,
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)",
  borderColor: "rgba(37, 99, 235, 0.15)",
  transition: transitions.spring,
};

export const buttonHover = {
  scale: 1.04,
  y: -2,
  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.12)",
  transition: transitions.springBouncy,
};

export const revealViewport = { once: true, amount: 0.12, margin: "0px 0px -80px 0px" } as const;

export const tabContent: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: transitions.spring },
  exit: { opacity: 0, y: -6, transition: transitions.fast },
};
