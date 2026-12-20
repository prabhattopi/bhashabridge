import { BookOpen } from "lucide-react";
import { BridgeWorkspace } from "@/components/decoder/BridgeWorkspace";

export default function HomePage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-7 sm:px-6 lg:px-8"
    >
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div className="flex flex-col gap-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>AccessED Hacks 2026 · Door: Understand</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            BhashaBridge
          </h1>
          <p className="max-w-2xl text-sm text-ink-muted sm:text-base">
            Unlock dense English STEM &amp; CS concepts in natural code-switched
            language — keeping exact technical keywords intact with everyday
            analogies and pronunciation help.
          </p>
        </div>

        <p className="rounded-lg bg-surface-muted px-3 py-1.5 text-xs font-medium text-ink-muted">
          No login required · Works offline with 4 sample lessons
        </p>
      </header>

      <BridgeWorkspace />

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-xs text-ink-muted">
        <p>
          BhashaBridge prototype built for AccessED Hacks (synthetic demo passages; AI explanations should be cross-checked with textbooks).
        </p>
        <p>Keyboard accessible · Browser-native Web Speech audio</p>
      </footer>
    </main>
  );
}
