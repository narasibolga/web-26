"use client";

import { ArrowLeft01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/lib/pathfinder";

type QuizScreenProps = {
  question: QuizQuestion;
  questionNumber: number;
  total: number;
  selected: string | null;
  /** True between picking an answer and the next question appearing. */
  advancing: boolean;
  onPreview: (answerId: string | null) => void;
  onPick: (answerId: string) => void;
  onPrevious: () => void;
};

// Answers are buttons rather than radios: picking one moves on, and arrow keys
// in a radio group would pick while the visitor is still reading.
export function QuizScreen({
  question,
  questionNumber,
  total,
  selected,
  advancing,
  onPreview,
  onPick,
  onPrevious,
}: QuizScreenProps) {
  const t = useTranslations("pathfinder");
  const locale = useLocale();
  const reducedMotion = useReducedMotion();

  return (
    <>
      <div className="mb-auto flex items-center justify-between">
        <Button
          variant="tertiary"
          onClick={onPrevious}
          aria-label={t("previous")}
          className="size-11 hover:bg-white"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} className="size-5" />
        </Button>
        <p className="rounded-full bg-background px-3 py-1 text-sm font-medium text-foreground tabular-nums">
          <span aria-hidden="true">
            {questionNumber}/{total}
          </span>
          <span className="sr-only">
            {t("progress", { n: questionNumber, total })}
          </span>
        </p>
      </div>

      <m.div
        key={question.id}
        initial={reducedMotion ? false : { y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16"
      >
        <h1
          // The answer that had focus is gone, so start each question here.
          ref={(node) => node?.focus({ preventScroll: true })}
          tabIndex={-1}
          className="text-[2rem] leading-[1.1] font-medium tracking-tight text-balance outline-none md:text-5xl"
        >
          {question.prompt[locale]}
        </h1>

        <ul className="flex flex-col gap-3">
          {question.answers.map((answer) => {
            const isSelected = selected === answer.id;
            return (
              <li key={answer.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onPick(answer.id)}
                  onPointerMove={(e) => {
                    if (e.pointerType === "mouse") onPreview(answer.id);
                  }}
                  onPointerLeave={() => onPreview(null)}
                  onFocus={() => onPreview(answer.id)}
                  onBlur={() => onPreview(null)}
                  className={cn(
                    "flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-3 text-left text-lg leading-snug font-medium transition-[opacity,background-color,color] duration-200 ease-out outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-foreground hover:bg-white",
                    advancing && !isSelected && "opacity-60",
                  )}
                >
                  {answer.label[locale]}
                  {isSelected && (
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      className="size-5 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </m.div>
    </>
  );
}
