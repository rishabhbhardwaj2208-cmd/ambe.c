"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import { transitions } from "@/lib/motion";

export function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={transitions.default}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
