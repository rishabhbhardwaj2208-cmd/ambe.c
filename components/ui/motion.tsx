"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";
import { fadeUp, revealViewport } from "@/lib/motion";

type MotionRevealProps = HTMLMotionProps<"div"> & { variants?: Variants };

export function MotionReveal({ variants = fadeUp, ...props }: MotionRevealProps) {
  return <motion.div initial="hidden" whileInView="visible" viewport={revealViewport} variants={variants} {...props} />;
}
