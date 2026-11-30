-- Remote migration 20261022181249 (v3_school_branding_foundation)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

create table if not exists public.school_branding (school_id uuid primary key references public.schools(id) on delete cascade, draft jsonb not null default '{}'::jsonb, published jsonb not null default '{}'::jsonb, version integer not null default 0, published_at timestamptz, updated_at timestamptz not null default now(), updated_by uuid references auth.users(id)); alter table public.school_branding enable row level security; revoke all on public.school_branding from public,anon,authenticated;
