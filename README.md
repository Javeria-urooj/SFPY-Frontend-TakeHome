# Safepay Frontend Assignment

**Live demo:** https://sfpy-frontend-take-home.vercel.app/  
**Video walkthrough (Loom, <3 min):** https://www.loom.com/share/ecd48b9da6a2483f960cfb82458b3c66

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
- [x] App runs with `npm install` + `npm run dev`
- [x] README addendum completed
- [x] Mock data & utilities present
- [x] Required pages functional
- [x] Tests pass (`npm test` or `npm run test:e2e`)
- [x] Safepay branding assets used
- [x] Stretch work marked clearly (if any)

---

## What to Submit
1. Repo link or zipped project
2. Optional Loom/video (<3 min) covering decisions
3. Notes on validation steps (tests/manual QA)
4. Feedback on the assignment

---

## Local Dev Tips
- Default dev server port is 3000. If in use, run `PORT=3001 npm run dev`.
- Dashboard lives at `app/(dashboard)/page.tsx` (route group). Avoid also adding `app/page.tsx` for `/` or Next.js will report a conflicting page.

Good luck—make the Merchant Snapshot shine!

---

## Architecture Overview
- **Routes**: `/` dashboard (summary banner, metrics, merchant lookup, portfolio health, transactions); `/merchants/[id]` profile, KPIs, risk indicators, recent transactions, optimistic payout form; `/disputes` summary metrics + case board with inline status changes. Each route has a `loading.tsx` skeleton; `app/error.tsx`, `app/global-error.tsx` and `app/not-found.tsx` handle failures.
- **Data**: `lib/data.ts` loads JSON seeds into in-memory stores. Route handlers in `app/api/*` read/mutate those stores so PATCH changes stick for the process lifetime. Handlers and the dashboard are `force-dynamic` so they never serve build-time snapshots.
- **Domain rules**: `lib/domain.ts` holds status/schedule constants, validation guards and the dispute-resolution rule — shared by the API routes, the in-memory store and optimistic client updates so they can't drift.
- **Client data layer**: `lib/api-client.ts` (typed fetchers + `ApiError`) and `hooks/queries.ts` (TanStack Query hooks + shared `queryKeys`). CSV helpers live in `lib/csv.ts`.
- **UI structure**:
  - `components/ui/` — reusable, typed primitives: `Card`, `DataTable` (stacks into cards on phones), `Select` (accessible custom listbox), `StatusBadge`, `Panel`, `PageHeader`, `Avatar`, `Icon`, `Alert`/`EmptyState`/`ErrorState`, `Skeleton` family, `Spinner`
  - `components/layout/` — `AppShell` (sidebar → top bar on mobile, theme switch, recently viewed) and `TopLoader` (progress bar for any in-flight query/mutation)
  - `components/dashboard/`, `components/merchants/`, `components/disputes/` — feature components and page skeletons, each with its own CSS module
- **Theme**: tokens in `styles/global.css` as CSS variables with light/dark variants. A boot script in `app/layout.tsx` applies the saved theme before first paint (no flash).
- **State**: Zustand (`store/useAppStore.ts`) persists last-viewed merchant + theme across routes and reloads. TanStack Query handles caching, optimistic updates and rollback.

## Mock Data & API
- Seed files in `mock-api/` are unchanged.
- Handlers: `GET /api/merchants`, `GET|PATCH /api/merchants/[id]`, `GET /api/transactions` (status/merchant/q/page/pageSize), `GET|PATCH /api/disputes` (optional `status` filter).
- PATCH bodies are validated (400 for invalid values or malformed JSON, 404 for unknown ids).
- Dispute `won`/`lost` sets `resolvedAt` (keeping an existing stamp); reopening clears it.

## Key Decisions & Trade-offs
- Server Component for dashboard metrics/portfolio (direct `lib/data` read) + client TanStack Query for interactive tables and forms.
- Optimistic updates write to the query cache immediately and restore the snapshot on error, with a visible error message.
- In-memory mutation store instead of writing JSON (ephemeral by design; resets on restart).
- CSS Modules rather than adding Tailwind, keeping setup minimal.
- **Branding**: uses the Safepay dark logo (`public/branding/safepay-logo-dark.svg`, inlined without its background plate so it sits flush in the sidebar), the mark as favicon, and the brand violet. The violet is slightly deepened (`#6246EA` vs `#633CFF`) and semantic colours desaturated for long-session comfort; the original `styles/theme.ts` object was unused, so tokens now live in one place as CSS variables (needed for runtime dark mode).
- Custom `Select` instead of native `<select>`, because the native open menu is OS-drawn and can't follow the theme.

## Testing & Verification
- `npm install`
- `npm test` — 33 tests, all passing:
  - API route handlers (filtering, pagination incl. junk/out-of-range params, PATCH success, 400/404 validation, malformed JSON)
  - data store mutations and fixtures
  - domain rules (dispute resolution, guards), CSV escaping incl. formula neutralising, search debounce
  - components: `Card`, `DisputeCard` interactions, loading/error primitives
- `npm run lint` — no warnings or errors
- `npx tsc --noEmit` — no type errors
- `npm run build` — production build succeeds
- Manual QA (desktop, tablet, 500px mobile): filter/paginate/export transactions, merchant type-ahead with keyboard, payout schedule update, dispute status changes, light/dark switch persisting across reloads, loading skeletons, unknown merchant / unknown route.
- If the dev server shows `Cannot find module './NNN.js'`, the `.next` cache is stale — run `npm run dev:clean`.

## Stretch Work
- **Dark mode** switch using theme tokens, persisted in Zustand, applied before paint
- **CSV export** of the current filtered transactions page
- **Type-ahead search** for merchants (keyboard navigable combobox) and disputes
- **Responsive polish**: sidebar → tabbed top bar, tables → stacked cards, secondary details hidden on phones, container-query status buttons
- **Loading & resilience**: layout-matched skeletons per route, top progress bar, spinners on mutations, retryable error states, route error boundaries

## Known Gaps
- Mutations reset when the Node process restarts (no durable store).
- On Vercel each API route can run in its own serverless instance with its own in-memory copy of the data, so on the live demo a change may not appear on other pages after a refresh and resets when instances go idle. Locally (`npm run dev`) changes stay consistent across pages.
- No E2E/Playwright suite; coverage is unit/integration level.
- Transaction CSV exports the current page only (not the full filtered set).
- No pagination on the disputes board (seed set is small).

## Feedback
- Clear brief, useful edge-case seeds, and helpful starter structure. A note that `app/page.tsx` + `app/(dashboard)/page.tsx` conflict would save candidates a debug cycle.
