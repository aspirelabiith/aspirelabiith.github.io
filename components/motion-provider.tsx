"use client";

import { MotionConfig } from "motion/react";

/** Site-wide motion settings: respect the visitor's reduced-motion setting. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
