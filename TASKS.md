# Atomic Task Checklist — `MonnemTermin` (`TASKS.md`)

> Execution rule: **One task = one clean chat + one real test + one `git commit` and `git push`.**

---

## Session 1 — Setup & First Live Link

- [x] **Task 1 — Next.js scaffold & German and English landing page**
- Create `next.config.*`, `.gitignore`, and `app/page.tsx` (or `app/page.jsx`), and connect GitHub to a platform-agnostic host (e.g., Netlify or Vercel).
- **Acceptance criteria:** Live `HTTPS` URL opens, and `.env` is not in `git status`.

## Session 2 (Module 1) — Project Map & Services Section

- [x] **Task 2 — Add project map files (`SPEC.md`, `AGENTS.md`, `GEMINI.md`, and `TASKS.md`)**
- Lock the goal, `Non-Goals`, and context-budget rules at the repository root.
- **Acceptance criteria:** All files are saved at the root, and the AI pushes back on requests outside `Non-Goals`.

- [ ] **Task 3 — Display 6 real salon services in `app/page.tsx`**
- Show 6 services with duration, price range (e.g., EUR), and a "Patch Test" badge for color/highlights and keratin.
- **Acceptance criteria:** Service cards render cleanly on mobile and can be selected.

## Session 3 — Booking Form & Serverless Telegram Route

- [ ] **Task 4 — Booking form + `app/api/book/route.ts` (or `.mjs`)**
- Validate inputs on the server with `Zod` (HTTP `400` with a clear german or English error), generate tracking code `MT-xxxx`, and send a Telegram notification with `AbortSignal.timeout(10000)`.
- **Acceptance criteria:** Submitting the form on the live URL delivers the message to the admin in Telegram within ~2 seconds.

## Session 4 — Database-Free Storage, Double-Booking Lock & Tracking

- [ ] **Task 5 — Minimal storage & anti-`Double-Booking` lock (`lib/store.mjs` & catalog helper)**
- Lock `slotKey` via the database-free store (JSON/file adapter with optional KV/blob backing) and return HTTP `409` on concurrent bookings for the same slot.
- **Acceptance criteria:** Booked slots close, and duplicate requests return HTTP `409`.

- [ ] **Task 6 — Free 3-step smart engine (`lib/smartEngine.mjs`)**
- Normalize input text, detect chemical/sensitive services, and read live pricing from `lib/store.mjs`.
- **Acceptance criteria:** Messages mentioning bleach/keratin get a human-review flag and a patch-test warning.

- [ ] **Task 7 — Anti-`IDOR` tracking page (`/api/track` & `app/track/page.tsx`)**
- Display booking status using only `MT-xxxx` without returning contact details or private notes.
- **Acceptance criteria:** No personal data appears in the `/api/track` JSON response.

## Session 5 — Admin Panel, Two-Way Telegram & Mini App

- [ ] **Task 8 — Admin panel & auth (`HttpOnly` cookie & HTTP `401`)**
- Signed cookie in `lib/auth.mjs`, guard `/api/admin-*` routes, and release the slot lock when a booking is cancelled.
- **Acceptance criteria:** `GET /api/admin-orders` without a valid cookie returns HTTP `401`.

- [ ] **Task 9 — Two-way bot (`/api/telegram-webhook`) & Mini App (`HMAC-SHA256 initData`)**
- Inline confirm/cancel buttons with `secret_token` and `TELEGRAM_ADMIN_CHAT_ID` checks.
- **Acceptance criteria:** Clicking a Telegram button updates the booking status.

## Session 6 — Automated Tests & Final Handoff

- [ ] **Task 10 — 5 automated tests (`tests/smartEngine.test.mjs`), nightly summary & `CSV` export**
- Run `node --test`, export Excel-compatible `CSV` with `UTF-8 BOM` and `CSV Injection` protection, and include handoff notes.
- **Acceptance criteria:** `npm test` passes all 5 tests, and the `CSV` file opens cleanly in Excel.
