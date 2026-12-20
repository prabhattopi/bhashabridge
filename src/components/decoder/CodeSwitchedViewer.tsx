"use client";

import { AlertTriangle, BookText, ListOrdered, Sparkles, WifiOff } from "lucide-react";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS, type JargonTerm } from "@/types";

type Segment =
  | { type: "text"; content: string }
  | { type: "term"; content: string; canonicalTerm: string };

function isWordChar(ch: string | undefined): boolean {
  return ch !== undefined && /[a-z0-9]/i.test(ch);
}

/**
 * Deterministic indexOf tokenizer (no regex escaping pitfalls).
 * Preserves original passage casing and prefers longer terms on ties.
 */
function tokenizeWithJargon(text: string, terms: readonly JargonTerm[]): Segment[] {
  const sortedTerms = [...terms]
    .map((item) => item.term.trim())
    .filter((value) => value.length > 0)
    .sort((a, b) => b.length - a.length);

  if (sortedTerms.length === 0 || text.length === 0) {
    return [{ type: "text", content: text }];
  }

  const lowerText = text.toLowerCase();
  const segments: Segment[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let bestStart = -1;
    let bestTerm = "";

    for (const term of sortedTerms) {
      const lowerTerm = term.toLowerCase();
      let searchFrom = cursor;

      while (searchFrom <= lowerText.length - lowerTerm.length) {
        const idx = lowerText.indexOf(lowerTerm, searchFrom);
        if (idx === -1) break;

        const before = idx > 0 ? lowerText[idx - 1] : undefined;
        const after =
          idx + lowerTerm.length < lowerText.length
            ? lowerText[idx + lowerTerm.length]
            : undefined;

        if (!isWordChar(before) && !isWordChar(after)) {
          if (
            bestStart === -1 ||
            idx < bestStart ||
            (idx === bestStart && term.length > bestTerm.length)
          ) {
            bestStart = idx;
            bestTerm = term;
          }
          break;
        }
        searchFrom = idx + 1;
      }
    }

    if (bestStart === -1) {
      segments.push({ type: "text", content: text.slice(cursor) });
      break;
    }

    if (bestStart > cursor) {
      segments.push({ type: "text", content: text.slice(cursor, bestStart) });
    }

    segments.push({
      type: "term",
      content: text.slice(bestStart, bestStart + bestTerm.length),
      canonicalTerm: bestTerm,
    });

    cursor = bestStart + bestTerm.length;
  }

  return segments;
}

export function CodeSwitchedViewer() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const readingMode = useBridgeStore((s) => s.readingMode);
  const selectedTerm = useBridgeStore((s) => s.selectedTerm);
  const selectTerm = useBridgeStore((s) => s.selectTerm);

  const languageMeta = LANGUAGE_OPTIONS.find(
    (item) => item.id === activeConcept.language
  );

  if (readingMode === "before") {
    return (
      <article
        aria-labelledby="barrier-title"
        className="flex flex-col gap-5 rounded-2xl border border-line bg-barrier-soft p-6 shadow-xs"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-barrier px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
            Before · Standard Barrier
          </span>
          <span className="text-xs font-medium text-ink-muted">
            {activeConcept.subject}
          </span>
        </div>

        <div>
          <h2 id="barrier-title" className="text-2xl font-bold text-ink">
            {activeConcept.payload.title}
          </h2>
          <p className="reading-prose mt-4 rounded-xl border border-line bg-surface p-5 text-ink">
            {activeConcept.originalText}
          </p>
        </div>

        <div className="rounded-xl border border-line bg-surface/80 p-4">
          <h3 className="text-sm font-semibold text-barrier">
            Why regional-medium students get stuck here
          </h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            <li>
              Dense academic vocabulary arrives all in one sentence with no plain-language scaffolding.
            </li>
            <li>
              No pronunciation cues, clickable definitions, or everyday analogies for abstract English terms.
            </li>
            <li>
              Literal word-for-word translation often hides the exact keyword needed in exams and technical docs.
            </li>
          </ul>
        </div>
      </article>
    );
  }

  const segments = tokenizeWithJargon(
    activeConcept.payload.codeSwitchedExplanation,
    activeConcept.payload.jargonTerms
  );

  const sourceBadge =
    activeConcept.source === "sample"
      ? {
          label: "Pre-loaded Offline Sample",
          icon: WifiOff,
          classes: "bg-surface-muted text-ink-muted",
        }
      : activeConcept.source === "cache"
      ? {
          label: activeConcept.modelUsed
            ? `Offline Cache · ${activeConcept.modelUsed}`
            : "Offline Cache",
          icon: WifiOff,
          classes: "bg-success-soft text-success",
        }
      : {
          label: activeConcept.modelUsed
            ? `Live AI · ${activeConcept.modelUsed}`
            : "Live AI Unlocked",
          icon: Sparkles,
          classes: "bg-brand-soft text-brand",
        };

  const SourceIcon = sourceBadge.icon;

  return (
    <article
      aria-labelledby="unlocked-title"
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-brand px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
          After · AccessED
        </span>
        <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-semibold text-brand">
          {languageMeta?.shortTag ?? activeConcept.language.toUpperCase()} ·{" "}
          {languageMeta?.label ?? activeConcept.language}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ${sourceBadge.classes}`}
        >
          <SourceIcon className="h-3 w-3" aria-hidden="true" />
          <span>{sourceBadge.label}</span>
        </span>
        <span className="text-xs font-medium text-ink-muted">
          {activeConcept.subject}
        </span>
      </div>

      <div>
        <h2 id="unlocked-title" className="text-2xl font-bold text-ink">
          {activeConcept.payload.title}
        </h2>
        <p className="mt-2 rounded-lg border-l-4 border-brand bg-brand-soft/60 px-4 py-2.5 text-sm font-medium text-ink">
          {activeConcept.payload.oneLineSummary}
        </p>
      </div>

      <section aria-labelledby="explanation-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3
            id="explanation-heading"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            <BookText className="h-4 w-4 text-brand" aria-hidden="true" />
            <span>Code-Switched Explanation</span>
          </h3>
          <span className="text-xs text-ink-muted">
            Click any highlighted English keyword to inspect
          </span>
        </div>

        <p className="reading-prose mt-2.5 text-ink">
          {segments.map((segment, index) => {
            if (segment.type === "text") {
              return <span key={index}>{segment.content}</span>;
            }
            const isSelected =
              selectedTerm?.toLowerCase() === segment.canonicalTerm.toLowerCase();
            return (
              <button
                key={index}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectTerm(segment.canonicalTerm, true)}
                className={`jargon-inline ${
                  isSelected ? "ring-2 ring-brand ring-offset-1" : ""
                }`}
              >
                {segment.content}
              </button>
            );
          })}
        </p>
      </section>

      <section aria-labelledby="steps-heading">
        <h3
          id="steps-heading"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
        >
          <ListOrdered className="h-4 w-4 text-brand" aria-hidden="true" />
          <span>Step-by-Step Breakdown</span>
        </h3>
        <ol className="mt-2.5 space-y-2">
          {activeConcept.payload.stepByStep.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-lg bg-surface-muted/70 px-3.5 py-2.5 text-sm leading-relaxed text-ink"
            >
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="mistake-heading"
        className="flex items-start gap-3 rounded-xl border border-line bg-jargon-soft/45 p-4"
      >
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-jargon"
          aria-hidden="true"
        />
        <div>
          <h3 id="mistake-heading" className="text-xs font-bold uppercase tracking-wide text-jargon">
            Common Mistake / Exam Trap
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            {activeConcept.payload.commonMistake}
          </p>
        </div>
      </section>

      <details className="rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm">
        <summary className="cursor-pointer font-medium text-ink-muted hover:text-ink">
          View original English passage
        </summary>
        <p className="mt-2 leading-relaxed text-ink-muted">
          {activeConcept.originalText}
        </p>
      </details>
    </article>
  );
}
