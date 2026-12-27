"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Link } from "@/i18n/navigation";
import type { PathfinderLocationSummary } from "@/lib/location-meta";
import {
  archetypePhotos,
  introPhoto,
  matchArchetype,
  type QuizQuestion,
  quizQuestions,
  rankLocations,
  type ResolvedArchetype,
  type ResolvedScene,
  type ScoredLocation,
  tallyScores,
} from "@/lib/pathfinder";

import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { IntroScreen } from "./intro-screen";
import { PathfinderLocationCard } from "./location-card";
import { type Leaving, QuizScreen } from "./quiz-screen";
import { ResultScreen } from "./result-screen";
import { Scene } from "./scene";

const STORAGE_KEY = "pathfinder:result";
// Matches the fade classes in `QuizScreen`: pick shows its tick for 250ms then fades 150ms.
const LEAVE_MS = { pick: 400, back: 150 } as const;

type StoredResult = {
  selections: Record<string, string>;
};

function answerPhoto(questionIndex: number, answerId: string | null) {
  return quizQuestions[questionIndex]?.answers.find((a) => a.id === answerId)
    ?.photo;
}

function photosOf(questions: QuizQuestion[]) {
  return questions.flatMap((q) => q.answers.map((a) => a.photo));
}

function quizPhoto(current: number, selections: Record<string, string>) {
  const question = quizQuestions[current];
  const prevQuestion = quizQuestions[current - 1];
  return (
    answerPhoto(current, question ? (selections[question.id] ?? null) : null) ??
    (prevQuestion &&
      answerPhoto(current - 1, selections[prevQuestion.id] ?? null)) ??
    introPhoto
  );
}

function usePathfinderQuiz() {
  const [storedResult, setStoredResult] = useLocalStorage<StoredResult | null>(
    STORAGE_KEY,
    null,
  );
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [chosenStage, setChosenStage] = useState<
    "intro" | "quiz" | "results" | null
  >(null);
  const [current, setCurrent] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [leaving, setLeaving] = useState<Leaving>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(leaveTimer.current), []);

  const stage = chosenStage ?? (storedResult ? "results" : "intro");
  const question = quizQuestions[current];

  function leave(how: "pick" | "back", next: () => void) {
    clearTimeout(leaveTimer.current);
    if (reduceMotion) {
      next();
      return;
    }
    setLeaving(how);
    leaveTimer.current = setTimeout(() => {
      setLeaving(null);
      next();
    }, LEAVE_MS[how]);
  }

  function start() {
    setSelections({});
    setCurrent(0);
    setChosenStage("quiz");
  }

  function pick(answerId: string) {
    if (!question || leaving) return;
    const nextSelections = { ...selections, [question.id]: answerId };
    setSelections(nextSelections);
    leave("pick", () => {
      if (current < quizQuestions.length - 1) {
        setCurrent(current + 1);
      } else {
        setStoredResult({ selections: nextSelections });
        setChosenStage("results");
        window.scrollTo({ top: 0 });
      }
    });
  }

  function previous() {
    if (leaving === "back") return;
    if (leaving === "pick") {
      clearTimeout(leaveTimer.current);
      setLeaving(null);
      return;
    }
    leave("back", () => {
      if (current > 0) setCurrent(current - 1);
      else setChosenStage(storedResult ? "results" : "intro");
    });
  }

  const resolved =
    stage === "results" && storedResult
      ? matchArchetype(tallyScores(storedResult.selections))
      : null;

  return {
    stage,
    chosenStage,
    current,
    question,
    selections,
    leaving,
    resolved,
    start,
    pick,
    previous,
  };
}

function resolveSceneProps(
  stage: "intro" | "quiz" | "results",
  resolved: ResolvedArchetype | null,
  current: number,
  selections: Record<string, string>,
) {
  if (resolved) {
    return { photo: archetypePhotos[resolved.code], upcoming: [] };
  }
  if (stage === "quiz" && quizQuestions[current]) {
    return {
      photo: quizPhoto(current, selections),
      upcoming: photosOf(quizQuestions.slice(current, current + 2)),
    };
  }
  return { photo: introPhoto, upcoming: photosOf(quizQuestions.slice(0, 1)) };
}

export function PathfinderClient({
  sceneMap,
  locationSummaries,
}: {
  sceneMap: Record<string, ResolvedScene>;
  locationSummaries: Record<string, PathfinderLocationSummary>;
}) {
  const quiz = usePathfinderQuiz();
  const { photo, upcoming } = resolveSceneProps(
    quiz.stage,
    quiz.resolved,
    quiz.current,
    quiz.selections,
  );
  const picks = quiz.resolved ? rankLocations(quiz.resolved.totals, 6) : [];

  return (
    <>
      <Scene
        photo={photo}
        sceneMap={sceneMap}
        upcoming={upcoming}
        showPlace={quiz.stage !== "quiz"}
        className={quiz.resolved ? "min-h-[85svh]" : undefined}
      >
        <StageScreen quiz={quiz} />
      </Scene>
      {picks.length > 0 && (
        <ResultPicks picks={picks} locationSummaries={locationSummaries} />
      )}
    </>
  );
}

function StageScreen({ quiz }: { quiz: ReturnType<typeof usePathfinderQuiz> }) {
  if (quiz.resolved) {
    return (
      <ResultScreen
        resolved={quiz.resolved}
        focusHeading={quiz.chosenStage === "results"}
        onRetake={quiz.start}
      />
    );
  }
  if (quiz.stage === "quiz" && quiz.question) {
    return (
      <QuizScreen
        question={quiz.question}
        questionNumber={quiz.current + 1}
        total={quizQuestions.length}
        selected={quiz.selections[quiz.question.id] ?? null}
        leaving={quiz.leaving}
        onPick={quiz.pick}
        onPrevious={quiz.previous}
      />
    );
  }
  return <IntroScreen onStart={quiz.start} />;
}

function ResultPicks({
  picks,
  locationSummaries,
}: {
  picks: ScoredLocation[];
  locationSummaries: Record<string, PathfinderLocationSummary>;
}) {
  const t = useTranslations("pathfinder");
  const tMap = useTranslations("map");
  return (
    <section id="your-picks" className="scroll-mt-20 bg-surface-tint">
      <Container className="max-w-none gap-10 px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <SectionHeading className="text-primary">{t("yourPicks")}</SectionHeading>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((result) => {
            const location = locationSummaries[result.locationId];
            if (!location) return null;
            const traitsLabel =
              result.matchedTraits.length > 0
                ? result.matchedTraits
                    .map((dim) => t(`traits.${dim}` as const))
                    .join(" · ")
                : undefined;
            return (
              <li key={result.locationId}>
                <PathfinderLocationCard
                  location={location}
                  categoryLabel={tMap(`kategori.${location.category}`)}
                  traitsLabel={traitsLabel}
                />
              </li>
            );
          })}
        </ul>
        <div className="flex justify-center pt-4">
          <Button
            variant="outline-foreground"
            size="lg"
            render={<Link href="/map" />}
            className="px-8"
          >
            {t("exploreMap")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
