"use client";

import { m } from "framer-motion";
import type { HTMLMotionProps, Variants } from "framer-motion";
import { fadeUp, revealViewport, scaleIn, slideUp } from "@/lib/motion";

type MotionRevealProps = HTMLMotionProps<"div"> & { variants?: Variants };

export function MotionReveal({ variants = fadeUp, ...props }: MotionRevealProps) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={variants}
      {...props}
    />
  );
}

export function MotionScale({ ...props }: MotionRevealProps) {
  return <MotionReveal variants={scaleIn} {...props} />;
}

export function MotionSlideUp({ ...props }: MotionRevealProps) {
  return <MotionReveal variants={slideUp} {...props} />;
}
