-- Remote migration 20260831152845 (evaluations_add_type)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

alter table public.evaluations
  add column if not exists type text not null default 'devoir'
  check (type in ('devoir','interro','examen'));
