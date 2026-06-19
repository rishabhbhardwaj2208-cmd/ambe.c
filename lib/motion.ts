import type { Transition, Variants } from "framer-motion";

export const premiumEase = [0.22, 1, 0.36, 1] as const;

export const transitions = {
  fast: { duration: 0.3, ease: premiumEase },
  default: { duration: 0.5, ease: premiumEase },
  slow: { duration: 0.7, ease: premiumEase },
} satisfies Record<string, Transition>;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.default },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.default },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: transitions.default },
};

export const slideUp: Variants = {
  hidden: { y: 32 },
  visible: { y: 0, transition: transitions.slow },
};

export const sectionReveal: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export const hoverLift = {
  y: -5,
  transition: transitions.fast,
};

export const revealViewport = { once: true, amount: 0.2 } as const;
