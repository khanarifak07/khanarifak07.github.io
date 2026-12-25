"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user" turns off movement for visitors who ask their system for less motion.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
