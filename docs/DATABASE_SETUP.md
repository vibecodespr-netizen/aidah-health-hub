# Database Setup (Supabase)

This project uses Supabase for database, auth, and storage. The frontend uses only the **publishable/anon** key (`src/config/backend.ts`). Never put a service-role key in frontend code.

## Prerequisites
- A Supabase project (URL + publishable/anon key already configured in `src/config/backend.ts`).
- Run SQL in Supabase **SQL Editor** as the project owner (anon key cannot run DDL).

## Execution order
1. **Fresh database:** run `docs/supabase-setup.sql`.
2. **Existing database (already created earlier):** run `docs/migrations/001_content_and_verification_fields.sql` (additive; safe to re-run).
3. **Optional starter content:** run `docs/seed-real-content.sql` (safe/idempotent; no deletes). Read it first — it inserts draft/pending-verification records only.

## What the setup creates
- Public content tables: `categories`, `articles`, `videos`, `resources`, `quiz_questions`, `clinics`, `social_links`.
- Private submission tables: `enquiries`, `scam_reports`, `questions`, `contact_messages`, `newsletter_subscribers`.
- Admin/profile tables: `profiles` (+ trigger on `auth.users`).
- RLS policies:
  - Public can read only published public content (clinics also require `verification_status='verified'`).
  - Public can INSERT submissions (forms) but cannot read/update/delete them.
  - Only `admin/editor/reviewer` profiles can read/manage submissions and manage content.
- Storage bucket: `report-evidence` (private; public insert for evidence upload, admin read).

## Admin account setup
1. In Supabase Authentication, create a user (email + password).
2. Promote the user to admin (run in SQL Editor):

```sql
insert into public.profiles (id, email, role)
select id, email, 'admin'
from auth.users
where email = 'your-admin@email.com'
on conflict (id) do update
  set role = 'admin',
      email = excluded.email;
```

> If the user was created before the SQL trigger existed, the `profiles` row may be missing. The `insert ... on conflict` query above handles both cases.

3. Sign in at `/admin`.

## Environment variables / config
- `src/config/backend.ts` contains `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (publishable only).
- No `.env` is required by the current code. If you move to env vars, use `VITE_`/public vars for publishable values only and never commit secrets.

## RLS notes / manual checks
- Verify anonymous users cannot `select` from `enquiries`, `scam_reports`, `questions`, `contact_messages`, `newsletter_subscribers`.
- Verify anonymous users cannot `select` unpublished articles/videos/resources or unverified clinics.
- Verify only admin/editor/reviewer can update content/submissions.
- Storage: `report-evidence` bucket is private; only admins can read objects.

## Editorial illustration fallback paths
Bespoke topic illustrations live in `public/images/health/` (`menstrual-health.svg`, `hiv-prevention.svg`, `contraception.svg`, `sexual-reproductive-health.svg`, `general-wellness.svg`). The UI automatically uses the matching illustration whenever an article, video, or guide has no custom uploaded image.

The articles column in this project's schema is `image_url` (not `featured_image_url`). To fill missing images on existing seeded articles, run in SQL Editor:

```sql
update public.articles set image_url = '/images/health/menstrual-health.svg'
  where slug = 'understanding-your-menstrual-cycle-and-ovulation' and (image_url is null or image_url = '');
update public.articles set image_url = '/images/health/hiv-prevention.svg'
  where slug in ('pep-vs-prep-hiv-prevention-options-in-kenya', 'preparing-for-an-hiv-test-what-to-expect')
    and (image_url is null or image_url = '');
update public.articles set image_url = '/images/health/contraception.svg'
  where slug = 'choosing-a-contraceptive-method-questions-to-ask-your-provider' and (image_url is null or image_url = '');
```

## Known schema notes
- `articles.references` is quoted in SQL because `REFERENCES` is a SQL keyword.
- `clinics.verification_status` supports `pending_verification | unverified | verified` (public site shows only `verified` + `published`).
- `videos.verification_status` supports `pending_verification | verified | unverified` (public site shows only verified videos).
- `articles.review_status` supports `draft_pending_review | pending_medical_review | reviewed | approved`.
