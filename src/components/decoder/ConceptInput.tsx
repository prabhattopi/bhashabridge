"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  History,
  Loader2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useBridgeStore } from "@/store/useBridgeStore";
import { LANGUAGE_OPTIONS } from "@/types";

const MAX_CHARS = 2500;

export function ConceptInput() {
  const activeConcept = useBridgeStore((s) => s.activeConcept);
  const selectedLanguage = useBridgeStore((s) => s.selectedLanguage);
  const recentConcepts = useBridgeStore((s) => s.recentConcepts);
  const isLoading = useBridgeStore((s) => s.isLoading);
  const errorMessage = useBridgeStore((s) => s.errorMessage);
  const errorCode = useBridgeStore((s) => s.errorCode);
  const setSelectedLanguage = useBridgeStore((s) => s.setSelectedLanguage);
  const unlockPassage = useBridgeStore((s) => s.unlockPassage);
  const loadRecent = useBridgeStore((s) => s.loadRecent);
  const deleteRecent = useBridgeStore((s) => s.deleteRecent);
  const clearFeedback = useBridgeStore((s) => s.clearFeedback);

  const [text, setText] = useState("");
  const [subject, setSubject] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const ok = await unlockPassage({
      text,
      language: selectedLanguage,
      subject: subject.trim() || undefined,
    });
    if (ok) {
      const target = document.getElementById("reading-workspace");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleFillActive() {
    clearFeedback();
    setText(activeConcept.originalText);
    setSubject(activeConcept.subject);
  }

  return (
    <section
      aria-labelledby="custom-unlock-heading"
      className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 shadow-xs"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 id="custom-unlock-heading" className="text-lg font-bold text-ink">
            Try Your Own Textbook Passage
          </h2>
          <p className="mt-0.5 text-sm text-ink-muted">
            Paste any tough English paragraph (20–2,500 chars) and unlock it in natural code-switched language. Results save offline automatically.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFillActive}
          className="rounded-lg border border-line bg-surface-muted px-3 py-1.5 text-xs font-semibold text-ink transition hover:border-brand"
        >
          Copy current sample text
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
            Target Code-Switching Language
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = selectedLanguage === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setSelectedLanguage(lang.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition ${
                    isSelected
                      ? "border-brand bg-brand-soft ring-2 ring-brand/30"
                      : "border-line bg-canvas hover:border-ink-muted/40"
                  }`}
                >
                  <span className="text-xs font-bold text-ink">{lang.label}</span>
                  <span className="text-xs text-brand">{lang.nativeLabel}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="subject-input"
            className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
          >
            Subject (optional)
          </label>
          <input
            id="subject-input"
            type="text"
            maxLength={60}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Physics · Electricity, Biology, Operating Systems"
            className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="passage-input"
              className="text-xs font-semibold uppercase tracking-wide text-ink-muted"
            >
              English Textbook or Documentation Passage
            </label>
            <span className="font-mono text-xs text-ink-muted">
              {text.length} / {MAX_CHARS}
            </span>
          </div>
          <textarea
            id="passage-input"
            rows={4}
            maxLength={MAX_CHARS}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (errorMessage) clearFeedback();
            }}
            placeholder="Paste a paragraph here, for example: Ohm's law states that the electric current flowing through a metallic conductor is directly proportional to the potential difference across its ends..."
            className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70"
          />
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-barrier/30 bg-barrier-soft p-3 text-sm text-barrier"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium">{errorMessage}</p>
              {(errorCode === "API_KEY_NOT_CONFIGURED" ||
                errorCode === "RATE_LIMITED") && (
                <p className="mt-1 text-xs text-ink-muted">
                  Tip: All 4 pre-loaded samples at the top work offline without any API quota.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Unlocking...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Unlock Concept</span>
              </>
            )}
          </button>

          {text.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setText("");
                clearFeedback();
              }}
              className="rounded-xl border border-line bg-surface-muted px-4 py-2.5 text-sm font-medium text-ink-muted transition hover:text-ink"
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {recentConcepts.length > 0 && (
        <div className="border-t border-line pt-4">
          <h3 className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
            <History className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Saved Offline on This Device ({recentConcepts.length})</span>
          </h3>
          <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {recentConcepts.map((item) => {
              const langTag =
                LANGUAGE_OPTIONS.find((l) => l.id === item.language)?.shortTag ??
                item.language.toUpperCase();
              return (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() => loadRecent(item)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block truncate text-sm font-semibold text-ink hover:text-brand">
                      {item.payload.title}
                    </span>
                    <span className="text-xs text-ink-muted">
                      {langTag} · {item.subject}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRecent(item.id)}
                    aria-label={`Remove saved note ${item.payload.title}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-barrier-soft hover:text-barrier"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
