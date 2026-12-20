import { LANGUAGE_OPTIONS, type UnlockedConcept } from "@/types";

export function buildStudyNoteText(concept: UnlockedConcept): string {
  const langMeta = LANGUAGE_OPTIONS.find((item) => item.id === concept.language);
  const langLabel = langMeta
    ? `${langMeta.label} (${langMeta.nativeLabel})`
    : concept.language;

  const lines: string[] = [
    `BHASHABRIDGE STUDY NOTE — ${concept.payload.title.toUpperCase()}`,
    `Language: ${langLabel} | Subject: ${concept.subject}`,
    `Generated from: ${
      concept.source === "sample"
        ? "Pre-loaded offline sample"
        : concept.modelUsed
        ? `AI (${concept.modelUsed})`
        : "Saved note"
    }`,
    "",
    "ONE-LINE TAKEAWAY",
    concept.payload.oneLineSummary,
    "",
    "CODE-SWITCHED EXPLANATION",
    concept.payload.codeSwitchedExplanation,
    "",
    "STEP-BY-STEP BREAKDOWN",
    ...concept.payload.stepByStep.map((step, i) => `${i + 1}. ${step}`),
    "",
    "KEY ENGLISH TECHNICAL TERMS",
    ...concept.payload.jargonTerms.flatMap((term) => [
      `- ${term.term} /${term.pronunciation}/`,
      `  Meaning: ${term.shortMeaning}`,
      `  Everyday analogy: ${term.dailyLifeAnalogy}`,
      `  Why keep English: ${term.whyKeepEnglish}`,
    ]),
    "",
    "COMMON MISTAKE / EXAM TRAP",
    concept.payload.commonMistake,
    "",
    "QUICK CONCEPT CHECK",
    concept.payload.conceptCheck.question,
    ...concept.payload.conceptCheck.options.map(
      (opt, i) => `  ${String.fromCharCode(65 + i)}) ${opt}`
    ),
    `Answer: ${String.fromCharCode(65 + concept.payload.conceptCheck.correctIndex)} — ${concept.payload.conceptCheck.explanation}`,
    "",
    "ORIGINAL ENGLISH PASSAGE",
    concept.originalText,
    "",
    "Note: Cross-check AI-generated explanations with your textbook or teacher.",
  ];

  return lines.join("\n");
}

export function buildSafeFilename(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);

  return `bhashabridge-${slug || "study-note"}.txt`;
}

export function downloadTextFile(filename: string, content: string): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return false;
  }
  try {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    return true;
  } catch {
    return false;
  }
}
