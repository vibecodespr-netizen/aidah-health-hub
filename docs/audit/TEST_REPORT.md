# Test Report

Date: 2026-12-31
Environment: Windows (local workspace), Node v22.16.0, npm (node-v22.16.0-win-x64), project deps installed via npm.

## Commands executed (evidence)

| Command | Result | Evidence |
|---|---|---|
| `npm install --no-audit --no-fund --prefer-offline` | Failed | `npm error Cannot read properties of null (reading 'edgesOut')` (arborist). |
| `npm install --legacy-peer-deps --no-audit --no-fund` | Passed (with warnings) | `added 514 packages in 8m` (deprecated warnings only). |
| `node node_modules/typescript/bin/tsc --noEmit` | Passed | Exit code `0`, no TypeScript errors. |
| `node node_modules/vite/bin/vite.js build` | Passed | Build completed (`✓ built in 3.99s`), Nitro output generated; includes `_ssr/admin-BgvteK3_.mjs` (admin route generated/built). |
| `node node_modules/eslint/bin/eslint.js .` | Failed (formatting) | `7330 problems (7321 errors, 9 warnings)` — almost entirely Prettier `Delete ␍` CRLF/LF line-ending errors across pre-existing repo files. Not fixed globally to avoid noisy mass rewrite; files touched in this pass were formatted with Prettier. |
| `node node_modules/vitest/vitest.mjs run` | Passed | `Test Files 2 passed (2)`, `Tests 6 passed (6)`. |
| `node node_modules/prettier/bin/prettier.cjs --write <touched src files>` | Passed | Formatted touched route/lib/content files. |

## Functional checks (static/code-level)
- Routes exist for `/`, `/about`, `/health-hub`, `/health-hub/$slug`, `/watch-and-learn`, `/resources`, `/directory`, `/ask-aidah`, `/myth-vs-fact`, `/verify`, `/work-with-aidah`, `/contact`, `/privacy`, `/terms`, `/disclaimer`, `/topics/$slug`, `/admin`.
- Public data layer filters published content; clinics additionally require `verification_status === 'verified'`; videos require verified (or legacy missing status treated as verified for existing sample data).
- Forms use Zod validation + honeypot + minimum fill time + consent; submit to real Supabase tables; show honest "not switched on yet" when backend/tables unavailable.
- Admin page checks Supabase session/profile role; non-admin gets "No access"; mutations rely on RLS.
- No fake download links: unavailable resources render "Download coming soon" / paid note.
- No autoplay videos: YouTube/Vimeo/TikTok embeds load only after click.

## Not executed / blocked (not claimed)
- No live Supabase SQL execution (publishable key cannot run DDL; SQL must be run in Supabase SQL Editor by project owner).
- No live authenticated Supabase E2E (no service credentials/session in this environment; user-side login/admin role setup observed via screenshots/messages but not automated here).
- No browser automation screenshots captured in this pass.
- `npm run lint` not fully green due pre-existing CRLF formatting across untouched files.
- No live YouTube/clinic external verification network audit beyond safe "pending verification" handling.

## Security sanity checks (code)
- No service-role key in frontend; only publishable key in `src/config/backend.ts`.
- Admin UI is noindex and role-gated; DB access intended to be enforced by RLS policies in SQL.
- Submission tables have public INSERT only; no public SELECT policies.
- Evidence upload goes to private `report-evidence` bucket path.
- Unpublished articles not returned by `getArticles()` (status filter). Unknown article slug routes to notFound.
