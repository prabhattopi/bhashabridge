import { z } from "zod";

/**
 * Supported regional code-switching language pairs.
 * Shared across API validation, UI selectors, sample data, and offline cache.
 */
export const LanguageIdSchema = z.enum([
  "hinglish",
  "marathi",
  "bangla",
  "tamil",
]);

export type LanguageId = z.infer<typeof LanguageIdSchema>;

/**
 * Incoming payload validated on both client (instant feedback)
 * and server (/api/unlock Route Handler).
 */
export const UnlockRequestSchema = z.object({
  text: z
    .string()
    .trim()
    .min(20, "Please paste at least 20 characters of textbook or technical text.")
    .max(
      2500,
      "Please keep each passage under 2,500 characters for clear chunking."
    ),
  language: LanguageIdSchema,
  subject: z
    .string()
    .trim()
    .max(60, "Subject label must be 60 characters or fewer.")
    .optional(),
});

export type UnlockRequest = z.infer<typeof UnlockRequestSchema>;

/**
 * Technical English keyword intentionally preserved in English,
 * paired with pronunciation help, simple meaning, and a relatable analogy.
 */
export const JargonTermSchema = z.object({
  term: z
    .string()
    .describe(
      "Exact technical English keyword as it appears in the passage (1 to 4 words)."
    ),
  pronunciation: z
    .string()
    .describe(
      "Simple phonetic guide for Indian students, e.g., 'ih-dem-POH-tent'."
    ),
  shortMeaning: z
    .string()
    .describe(
      "One crisp code-switched sentence explaining what the term actually means."
    ),
  dailyLifeAnalogy: z
    .string()
    .describe(
      "A grounded everyday Indian analogy (e.g., chai stall, metro card, exam hall, kitchen)."
    ),
  whyKeepEnglish: z
    .string()
    .describe(
      "Short reason why students should remember this exact English term for exams, docs, or interviews."
    ),
});

export type JargonTerm = z.infer<typeof JargonTermSchema>;

/**
 * One active-recall MCQ to check conceptual clarity right after reading.
 */
export const ConceptCheckSchema = z.object({
  question: z
    .string()
    .describe("One clear conceptual MCQ written in easy code-switched language."),
  options: z
    .array(z.string())
    .min(4)
    .max(4)
    .describe("Exactly four short answer choices."),
  correctIndex: z
    .number()
    .int()
    .min(0)
    .max(3)
    .describe("Zero-based index (0, 1, 2, or 3) of the single correct answer."),
  explanation: z
    .string()
    .describe(
      "Brief friendly feedback explaining why the correct option is right."
    ),
});

export type ConceptCheck = z.infer<typeof ConceptCheckSchema>;

/**
 * Core structured learning output produced by Gemini or pre-loaded offline samples.
 */
export const ConceptPayloadSchema = z.object({
  title: z.string().describe("Clear 3 to 8 word topic title."),
  oneLineSummary: z
    .string()
    .describe("One plain code-switched takeaway sentence capturing the core idea."),
  codeSwitchedExplanation: z
    .string()
    .describe(
      "A natural 3 to 5 sentence code-switched explanation keeping exact English technical terms intact."
    ),
  stepByStep: z
    .array(z.string())
    .min(3)
    .max(4)
    .describe("Three or four bite-sized ordered steps showing how the concept works."),
  jargonTerms: z
    .array(JargonTermSchema)
    .min(3)
    .max(5)
    .describe("Three to five key technical terms extracted from the passage."),
  commonMistake: z
    .string()
    .describe("One common student misconception or exam trap to watch out for."),
  conceptCheck: ConceptCheckSchema,
});

export type ConceptPayload = z.infer<typeof ConceptPayloadSchema>;
