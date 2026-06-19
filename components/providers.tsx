"use client";

import { MotionConfig } from "framer-motion";

export function Providers({ children }: Readonly<{ children: React.ReactNode }>) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
