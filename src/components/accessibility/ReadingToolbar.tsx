"use client";

import { useSyncExternalStore } from "react";
import { Contrast, Minus, Plus, Square, Volume2 } from "lucide-react";
import { isSpeechSupported, speakText, stopSpeaking } from "@/lib/speech";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS } from "@/types";

const emptySubscribe = () => () => {};

export function ReadingToolbar() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const readingMode = useBridgeStore((s) => s.readingMode);
  const fontScale = useBridgeStore((s) => s.fontScale);
  const contrastMode = useBridgeStore((s) => s.contrastMode);
  const speakingTarget = useBridgeStore((s) => s.speakingTarget);
  const stepFontScale = useBridgeStore((s) => s.stepFontScale);
  const toggleContrastMode = useBridgeStore((s) => s.toggleContrastMode);
  const setSpeakingTarget = useBridgeStore((s) => s.setSpeakingTarget);

  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    isSpeechSupported,
    () => false
  );

  const languageMeta = LANGUAGE_OPTIONS.find(
    (item) => item.id === activeConcept.language
  );
  const isPlayingPassage = speakingTarget === "toolbar-passage";

  function handleListenToggle() {
    if (isPlayingPassage) {
      stopSpeaking();
      setSpeakingTarget(null);
      return;
    }

    const textToRead =
      readingMode === "before"
        ? activeConcept.originalText
        : `${activeConcept.payload.title}. ${activeConcept.payload.codeSwitchedExplanation}`;

    setSpeakingTarget("toolbar-passage");
    const started = speakText({
      text: textToRead,
      lang: languageMeta?.speechLang ?? "en-IN",
      onEnd: () => {
        if (useBridgeStore.getState().speakingTarget === "toolbar-passage") {
          setSpeakingTarget(null);
        }
      },
    });
    if (!started) {
      setSpeakingTarget(null);
    }
  }

  return (
    <section
      aria-label="Reading accessibility controls"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          Text Size
        </span>
        <button
          type="button"
          onClick={() => stepFontScale("out")}
          disabled={fontScale === "sm"}
          aria-label="Decrease reading text size"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-muted text-ink transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="w-7 text-center font-mono text-xs font-semibold uppercase text-ink">
          {fontScale}
        </span>
        <button
          type="button"
          onClick={() => stepFontScale("in")}
          disabled={fontScale === "xl"}
          aria-label="Increase reading text size"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-muted text-ink transition hover:border-brand disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggleContrastMode}
          aria-pressed={contrastMode === "high"}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
            contrastMode === "high"
              ? "border-brand bg-brand text-white"
              : "border-line bg-surface-muted text-ink hover:border-brand"
          }`}
        >
          <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{contrastMode === "high" ? "High Contrast: On" : "High Contrast"}</span>
        </button>

        <button
          type="button"
          onClick={handleListenToggle}
          disabled={!speechSupported}
          aria-pressed={isPlayingPassage}
          title={
            speechSupported
              ? "Read the active passage aloud using browser speech"
              : "Speech synthesis unavailable in this browser"
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 ${
            isPlayingPassage
              ? "border-barrier bg-barrier-soft text-barrier"
              : "border-line bg-brand-soft text-brand hover:border-brand"
          }`}
        >
          {isPlayingPassage ? (
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isPlayingPassage ? "Stop Audio" : "Listen Aloud"}</span>
        </button>
      </div>
    </section>
  );
}
