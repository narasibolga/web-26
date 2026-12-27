"use client";

import { ArrowDown01Icon, Share08Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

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
  const headingRef = useRef<HTMLHeadingElement>(null);
  const name = t(`archetypes.${resolved.code}.name` as const);
  const traits = resolved.traits.map((dim) => t(`traits.${dim}` as const));

  useEffect(() => {
    if (focusHeading) headingRef.current?.focus({ preventScroll: true });
  }, [focusHeading, resolved.code]);

  return (
    <div className="flex flex-col items-start gap-6 transition-[opacity,translate] delay-150 duration-500 ease-out motion-reduce:transition-opacity starting:translate-y-4 starting:opacity-0">
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-serif text-5xl tracking-tighter outline-none md:text-8xl"
      >
        {name}
      </h1>
      <p className="max-w-xl text-lg leading-relaxed md:text-xl">
        {t(`archetypes.${resolved.code}.blurb` as const)}
      </p>
      <p className="text-xs font-medium tracking-[0.14em] text-white/85 uppercase">
        {traits.join(" · ")}
      </p>
      <div className="flex flex-wrap items-center gap-3">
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
          {/* Both labels share one cell, so the button never changes width. */}
          <span aria-live="polite" className="grid *:[grid-area:1/1]">
            <span className={cn(copied && "invisible")}>{t("share")}</span>
            <span className={cn(!copied && "invisible")}>
              {t("linkCopied")}
            </span>
          </span>
        </Button>
        <Button variant="outline" className="h-12 px-6" onClick={onRetake}>
          {t("retake")}
        </Button>
      </div>
      <a
        href="#your-picks"
        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-white/85 uppercase underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        <span>{t("seePicks")}</span>
        <HugeiconsIcon
          icon={ArrowDown01Icon}
          className="size-4"
          aria-hidden="true"
        />
      </a>
    </div>
  );
}
