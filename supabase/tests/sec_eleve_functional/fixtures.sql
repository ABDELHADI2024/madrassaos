-- psql only. Run inside a transaction on a disposable LOCAL database.
\set ON_ERROR_STOP on
DO $$
BEGIN
 IF current_setting('madrassaos.isolated_test',true) IS DISTINCT FROM 'on'
 OR inet_server_addr() IS NULL OR NOT (inet_server_addr() IN ('127.0.0.1'::inet,'::1'::inet)
      OR inet_server_addr() <<= '172.16.0.0/12'::inet
      OR inet_server_addr() <<= '10.0.0.0/8'::inet
      OR inet_server_addr() <<= '192.168.0.0/16'::inet)
 THEN RAISE EXCEPTION 'Local isolated database required'; END IF;
END $$;
-- Bootstrap identities and reference entities must be synthetic and provisioned
-- through the actual schema. Missing baseline is not replaced by fake tables.
-- Fixture ids must be stable across psql sessions: persist them in the
-- bootstrap registry instead of drawing fresh random ids every session.
INSERT INTO public.sec_bootstrap_ids (key, id)
SELECT k, gen_random_uuid() FROM unnest(ARRAY['published','unpublished','cross_class','cross_school','submission','request']) k
ON CONFLICT (key) DO NOTHING;
CREATE TEMP TABLE sec_fixture (key text PRIMARY KEY, id uuid NOT NULL);
INSERT INTO sec_fixture SELECT key, id FROM public.sec_bootstrap_ids
 WHERE key IN ('school','other_school','year','other_year','class','other_class',
   'subject','other_subject','student','student_user','withdrawn','withdrawn_user',
   'teacher','unassigned','director','finance','parent','other_school_class',
   'other_teacher','published','unpublished','cross_class','cross_school',
   'submission','request');
CREATE FUNCTION pg_temp.f(k text) RETURNS uuid LANGUAGE sql STABLE SECURITY INVOKER AS
 $$ SELECT id FROM pg_temp.sec_fixture WHERE key=k $$;
GRANT SELECT ON sec_fixture TO authenticated, anon;
GRANT SELECT ON public.sec_bootstrap_ids TO authenticated, anon;
-- Verify actual identity and enrollment relationships before testing.
DO $$
BEGIN
 IF (SELECT count(DISTINCT id) FROM sec_fixture WHERE key IN
 ('student_user','withdrawn_user','teacher','unassigned','director','finance','parent','other_teacher')) <> 8
 THEN RAISE EXCEPTION 'Distinct synthetic actors required'; END IF;
 IF pg_temp.f('school')=pg_temp.f('other_school') OR pg_temp.f('class')=pg_temp.f('other_class')
 THEN RAISE EXCEPTION 'Distinct scopes required'; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.students WHERE id=pg_temp.f('student') AND user_id=pg_temp.f('student_user') AND school_id=pg_temp.f('school'))
 OR NOT EXISTS (SELECT 1 FROM public.students WHERE id=pg_temp.f('withdrawn') AND user_id=pg_temp.f('withdrawn_user') AND school_id=pg_temp.f('school'))
 OR NOT EXISTS (SELECT 1 FROM public.enrollments WHERE student_id=pg_temp.f('student') AND school_id=pg_temp.f('school') AND class_id=pg_temp.f('class') AND academic_year_id=pg_temp.f('year') AND status IN ('active','enrolled'))
 OR NOT EXISTS (SELECT 1 FROM public.enrollments WHERE student_id=pg_temp.f('withdrawn') AND school_id=pg_temp.f('school') AND class_id=pg_temp.f('class') AND academic_year_id=pg_temp.f('year') AND status='withdrawn')
 OR NOT EXISTS (SELECT 1 FROM public.academic_years WHERE id=pg_temp.f('other_year') AND school_id=pg_temp.f('other_school'))
 THEN RAISE EXCEPTION 'Invalid synthetic bootstrap'; END IF;
END $$;
-- (fixture ids already persisted above via sec_bootstrap_ids)
INSERT INTO public.homework_assignments(id,school_id,class_id,subject_id,teacher_user_id,title,instructions,due_at,academic_year_id,is_published)
VALUES
(pg_temp.f('published'),pg_temp.f('school'),pg_temp.f('class'),pg_temp.f('subject'),pg_temp.f('teacher'),'Synthetic published','Test',now()+interval '1 day',pg_temp.f('year'),true),
(pg_temp.f('unpublished'),pg_temp.f('school'),pg_temp.f('class'),pg_temp.f('subject'),pg_temp.f('teacher'),'Synthetic draft','Test',now()+interval '1 day',pg_temp.f('year'),false),
(pg_temp.f('cross_class'),pg_temp.f('school'),pg_temp.f('other_class'),pg_temp.f('subject'),pg_temp.f('teacher'),'Synthetic other class','Test',now()+interval '1 day',pg_temp.f('year'),true),
(pg_temp.f('cross_school'),pg_temp.f('other_school'),pg_temp.f('other_school_class'),pg_temp.f('other_subject'),pg_temp.f('other_teacher'),'Synthetic other school','Test',now()+interval '1 day',pg_temp.f('other_year'),true)
ON CONFLICT (id) DO NOTHING;
-- Invoker helpers: no RLS bypass. Only 42501 is an expected denial.
CREATE FUNCTION pg_temp.expect_denied(label text, stmt text, zero_ok boolean DEFAULT false)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
DECLARE n bigint;
BEGIN
 BEGIN
  EXECUTE stmt;
  GET DIAGNOSTICS n = ROW_COUNT;
  IF NOT zero_ok OR n<>0 THEN RAISE EXCEPTION '%: unauthorized operation succeeded (% rows)',label,n; END IF;
 EXCEPTION WHEN insufficient_privilege THEN
  RAISE NOTICE '% PASS: SQLSTATE 42501',label; RETURN;
 END;
 RAISE NOTICE '% PASS: zero affected rows',label;
END $$;
CREATE FUNCTION pg_temp.expect_one(label text, stmt text)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
DECLARE n bigint;
BEGIN
 EXECUTE stmt; GET DIAGNOSTICS n = ROW_COUNT;
 IF n<>1 THEN RAISE EXCEPTION '%: expected one row, got %',label,n; END IF;
 RAISE NOTICE '% PASS: one affected row',label;
END $$;
CREATE FUNCTION pg_temp.actor(k text) RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
BEGIN
 PERFORM set_config('request.jwt.claim.sub',pg_temp.f(k)::text,false);
 PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',pg_temp.f(k),'role','authenticated')::text,false);
 IF auth.uid() IS DISTINCT FROM pg_temp.f(k) THEN RAISE EXCEPTION 'JWT identity mismatch'; END IF;
END $$;
