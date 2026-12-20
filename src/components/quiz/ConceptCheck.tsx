"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import { isSpeechSupported, speakText, stopSpeaking } from "@/lib/speech";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS } from "@/types";

const emptySubscribe = () => () => {};

/**
 * Mount with key={activeConcept.id} so state resets cleanly whenever
 * the learner switches passages (no useEffect setState sync needed).
 */
export function ConceptCheck() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const speakingTarget = useBridgeStore((s) => s.speakingTarget);
  const setSpeakingTarget = useBridgeStore((s) => s.setSpeakingTarget);

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    isSpeechSupported,
    () => false
  );

  const quiz = activeConcept.payload.conceptCheck;
  const isCorrect = submitted && selectedOption === quiz.correctIndex;
  const targetKey = "quiz-question";
  const isPlaying = speakingTarget === targetKey;

  const languageMeta = LANGUAGE_OPTIONS.find(
    (item) => item.id === activeConcept.language
  );

  function handleSpeakQuestion() {
    if (isPlaying) {
      stopSpeaking();
      setSpeakingTarget(null);
      return;
    }

    const spokenOptions = quiz.options
      .map((opt, idx) => `Option ${String.fromCharCode(65 + idx)}: ${opt}`)
      .join(". ");

    setSpeakingTarget(targetKey);
    const started = speakText({
      text: `${quiz.question}. ${spokenOptions}`,
      lang: languageMeta?.speechLang ?? "en-IN",
      rate: 0.9,
      onEnd: () => {
        if (useBridgeStore.getState().speakingTarget === targetKey) {
          setSpeakingTarget(null);
        }
      },
    });
    if (!started) {
      setSpeakingTarget(null);
    }
  }

  function handleCheck() {
    if (selectedOption === null) return;
    setSubmitted(true);
  }

  function handleReset() {
    setSelectedOption(null);
    setSubmitted(false);
  }

  return (
    <section
      aria-labelledby="quiz-heading"
      className="print-avoid-break flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 id="quiz-heading" className="text-lg font-bold text-ink">
            Quick Concept Check (1 Question)
          </h2>
        </div>

        <button
          type="button"
          onClick={handleSpeakQuestion}
          disabled={!speechSupported}
          aria-pressed={isPlaying}
          className={`print:hidden inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${
            isPlaying
              ? "border-barrier bg-barrier-soft text-barrier"
              : "border-line bg-surface-muted text-ink hover:border-brand"
          }`}
        >
          {isPlaying ? (
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isPlaying ? "Stop Question" : "Read Question"}</span>
        </button>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="reading-prose font-medium text-ink">
          {quiz.question}
        </legend>

        <div className="mt-1 grid gap-2 sm:grid-cols-2">
          {quiz.options.map((option, index) => {
            const letter = String.fromCharCode(65 + index);
            const isChosen = selectedOption === index;
            const isRightAnswer = index === quiz.correctIndex;

            let cardStyle =
              "border-line bg-canvas hover:border-brand/60 text-ink";
            if (submitted && isRightAnswer) {
              cardStyle =
                "border-success bg-success-soft/75 text-ink ring-1 ring-success";
            } else if (submitted && isChosen && !isRightAnswer) {
              cardStyle =
                "border-barrier bg-barrier-soft text-ink ring-1 ring-barrier";
            } else if (isChosen) {
              cardStyle = "border-brand bg-brand-soft/60 text-ink ring-1 ring-brand";
            }

            return (
              <label
                key={index}
                className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm leading-relaxed transition has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${cardStyle} ${
                  submitted ? "cursor-default" : ""
                }`}
              >
                <input
                  type="radio"
                  name={`concept-check-${activeConcept.id}`}
                  value={index}
                  checked={isChosen}
                  disabled={submitted}
                  onChange={() => setSelectedOption(index)}
                  className="mt-1 h-4 w-4 shrink-0 accent-teal-700"
                />
                <span className="flex-1">
                  <span className="mr-1.5 font-mono text-xs font-bold text-ink-muted">
                    {letter}.
                  </span>
                  {option}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="print:hidden flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={handleCheck}
            disabled={selectedOption === null}
            className="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            Check Answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-muted px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        )}

        {!submitted && (
          <span className="text-xs text-ink-muted">
            Select an option to check your understanding (keyboard arrow keys supported).
          </span>
        )}
      </div>

      {submitted && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
            isCorrect
              ? "border-success/40 bg-success-soft/60 text-ink"
              : "border-barrier/40 bg-barrier-soft text-ink"
          }`}
        >
          {isCorrect ? (
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-success"
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-barrier"
              aria-hidden="true"
            />
          )}
          <div>
            <p
              className={`font-bold ${
                isCorrect ? "text-success" : "text-barrier"
              }`}
            >
              {isCorrect
                ? "Correct! Concept unlocked."
                : `Not quite — right answer is Option ${String.fromCharCode(
                    65 + quiz.correctIndex
                  )}.`}
            </p>
            <p className="mt-1 text-ink">{quiz.explanation}</p>
          </div>
        </div>
      )}
    </section>
  );
}
