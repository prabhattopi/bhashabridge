"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { BookMarked, GraduationCap, Lightbulb, Square, Volume2 } from "lucide-react";
import { isSpeechSupported, speakText, stopSpeaking } from "@/lib/speech";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS } from "@/types";

const emptySubscribe = () => () => {};

export function JargonPanel() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const selectedTerm = useBridgeStore((s) => s.selectedTerm);
  const focusTrigger = useBridgeStore((s) => s.focusTrigger);
  const speakingTarget = useBridgeStore((s) => s.speakingTarget);
  const selectTerm = useBridgeStore((s) => s.selectTerm);
  const setSpeakingTarget = useBridgeStore((s) => s.setSpeakingTarget);

const cardRefs = useRef<Map<string, HTMLElement | null>>(new Map());
  const speechSupported = useSyncExternalStore(
    emptySubscribe,
    isSpeechSupported,
    () => false
  );

  const languageMeta = LANGUAGE_OPTIONS.find(
    (item) => item.id === activeConcept.language
  );

  // Move focus & scroll gently when a user clicks an inline jargon chip.
  useEffect(() => {
    if (focusTrigger === 0 || !selectedTerm) return;
    const node = cardRefs.current.get(selectedTerm.toLowerCase());
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "nearest" });
      node.focus({ preventScroll: true });
    }
  }, [focusTrigger, selectedTerm]);

  function handleSpeakTerm(term: string) {
    const targetKey = `term:${term.toLowerCase()}`;
    if (speakingTarget === targetKey) {
      stopSpeaking();
      setSpeakingTarget(null);
      return;
    }

    setSpeakingTarget(targetKey);
    const started = speakText({
      text: term,
      lang: languageMeta?.speechLang ?? "en-IN",
      rate: 0.85,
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

  return (
    <aside
      aria-labelledby="jargon-heading"
      className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5 shadow-xs"
    >
      <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-jargon" aria-hidden="true" />
          <h2 id="jargon-heading" className="text-base font-bold text-ink">
            Jargon Decoder ({activeConcept.payload.jargonTerms.length})
          </h2>
        </div>
        <span className="text-xs text-ink-muted">English kept intact</span>
      </div>

      <div className="flex flex-col gap-3">
        {activeConcept.payload.jargonTerms.map((item) => {
          const isSelected =
            selectedTerm?.toLowerCase() === item.term.toLowerCase();
          const targetKey = `term:${item.term.toLowerCase()}`;
          const isPlaying = speakingTarget === targetKey;

          return (
            <article
              key={item.term}
              tabIndex={-1}
              ref={(el) => {
                cardRefs.current.set(item.term.toLowerCase(), el);
              }}
              aria-current={isSelected ? "true" : undefined}
              className={`rounded-xl border p-3.5 transition ${
                isSelected
                  ? "border-brand bg-brand-soft/35 ring-2 ring-brand/40"
                  : "border-line bg-canvas/70 hover:border-ink-muted/40"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <button
                  type="button"
                  onClick={() => selectTerm(item.term, false)}
                  aria-expanded={isSelected}
                  className="text-left focus-visible:outline-offset-4"
                >
                  <span className="inline-block rounded bg-jargon-soft px-2 py-0.5 text-sm font-bold text-jargon">
                    {item.term}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-ink-muted">
                    /{item.pronunciation}/
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSpeakTerm(item.term)}
                  disabled={!speechSupported}
                  aria-label={
                    isPlaying
                      ? `Stop pronunciation of ${item.term}`
                      : `Listen to pronunciation of ${item.term}`
                  }
                  aria-pressed={isPlaying}
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition disabled:cursor-not-allowed disabled:opacity-40 ${
                    isPlaying
                      ? "border-barrier bg-barrier-soft text-barrier"
                      : "border-line bg-surface text-brand hover:border-brand"
                  }`}
                >
                  {isPlaying ? (
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Volume2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-ink">
                {item.shortMeaning}
              </p>

              {isSelected && (
                <div className="mt-3 space-y-2 border-t border-line/80 pt-3 text-xs leading-relaxed">
                  <div className="flex items-start gap-2 rounded-lg bg-surface p-2.5">
                    <Lightbulb
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jargon"
                      aria-hidden="true"
                    />
                    <p className="text-ink">
                      <strong className="font-semibold">Everyday analogy:</strong>{" "}
                      {item.dailyLifeAnalogy}
                    </p>
                  </div>

                  <div className="flex items-start gap-2 rounded-lg bg-surface p-2.5">
                    <GraduationCap
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <p className="text-ink-muted">
                      <strong className="font-semibold text-ink">
                        Why keep English:
                      </strong>{" "}
                      {item.whyKeepEnglish}
                    </p>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </aside>
  );
}
