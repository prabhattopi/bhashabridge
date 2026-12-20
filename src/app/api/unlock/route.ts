import { NextResponse } from "next/server";
import {
  GeminiServiceError,
  generateConceptExplanation,
} from "@/lib/gemini";
import { UnlockRequestSchema } from "@/lib/schemas";
import type { UnlockedConcept } from "@/types";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const MAX_TRACKED_CLIENTS = 200;

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitBucket>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();

  // Opportunistically prune expired entries to keep memory bounded.
  if (rateLimitStore.size > MAX_TRACKED_CLIENTS) {
    for (const [key, bucket] of rateLimitStore.entries()) {
      if (now > bucket.resetAt) {
        rateLimitStore.delete(key);
      }
    }
  }

  const current = rateLimitStore.get(clientKey);
  if (!current || now > current.resetAt) {
    rateLimitStore.set(clientKey, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  current.count += 1;
  return false;
}

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

export async function POST(request: Request) {
  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        error:
          "Too many unlock requests in a short time. Please wait a minute or use the pre-loaded offline samples.",
        code: "CLIENT_RATE_LIMITED",
      },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "Request body must be valid JSON.",
        code: "INVALID_JSON",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const parsed = UnlockRequestSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ||
      "Please check your input text and selected language.";
    return NextResponse.json(
      {
        error: firstIssue,
        code: "VALIDATION_ERROR",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const result = await generateConceptExplanation({
      text: parsed.data.text,
      language: parsed.data.language,
      subject: parsed.data.subject,
    });

    const concept: UnlockedConcept = {
      id: `ai-${globalThis.crypto.randomUUID()}`,
      originalText: parsed.data.text,
      language: parsed.data.language,
      subject: parsed.data.subject?.trim() || "Custom Passage",
      payload: result.payload,
      source: "ai",
      modelUsed: result.modelUsed,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(concept, {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      return NextResponse.json(
        {
          error: error.message,
          code: error.code,
        },
        { status: error.status, headers: NO_STORE_HEADERS }
      );
    }

    console.error("[bhashabridge] Unexpected /api/unlock error");
    return NextResponse.json(
      {
        error: "Unexpected server error. Please try again shortly.",
        code: "INTERNAL_ERROR",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
