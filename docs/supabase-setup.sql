-- Aidah Munzatsi platform — Supabase setup
-- Run this in your Supabase project: SQL Editor > New query > paste > Run.
-- It creates the content tables, private submission tables, storage, and admin roles.
-- Safe to read through before running. It does not delete existing data.

begin;

-- ---------- helpers ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------- admin roles ----------
-- Profiles are created automatically when someone signs up (see trigger below).
-- To make yourself an admin after you create your login:
--   update public.profiles set role = 'admin' where email = 'your@email.com';
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'member' check (role in ('member', 'editor', 'reviewer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('admin', 'editor', 'reviewer')
  );
$$;

create or replace function public.is_admin_only()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- ---------- public content ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category_slug text not null references public.categories(slug) on update cascade,
  intro text not null default '',
  body text not null default '',
  key_takeaways text[] not null default '{}',
  "references" jsonb not null default '[]'::jsonb,
  author text not null default 'Aidah Munzatsi',
  medical_reviewer text,
  review_status text not null default 'draft_pending_review' check (review_status in ('draft_pending_review', 'pending_medical_review', 'reviewed', 'approved')),
  image_url text,
  published_at date,
  last_reviewed_at date,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  is_sponsored boolean not null default false,
  sponsor_name text,
  lang text not null default 'en',
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category_slug text not null references public.categories(slug) on update cascade,
  video_url text,
  thumbnail_url text,
  published_at date,
  verification_status text not null default 'pending_verification' check (verification_status in ('pending_verification', 'verified', 'unverified')),
  verification_source text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  category_slug text not null references public.categories(slug) on update cascade,
  file_url text,
  thumbnail_url text,
  source_name text,
  is_available boolean not null default false,
  is_paid boolean not null default false,
  price_cents integer,
  currency text not null default 'KES',
  published_at date,
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  options text[] not null default '{}',
  correct_index integer not null default 0,
  explanation text not null default '',
  source_label text,
  source_url text,
  category_slug text not null references public.categories(slug) on update cascade,
  status text not null default 'draft' check (status in ('draft', 'published')),
  reviewed boolean not null default false,
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clinics (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  county text not null,
  town text not null,
  address text,
  facility_type text not null,
  services text[] not null default '{}',
  phone text,
  email text,
  website text,
  opening_hours text,
  map_url text,
  verification_status text not null default 'pending_verification' check (verification_status in ('pending_verification', 'unverified', 'verified')),
  verification_source text,
  last_verified_at date,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  handle text,
  url text,
  confirmed boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- updated_at triggers for content tables
do $$ begin
  if not exists (select 1 from pg_trigger where tgname = 'categories_set_updated_at') then
    create trigger categories_set_updated_at before update on public.categories for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'articles_set_updated_at') then
    create trigger articles_set_updated_at before update on public.articles for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'videos_set_updated_at') then
    create trigger videos_set_updated_at before update on public.videos for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'resources_set_updated_at') then
    create trigger resources_set_updated_at before update on public.resources for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'quiz_questions_set_updated_at') then
    create trigger quiz_questions_set_updated_at before update on public.quiz_questions for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'clinics_set_updated_at') then
    create trigger clinics_set_updated_at before update on public.clinics for each row execute function public.set_updated_at();
  end if;
  if not exists (select 1 from pg_trigger where tgname = 'social_links_set_updated_at') then
    create trigger social_links_set_updated_at before update on public.social_links for each row execute function public.set_updated_at();
  end if;
end $$;

-- ---------- private submissions ----------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organisation text not null,
  email text not null,
  phone text,
  service text not null,
  proposed_date date,
  location text,
  budget text,
  message text not null,
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.scam_reports (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  account text not null,
  description text not null,
  reporter_name text,
  reporter_contact text,
  evidence_path text,
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewing', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  question text not null,
  email text,
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewed', 'answered', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  consent boolean not null default false,
  status text not null default 'active' check (status in ('active', 'unsubscribed')),
  created_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.articles enable row level security;
alter table public.videos enable row level security;
alter table public.resources enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.clinics enable row level security;
alter table public.social_links enable row level security;
alter table public.enquiries enable row level security;
alter table public.scam_reports enable row level security;
alter table public.questions enable row level security;
alter table public.contact_messages enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- profiles: users can read their own profile; admins can read all
drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own" on public.profiles for select using (auth.uid() = id or public.is_admin());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (auth.uid() = id or public.is_admin_only());

-- PUBLIC READ of published content (and all categories/social links)
drop policy if exists "categories public read" on public.categories;
create policy "categories public read" on public.categories for select using (true);
drop policy if exists "articles public read" on public.articles;
create policy "articles public read" on public.articles for select using (status = 'published');
drop policy if exists "videos public read" on public.videos;
create policy "videos public read" on public.videos for select using (status = 'published');
drop policy if exists "resources public read" on public.resources;
create policy "resources public read" on public.resources for select using (status = 'published');
drop policy if exists "quiz public read" on public.quiz_questions;
create policy "quiz public read" on public.quiz_questions for select using (status = 'published');
drop policy if exists "clinics public read" on public.clinics;
create policy "clinics public read" on public.clinics for select using (status = 'published' and verification_status = 'verified');
drop policy if exists "social public read" on public.social_links;
create policy "social public read" on public.social_links for select using (true);

-- ADMIN manage content
drop policy if exists "categories admin write" on public.categories;
create policy "categories admin write" on public.categories for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "articles admin write" on public.articles;
create policy "articles admin write" on public.articles for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "videos admin write" on public.videos;
create policy "videos admin write" on public.videos for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "resources admin write" on public.resources;
create policy "resources admin write" on public.resources for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "quiz admin write" on public.quiz_questions;
create policy "quiz admin write" on public.quiz_questions for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "clinics admin write" on public.clinics;
create policy "clinics admin write" on public.clinics for all using (public.is_admin()) with check (public.is_admin());
drop policy if exists "social admin write" on public.social_links;
create policy "social admin write" on public.social_links for all using (public.is_admin()) with check (public.is_admin());

-- PRIVATE SUBMISSIONS: anyone can INSERT (public forms), only admins can read/manage.
-- No public select/update/delete policies are created.
drop policy if exists "enquiries public insert" on public.enquiries;
create policy "enquiries public insert" on public.enquiries for insert with check (true);
drop policy if exists "enquiries admin read" on public.enquiries;
create policy "enquiries admin read" on public.enquiries for select using (public.is_admin());
drop policy if exists "enquiries admin update" on public.enquiries;
create policy "enquiries admin update" on public.enquiries for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "reports public insert" on public.scam_reports;
create policy "reports public insert" on public.scam_reports for insert with check (true);
drop policy if exists "reports admin read" on public.scam_reports;
create policy "reports admin read" on public.scam_reports for select using (public.is_admin());
drop policy if exists "reports admin update" on public.scam_reports;
create policy "reports admin update" on public.scam_reports for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "questions public insert" on public.questions;
create policy "questions public insert" on public.questions for insert with check (true);
drop policy if exists "questions admin read" on public.questions;
create policy "questions admin read" on public.questions for select using (public.is_admin());
drop policy if exists "questions admin update" on public.questions;
create policy "questions admin update" on public.questions for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "contact public insert" on public.contact_messages;
create policy "contact public insert" on public.contact_messages for insert with check (true);
drop policy if exists "contact admin read" on public.contact_messages;
create policy "contact admin read" on public.contact_messages for select using (public.is_admin());
drop policy if exists "contact admin update" on public.contact_messages;
create policy "contact admin update" on public.contact_messages for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "newsletter public insert" on public.newsletter_subscribers;
create policy "newsletter public insert" on public.newsletter_subscribers for insert with check (true);
drop policy if exists "newsletter admin read" on public.newsletter_subscribers;
create policy "newsletter admin read" on public.newsletter_subscribers for select using (public.is_admin());
drop policy if exists "newsletter admin update" on public.newsletter_subscribers;
create policy "newsletter admin update" on public.newsletter_subscribers for update using (public.is_admin()) with check (public.is_admin());

-- ---------- Storage (report evidence) ----------
insert into storage.buckets (id, name, public)
values ('report-evidence', 'report-evidence', false)
on conflict (id) do nothing;

-- Anyone can upload evidence (anonymous reports allowed). Only admins can read.
drop policy if exists "report evidence insert" on storage.objects;
create policy "report evidence insert" on storage.objects
  for insert with check (bucket_id = 'report-evidence');
drop policy if exists "report evidence admin read" on storage.objects;
create policy "report evidence admin read" on storage.objects
  for select using (bucket_id = 'report-evidence' and public.is_admin());

-- ---------- Starter categories (safe to re-run) ----------
insert into public.categories (slug, name, description, sort_order) values
  ('sexual-reproductive-health', 'Sexual and Reproductive Health', 'Clear, respectful information about your body, your choices and your rights.', 1),
  ('menstrual-health', 'Menstrual Health', 'Periods explained without shame — what is typical, and when to ask for help.', 2),
  ('hiv-prevention', 'HIV Prevention and Awareness', 'Testing, prevention and living well — facts over fear and stigma.', 3),
  ('contraception', 'Contraception', 'Understanding the options so you can decide what suits you, with a provider.', 4),
  ('maternal-child-health', 'Maternal and Child Health', 'From pregnancy to the early years — care for mothers, babies and families.', 5),
  ('mental-health', 'Mental Health', 'Talking openly about how we feel, and where support can be found.', 6),
  ('nutrition-wellness', 'Nutrition and Wellness', 'Everyday, affordable habits that support long-term health.', 7),
  ('non-communicable-diseases', 'Non-communicable Diseases', 'Diabetes, hypertension, cancers and more — prevention and early detection.', 8)
on conflict (slug) do nothing;

commit;

-- AFTER RUNNING:
-- 1) In Supabase > Authentication > Users, create your admin user (email + password).
-- 2) Back in SQL Editor, make that user an admin:
--      update public.profiles set role = 'admin' where email = 'your@email.com';
-- 3) Sign in at /admin on the website.