Project Rules for MonnemTermin (AGENTS.md)
Place this file at the root of the MonnemTermin repository; Antigravity CLI (agy) and Codex CLI read it automatically at the start of every session.

0. Source of Truth, Language, and Zero AI API Cost
   Before starting any work, always read SPEC.md and TASKS.md, and work on only one task at a time.

Write all documentation, UI copy, and error messages in clear, natural German, and English (LTR).

Do not add any feature listed under Non-Goals or any paid AI API key (AI_API_KEY).

1. Platform-Agnostic Next.js Architecture, Minimal Backend, and Surgical Edits
   Keep the frontend in Next.js and keep the backend minimal and platform-agnostic so the project deploys easily to Netlify, Vercel, or any other Node/serverless host (no VPS or Docker required; no Netlify-specific lock-in).

Place backend route handlers in the Next.js App Router (app/api/...) or shared helpers under lib/ (avoiding netlify/functions/ coupling).

Keep persistence database-free and low-effort: read and write data exclusively through lib/store.mjs (e.g., a lightweight JSON/file store or pluggable KV adapter with a local file fallback—no SQL/NoSQL database required).

Do not rewrite files unrelated to the current task, and do not install extra packages unless strictly necessary.

2. Validation and Smart Engine Reliability
   Validate user inputs on the server with Zod (invalid input: HTTP 400 with a clear German or English error message, according to selected language).

Read prices and open slots exclusively from store.mjs; chemical services (color/bleach/keratin) must always include a patch-test warning and set needsHumanReview: true.

Telegram API calls must use AbortSignal.timeout(10000) and provide a safe fallback during outages.

3. Web, Mini App, and Telegram Security
   Never hardcode bot tokens or secrets in source code or public/; read them only from process.env and keep .env.example up to date.

admin-\* routes without an HttpOnly session cookie must return exactly HTTP 401.

The track route must never return customerContact (anti-IDOR), and slotKey locking must prevent duplicate bookings (409).

4. Verification and Two-Strike Stop Rule
   After every change, run tests/checks, mark the task complete in TASKS.md, and summarize git status and git diff.

If an error is not resolved after 2 attempts, stop; do not guess further, and report the 3 most likely root causes.
