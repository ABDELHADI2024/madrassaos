-- Remote migration 20261129171223 (v3_05_storage_and_seed_plans)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

-- ==============================================================================
-- v3_05_storage_and_seed_plans.sql
-- Private storage buckets (school-documents, massar-imports), folder-scoped
-- storage policies, shared-table V3 membership RLS bridge, and default SaaS plans.
-- ==============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('school-documents', 'school-documents', FALSE, 20971520, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  ('massar-imports', 'massar-imports', FALSE, 10485760, ARRAY['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
ON CONFLICT (id) DO NOTHING;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_school_docs_read') THEN
    CREATE POLICY v3_school_docs_read ON storage.objects FOR SELECT TO authenticated
      USING (bucket_id = 'school-documents' AND (public.is_platform_admin() OR public.has_school_membership((storage.foldername(name))[1]::uuid)));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_school_docs_write') THEN
    CREATE POLICY v3_school_docs_write ON storage.objects FOR INSERT TO authenticated
      WITH CHECK (bucket_id = 'school-documents' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin','staff','teacher'])));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_massar_imports_access') THEN
    CREATE POLICY v3_massar_imports_access ON storage.objects FOR ALL TO authenticated
      USING (bucket_id = 'massar-imports' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin'])))
      WITH CHECK (bucket_id = 'massar-imports' AND (public.is_platform_admin() OR public.has_school_role((storage.foldername(name))[1]::uuid, ARRAY['owner','director','pedagogic_director','school_admin'])));
  END IF;
  -- Restrict legacy public buckets uploads/updates to the user's own school folder
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_legacy_assets_insert_guard') THEN
    CREATE POLICY v3_legacy_assets_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO authenticated
      WITH CHECK (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND policyname='v3_legacy_assets_update_guard') THEN
    CREATE POLICY v3_legacy_assets_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO authenticated
      USING (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid))
      WITH CHECK (bucket_id NOT IN ('school-assets', 'logos') OR public.is_platform_admin() OR public.is_school_owner((storage.foldername(name))[1]::uuid));
  END IF;
END $$;

-- Bridge V3 memberships to shared legacy tables so V3 users & owners have clean access
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='schools' AND policyname='v3_schools_owner_or_member_select') THEN
    CREATE POLICY v3_schools_owner_or_member_select ON public.schools FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR owner_user_id = auth.uid() OR public.has_school_membership(id));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='schools' AND policyname='v3_schools_owner_update') THEN
    CREATE POLICY v3_schools_owner_update ON public.schools FOR UPDATE TO authenticated
      USING (public.is_platform_admin() OR owner_user_id = auth.uid())
      WITH CHECK (public.is_platform_admin() OR owner_user_id = auth.uid());
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academic_years' AND policyname='v3_academic_years_manage') THEN
    CREATE POLICY v3_academic_years_manage ON public.academic_years FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.has_school_membership(school_id))
      WITH CHECK (public.is_platform_admin() OR public.is_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['owner','director','pedagogic_director','school_admin']));
  END IF;
END $$;

-- Seed SaaS plans if not present
INSERT INTO public.saas_plans (code, name, price_cents, billing_cycle_months, included_modules, max_students, is_trial_plan, is_active)
VALUES
  ('STARTER', 'Starter Horizon', 150000, 12, ARRAY['M01','M02','M03','M04'], 250, TRUE, TRUE),
  ('PRO', 'Pro MadrassaOS', 350000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10'], 1000, FALSE, TRUE),
  ('ENTERPRISE', 'Groupe Scolaire', 750000, 12, ARRAY['M01','M02','M03','M04','M05','M06','M07','M08','M09','M10','M11','M12','M13','M14'], 5000, FALSE, TRUE)
ON CONFLICT (code) DO NOTHING;
