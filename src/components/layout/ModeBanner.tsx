"use client";

import { AlertCircle, Sparkles } from "lucide-react";
import { useBridgeStore } from "@/store/useBridgeStore";

export function ModeBanner() {
  const readingMode = useBridgeStore((s) => s.readingMode);
  const setReadingMode = useBridgeStore((s) => s.setReadingMode);

  return (
    <section
      aria-label="Compare standard barrier and AccessED solution"
      className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="px-1">
        <p className="text-sm font-semibold text-ink">
          {readingMode === "before"
            ? "Barrier View: Dense English Textbook Text"
            : "Solution View: Code-Switched Concept Unlocker"}
        </p>
        <p className="text-xs text-ink-muted">
          {readingMode === "before"
            ? "Notice how technical jargon, long sentences, and zero analogies slow comprehension."
            : "Keeps exact English technical terms intact with pronunciation cues and everyday analogies."}
        </p>
      </div>

      <div
        role="group"
        aria-label="Before and After comparison toggle"
        className="grid shrink-0 grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1"
      >
        <button
          type="button"
          onClick={() => setReadingMode("before")}
          aria-pressed={readingMode === "before"}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition ${
            readingMode === "before"
              ? "bg-barrier text-white shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Before: Barrier</span>
        </button>

        <button
          type="button"
          onClick={() => setReadingMode("after")}
          aria-pressed={readingMode === "after"}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold transition ${
            readingMode === "after"
              ? "bg-brand text-white shadow-xs"
              : "text-ink-muted hover:text-ink"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>After: AccessED</span>
        </button>
      </div>
    </section>
  );
}
