"use client";

import { useEffect } from "react";
import { Keyboard } from "lucide-react";
import { SAMPLE_CONCEPTS } from "@/data/samples";
import { stopSpeaking } from "@/lib/speech";
import { useBridgeStore } from "@/store/useBridgeStore";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function KeyboardShortcuts() {
  const setReadingMode = useBridgeStore((s) => s.setReadingMode);
  const loadSample = useBridgeStore((s) => s.loadSample);
  const setSpeakingTarget = useBridgeStore((s) => s.setSpeakingTarget);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;

      const key = event.key;
      if (key === "b" || key === "B") {
        setReadingMode("before");
      } else if (key === "a" || key === "A") {
        setReadingMode("after");
      } else if (key === "Escape") {
        stopSpeaking();
        setSpeakingTarget(null);
      } else if (key === "1" || key === "2" || key === "3" || key === "4") {
        const index = Number(key) - 1;
        const sample = SAMPLE_CONCEPTS[index];
        if (sample) {
          loadSample(sample);
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setReadingMode, loadSample, setSpeakingTarget]);

  return (
    <p className="print:hidden flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted">
      <span className="inline-flex items-center gap-1 font-semibold text-ink">
        <Keyboard className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
        <span>Shortcuts:</span>
      </span>
      <span>
        <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
          B
        </kbd>{" "}
        Barrier
      </span>
      <span>
        <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
          A
        </kbd>{" "}
        AccessED
      </span>
      <span>
        <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
          1–4
        </kbd>{" "}
        Samples
      </span>
      <span>
        <kbd className="rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
          Esc
        </kbd>{" "}
        Stop Audio
      </span>
    </p>
  );
}
