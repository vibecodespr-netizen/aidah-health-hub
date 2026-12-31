# Initial Audit (Phase 0)

Date: 2026-12-31 (local workspace audit)
Project: `E:\Projects\Aidah munzatsi\aidah-health-hub`

## Stack / architecture (confirmed)
- TanStack Start (Vite + Nitro) with React 19 + TypeScript + Tailwind v4.
- Routing: file-based routes in `src/routes/*`; generated `src/routeTree.gen.ts`.
- Data: Supabase client (`@supabase/supabase-js`) when configured; local fallback sample data in `src/content/sample.ts` when Supabase is missing/errors with missing-table codes.
- Config: `src/config/backend.ts` (Supabase URL + publishable key), `src/config/site.ts` (site constants).
- Content access layer: `src/lib/content.ts` (filters published content; clinics limited to verified).
- Forms: `src/lib/schemas.ts` (Zod validation), `src/lib/submit.ts` (honeypot/timing/spam guard, evidence upload, Supabase insert), UI in `src/components/site/forms.tsx`.
- Admin: single protected page `/admin` (`src/routes/admin.tsx`) with client-side Supabase auth + role check; real protection relies on Supabase RLS.

## Routes found
`/`, `/about`, `/health-hub`, `/health-hub/$slug`, `/watch-and-learn`, `/resources`, `/directory`, `/ask-aidah`, `/myth-vs-fact`, `/verify`, `/work-with-aidah`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/topics/$slug`, `/admin` (+ `__root`).

## Main issues found before fixes
1. **SQL/setup bugs:** `references` column used a reserved keyword (fixed earlier); stray `price_cents integer,a` typo (fixed). Setup lacked some fields requested by spec (resource thumbnail/source, clinic address/website/verification_source, article review_status, video verification_status).
2. **Verification model gaps:** clinics only supported `unverified/verified`; spec requires `pending_verification`. Videos had no verification status. Public filtering needed to exclude pending/unverified video content.
3. **Admin MVP gaps:** clinic verification only toggle verified/unverified; no pending_verification option; no video/resource/article CRUD (content manageable via Supabase Table Editor / future work).
4. **About page hardcoded:** biography not structured as editable data; needed pending-approval markers.
5. **Docs missing:** no migration, no seed-real-content.sql, no DATABASE_SETUP.md, no audit/test/content verification reports.
6. **Environment/build:** `node_modules` not installed; npm install had arborist error then succeeded with `--legacy-peer-deps`; no `.bin` links, but packages present. Route tree needed regeneration to include `/admin`.
7. **Lint:** repo-wide Prettier CRLF (`Delete ␍`) errors across existing files; not logic errors.

## Plan
- Fix schema/type alignment (additive migration + setup updates).
- Keep public filters strict (published + verified where required).
- Add structured bio data + pending-approval UI.
- Add migration + safe seed script (draft/pending verification only; no fabricated IDs/contacts).
- Run real checks (tsc, build, tests, lint) and document evidence.
- Write required docs and handover.