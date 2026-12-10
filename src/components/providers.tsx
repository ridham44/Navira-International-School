"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Global client providers. `reducedMotion="user"` honours the OS setting everywhere. */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
