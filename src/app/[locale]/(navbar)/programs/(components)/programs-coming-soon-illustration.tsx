"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

const draw = {
  hidden: { opacity: 0, pathLength: 0 },
  visible: (delay: number) => ({
    opacity: 1,
    pathLength: 1,
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  }),
};

export function ProgramsComingSoonIllustration() {
  const reducedMotion = useReducedMotion();
  const motionProps = reducedMotion
    ? {}
    : { variants: draw, initial: "hidden", animate: "visible" };

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-24"
      aria-hidden="true"
    >
      <m.rect
        x="32"
        y="14"
        width="64"
        height="80"
        rx="8"
        className="opacity-40"
        {...motionProps}
        custom={0}
      />
      <m.rect
        x="22"
        y="22"
        width="64"
        height="80"
        rx="8"
        className="fill-background"
        {...motionProps}
        custom={0.1}
      />
      <m.rect
        x="32"
        y="34"
        width="26"
        height="10"
        rx="3"
        className="fill-primary/20"
        {...motionProps}
        custom={0.25}
      />
      <m.path d="M32 56h44" {...motionProps} custom={0.35} />
      <m.path d="M32 66h44" {...motionProps} custom={0.42} />
      <m.path d="M32 76h24" {...motionProps} custom={0.49} />
      <m.circle
        cx="88"
        cy="94"
        r="16"
        className="fill-primary"
        {...motionProps}
        custom={0.6}
      />
      <m.path
        d="M88 85v9l6 4"
        className="stroke-primary-foreground"
        {...motionProps}
        custom={0.75}
      />
    </svg>
  );
}
