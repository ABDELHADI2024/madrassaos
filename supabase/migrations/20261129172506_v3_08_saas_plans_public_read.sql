-- Remote migration 20261129172506 (v3_08_saas_plans_public_read)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='saas_plans' AND policyname='v3_saas_plans_anon_read') THEN
    CREATE POLICY v3_saas_plans_anon_read ON public.saas_plans FOR SELECT TO anon USING (is_active = TRUE);
  END IF;
END $$;
