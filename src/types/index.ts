import type { ConceptPayload, LanguageId } from "@/lib/schemas";

export type {
  ConceptCheck,
  ConceptPayload,
  JargonTerm,
  LanguageId,
  UnlockRequest,
} from "@/lib/schemas";

export type ReadingMode = "before" | "after";
export type FontScale = "sm" | "md" | "lg" | "xl";
export type ContrastMode = "normal" | "high";
export type ContentSource = "sample" | "ai" | "cache";

export interface LanguageOption {
  id: LanguageId;
  label: string;
  nativeLabel: string;
  shortTag: string;
  speechLang: string;
  description: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    id: "hinglish",
    label: "Hinglish",
    nativeLabel: "हिंदी + English",
    shortTag: "HI-EN",
    speechLang: "en-IN",
    description:
      "Natural Hindi-English mix (Roman script) with English STEM terms intact.",
  },
  {
    id: "marathi",
    label: "Marathi-English",
    nativeLabel: "मराठी + English",
    shortTag: "MR-EN",
    speechLang: "en-IN",
    description:
      "Natural Marathi-English mix (Roman script) with English STEM terms intact.",
  },
  {
    id: "bangla",
    label: "Bangla-English",
    nativeLabel: "বাংলা + English",
    shortTag: "BN-EN",
    speechLang: "en-IN",
    description:
      "Natural Bengali-English mix (Roman script) with English STEM terms intact.",
  },
  {
    id: "tamil",
    label: "Tamil-English",
    nativeLabel: "தமிழ் + English",
    shortTag: "TA-EN",
    speechLang: "en-IN",
    description:
      "Natural Tamil-English mix (Roman script) with English STEM terms intact.",
  },
] as const;

export interface UnlockedConcept {
  id: string;
  originalText: string;
  language: LanguageId;
  subject: string;
  payload: ConceptPayload;
  source: ContentSource;
  modelUsed?: string;
  createdAt: string;
}
