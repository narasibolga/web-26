"use client";

import { Share08Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { useShare } from "@/hooks/use-share";
import type { ResolvedArchetype } from "@/lib/pathfinder";

type ResultScreenProps = {
  resolved: ResolvedArchetype;
  /** Moves focus to the result after finishing, but not on a page load. */
  focusHeading: boolean;
  onRetake: () => void;
};

export function ResultScreen({
  resolved,
  focusHeading,
  onRetake,
}: ResultScreenProps) {
  const t = useTranslations("pathfinder");
  const locale = useLocale();
  const { share, copied } = useShare();
  const name = t(`archetypes.${resolved.code}.name` as const);
  const reducedMotion = useReducedMotion();
  const traits = resolved.traits.map((dim) => t(`traits.${dim}` as const));

  return (
    <m.div
      initial={reducedMotion ? false : { y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-start gap-6"
    >
      <h1
        ref={(node) => {
          if (focusHeading) node?.focus({ preventScroll: true });
        }}
        tabIndex={-1}
        className="font-serif text-5xl tracking-tighter outline-none md:text-8xl"
      >
        {name}
      </h1>
      <p className="max-w-xl text-lg leading-relaxed md:text-xl">
        {t(`archetypes.${resolved.code}.blurb` as const)}
      </p>
      <p className="text-white/80">{traits.join(" · ")}</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="tertiary"
          className="h-12 px-6"
          onClick={() =>
            share({
              title: name,
              text: t("shareText", { name }),
              url: `${window.location.origin}/${locale}/pathfinder/${resolved.code.toLowerCase()}`,
            })
          }
        >
          <HugeiconsIcon icon={Share08Icon} />
          <span aria-live="polite">
            {copied ? t("linkCopied") : t("share")}
          </span>
        </Button>
        <Button
          variant="transparent"
          className="h-12 px-4 text-white hover:bg-white/15"
          onClick={onRetake}
        >
          {t("retake")}
        </Button>
      </div>
    </m.div>
  );
}
