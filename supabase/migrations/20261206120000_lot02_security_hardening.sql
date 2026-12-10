-- LOT-02 SEC-REF-06 / SEC-REF-15
-- Reconcile ACLs on EVERY signature of sms_create_school_invoice actually
-- present in the database (DEV exposes a 7-parameter signature with label; the
-- historical 6-parameter form may or may not coexist). Fail loudly when the
-- function is absent: replay must not silently skip a security control.
DO $$
DECLARE
  v_statements text;
  v_count integer;
BEGIN
  SELECT string_agg(
    format(
      'REVOKE EXECUTE ON FUNCTION public.sms_create_school_invoice(%s) FROM anon, PUBLIC; GRANT EXECUTE ON FUNCTION public.sms_create_school_invoice(%s) TO authenticated;',
      pg_get_function_identity_arguments(p.oid),
      pg_get_function_identity_arguments(p.oid)
    ),
    E'
'
  ), count(*)
  INTO v_statements, v_count
  FROM pg_proc p
  JOIN pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public' AND p.proname = 'sms_create_school_invoice';

  IF v_count = 0 OR v_statements IS NULL THEN
    RAISE EXCEPTION 'sms_create_school_invoice not found in schema public: cannot reconcile EXECUTE privileges';
  END IF;

  EXECUTE v_statements;
END $$;

CREATE OR REPLACE FUNCTION public.v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid DEFAULT NULL)
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
  SELECT public.is_platform_admin()
    OR public.v4_is_management(p_school)
    OR (
      public.v4_has_role(p_school, ARRAY['teacher']) AND p_class IS NOT NULL AND (
        EXISTS (
          SELECT 1 FROM public.memberships m JOIN public.school_roles sr ON sr.id = m.role_id
           WHERE m.school_id = p_school AND m.user_id = auth.uid() AND m.status = 'active'
             AND sr.code = 'teacher' AND p_class = ANY (m.assigned_class_ids)
             AND (p_subject IS NULL OR p_subject = ANY (m.assigned_subject_ids))
        )
        OR EXISTS (
          SELECT 1 FROM public.class_subject_coefficients c
           WHERE c.school_id = p_school AND c.class_id = p_class AND c.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR c.subject_id = p_subject)
        )
        OR EXISTS (
          SELECT 1 FROM public.timetable_slots t
           WHERE t.school_id = p_school AND t.class_id = p_class AND t.teacher_user_id = auth.uid()
             AND (p_subject IS NULL OR t.subject_id = p_subject)
        )
        OR (p_subject IS NULL AND EXISTS (
          SELECT 1 FROM public.classes k WHERE k.id = p_class AND k.homeroom_teacher_id = auth.uid()
        ))
      )
    );
$$;
