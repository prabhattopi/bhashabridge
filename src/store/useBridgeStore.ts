"use client";

import { create } from "zustand";
import { DEFAULT_SAMPLE } from "@/data/samples";
import {
  getCachedConcept,
  listRecentConcepts,
  removeCachedConcept,
  saveConceptToCache,
} from "@/lib/cache";
import { UnlockRequestSchema } from "@/lib/schemas";
import { stopSpeaking } from "@/lib/speech";
import type {
  ContrastMode,
  FontScale,
  LanguageId,
  ReadingMode,
  UnlockedConcept,
} from "@/types";

const PREFS_STORAGE_KEY = "bhashabridge:prefs:v1";
const FONT_SCALES: readonly FontScale[] = ["sm", "md", "lg", "xl"];

interface SavedPrefs {
  fontScale: FontScale;
  contrastMode: ContrastMode;
}

function isValidFontScale(value: unknown): value is FontScale {
  return (
    typeof value === "string" &&
    (FONT_SCALES as readonly string[]).includes(value)
  );
}

function isValidContrastMode(value: unknown): value is ContrastMode {
  return value === "normal" || value === "high";
}

function applyDocumentPrefs(fontScale: FontScale, contrastMode: ContrastMode): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.fontScale = fontScale;
  document.documentElement.dataset.contrast = contrastMode;
}

function readSavedPrefs(): SavedPrefs | null {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;

    const record = parsed as Record<string, unknown>;
    const fontScale = isValidFontScale(record.fontScale) ? record.fontScale : "md";
    const contrastMode = isValidContrastMode(record.contrastMode)
      ? record.contrastMode
      : "normal";
    return { fontScale, contrastMode };
  } catch {
    return null;
  }
}

function writeSavedPrefs(fontScale: FontScale, contrastMode: ContrastMode): void {
  if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(
      PREFS_STORAGE_KEY,
      JSON.stringify({ fontScale, contrastMode })
    );
  } catch {
    // Ignore storage denial in restricted browsing modes.
  }
}

function firstTerm(concept: UnlockedConcept): string | null {
  return concept.payload.jargonTerms[0]?.term ?? null;
}

interface BridgeState {
  activeConcept: UnlockedConcept;
  recentConcepts: UnlockedConcept[];
  readingMode: ReadingMode;
  selectedLanguage: LanguageId;
  selectedTerm: string | null;
  focusTrigger: number;
  fontScale: FontScale;
  contrastMode: ContrastMode;
  speakingTarget: string | null;
  isLoading: boolean;
  errorMessage: string | null;
  errorCode: string | null;
  statusNotice: string | null;

  hydrateClientState: () => void;
  setReadingMode: (mode: ReadingMode) => void;
  setSelectedLanguage: (language: LanguageId) => void;
  selectTerm: (term: string, requestFocus?: boolean) => void;
  stepFontScale: (direction: "in" | "out") => void;
  toggleContrastMode: () => void;
  setSpeakingTarget: (target: string | null) => void;
  clearFeedback: () => void;
  loadSample: (sample: UnlockedConcept) => void;
  loadRecent: (concept: UnlockedConcept) => void;
  deleteRecent: (id: string) => void;
  unlockPassage: (input: {
    text: string;
    language: LanguageId;
    subject?: string;
  }) => Promise<boolean>;
}

export const useBridgeStore = create<BridgeState>((set, get) => ({
  activeConcept: DEFAULT_SAMPLE,
  recentConcepts: [],
  readingMode: "after",
  selectedLanguage: DEFAULT_SAMPLE.language,
  selectedTerm: firstTerm(DEFAULT_SAMPLE),
  focusTrigger: 0,
  fontScale: "md",
  contrastMode: "normal",
  speakingTarget: null,
  isLoading: false,
  errorMessage: null,
  errorCode: null,
  statusNotice: null,

  hydrateClientState: () => {
    const prefs = readSavedPrefs();
    const recent = listRecentConcepts(6);
    if (prefs) {
      applyDocumentPrefs(prefs.fontScale, prefs.contrastMode);
      set({
        fontScale: prefs.fontScale,
        contrastMode: prefs.contrastMode,
        recentConcepts: recent,
      });
    } else {
      set({ recentConcepts: recent });
    }
  },

  setReadingMode: (mode) => {
    stopSpeaking();
    set({
      readingMode: mode,
      speakingTarget: null,
      statusNotice:
        mode === "before"
          ? "Showing original dense English passage (Standard Barrier view)."
          : "Showing code-switched explanation with clickable technical terms (AccessED view).",
    });
  },

  setSelectedLanguage: (language) => {
    set({ selectedLanguage: language, errorMessage: null, errorCode: null });
  },

  selectTerm: (term, requestFocus = false) => {
    set((state) => ({
      selectedTerm: term,
      focusTrigger: requestFocus ? state.focusTrigger + 1 : state.focusTrigger,
    }));
  },

  stepFontScale: (direction) => {
    const current = get().fontScale;
    const index = FONT_SCALES.indexOf(current);
    const nextIndex =
      direction === "in"
        ? Math.min(FONT_SCALES.length - 1, index + 1)
        : Math.max(0, index - 1);
    const nextScale = FONT_SCALES[nextIndex];
    const contrast = get().contrastMode;
    applyDocumentPrefs(nextScale, contrast);
    writeSavedPrefs(nextScale, contrast);
    set({
      fontScale: nextScale,
      statusNotice: `Reading text size set to ${nextScale.toUpperCase()}.`,
    });
  },

  toggleContrastMode: () => {
    const nextContrast: ContrastMode =
      get().contrastMode === "normal" ? "high" : "normal";
    const scale = get().fontScale;
    applyDocumentPrefs(scale, nextContrast);
    writeSavedPrefs(scale, nextContrast);
    set({
      contrastMode: nextContrast,
      statusNotice:
        nextContrast === "high"
          ? "High contrast mode enabled."
          : "Standard classroom contrast restored.",
    });
  },

  setSpeakingTarget: (target) => set({ speakingTarget: target }),

  clearFeedback: () =>
    set({ errorMessage: null, errorCode: null, statusNotice: null }),

  loadSample: (sample) => {
    stopSpeaking();
    set({
      activeConcept: sample,
      selectedLanguage: sample.language,
      selectedTerm: firstTerm(sample),
      speakingTarget: null,
      errorMessage: null,
      errorCode: null,
      statusNotice: `Loaded offline sample: ${sample.payload.title}.`,
    });
  },

  loadRecent: (concept) => {
    stopSpeaking();
    set({
      activeConcept: concept,
      selectedLanguage: concept.language,
      readingMode: "after",
      selectedTerm: firstTerm(concept),
      speakingTarget: null,
      errorMessage: null,
      errorCode: null,
      statusNotice: `Loaded saved note from offline cache: ${concept.payload.title}.`,
    });
  },

  deleteRecent: (id) => {
    removeCachedConcept(id);
    set({
      recentConcepts: listRecentConcepts(6),
      statusNotice: "Removed saved note from offline cache.",
    });
  },

  unlockPassage: async ({ text, language, subject }) => {
    const parsed = UnlockRequestSchema.safeParse({ text, language, subject });
    if (!parsed.success) {
      const msg =
        parsed.error.issues[0]?.message ??
        "Please check your passage text and selected language.";
      set({
        errorMessage: msg,
        errorCode: "VALIDATION_ERROR",
        statusNotice: null,
      });
      return false;
    }

    stopSpeaking();

    // Check offline cache first to save mobile data and free-tier API quota.
    const cached = getCachedConcept(parsed.data.text, parsed.data.language);
    if (cached) {
      set({
        activeConcept: cached,
        selectedLanguage: cached.language,
        readingMode: "after",
        selectedTerm: firstTerm(cached),
        speakingTarget: null,
        errorMessage: null,
        errorCode: null,
        statusNotice: "Loaded instantly from offline cache (no API request used).",
      });
      return true;
    }

    set({
      isLoading: true,
      errorMessage: null,
      errorCode: null,
      speakingTarget: null,
      statusNotice: "Unlocking your passage in code-switched format...",
    });

    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      let data: unknown = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        const record =
          typeof data === "object" && data !== null
            ? (data as Record<string, unknown>)
            : {};
        const message =
          typeof record.error === "string"
            ? record.error
            : "Could not unlock this passage right now. Please retry or try a pre-loaded sample.";
        const code = typeof record.code === "string" ? record.code : "API_ERROR";

        set({
          isLoading: false,
          errorMessage: message,
          errorCode: code,
          statusNotice: null,
        });
        return false;
      }

      const concept = data as UnlockedConcept;
      saveConceptToCache(concept);

      set({
        isLoading: false,
        activeConcept: concept,
        selectedLanguage: concept.language,
        readingMode: "after",
        selectedTerm: firstTerm(concept),
        recentConcepts: listRecentConcepts(6),
        errorMessage: null,
        errorCode: null,
        statusNotice: `Unlocked "${concept.payload.title}" and saved offline for future revision.`,
      });
      return true;
    } catch {
      set({
        isLoading: false,
        errorMessage:
          "Network issue detected. Check your connection or continue using the 4 offline samples.",
        errorCode: "NETWORK_ERROR",
        statusNotice: null,
      });
      return false;
    }
  },
}));
