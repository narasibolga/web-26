"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { quizQuestions } from "@/lib/pathfinder";

type IntroScreenProps = {
  onStart: () => void;
};

export function IntroScreen({ onStart }: IntroScreenProps) {
  const t = useTranslations("pathfinder");

  return (
    <div className="flex flex-col items-start gap-6">
      <h1 className="max-w-2xl font-serif text-5xl tracking-tighter text-balance md:text-7xl">
        {t("introTitle")}
      </h1>
      <p className="max-w-md text-lg">
        {t("introDescription", { total: quizQuestions.length })}
      </p>
      <Button variant="tertiary" className="h-12 px-8" onClick={onStart}>
        {t("introStart")}
      </Button>
    </div>
  );
}
