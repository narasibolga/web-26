"use client";

import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Radio, RadioGroup } from "@ui-sdk/react/radio";
import { cn } from "cn";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useTranslations } from "next-intl";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { useTypedLocale } from "@/i18n/navigation";
import type { QuizQuestion } from "@/lib/pathfinder";

type QuizScreenProps = {
  question: QuizQuestion;
  questionNumber: number;
  total: number;
  selected: string | null;
  direction: number;
  onPick: (answerId: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  isFirst: boolean;
};

export function QuizScreen({
  question,
  questionNumber,
  total,
  selected,
  direction,
  onPick,
  onPrevious,
  onNext,
  isFirst,
}: QuizScreenProps) {
  const t = useTranslations("pathfinder");
  const locale = useTypedLocale();
  const reducedMotion = useReducedMotion();

  return (
    <Container className="min-h-[80svh] items-center gap-8">
      <AnimatePresence mode="popLayout">
        <m.div
          key={question.id}
          initial={
            reducedMotion ? undefined : { x: direction * 40, opacity: 0 }
          }
          animate={{ x: 0, opacity: 1 }}
          exit={reducedMotion ? undefined : { x: direction * -24, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full flex-col items-center gap-8"
        >
          <p className="font-sans text-foreground/70">
            {t("progress", { n: questionNumber, total })}
          </p>
          <h2 className="text-center font-heading text-3xl text-foreground italic md:text-4xl">
            {question.prompt[locale]}
          </h2>

          <RadioGroup
            value={selected}
            onValueChange={(value) => {
              if (value) onPick(value);
            }}
            aria-label={question.prompt[locale]}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6"
          >
            {question.answers.map((answer) => {
              const isSelected = selected === answer.id;
              return (
                <Radio
                  key={answer.id}
                  value={answer.id}
                  render={
                    <m.button
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      animate={
                        reducedMotion
                          ? undefined
                          : isSelected
                            ? { y: -8, rotate: -2 }
                            : { y: 0, rotate: 0 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 30,
                      }}
                    />
                  }
                  className={cn(
                    "flex aspect-square h-full w-full max-w-44 items-center justify-center rounded-4xl border p-4 text-center font-sans text-base leading-snug transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/30 md:h-48 md:w-48 md:text-lg",
                    isSelected
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-foreground/30 bg-transparent hover:bg-secondary/10",
                  )}
                >
                  {answer.label[locale]}
                </Radio>
              );
            })}
          </RadioGroup>
        </m.div>
      </AnimatePresence>

      <div className="flex w-full justify-center gap-3">
        <Button
          variant="outline-foreground"
          size="icon-lg"
          onClick={onPrevious}
          disabled={isFirst}
          aria-label={t("previous")}
          className="rounded-full border-secondary text-secondary hover:bg-secondary/10 hover:text-secondary"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} />
        </Button>
        <Button
          variant="outline-foreground"
          size="icon-lg"
          onClick={onNext}
          disabled={!selected}
          aria-label={t("next")}
          className="rounded-full border-secondary text-secondary hover:bg-secondary/10 hover:text-secondary"
        >
          <HugeiconsIcon icon={ArrowRight01Icon} />
        </Button>
      </div>
    </Container>
  );
}
