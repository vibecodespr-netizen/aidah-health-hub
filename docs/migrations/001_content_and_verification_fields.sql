-- Migration 001: additive fields for content verification/review workflow
-- Safe to run more than once. Does NOT drop tables, columns, or data.
-- Run after docs/supabase-setup.sql (or on an existing database created by it).

begin;

-- Articles: review workflow field
alter table public.articles
  add column if not exists review_status text not null default 'draft_pending_review';

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'articles_review_status_check'
  ) then
    alter table public.articles
      add constraint articles_review_status_check
      check (review_status in ('draft_pending_review', 'pending_medical_review', 'reviewed', 'approved'));
  end if;
end $$;

-- Resources: thumbnail/source metadata
alter table public.resources add column if not exists thumbnail_url text;
alter table public.resources add column if not exists source_name text;

-- Videos: verification workflow
alter table public.videos add column if not exists verification_status text not null default 'pending_verification';
alter table public.videos add column if not exists verification_source text;
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'videos_verification_status_check'
  ) then
    alter table public.videos
      add constraint videos_verification_status_check
      check (verification_status in ('pending_verification', 'verified', 'unverified'));
  end if;
end $$;

-- Clinics: richer verification/location fields
alter table public.clinics add column if not exists address text;
alter table public.clinics add column if not exists website text;
alter table public.clinics add column if not exists verification_source text;

-- Expand clinics.verification_status to allow pending_verification.
-- Existing constraint may only allow ('unverified','verified').
do $$
declare c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.clinics'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) like '%verification_status%'
  loop
    execute format('alter table public.clinics drop constraint %I', c.conname);
  end loop;
  alter table public.clinics
    add constraint clinics_verification_status_check
    check (verification_status in ('pending_verification', 'unverified', 'verified'));
exception when others then
  -- If the constraint cannot be replaced safely, leave existing constraint in place.
  raise notice 'Could not update clinics verification constraint: %', sqlerrm;
end $$;

commit;
