import { z } from "zod";
import { ConceptPayloadSchema, LanguageIdSchema } from "@/lib/schemas";
import type { LanguageId, UnlockedConcept } from "@/types";

const STORAGE_KEY = "bhashabridge:concepts:v1";
const MAX_CACHED_CONCEPTS = 20;

const CachedEntrySchema = z.object({
  cacheKey: z.string(),
  id: z.string(),
  originalText: z.string(),
  language: LanguageIdSchema,
  subject: z.string(),
  payload: ConceptPayloadSchema,
  modelUsed: z.string().optional(),
  createdAt: z.string(),
});

type CachedEntry = z.infer<typeof CachedEntrySchema>;

function isBrowserStorageAvailable(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function normalizeText(text: string): string {
  return text.trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Generates a short deterministic lookup key from passage text and target language.
 * Includes normalized length alongside the djb2 hash to keep collisions unlikely.
 */
export function buildCacheKey(text: string, language: LanguageId): string {
  const normalized = normalizeText(text);
  let hash = 5381;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = ((hash << 5) + hash) ^ normalized.charCodeAt(i);
    hash = hash >>> 0;
  }
  return `${language}:${hash.toString(16)}:${normalized.length}`;
}

function readAllEntries(): CachedEntry[] {
  if (!isBrowserStorageAvailable()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const validEntries: CachedEntry[] = [];
    for (const item of parsed) {
      const checked = CachedEntrySchema.safeParse(item);
      if (checked.success) {
        validEntries.push(checked.data);
      }
    }
    return validEntries;
  } catch {
    return [];
  }
}

function writeAllEntries(entries: CachedEntry[]): boolean {
  if (!isBrowserStorageAvailable()) return false;
  try {
    const bounded = entries.slice(0, MAX_CACHED_CONCEPTS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bounded));
    return true;
  } catch {
    return false;
  }
}

function toUnlockedConcept(entry: CachedEntry): UnlockedConcept {
  return {
    id: entry.id,
    originalText: entry.originalText,
    language: entry.language,
    subject: entry.subject,
    payload: entry.payload,
    source: "cache",
    ...(entry.modelUsed ? { modelUsed: entry.modelUsed } : {}),
    createdAt: entry.createdAt,
  };
}

export function getCachedConcept(
  text: string,
  language: LanguageId
): UnlockedConcept | null {
  const targetKey = buildCacheKey(text, language);
  const hit = readAllEntries().find((entry) => entry.cacheKey === targetKey);
  return hit ? toUnlockedConcept(hit) : null;
}

export function saveConceptToCache(concept: UnlockedConcept): boolean {
  const cacheKey = buildCacheKey(concept.originalText, concept.language);
  const candidate: CachedEntry = {
    cacheKey,
    id: concept.id,
    originalText: concept.originalText,
    language: concept.language,
    subject: concept.subject,
    payload: concept.payload,
    ...(concept.modelUsed ? { modelUsed: concept.modelUsed } : {}),
    createdAt: concept.createdAt,
  };

  const checked = CachedEntrySchema.safeParse(candidate);
  if (!checked.success) return false;

  const remaining = readAllEntries().filter((entry) => entry.cacheKey !== cacheKey);
  return writeAllEntries([checked.data, ...remaining]);
}

export function listRecentConcepts(limit = 6): UnlockedConcept[] {
  return readAllEntries()
    .slice(0, Math.max(0, limit))
    .map(toUnlockedConcept);
}

export function removeCachedConcept(id: string): boolean {
  const existing = readAllEntries();
  const next = existing.filter((entry) => entry.id !== id);
  if (next.length === existing.length) return false;
  return writeAllEntries(next);
}

export function clearConceptCache(): void {
  if (!isBrowserStorageAvailable()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage denial errors in restricted browsing contexts.
  }
}
