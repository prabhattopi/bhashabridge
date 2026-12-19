import { AlertTriangle, BookOpen, CheckCircle2, Database } from "lucide-react";
import { SAMPLE_CONCEPTS } from "@/data/samples";
import { ConceptPayloadSchema } from "@/lib/schemas";
import { LANGUAGE_OPTIONS } from "@/types";

export default function HomePage() {
  const checkedSamples = SAMPLE_CONCEPTS.map((sample) => {
    const schemaResult = ConceptPayloadSchema.safeParse(sample.payload);
    const lowerExplanation =
      sample.payload.codeSwitchedExplanation.toLowerCase();
    const matchedTerms = sample.payload.jargonTerms.filter((item) =>
      lowerExplanation.includes(item.term.toLowerCase())
    ).length;
    const totalTerms = sample.payload.jargonTerms.length;
    const languageMeta = LANGUAGE_OPTIONS.find(
      (option) => option.id === sample.language
    );

    return {
      sample,
      languageMeta,
      schemaValid: schemaResult.success,
      matchedTerms,
      totalTerms,
    };
  });

  const allValid = checkedSamples.every(
    (row) => row.schemaValid && row.matchedTerms === row.totalTerms
  );

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8"
    >
      <header className="flex flex-col gap-3 border-b border-line pb-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Phase 3 — Pre-loaded Demo Library & Offline Cache</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          BhashaBridge
        </h1>
        <p className="max-w-2xl text-base text-ink-muted">
          Validating all 4 zero-API code-switched samples against Zod v4 and
          checking exact English jargon term matches for inline highlighting.
        </p>
      </header>

      <section
        aria-labelledby="samples-heading"
        className="grid gap-4 sm:grid-cols-2"
      >
        <div className="sm:col-span-2 flex items-center gap-2">
          <Database className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 id="samples-heading" className="text-lg font-semibold text-ink">
            Pre-loaded Offline Samples ({checkedSamples.length}/4 Ready)
          </h2>
        </div>

        {checkedSamples.map(
          ({ sample, languageMeta, schemaValid, matchedTerms, totalTerms }) => {
            const termsMatch = matchedTerms === totalTerms;
            return (
              <article
                key={sample.id}
                className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-semibold text-brand">
                    {languageMeta?.shortTag ?? sample.language.toUpperCase()}
                  </span>
                  <span className="text-xs font-medium text-ink-muted">
                    {sample.subject}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {sample.payload.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    {sample.payload.oneLineSummary}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-2 text-xs font-medium">
                  <span
                    className={`rounded-md px-2 py-1 ${
                      schemaValid
                        ? "bg-success-soft text-success"
                        : "bg-barrier-soft text-barrier"
                    }`}
                  >
                    Zod: {schemaValid ? "Pass" : "Fail"}
                  </span>
                  <span
                    className={`rounded-md px-2 py-1 ${
                      termsMatch
                        ? "bg-jargon-soft text-jargon"
                        : "bg-barrier-soft text-barrier"
                    }`}
                  >
                    Terms in text: {matchedTerms}/{totalTerms}
                  </span>
                  <span className="rounded-md bg-surface-muted px-2 py-1 text-ink-muted">
                    Steps: {sample.payload.stepByStep.length} · MCQ:{" "}
                    {sample.payload.conceptCheck.options.length}
                  </span>
                </div>
              </article>
            );
          }
        )}
      </section>

      <footer className="mt-auto flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-muted px-4 py-3 text-sm text-ink-muted">
        {allValid ? (
          <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
        ) : (
          <AlertTriangle className="h-4 w-4 text-barrier" aria-hidden="true" />
        )}
        <span>
          Library integrity check:{" "}
          <strong className={allValid ? "text-success" : "text-barrier"}>
            {allValid
              ? "All 4 samples passed Zod v4 & term matching"
              : "Check failed sample cards above"}
          </strong>
        </span>
      </footer>
    </main>
  );
}
