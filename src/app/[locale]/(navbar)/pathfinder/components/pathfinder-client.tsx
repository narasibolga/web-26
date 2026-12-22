"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Container } from "@/components/layout/container";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  archetypePhotos,
  introPhoto,
  matchArchetype,
  type QuizQuestion,
  quizQuestions,
  rankLocations,
  tallyScores,
} from "@/lib/pathfinder";

import { SectionHeading } from "../../../(components)/_primitives/section-heading";
import { IntroScreen } from "./intro-screen";
import { PathfinderLocationCard } from "./location-card";
import { QuizScreen } from "./quiz-screen";
import { ResultScreen } from "./result-screen";
import { Scene } from "./scene";

const STORAGE_KEY = "pathfinder:result";

// Long enough to see the picked answer's photo fade in before moving on.
const ADVANCE_DELAY_MS = 700;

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

export function PathfinderClient() {
  const t = useTranslations("pathfinder");
  const [storedResult, setStoredResult, hydrated] =
    useLocalStorage<StoredResult | null>(STORAGE_KEY, null);

  // Null until the visitor acts: a returning visitor lands on their result.
  const [chosenStage, setChosenStage] = useState<
    "intro" | "quiz" | "results" | null
  >(null);
  const [current, setCurrent] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [advancing, setAdvancing] = useState(false);

  if (!hydrated) return <Scene photo={introPhoto} />;

  const stage = chosenStage ?? (storedResult ? "results" : "intro");
  const question = quizQuestions[current];

  function start() {
    setSelections({});
    setCurrent(0);
    setChosenStage("quiz");
  }

  function pick(answerId: string) {
    if (!question || advancing) return;
    const nextSelections = { ...selections, [question.id]: answerId };
    setSelections(nextSelections);
    setPreviewId(null);
    setAdvancing(true);
    setTimeout(() => {
      setAdvancing(false);
      setPreviewId(null);
      if (current < quizQuestions.length - 1) {
        setCurrent((c) => c + 1);
      } else {
        setStoredResult({ selections: nextSelections });
        setChosenStage("results");
        window.scrollTo({ top: 0 });
      }
    }, ADVANCE_DELAY_MS);
  }

  function previous() {
    if (advancing) return;
    setPreviewId(null);
    if (current > 0) setCurrent((c) => c - 1);
    else setChosenStage(storedResult ? "results" : "intro");
  }

  const resolved =
    stage === "results" && storedResult
      ? matchArchetype(tallyScores(storedResult.selections))
      : null;

  let photo = introPhoto;
  let upcoming = photosOf(quizQuestions.slice(0, 1));
  let screen = <IntroScreen onStart={start} />;
  if (resolved) {
    photo = archetypePhotos[resolved.code];
    upcoming = [];
    screen = (
      <ResultScreen
        resolved={resolved}
        focusHeading={chosenStage === "results"}
        onRetake={start}
      />
    );
  } else if (stage === "quiz" && question) {
    const selected = selections[question.id] ?? null;
    const previousAnswer = quizQuestions[current - 1];
    // While nothing is picked or hovered, the last answer's photo stays up.
    photo =
      answerPhoto(current, advancing ? selected : (previewId ?? selected)) ??
      (previousAnswer &&
        answerPhoto(current - 1, selections[previousAnswer.id] ?? null)) ??
      introPhoto;
    // Also load the next question, so its photos are ready on arrival.
    upcoming = photosOf(quizQuestions.slice(current, current + 2));
    screen = (
      <QuizScreen
        question={question}
        questionNumber={current + 1}
        total={quizQuestions.length}
        selected={selected}
        advancing={advancing}
        onPreview={setPreviewId}
        onPick={pick}
        onPrevious={previous}
      />
    );
  }

  // One Scene for every stage, so its photo carries over between them.
  return (
    <>
      <Scene
        photo={photo}
        upcoming={upcoming}
        showPlace={stage !== "quiz"}
        className={resolved ? "min-h-[85svh]" : undefined}
      >
        {screen}
      </Scene>
      {resolved && (
        <Container className="gap-10">
          <SectionHeading>{t("yourPicks")}</SectionHeading>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rankLocations(resolved.totals, 6).map((result) => (
              <li key={result.locationId}>
                <PathfinderLocationCard result={result} />
              </li>
            ))}
          </ul>
        </Container>
      )}
    </>
  );
}
