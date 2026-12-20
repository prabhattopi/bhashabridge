# BhashaBridge

**Code-Switching Concept Unlocker for Regional-Medium Students**

![BhashaBridge — Code-Switching Concept Unlocker](./public/thumbnail.png)

- **Live Demo:** [https://bhashabridge-sandy.vercel.app](https://bhashabridge-sandy.vercel.app)
- **Built for:** AccessED Hacks 2026 (Entry Door: **Understand**)
- **License:** MIT

BhashaBridge takes dense English STEM and computer science passages and turns them into natural, conversational code-switched explanations (Roman script) in **Hinglish**, **Marathi-English**, **Bangla-English**, or **Tamil-English** — while keeping exact technical English keywords intact with phonetic pronunciation, everyday Indian analogies, audio playback, and a 1-question active-recall check.

## Before vs. After (The Barrier Removed)

- **Before (Standard Barrier):** Regional-medium learners encounter dense textbook English sentences stacked with jargon, zero analogies, and no pronunciation support. Pure literal translation often hides the exact English keywords required in exams, documentation, and technical interviews.
- **After (AccessED Mode):** Learners toggle straight into plain code-switched prose where technical terms stay highlighted as clickable English chips. Selecting any term reveals a phonetic guide, browser-native audio pronunciation, an everyday analogy, and why that English term matters. Every concept includes step-by-step scaffolding, a common exam trap, a 1-question MCQ check, and tiny (~2 KB) offline `.txt` / print export.

## Key Features

- **Zero-Friction Offline Demo:** 4 curated, schema-validated sample lessons (Hinglish, Marathi-English, Bangla-English, Tamil-English) load immediately with no login or API key needed.
- **Interactive Before / After Toggle:** Switch instantly between the dense textbook barrier view and the code-switched AccessED view (keyboard shortcuts: `B` and `A`).
- **Live Passage Unlock + Fallback:** Paste any 20–2,500 character textbook or docs passage to unlock it via server-side Gemini structured JSON output (`gemini-3.8-flash` / `gemini-3.5-flash-lite` with automatic fallback).
- **Offline-First Caching:** Unlocked concepts validate through Zod v4 and cache locally in `localStorage` (up to 20 entries) so repeated reads use zero mobile data and zero API quota.
- **Inclusive Reading Controls:** Adjustable reading text size (`sm`–`xl`), High Contrast mode (persisted locally), keyboard skip-to-content link, `1–4` sample shortcuts, `Esc` audio stop, `prefers-reduced-motion` support, and clean `@media print` handouts.
- **Browser-Native Speech:** Uses the Web Speech API (`en-IN` voice preference) so pronunciation requires zero extra model download on low-bandwidth or shared devices.

## Architecture

```mermaid
flowchart TD
    A["Learner opens BhashaBridge"] --> B{"Choose Path"}
    B -->|"Instant Offline Path"| C["4 Pre-loaded Samples (HI / MR / BN / TA)"]
    B -->|"Paste Own Passage"| D["UnlockRequestSchema (Zod v4 Client Check)"]
    D --> E{"Offline Cache Hit in localStorage?"}
    E -->|"Yes (0 API calls)"| F["Render Unlocked Concept"]
    E -->|"No"| G["POST /api/unlock (Rate Limit + Zod v4)"]
    G --> H["Gemini Primary Model"]
    H -->|"Quota / Timeout / Schema Error"| I["Gemini Fallback Model"]
    H -->|"Valid ConceptPayload JSON"| J["Save to localStorage Cache"]
    I -->|"Valid ConceptPayload JSON"| J
    C --> F
    J --> F
    F --> K["Before/After · Jargon Chips · Audio · Quiz · Export"]
```

## Tech Stack (Verified Free Tier)

- **Framework:** Next.js `16.5.3` (App Router, Turbopack, Cache Components)
- **UI Runtime:** React `19.3.1`, TypeScript `5.9.3`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) with CSS-variable contrast and font-scale tokens
- **AI SDK:** `@google/genai` `3.12.0` (server-side Route Handler only)
- **AI Models:** `gemini-3.8-flash` and `gemini-3.5-flash-lite` via Google AI Studio free tier (configurable via `.env.local`)
- **Validation:** Zod `4.6.7` (`z.toJSONSchema()` single source of truth for API, AI output, and cache validation)
- **State:** Zustand `5.1.0`
- **Icons:** `lucide-react` `1.94.0`
- **Audio:** Browser-native Web Speech API
- **Hosting:** Vercel (Hobby tier)

## Local Setup Instructions

1. **Clone the repository and install dependencies:**

   ```bash
   git clone https://github.com/prabhattopi/bhashabridge.git
   cd bhashabridge
   npm install
   ```

2. **Create your local environment file from the safe template:**

   ```bash
   cp .env.example .env.local
   ```

3. **Add your free Google AI Studio key inside `.env.local` (never prefix with `NEXT_PUBLIC_`):**

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_PRIMARY_MODEL=gemini-3.8-flash
   GEMINI_FALLBACK_MODEL=gemini-3.5-flash-lite
   ```

   > **Note:** Even without an API key, all 4 pre-loaded offline samples, accessibility controls, audio playback, quiz, and exports work immediately.

4. **Run the development or production server:**

   ```bash
   npm run dev
   # or for production build verification:
   npm run build && npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/api/unlock/route.ts` — Server-side `POST` endpoint with rate limiting, Zod validation, and safe error codes
- `src/lib/gemini.ts` — Server-only Gemini helper using structured JSON output and automatic model fallback
- `src/lib/schemas.ts` — Shared Zod v4 schemas for requests, AI output, and jargon terms
- `src/lib/cache.ts` — Deterministic, Zod-validated `localStorage` offline cache (max 20 concepts)
- `src/lib/speech.ts` — Zero-download Web Speech API wrapper
- `src/lib/exportNote.ts` — Plain-text study note formatter and safe downloader
- `src/data/samples.ts` — 4 synthetic textbook-style offline samples
- `src/store/useBridgeStore.ts` — Zustand client state and preference persistence
- `src/components/` — Modular accessibility, decoder, layout, and quiz components
- `public/thumbnail.png` — Project hero banner used in this README

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `B` | Switch to **Before** (Standard Barrier) view |
| `A` | Switch to **After** (AccessED) view |
| `1`–`4` | Load the four pre-loaded offline samples |
| `Esc` | Stop active audio playback |
| `Tab` | Jump to the Skip-to-Content link and navigate controls with visible focus rings |

> Shortcuts are disabled automatically while typing inside form inputs.

## Honest Limitations

- **Native-Speaker Review Needed:** Pre-loaded Hinglish and Marathi-English samples reflect natural everyday usage; Bangla-English and Tamil-English samples are synthetic starting drafts and would benefit from native-speaker educator review.
- **Browser Speech Variability:** Web Speech API voice availability and accent (`en-IN`) vary across browsers and operating systems; Romanized regional words may occasionally be pronounced with an English accent.
- **Serverless Rate Limit Scope:** The lightweight in-memory rate limiter in `/api/unlock` (`10 req / 60s` per IP) applies per warm serverless instance rather than across a global distributed store.
- **AI Accuracy & Verification:** Live code-switched explanations are generated by an LLM on the free tier and should be cross-checked against textbooks or teachers, especially for exam-critical formulas and definitions.
- **No Persistent Cloud Sync:** Saved notes stay inside the learner's local browser storage (up to 20 entries) to keep the tool login-free and privacy-friendly.

## Transparent Credits & Disclosures

- **Pre-existing Work:** None — built from scratch for AccessED Hacks 2026.
- **Datasets & Examples:** All 4 pre-loaded passages and MCQs are original synthetic textbook-style examples (no private student records or copyrighted textbook scans).
- **Fonts:** Google Fonts (Inter, Noto Sans Devanagari, Noto Sans Bengali, Noto Sans Tamil) self-hosted at build time via `next/font/google`.
- **AI Assistance Disclosure:** Google Gemini models (`gemini-3.8-flash` / `gemini-3.5-flash-lite`) power live passage explanations inside the app. AI collaboration was also used during development for planning, drafting boilerplate, review, and debugging.

## License

[MIT](./LICENSE) — built for open educational access.
