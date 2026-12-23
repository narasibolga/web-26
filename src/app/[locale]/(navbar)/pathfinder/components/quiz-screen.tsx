"use client";

import { ArrowLeft01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/lib/pathfinder";

/** Why the current question is on its way out, if it is. */
export type Leaving = "pick" | "back" | null;

// How long each kind of exit takes: a pick shows its tick for 250ms first,
// then the text fades for 150ms. Matches the classes in `textFade`.
export const LEAVE_MS = { pick: 400, back: 150 } as const;

function textFade(leaving: Leaving) {
  return cn(
    "transition-opacity ease-out",
    leaving ? "opacity-0 duration-150" : "duration-300",
    leaving === "pick" && "delay-250",
  );
}

type QuizScreenProps = {
  question: QuizQuestion;
  questionNumber: number;
  total: number;
  selected: string | null;
  leaving: Leaving;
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
  leaving,
  onPick,
  onPrevious,
}: QuizScreenProps) {
  const t = useTranslations("pathfinder");
  const locale = useLocale();
  const leavingQuiz =
    (leaving === "pick" && questionNumber === total) ||
    (leaving === "back" && questionNumber === 1);

  return (
    <>
      <div className="mb-auto flex items-center justify-between">
        <Button
          variant="tertiary"
          onClick={onPrevious}
          aria-label={t("previous")}
          className="size-11"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} className="size-5" />
        </Button>
        <p className="flex h-11 items-center rounded-full bg-background px-4 font-medium text-foreground tabular-nums">
          <span aria-hidden="true">
            {questionNumber}/{total}
          </span>
          <span className="sr-only">
            {t("progress", { n: questionNumber, total })}
          </span>
        </p>
      </div>

      {/* The cards stay put between questions; only the text in them changes. */}
      <div className="transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-opacity starting:translate-y-3 starting:opacity-0">
        <div
          className={cn(
            "grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16",
            leavingQuiz && textFade(leaving),
          )}
        >
          <div className={textFade(leaving)}>
            <h1
              key={question.id}
              // The answer that had focus is gone, so start each question here.
              ref={(node) => node?.focus({ preventScroll: true })}
              tabIndex={-1}
              className="text-[2rem] leading-[1.1] font-medium tracking-tight text-balance outline-none md:text-5xl"
            >
              {question.prompt[locale]}
            </h1>
          </div>

          <ul className="flex w-full flex-col gap-3 lg:max-w-xl lg:justify-self-end">
            {question.answers.map((answer, position) => {
              const isSelected = selected === answer.id;
              return (
                <li key={position}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onPick(answer.id)}
                    className={cn(
                      "flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl px-5 py-3 text-left text-lg leading-snug font-medium transition-[background-color,color,scale] duration-150 ease-out outline-none select-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98] motion-reduce:transition-colors",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-foreground hover:bg-white",
                    )}
                  >
                    <span className={textFade(leaving)}>
                      {answer.label[locale]}
                    </span>
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      className={cn(
                        "size-5 shrink-0 transition-[opacity,scale] duration-150 ease-out motion-reduce:transition-opacity",
                        !isSelected && "scale-90 opacity-0",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
