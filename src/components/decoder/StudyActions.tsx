"use client";

import { useState } from "react";
import { Check, Copy, Download, Printer } from "lucide-react";
import {
  buildSafeFilename,
  buildStudyNoteText,
  downloadTextFile,
} from "@/lib/exportNote";
import { useBridgeStore } from "@/store/useBridgeStore";

export function StudyActions() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const content = buildStudyNoteText(activeConcept);
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setFeedback("Study note copied — ready to paste in Notes or WhatsApp.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback("Clipboard access blocked. Use Download .txt instead.");
    }
  }

  function handleDownload() {
    const content = buildStudyNoteText(activeConcept);
    const filename = buildSafeFilename(activeConcept.payload.title);
    const ok = downloadTextFile(filename, content);
    setFeedback(
      ok
        ? `Downloaded offline study note (${filename}).`
        : "Could not download file in this browser session."
    );
  }

  function handlePrint() {
    if (typeof window === "undefined") return;
    setFeedback(null);
    window.print();
  }

  return (
    <section
      aria-label="Export or print study note"
      className="print:hidden flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-xs"
    >
      <div>
        <p className="text-sm font-semibold text-ink">Take This Note Offline</p>
        <p className="text-xs text-ink-muted">
          Tiny plain-text export (~2 KB) for low-bandwidth sharing or clean printed revision.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-brand"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? "Copied!" : "Copy Note"}</span>
        </button>

        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand transition hover:border-brand"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download .txt</span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-brand"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {feedback && (
        <p role="status" aria-live="polite" className="w-full text-xs font-medium text-brand">
          {feedback}
        </p>
      )}
    </section>
  );
}
