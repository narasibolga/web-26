"use client";

import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import type { ResolvedArchetype, ScoredLocation } from "@/lib/pathfinder";

import { ResultScreen } from "./result-screen";

type ResultIntroProps = {
  resolved: ResolvedArchetype;
  results: ScoredLocation[];
  onRetake: () => void;
};

const CURTAIN_LIFT_MS = 1600;

export function ResultIntro({ resolved, results, onRetake }: ResultIntroProps) {
  const t = useTranslations("pathfinder");
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  const showOverlay = !reducedMotion && !done;

  useEffect(() => {
    if (!showOverlay) return;
    const id = setTimeout(() => setDone(true), CURTAIN_LIFT_MS);
    return () => clearTimeout(id);
  }, [showOverlay]);

  const name = t(`archetypes.${resolved.code}.name` as const);

  return (
    <>
      <AnimatePresence>
        {showOverlay && (
          <m.div
            key="title-overlay"
            initial={{ y: 0 }}
            animate={{ y: 0 }}
            exit={reducedMotion ? undefined : { y: "-100%" }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-primary"
          >
            <div className="flex flex-col items-center gap-5">
              <m.span
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.15,
                }}
                className="inline-flex items-center justify-center bg-background px-4 py-2 text-2xl text-primary"
              >
                {resolved.code}
              </m.span>
              <m.h2
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.45,
                }}
                className="font-heading text-4xl text-primary-foreground"
              >
                {name}
              </m.h2>
            </div>
          </m.div>
        )}
      </AnimatePresence>
      {!showOverlay && (
        <ResultScreen
          resolved={resolved}
          results={results}
          onRetake={onRetake}
        />
      )}
    </>
  );
}
