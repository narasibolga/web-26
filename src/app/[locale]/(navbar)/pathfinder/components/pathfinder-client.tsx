"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  archetypePhotos,
  introPhoto,
  matchArchetype,
  type QuizQuestion,
  quizQuestions,
  rankLocations,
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
  const [storedResult, setStoredResult, hydrated] =
    useLocalStorage<StoredResult | null>(STORAGE_KEY, null);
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
    hydrated,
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

export function PathfinderClient() {
  const quiz = usePathfinderQuiz();

  if (!quiz.hydrated) return <Scene photo={introPhoto} />;

  const { resolved, stage, question, current, selections } = quiz;
  const isQuiz = !resolved && stage === "quiz" && Boolean(question);
  const photo = resolved
    ? archetypePhotos[resolved.code]
    : isQuiz
      ? quizPhoto(current, selections)
      : introPhoto;
  const upcoming = resolved
    ? []
    : photosOf(
        isQuiz
          ? quizQuestions.slice(current, current + 2)
          : quizQuestions.slice(0, 1),
      );
  const picks = resolved ? rankLocations(resolved.totals, 6) : [];

  return (
    <>
      <Scene
        photo={photo}
        upcoming={upcoming}
        showPlace={stage !== "quiz"}
        className={resolved ? "min-h-[85svh]" : undefined}
      >
        {resolved ? (
          <ResultScreen
            resolved={resolved}
            focusHeading={quiz.chosenStage === "results"}
            onRetake={quiz.start}
          />
        ) : isQuiz && question ? (
          <QuizScreen
            question={question}
            questionNumber={current + 1}
            total={quizQuestions.length}
            selected={selections[question.id] ?? null}
            leaving={quiz.leaving}
            onPick={quiz.pick}
            onPrevious={quiz.previous}
          />
        ) : (
          <IntroScreen onStart={quiz.start} />
        )}
      </Scene>
      {picks.length > 0 && <ResultPicks picks={picks} />}
    </>
  );
}

function ResultPicks({ picks }: { picks: ScoredLocation[] }) {
  const t = useTranslations("pathfinder");
  return (
    <Container className="max-w-none gap-10 px-6 md:px-12 lg:px-20">
      <SectionHeading>{t("yourPicks")}</SectionHeading>
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {picks.map((result) => (
          <li key={result.locationId}>
            <PathfinderLocationCard result={result} />
          </li>
        ))}
      </ul>
    </Container>
  );
}
