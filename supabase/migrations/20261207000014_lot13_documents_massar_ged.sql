-- =============================================================================
-- LOT-13 : Documents et intégrations — GED, Massar
-- Versions de documents, catégories, liens métier, uploads contrôlés,
-- imports/exports Massar, webhooks signés, idempotence.
-- Projet DEV officiel : jnqxiggbzpbrbuydvlwf
-- Migration additive, rétrocompatible.
-- =============================================================================

-- 0. Evolve students & school_documents for Massar/GED compatibility
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS external_id TEXT,
  ADD COLUMN IF NOT EXISTS massar_code TEXT;

ALTER TABLE public.school_documents
  ADD COLUMN IF NOT EXISTS version INTEGER NOT NULL DEFAULT 1 CHECK (version >= 1);

-- 1. Catégories de documents GED
CREATE TABLE IF NOT EXISTS public.ged_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  label TEXT NOT NULL,
  description TEXT,
  allowed_mime_types TEXT[] NOT NULL DEFAULT ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp'],
  max_size_bytes BIGINT NOT NULL DEFAULT 10485760 CHECK (max_size_bytes > 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, code)
);

CREATE INDEX IF NOT EXISTS idx_ged_categories_school ON public.ged_categories(school_id);

-- 2. Versions de documents
CREATE TABLE IF NOT EXISTS public.ged_document_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES public.school_documents(id) ON DELETE CASCADE,
  version INTEGER NOT NULL CHECK (version >= 1),
  storage_bucket TEXT NOT NULL DEFAULT 'school-documents',
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
  checksum TEXT,
  change_note TEXT,
  uploaded_by UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (document_id, version)
);

CREATE INDEX IF NOT EXISTS idx_ged_document_versions_document ON public.ged_document_versions(document_id);
CREATE INDEX IF NOT EXISTS idx_ged_document_versions_school ON public.ged_document_versions(school_id);

-- 3. Liens métier des documents (GED cross-ressource)
CREATE TABLE IF NOT EXISTS public.ged_document_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES public.school_documents(id) ON DELETE CASCADE,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  link_type TEXT NOT NULL DEFAULT 'attachment' CHECK (link_type IN ('attachment', 'evidence', 'certificate', 'receipt')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (document_id, entity_type, entity_id, link_type)
);

CREATE INDEX IF NOT EXISTS idx_ged_document_links_document ON public.ged_document_links(document_id);
CREATE INDEX IF NOT EXISTS idx_ged_document_links_entity ON public.ged_document_links(entity_type, entity_id);

-- 4. Batches d'import Massar (amélioration de massar_import_batches existant)
CREATE TABLE IF NOT EXISTS public.massar_import_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  batch_id UUID REFERENCES public.massar_import_batches(id) ON DELETE CASCADE,
  storage_bucket TEXT NOT NULL DEFAULT 'massar-imports',
  storage_path TEXT NOT NULL,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes >= 0),
  row_count INTEGER NOT NULL DEFAULT 0 CHECK (row_count >= 0),
  valid_row_count INTEGER NOT NULL DEFAULT 0 CHECK (valid_row_count >= 0),
  error_row_count INTEGER NOT NULL DEFAULT 0 CHECK (error_row_count >= 0),
  status TEXT NOT NULL DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'validated', 'committed', 'rejected')),
  uploaded_by UUID NOT NULL REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_massar_import_files_school ON public.massar_import_files(school_id);
CREATE INDEX IF NOT EXISTS idx_massar_import_files_batch ON public.massar_import_files(batch_id);

-- 5. Webhooks signés pour intégrations externes
CREATE TABLE IF NOT EXISTS public.integration_webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  secret TEXT NOT NULL,
  events TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_triggered_at TIMESTAMPTZ,
  failure_count INTEGER NOT NULL DEFAULT 0 CHECK (failure_count >= 0),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_integration_webhooks_school ON public.integration_webhooks(school_id);

-- 6. Logs d'appels d'intégration (idempotence, retries)
CREATE TABLE IF NOT EXISTS public.integration_call_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  webhook_id UUID REFERENCES public.integration_webhooks(id) ON DELETE SET NULL,
  event_type TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  request_payload JSONB,
  response_payload JSONB,
  status_code INTEGER,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed', 'retried')),
  attempt INTEGER NOT NULL DEFAULT 1 CHECK (attempt >= 1),
  max_attempts INTEGER NOT NULL DEFAULT 3 CHECK (max_attempts >= 1),
  next_retry_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, idempotency_key)
);

CREATE INDEX IF NOT EXISTS idx_integration_call_logs_school ON public.integration_call_logs(school_id);
CREATE INDEX IF NOT EXISTS idx_integration_call_logs_idempotency ON public.integration_call_logs(idempotency_key);
CREATE INDEX IF NOT EXISTS idx_integration_call_logs_status ON public.integration_call_logs(status, next_retry_at);

-- 7. RLS sur toutes les nouvelles tables
ALTER TABLE public.ged_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ged_document_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ged_document_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.massar_import_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_webhooks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_call_logs ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_categories' AND policyname = 'School members can read ged_categories') THEN
    CREATE POLICY "School members can read ged_categories" ON public.ged_categories
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_categories' AND policyname = 'School staff can manage ged_categories') THEN
    CREATE POLICY "School staff can manage ged_categories" ON public.ged_categories
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_document_versions' AND policyname = 'School members can read ged_document_versions') THEN
    CREATE POLICY "School members can read ged_document_versions" ON public.ged_document_versions
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_document_versions' AND policyname = 'School staff can manage ged_document_versions') THEN
    CREATE POLICY "School staff can manage ged_document_versions" ON public.ged_document_versions
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_document_links' AND policyname = 'School members can read ged_document_links') THEN
    CREATE POLICY "School members can read ged_document_links" ON public.ged_document_links
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'ged_document_links' AND policyname = 'School staff can manage ged_document_links') THEN
    CREATE POLICY "School staff can manage ged_document_links" ON public.ged_document_links
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'massar_import_files' AND policyname = 'School members can read massar_import_files') THEN
    CREATE POLICY "School members can read massar_import_files" ON public.massar_import_files
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'massar_import_files' AND policyname = 'School staff can manage massar_import_files') THEN
    CREATE POLICY "School staff can manage massar_import_files" ON public.massar_import_files
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'admissions']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'admissions']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'integration_webhooks' AND policyname = 'School members can read integration_webhooks') THEN
    CREATE POLICY "School members can read integration_webhooks" ON public.integration_webhooks
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'integration_webhooks' AND policyname = 'School staff can manage integration_webhooks') THEN
    CREATE POLICY "School staff can manage integration_webhooks" ON public.integration_webhooks
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'integration_call_logs' AND policyname = 'School members can read integration_call_logs') THEN
    CREATE POLICY "School members can read integration_call_logs" ON public.integration_call_logs
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'integration_call_logs' AND policyname = 'School staff can manage integration_call_logs') THEN
    CREATE POLICY "School staff can manage integration_call_logs" ON public.integration_call_logs
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary']));
  END IF;
END $$;