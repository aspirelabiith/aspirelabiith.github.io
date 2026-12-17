"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * A dashed route whose dashes march along it, like a planner thinking. It
 * stays still for visitors who ask for reduced motion.
 */
export function RouteLine(props: React.ComponentProps<typeof motion.path>) {
  const still = useReducedMotion();
  return (
    <motion.path
      {...props}
      animate={still ? undefined : { strokeDashoffset: [0, -26] }}
      transition={{ duration: 1.2, ease: "linear", repeat: Infinity }}
    />
  );
}
