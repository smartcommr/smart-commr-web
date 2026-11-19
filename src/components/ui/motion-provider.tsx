"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Honour the visitor's reduced-motion setting in one place: Motion skips movement and keeps fades.
// Components must not branch their initial state on useReducedMotion(), or the server and browser renders differ.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
