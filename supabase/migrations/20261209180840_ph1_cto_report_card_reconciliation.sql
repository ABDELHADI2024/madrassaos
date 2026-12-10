-- P0 (EC-016 / PED-R9): hardened, atomic report-card snapshot creation.
-- Matches the real DEV schema (term text, general_average, class_rank,
-- payload_hash, visa_signed_by/visa_signed_at, is_published_to_family;
-- versioning by MAX(version), no is_latest column). Replay-safe.

-- 1. Uniqueness of a version per (school, year, student, term): any race that
--    would insert the same version twice fails loudly instead of corrupting
--    the bulletin history.
CREATE UNIQUE INDEX IF NOT EXISTS uq_report_card_snapshots_version
  ON public.report_card_snapshots (school_id, academic_year_id, student_id, term, version);

-- 2. Atomic, concurrency-safe, permission-checked snapshot creation.
--    SECURITY DEFINER so the insert bypasses client table privileges; every
--    authorization is re-validated inside the function.
CREATE OR REPLACE FUNCTION public.sms_generate_report_card_snapshot(
  p_school_id uuid,
  p_academic_year_id uuid,
  p_student_id uuid,
  p_class_id uuid,
  p_term text,
  p_general_average numeric,
  p_class_rank integer,
  p_total_students integer,
  p_payload jsonb,
  p_payload_hash text,
  p_actor uuid
) RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = 'public'
AS $$
DECLARE
  v_actor uuid;
  v_term_digit text;
  v_term text;
  v_next_version integer;
BEGIN
  -- 2.1 Actor identity: the caller must be authenticated and p_actor must be
  --     its own JWT subject (anti-spoofing of the audit signature).
  v_actor := auth.uid();
  IF v_actor IS NULL THEN
    RAISE EXCEPTION 'AUTHENTICATION_REQUIRED' USING ERRCODE = '28000';
  END IF;
  IF p_actor IS NULL OR p_actor <> v_actor THEN
    RAISE EXCEPTION 'ACTOR_IDENTITY_MISMATCH' USING ERRCODE = '42501';
  END IF;

  -- 2.2 Canonical term: accept '1' / 'Trimestre 1' but always store the
  --     canonical 'Trimestre N' form so parallel version series can never
  --     exist for the same period.
  v_term_digit := substring(coalesce(p_term, '') from '[0-9]');
  IF v_term_digit IS NULL OR v_term_digit::int NOT BETWEEN 1 AND 3 THEN
    RAISE EXCEPTION 'INVALID_TERM' USING ERRCODE = '22023';
  END IF;
  v_term := 'Trimestre ' || v_term_digit;

  -- 2.3 Coherence: school, class, academic year and active enrollment must
  --     all line up (cross-school generation is impossible).
  IF NOT EXISTS (
    SELECT 1 FROM public.classes c
     WHERE c.id = p_class_id AND c.school_id = p_school_id
  ) OR NOT EXISTS (
    SELECT 1 FROM public.academic_years ay
     WHERE ay.id = p_academic_year_id AND ay.school_id = p_school_id
  ) OR NOT EXISTS (
    SELECT 1 FROM public.enrollments e
     WHERE e.school_id = p_school_id
       AND e.class_id = p_class_id
       AND e.student_id = p_student_id
       AND e.academic_year_id = p_academic_year_id
       AND e.status = 'enrolled'
  ) THEN
    RAISE EXCEPTION 'REPORT_CARD_CONTEXT_MISMATCH' USING ERRCODE = '42501';
  END IF;

  -- 2.4 Effective business permission: platform admin, school management, or
  --     a teacher authorized for this class who holds the grades.write
  --     permission through an active membership.
  IF NOT (
    public.is_platform_admin()
    OR public.v4_is_management(p_school_id)
    OR (
      public.v4_teacher_can(p_school_id, p_class_id, NULL)
      AND EXISTS (
        SELECT 1
          FROM public.memberships m
          JOIN public.school_roles sr ON sr.id = m.role_id
          JOIN public.role_permissions rp ON rp.role_id = sr.id
         WHERE m.school_id = p_school_id
           AND m.user_id = v_actor
           AND m.status = 'active'
           AND rp.permission_code = 'grades.write'
      )
    )
  ) THEN
    RAISE EXCEPTION 'PERMISSION_DENIED:grades.write' USING ERRCODE = '42501';
  END IF;

  -- 2.5 Serialize concurrent generations per (school, student, year, term).
  PERFORM pg_advisory_xact_lock(
    hashtext('report_card:' || p_school_id::text || ':' || p_academic_year_id::text
             || ':' || p_student_id::text || ':' || v_term)
  );

  SELECT COALESCE(MAX(version), 0) + 1 INTO v_next_version
    FROM public.report_card_snapshots
   WHERE school_id = p_school_id
     AND academic_year_id = p_academic_year_id
     AND student_id = p_student_id
     AND term = v_term;

  -- 2.6 Insert WITHOUT visa stamping: generation is not publication. The visa
  --     is applied later by sms_validate flow / publishReportCard, and the
  --     previous versions are never modified or removed.
  INSERT INTO public.report_card_snapshots (
    school_id, academic_year_id, class_id, student_id, term,
    version, general_average, class_rank, total_students,
    payload, payload_hash, visa_signed_by, visa_signed_at,
    is_published_to_family
  ) VALUES (
    p_school_id, p_academic_year_id, p_class_id, p_student_id, v_term,
    v_next_version, p_general_average, p_class_rank, p_total_students,
    p_payload, p_payload_hash, NULL, NULL, false
  );

  RETURN v_next_version;
END;
$$;

-- 3. Privileges: the RPC is callable by authenticated users only.
REVOKE EXECUTE ON FUNCTION public.sms_generate_report_card_snapshot(uuid, uuid, uuid, uuid, text, numeric, integer, integer, jsonb, text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sms_generate_report_card_snapshot(uuid, uuid, uuid, uuid, text, numeric, integer, integer, jsonb, text, uuid) TO authenticated;

-- P0 (EC-016): report_card_snapshots client privilege hardening.
-- The permissive v3_report_cards_write FOR ALL policy allowed client-side
-- UPDATE and DELETE of arbitrary columns (including payload and history).
-- Generation goes exclusively through sms_generate_report_card_snapshot
-- (SECURITY DEFINER); clients may only stamp the visa and publish.

-- 1. No direct client INSERT / UPDATE / DELETE on the history.
REVOKE INSERT, UPDATE, DELETE ON TABLE public.report_card_snapshots FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON TABLE public.report_card_snapshots FROM anon, PUBLIC;

-- 2. No direct client column UPDATE: visa stamping and publication to family
--    go exclusively through the secured RPC sms_publish_report_card_snapshot
--    (identity check + grades.validate), see
--    20261209150000_p0_report_card_publish_rpc.sql. The payload, versions and
--    averages are immutable from the client either way.
REVOKE UPDATE ON TABLE public.report_card_snapshots FROM authenticated;
REVOKE UPDATE ON TABLE public.report_card_snapshots FROM anon, PUBLIC;

-- 3. Explicit deny for client deletes (the permissive ALL policy would
--    otherwise still allow them via RLS if privileges were re-granted).
DROP POLICY IF EXISTS v3_report_cards_delete ON public.report_card_snapshots;

-- 3b. Reconcile: drop the updated policy (replaces v3_report_cards_write from P0 hardening)
--     before recreating it so factory replay does not fail with "already exists".
DROP POLICY IF EXISTS v3_report_cards_update ON public.report_card_snapshots;

-- 3c. Create the restrictive delete policy (replaces the former v3_report_cards_delete)
CREATE POLICY v3_report_cards_delete
  ON public.report_card_snapshots
  AS RESTRICTIVE FOR DELETE
  TO authenticated
  USING (false);

-- 4. Row scope for updates stays management-only (replaces the FOR ALL
--    policy's write side; SELECT keeps the existing v3_report_cards_read).
-- Replay-safe: 20261209140000 already created v3_report_cards_update with the
-- exact same definition, so drop before re-creating (state-equivalent).
DROP POLICY IF EXISTS v3_report_cards_write ON public.report_card_snapshots;
DROP POLICY IF EXISTS v3_report_cards_update ON public.report_card_snapshots;
CREATE POLICY v3_report_cards_update
  ON public.report_card_snapshots
  AS PERMISSIVE FOR UPDATE
  TO authenticated
  USING (
    is_platform_admin()
    OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])
  )
  WITH CHECK (
    is_platform_admin()
    OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])
  );

-- EC-016: publication must require grades.validate at the database layer.
-- Direct client column UPDATE is fully revoked (20261209140000); this secured
-- RPC is the only path for visa stamping and family publication, refusing
-- actor spoofing and enforcing school isolation via school_id.

CREATE OR REPLACE FUNCTION public.sms_publish_report_card_snapshot(
  p_school_id uuid,
  p_snapshot_id uuid,
  p_actor uuid
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_updated int;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED' USING ERRCODE = '42501';
  END IF;
  IF p_actor IS NULL OR p_actor IS DISTINCT FROM v_uid THEN
    RAISE EXCEPTION 'ACTOR_IDENTITY_MISMATCH' USING ERRCODE = '42501';
  END IF;
  IF NOT public.has_permission(p_school_id, 'grades.validate')
     AND NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'PERMISSION_DENIED:grades.validate' USING ERRCODE = '42501';
  END IF;

  UPDATE public.report_card_snapshots
     SET visa_signed_by = v_uid,
         visa_signed_at = now(),
         is_published_to_family = true
   WHERE id = p_snapshot_id
     AND school_id = p_school_id;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated = 0 THEN
    RAISE EXCEPTION 'SNAPSHOT_NOT_FOUND_OR_DENIED' USING ERRCODE = 'P0002';
  END IF;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) TO authenticated, service_role;

COMMENT ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) IS
  'Publish a report-card snapshot to families; requires grades.validate and matching auth.uid().';


DO $$ DECLARE cols text; BEGIN SELECT string_agg(quote_ident(column_name),',') INTO cols FROM information_schema.columns WHERE table_schema='public' AND table_name='report_card_snapshots'; EXECUTE 'REVOKE INSERT ('||cols||'), UPDATE ('||cols||') ON public.report_card_snapshots FROM PUBLIC, anon, authenticated'; END $$;