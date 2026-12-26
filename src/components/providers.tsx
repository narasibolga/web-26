"use client";

import { LazyMotion } from "motion/react";

const loadFeatures = () =>
  import("./motion-features").then((mod) => mod.default);

export const Providers = (props: { children: React.ReactNode }) => {
  return (
    <LazyMotion features={loadFeatures} strict>
      {props.children}
    </LazyMotion>
  );
};
