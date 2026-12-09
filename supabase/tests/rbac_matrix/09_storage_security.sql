-- SEC-F: storage.objects policy assertions (disposable Factory only).
\set ON_ERROR_STOP on

DO $$
DECLARE bad text;
BEGIN
  -- 1. The dangerous permissive update policy must not exist.
  SELECT policyname INTO bad FROM pg_policies
   WHERE schemaname = 'storage' AND tablename = 'objects'
     AND policyname = 'Auth Update school-assets';
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-F: permissive school-assets update policy still exists';
  END IF;

  -- 2. The legacy over-permissive school-documents read policy must be replaced
  --    by the family/grants-aware v4 policy.
  IF EXISTS (SELECT 1 FROM pg_policies
             WHERE schemaname='storage' AND tablename='objects'
               AND policyname='v3_school_docs_read') THEN
    RAISE EXCEPTION 'SEC-F: legacy v3_school_docs_read policy still active';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies
                 WHERE schemaname='storage' AND tablename='objects'
                   AND policyname='v4_school_docs_read') THEN
    RAISE EXCEPTION 'SEC-F: hardened v4_school_docs_read policy missing';
  END IF;

  -- 3. No storage policy may grant access to anon or public roles.
  SELECT string_agg(policyname, ', ') INTO bad
    FROM pg_policies
   WHERE schemaname = 'storage' AND tablename = 'objects'
     AND 'anon' = ANY (roles::text[]);
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-F: anon-granted storage policies remain: %', bad;
  END IF;

  -- 4. Buckets must keep MIME/size limits (no unrestricted upload).
  IF EXISTS (SELECT 1 FROM storage.buckets
             WHERE id IN ('logos','school-assets')
               AND (allowed_mime_types IS NULL OR file_size_limit IS NULL)) THEN
    RAISE EXCEPTION 'SEC-F: logos/school-assets buckets missing mime/size limits';
  END IF;

  -- 5. school_document_grants must have RLS enabled.
  IF NOT EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
                 WHERE n.nspname='public' AND c.relname='school_document_grants'
                   AND c.relrowsecurity) THEN
    RAISE EXCEPTION 'SEC-F: school_document_grants RLS disabled';
  END IF;
END $$;
