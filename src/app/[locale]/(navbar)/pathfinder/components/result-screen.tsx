"use client";

import {
  CameraLensIcon,
  FerryBoatIcon,
  FortressIcon,
  MountainIcon,
  RefreshIcon,
  SunsetIcon,
  UserGroupIcon,
  WaterfallDown01Icon,
  WindSurfIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import type { Variants } from "motion/react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type {
  ArchetypeCode,
  ResolvedArchetype,
  ScoredLocation,
} from "@/lib/pathfinder";

import { PathfinderLocationCard } from "./location-card";

const archetypeIcons: Record<ArchetypeCode, IconSvgElement> = {
  MRN: SunsetIcon,
  VYG: FerryBoatIcon,
  TRK: MountainIcon,
  SKR: FortressIcon,
  ANC: WaterfallDown01Icon,
  SOC: UserGroupIcon,
  CRO: CameraLensIcon,
  DRF: WindSurfIcon,
};

type ResultScreenProps = {
  resolved: ResolvedArchetype;
  results: ScoredLocation[];
  onRetake: () => void;
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
};

const rootVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.04 },
  },
};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_OUT },
  },
};

const asideVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: EASE_OUT },
  },
};

const retakeVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
};

export function ResultScreen({
  resolved,
  results,
  onRetake,
}: ResultScreenProps) {
  const t = useTranslations("pathfinder");
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? "visible" : "hidden";

  const name = t(`archetypes.${resolved.code}.name` as const);
  const blurb = t(`archetypes.${resolved.code}.blurb` as const);

  const traits = resolved.traits.map((dim) => t(`traits.${dim}` as const));

  return (
    <m.div
      initial={initial}
      animate="visible"
      variants={rootVariants}
      className="relative mx-auto flex w-full max-w-5xl flex-col gap-10 overflow-hidden lg:gap-12"
    >
      <HugeiconsIcon
        icon={archetypeIcons[resolved.code]}
        aria-hidden
        className="pointer-events-none absolute top-0 -right-12 size-[420px] rotate-12 text-foreground/[0.04] select-none"
      />
      <m.header variants={retakeVariants} className="flex justify-center">
        <Button
          variant="outline-foreground"
          size="lg"
          onClick={onRetake}
          className="rounded-full"
        >
          <HugeiconsIcon icon={RefreshIcon} />
          {t("retake")}
        </Button>
      </m.header>

      <m.section variants={sectionVariants} className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <p className="inline-flex w-fit items-center justify-center bg-primary px-4 py-2 text-xl text-primary-foreground md:text-2xl">
            {resolved.code}
          </p>
          <h2 className="font-heading text-4xl text-foreground">{name}</h2>
          <p className="max-w-xl font-sans text-base leading-relaxed text-foreground/70 md:text-lg">
            {blurb}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {traits.map((trait) => (
            <Badge key={trait} variant="outline" className="lowercase">
              {trait}
            </Badge>
          ))}
        </div>
      </m.section>

      <m.section variants={asideVariants} className="flex flex-col gap-4">
        <h3 className="font-sans text-sm text-foreground/60">
          {t("yourPicks")}
        </h3>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {results.map((result) => (
            <m.li key={result.locationId} variants={itemVariants}>
              <PathfinderLocationCard result={result} />
            </m.li>
          ))}
        </ul>
      </m.section>
    </m.div>
  );
}
