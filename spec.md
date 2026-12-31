# Product Specification — `MonnemTermin` (`SPEC.md` — No Paid AI API Key Required!)

> Source of truth for the course project (Sessions 1–6): Built with **Next.js**, a minimal database-free backend, and platform-agnostic deployment (works easily on **Netlify**, **Vercel**, or similar hosts; no VPS, no Docker, and no paid external AI API key).

## 1. Problem & Goal

* **Real problem:** Beauty salons field dozens of messages every day asking about pricing, duration, and open slots; manual coordination causes double-bookings and missed patch-test warnings for chemical services.
* **Solution (`MonnemTermin`):** A mobile-first German and English web app plus a Telegram Mini App and two-way bot from a single Next.js codebase (`app/`, `lib/smartEngine.mjs`, and App Router API routes), keeping backend effort minimal with no database required.

## 2. Roles & Permissions

| Role | Allowed Actions | Security Boundaries |
| --- | --- | --- |
| Customer (Web or Mini App) | View 6 services and open slots, submit a booking, and track status by tracking code only (`MT-1042`) | No access to other customers' contact details or notes (anti-`IDOR`); Mini App `initData` verified with `HMAC-SHA256` |
| Salon Owner (Admin) | Sign in at `/admin` or manage bookings directly in Telegram (`TELEGRAM_ADMIN_CHAT_ID`), confirm/cancel appointments, and export `CSV` | `/api/admin-*` routes without an `HttpOnly` session cookie must return HTTP `401` |

## 3. Core User Flows

1. **Browse & Book:** Pick one of 6 real salon services → choose an open slot → submit and validate with `Zod` → receive tracking code `MT-xxxx` and notify the admin in Telegram immediately.
2. **3-Step Smart Rules Engine (Free):** Normalize input text → read live pricing and availability from `lib/store.mjs` → attach a patch-test warning and `needsHumanReview: true` for chemical services (color/highlights/bleach/keratin).
3. **Two-Way Management:** Confirm or cancel bookings via inline buttons in Telegram (automatically releasing the slot lock on cancellation).

## 4. Non-Goals (v1)

* No online payment gateway or deposit flow in v1
* No paid AI API key (`AI_API_KEY`), no VPS, no Docker, and no Netlify-only lock-in
* No separate native mobile app for this project *(the Android app is built in Session 7 with the "Smart Ledger Assistant" project)*

## 5. Data Model (Database-Free `lib/store.mjs`)

* **`catalog` (6 salon services):** `id`, `title`, `durationMin`, `priceMin`, `priceMax`, `requiresPatchTest`
* **`bookings` (appointments):** `trackingCode`, `slotKey` (anti-`409` lock), `customerName`, `customerContact` *(hidden in `/api/track`)*, `serviceId`, `customerMessage`, `status` (`pending` / `confirmed` / `cancelled` / `done`), `needsHumanReview`

## 6. Acceptance Criteria (v1)

* [ ] Two concurrent bookings for the same `slotKey` are blocked with HTTP `409` and a clear German or English error message.
* [ ] `/api/track` never leaks phone numbers, contact info, or private messages (anti-`IDOR`).
* [ ] `/api/admin-*` routes without a valid cookie return HTTP `401`.
* [ ] Chemical services include a patch-test warning and set `needsHumanReview: true`.
* [ ] All 5 automated tests (`npm test`) pass, and the live deployment works on Netlify, Vercel, or another target host.