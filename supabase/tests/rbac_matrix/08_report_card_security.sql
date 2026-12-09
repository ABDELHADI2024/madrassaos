-- EC-016: report-card snapshot security assertions (disposable Factory only).
\set ON_ERROR_STOP on

-- 1. The generation RPC must not be callable by anon or PUBLIC, and must be
--    granted to authenticated.
DO $$
DECLARE
  bad text;
BEGIN
  SELECT string_agg(r.role_name, ', ') INTO bad
    FROM (VALUES ('anon'),('public')) AS r(role_name)
    WHERE has_function_privilege(
      r.role_name,
      'public.sms_generate_report_card_snapshot(uuid,uuid,uuid,uuid,text,numeric,integer,integer,jsonb,text,uuid)',
      'EXECUTE');
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'EC-016: report-card RPC executable by: %', bad;
  END IF;
  IF NOT has_function_privilege(
    'authenticated',
    'public.sms_generate_report_card_snapshot(uuid,uuid,uuid,uuid,text,numeric,integer,integer,jsonb,text,uuid)',
    'EXECUTE') THEN
    RAISE EXCEPTION 'EC-016: authenticated lacks EXECUTE on report-card RPC';
  END IF;
END $$;

-- 2. Clients must not INSERT or DELETE snapshot rows directly.
DO $$
DECLARE offenders text;
BEGIN
  SELECT string_agg(r.role_name || ':' || priv, ', ') INTO offenders
    FROM (VALUES ('anon'),('authenticated')) AS r(role_name),
         LATERAL (VALUES ('INSERT'),('DELETE'),('TRUNCATE')) AS p(priv)
    WHERE has_table_privilege(r.role_name, 'public.report_card_snapshots', p.priv);
  IF offenders IS NOT NULL THEN
    RAISE EXCEPTION 'EC-016: direct snapshot write privileges remain: %', offenders;
  END IF;
END $$;

-- 3. Column-level updates: only the visa/publication columns may be updated
--    by clients; payload, averages and versions are immutable.
DO $$
BEGIN
  IF NOT has_column_privilege('authenticated', 'public.report_card_snapshots', 'visa_signed_by', 'UPDATE')
     OR NOT has_column_privilege('authenticated', 'public.report_card_snapshots', 'visa_signed_at', 'UPDATE')
     OR NOT has_column_privilege('authenticated', 'public.report_card_snapshots', 'is_published_to_family', 'UPDATE') THEN
    RAISE EXCEPTION 'EC-016: authenticated cannot stamp visa/publication columns';
  END IF;
  IF has_column_privilege('authenticated', 'public.report_card_snapshots', 'payload', 'UPDATE')
     OR has_column_privilege('authenticated', 'public.report_card_snapshots', 'general_average', 'UPDATE')
     OR has_column_privilege('authenticated', 'public.report_card_snapshots', 'version', 'UPDATE') THEN
    RAISE EXCEPTION 'EC-016: client can mutate protected snapshot columns';
  END IF;
END $$;

-- 4. Version uniqueness must be enforced at the database level.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_indexes
     WHERE schemaname = 'public'
       AND tablename = 'report_card_snapshots'
       AND indexdef ILIKE '%UNIQUE%'
       AND indexdef ILIKE '%school_id, academic_year_id, student_id, term, version%'
  ) THEN
    RAISE EXCEPTION 'EC-016: version uniqueness index missing on report_card_snapshots';
  END IF;
END $$;

-- 5. Generation RPC body must enforce identity, permission and advisory lock.
DO $$
DECLARE body text;
BEGIN
  SELECT pg_get_functiondef(p.oid) INTO body
    FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
   WHERE n.nspname = 'public'
     AND p.proname = 'sms_generate_report_card_snapshot';
  IF body NOT ILIKE '%ACTOR_IDENTITY_MISMATCH%'
     OR body NOT ILIKE '%auth.uid()%'
     OR body NOT ILIKE '%pg_advisory_xact_lock%'
     OR body NOT ILIKE '%PERMISSION_DENIED%' THEN
    RAISE EXCEPTION 'EC-016: report-card RPC is missing identity/permission/lock controls';
  END IF;
END $$;

-- 6. Publish RPC must exist, deny anon, require grades.validate in body.
DO $$
DECLARE body text;
BEGIN
  IF to_regprocedure('public.sms_publish_report_card_snapshot(uuid,uuid,uuid)') IS NULL THEN
    RAISE EXCEPTION 'EC-016: publish report-card RPC missing';
  END IF;
  IF has_function_privilege('anon', 'public.sms_publish_report_card_snapshot(uuid,uuid,uuid)', 'EXECUTE') THEN
    RAISE EXCEPTION 'EC-016: anon can execute publish report-card RPC';
  END IF;
  IF NOT has_function_privilege('authenticated', 'public.sms_publish_report_card_snapshot(uuid,uuid,uuid)', 'EXECUTE') THEN
    RAISE EXCEPTION 'EC-016: authenticated lacks EXECUTE on publish RPC';
  END IF;
  SELECT pg_get_functiondef(p.oid) INTO body
    FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
   WHERE n.nspname = 'public'
     AND p.proname = 'sms_publish_report_card_snapshot';
  IF body NOT ILIKE '%grades.validate%'
     OR body NOT ILIKE '%ACTOR_IDENTITY_MISMATCH%'
     OR body NOT ILIKE '%SNAPSHOT_NOT_FOUND_OR_DENIED%' THEN
    RAISE EXCEPTION 'EC-016: publish RPC missing validate/identity/zero-row controls';
  END IF;
END $$;
