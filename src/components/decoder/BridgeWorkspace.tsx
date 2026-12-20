"use client";

import { useEffect } from "react";
import { KeyboardShortcuts } from "@/components/accessibility/KeyboardShortcuts";
import { ReadingToolbar } from "@/components/accessibility/ReadingToolbar";
import { CodeSwitchedViewer } from "@/components/decoder/CodeSwitchedViewer";
import { ConceptInput } from "@/components/decoder/ConceptInput";
import { JargonPanel } from "@/components/decoder/JargonPanel";
import { StudyActions } from "@/components/decoder/StudyActions";
import { ModeBanner } from "@/components/layout/ModeBanner";
import { ConceptCheck } from "@/components/quiz/ConceptCheck";
import { SAMPLE_CONCEPTS } from "@/data/samples";
import { stopSpeaking } from "@/lib/speech";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS } from "@/types";

export function BridgeWorkspace() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const readingMode = useBridgeStore((s) => s.readingMode);
  const statusNotice = useBridgeStore((s) => s.statusNotice);
  const hydrateClientState = useBridgeStore((s) => s.hydrateClientState);
  const loadSample = useBridgeStore((s) => s.loadSample);

  useEffect(() => {
    hydrateClientState();
    return () => {
      stopSpeaking();
    };
  }, [hydrateClientState]);

  return (
    <div className="flex flex-col gap-5">
      <div className="print:hidden flex flex-col gap-3">
        <ReadingToolbar />
        <ModeBanner />

        <section
          aria-label="Quick pre-loaded offline sample lessons"
          className="flex flex-col gap-2"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Instant Offline Samples:
            </span>
            {SAMPLE_CONCEPTS.map((sample) => {
              const isActive = activeConcept.id === sample.id;
              const meta = LANGUAGE_OPTIONS.find(
                (item) => item.id === sample.language
              );
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => loadSample(sample)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-surface text-ink hover:border-brand"
                  }`}
                >
                  <span className="font-mono text-[11px] opacity-90">
                    {meta?.shortTag ?? sample.language.toUpperCase()}
                  </span>
                  <span>{sample.payload.title}</span>
                </button>
              );
            })}
          </div>
          <KeyboardShortcuts />
        </section>
      </div>

      <div aria-live="polite" className="sr-only">
        {statusNotice ?? ""}
      </div>

      {statusNotice && (
        <p className="print:hidden rounded-lg border border-line bg-surface-muted px-3 py-1.5 text-xs font-medium text-ink-muted">
          {statusNotice}
        </p>
      )}

      <div
        id="reading-workspace"
        className={`grid scroll-mt-4 gap-5 ${
          readingMode === "after" ? "lg:grid-cols-12" : "lg:grid-cols-1"
        }`}
      >
        <div className={readingMode === "after" ? "lg:col-span-7" : ""}>
          <CodeSwitchedViewer />
        </div>

        {readingMode === "after" && (
          <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-4">
            <JargonPanel />
          </div>
        )}
      </div>

      {readingMode === "after" && (
        <>
          <ConceptCheck key={activeConcept.id} />
          <StudyActions />
        </>
      )}

      <div className="print:hidden">
        <ConceptInput />
      </div>
    </div>
  );
}
