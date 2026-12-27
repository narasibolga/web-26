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
            variant="outline"
            onClick={onPrevious}
            aria-label={questionNumber === 1 ? t("backToStart") : t("previous")}
            className="size-11 border-white/35 bg-black/25 p-0 text-white backdrop-blur-sm hover:bg-white/15"
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-5" />
          </Button>
          <p className="rounded-full border border-white/25 bg-black/25 px-3.5 py-1.5 text-xs font-medium tracking-[0.18em] text-white/90 uppercase tabular-nums backdrop-blur-sm">
            <span aria-hidden="true">
              {String(questionNumber).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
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
              className="font-serif text-[2.25rem] leading-[1.08] font-normal tracking-tighter text-balance outline-none md:text-5xl"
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
                      "flex min-h-14 w-full items-center justify-between gap-4 rounded-xl border px-5 py-3.5 text-left text-base leading-snug font-medium backdrop-blur-sm transition-[background-color,border-color,color,scale] duration-200 ease-out outline-none select-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98] motion-reduce:transition-colors md:text-lg",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-white/25 bg-background/92 text-primary hover:border-background hover:bg-background",
                    )}
                  >
                    <span
                      className={cn(
                        "flex items-center gap-3.5",
                        textFade(leaving),
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "hidden size-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-medium tabular-nums lg:inline-flex",
                          isSelected
                            ? "border-primary-foreground/35 text-primary-foreground/85"
                            : "border-primary/25 text-primary/65",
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
