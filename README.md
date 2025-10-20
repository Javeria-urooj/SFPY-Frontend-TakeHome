# Safepay Frontend Assignment

Welcome to Safepay’s take-home project. Build a **Merchant Snapshot** tool in Next.js 14 + React/TypeScript that can be completed in about one focused day.

---

## Scenario
Safepay’s merchant success team wants a quick way to assess merchant health, track payouts, and manage disputes. Your app should deliver this overview using modern Next.js patterns.

---

## Tech Requirements
- Next.js 14+ with the App Router
- React + TypeScript
- Styling via Tailwind CSS, CSS Modules, or Styled Components
- Node.js 18+
- At least one automated test (Jest, React Testing Library, or Playwright)
- Use the bundled mock data/API routes; no external backend

---

## Deliverables
1. **Functional App** with the required routes and data interactions
2. **Reusable Components** (cards, tables, forms)
3. **State Management** using Context, Zustand, React Query/SWR, or similar
4. **Branding** that uses provided Safepay theme tokens & logos
5. **README Addendum** (see `docs/submission-template.md`) for setup, assumptions, trade-offs
6. **Automated Test** covering a key API route/hook/component
7. **Clearly marked stretch work** (if attempted)

---

## Data & API
- `mock-api/` supplies JSON seeds for merchants, transactions, and disputes. These include active, watchlist, suspended, and new merchants, plus edge cases like failed/manual-review transactions and resolved disputes.
- Serve data via Next.js Route Handlers (`app/api/*`). Helper utilities are in `lib/data.ts`.
- `public/branding/` contains Safepay SVG assets (primary, dark, and mark variants).

---

## Required Routes
- **Dashboard (`/`)**: Aggregate metrics, paginated/filterable transactions, recent merchant lookup card.
- **Merchant Details (`/merchants/[id]`)**: KPIs, risk indicators, recent payouts, and an optimistic payout schedule form (`PATCH /api/merchants/[id]`).
- **Disputes (`/disputes`)**: Dispute list, inline status changes with optimistic updates, resolution timestamps.

---

## Stretch Ideas (Optional)
- Dark mode toggle using theme tokens
- CSV export for filtered transactions
- Type-ahead search for merchants/disputes
- Responsive polish beyond basics

---

## Evaluation Rubric
Reviewers look at: correctness, code structure, data/state handling, UI/UX polish & accessibility, testing depth, and communication clarity. See `docs/evaluation-rubric.md` for scoring details.

---

## Suggested Timeline
1. 0.5h – Review brief and data
2. 3h – Build core pages + data fetching
3. 1.5h – Implement filters, optimistic flows
4. 1h – Brand styling & responsiveness
5. 1h – Tests, cleanup, documentation

---

## Submission Checklist
- [ ] App runs with `npm install` + `npm run dev`
- [ ] README addendum completed
- [ ] Mock data & utilities present
- [ ] Required pages functional
- [ ] Tests pass (`npm test` or `npm run test:e2e`)
- [ ] Safepay branding assets used
- [ ] Stretch work marked clearly (if any)

---

## What to Submit
1. Repo link or zipped project
2. Optional Loom/video (<3 min) covering decisions
3. Notes on validation steps (tests/manual QA)
4. Feedback on the assignment

---

## Local Dev Tips
- Default dev server port is 3000. If in use, run `PORT=3001 npm run dev`.
- When re-exporting route components from `app/page.tsx`, use a relative path: `export { default } from "./(dashboard)/page";` (Next.js has trouble resolving alias imports for folders containing parentheses).

Good luck—make the Merchant Snapshot shine!
