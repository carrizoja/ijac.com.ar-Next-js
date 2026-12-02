"use client";

import { MotionConfig } from "motion/react";

/**
 * Honors the visitor's "reduce motion" setting for every motion/framer-motion
 * animation on the site: movement is skipped, opacity and color changes stay.
 */
export function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
