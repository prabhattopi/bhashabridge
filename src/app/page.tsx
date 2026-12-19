import { BookOpen, Contrast, Languages, ShieldCheck } from "lucide-react";
import { UnlockRequestSchema } from "@/lib/schemas";
import { LANGUAGE_OPTIONS } from "@/types";

export default function HomePage() {
  // Quick server-side sanity check confirming Zod v4 schema is wired cleanly
  const sampleCheck = UnlockRequestSchema.safeParse({
    text: "Photosynthesis converts light energy into chemical energy inside chloroplasts using chlorophyll.",
    language: "hinglish",
    subject: "Biology",
  });

  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8"
    >
      <header className="flex flex-col gap-3 border-b border-line pb-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Phase 2 — Design System & Schema Check</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          BhashaBridge
        </h1>
        <p className="max-w-2xl text-base text-ink-muted">
          Code-Switching Concept Unlocker for regional-medium students — keeping
          technical English terms intact while explaining core ideas clearly.
        </p>
      </header>

      <section
        aria-labelledby="languages-heading"
        className="grid gap-4 sm:grid-cols-2"
      >
        <div className="sm:col-span-2 flex items-center gap-2">
          <Languages className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 id="languages-heading" className="text-lg font-semibold text-ink">
            Supported Languages & Script Check
          </h2>
        </div>

        {LANGUAGE_OPTIONS.map((lang) => (
          <article
            key={lang.id}
            className="rounded-xl border border-line bg-surface p-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-semibold text-ink">{lang.label}</h3>
              <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs font-medium text-ink-muted">
                {lang.shortTag}
              </span>
            </div>
            <p className="mt-1 text-base font-medium text-brand">
              {lang.nativeLabel}
            </p>
            <p className="mt-2 text-sm text-ink-muted">{lang.description}</p>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="tokens-heading"
        className="grid gap-4 sm:grid-cols-2"
      >
        <div className="sm:col-span-2 flex items-center gap-2">
          <Contrast className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 id="tokens-heading" className="text-lg font-semibold text-ink">
            Before vs After Surface Preview
          </h2>
        </div>

        <article className="rounded-xl border border-line bg-barrier-soft p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-barrier">
            Before — Standard Barrier
          </p>
          <p className="reading-prose mt-2 text-ink">
            &ldquo;An idempotent HTTP method guarantees that multiple identical
            requests produce the same server state as a single request.&rdquo;
          </p>
        </article>

        <article className="rounded-xl border border-line bg-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-brand">
            After — AccessED Code-Switched Mode
          </p>
          <p className="reading-prose mt-2 text-ink">
            Agar aap ek{" "}
            <button type="button" className="jargon-inline">
              Idempotent
            </button>{" "}
            request ko 1 baar bhejo ya 5 baar, server ka final result same
            rahega — bilkul lift ke floor button ki tarah.
          </p>
        </article>
      </section>

      <footer className="mt-auto flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-muted px-4 py-3 text-sm text-ink-muted">
        <ShieldCheck className="h-4 w-4 text-success" aria-hidden="true" />
        <span>
          Zod v4 validation status:{" "}
          <strong className="text-success">
            {sampleCheck.success ? "Active & Passing" : "Failed"}
          </strong>
        </span>
      </footer>
    </main>
  );
}
