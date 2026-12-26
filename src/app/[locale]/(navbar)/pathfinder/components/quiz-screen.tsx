"use client";

import { ArrowLeft01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import { useTranslations } from "next-intl";
import { useEffect, useEffectEvent, useRef } from "react";

import { Button } from "@/components/ui/button";
import type { QuizQuestion } from "@/lib/pathfinder";

/** Why the current question is on its way out, if it is. */
export type Leaving = "pick" | "back" | null;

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
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leavingQuiz =
    (leaving === "pick" && questionNumber === total) ||
    (leaving === "back" && questionNumber === 1);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [question.id]);

  const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return;
    if (e.key === "Escape" || e.key === "Backspace") {
      e.preventDefault();
      onPrevious();
      return;
    }
    const idx = Number(e.key) - 1;
    const answer = question.answers[idx];
    if (idx >= 0 && answer && !leaving) {
      e.preventDefault();
      onPick(answer.id);
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <div className="mb-auto flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Button
            variant="tertiary"
            onClick={onPrevious}
            aria-label={questionNumber === 1 ? t("backToStart") : t("previous")}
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
        <div
          aria-hidden="true"
          className="h-0.5 w-full overflow-hidden rounded-full bg-white/25"
        >
          <div
            className="h-full origin-left bg-white transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `scaleX(${questionNumber / total})` }}
          />
        </div>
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
              ref={headingRef}
              tabIndex={-1}
              className="text-[2rem] leading-[1.1] font-medium tracking-tight text-balance outline-none md:text-5xl"
            >
              {t(`questions.${question.id}.prompt`)}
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
                    <span
                      className={cn(
                        "flex items-center gap-3",
                        textFade(leaving),
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden size-6 shrink-0 items-center justify-center rounded-md border text-xs tabular-nums lg:inline-flex",
                          isSelected
                            ? "border-primary-foreground/30 text-primary-foreground/80"
                            : "border-foreground/15 text-foreground/50",
                        )}
                      >
                        {position + 1}
                      </span>
                      <span>
                        {t(`questions.${question.id}.answers.${answer.id}`)}
                      </span>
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
