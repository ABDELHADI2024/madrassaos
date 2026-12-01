-- ============================================================================
-- SMS PRO — Baseline de configuration Storage Supabase
-- Projet : ABDELHADI2024/madrassaos
-- Branche : dev/supabase-schema-baseline
-- Commit de référence : 7ca67a63a43169d70ce6383606411d4e2d491991
-- Source : migrations de stockage du répertoire supabase/migrations/
-- Mode : CONFIGURATION STORAGE UNIQUEMENT (buckets + politiques storage.objects)
--        Aucune donnée, aucun utilisateur Auth, aucun secret.
-- ============================================================================

-- ------------------------------------------------------------
-- Bucket : madrassaos-branding (public, logos)
-- Source : 20261022181326_v3_branding_logo_storage_bucket.sql
-- ------------------------------------------------------------
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('madrassaos-branding','madrassaos-branding',true,2097152,array['image/png','image/jpeg','image/webp']) on conflict(id) do update set public=true,file_size_limit=2097152,allowed_mime_types=array['image/png','image/jpeg','image/webp'];

-- ------------------------------------------------------------
-- Bucket : school-documents (privé, documents scolaires)
-- Bucket : massar-imports (privé, imports Massar)
-- Source : 20261129171223_v3_05_storage_and_seed_plans.sql
-- ------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('school-documents', 'school-documents', FALSE, 20971520, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
  ('massar-imports', 'massar-imports', FALSE, 10485760, ARRAY['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'])
ON CONFLICT (id) DO NOTHING;

-- ------------------------------------------------------------
-- Politiques storage.objects
-- Source : 20261022181333_v3_branding_logo_upload_policy.sql
-- Source : 20261129171223_v3_05_storage_and_seed_plans.sql
-- ------------------------------------------------------------
create policy v3_branding_upload on storage.objects for insert to authenticated with check (bucket_id='madrassaos-branding' and name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$' and public.v3_branding_can_manage(((storage.foldername(name))[1])::uuid));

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
