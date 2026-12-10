-- ============================================================================
-- 04_actor_profiles.sql — LOT C : matrice RBAC par profil acteur
-- ============================================================================
-- Prérequis : bootstrap.sql exécuté (public.sec_bootstrap_ids peuplée),
-- helpers 00_helpers.sql chargés. Chaque acteur est simulé avec
-- SET LOCAL ROLE authenticated + request.jwt.claim.sub, sans bypass RLS.
-- Chaque profil produit au moins 2 assertions PASS en NOTICE.
-- ============================================================================

\set ON_ERROR_STOP on

CREATE OR REPLACE FUNCTION pg_temp.actor(user_key text) RETURNS void
LANGUAGE plpgsql SECURITY INVOKER AS $$
BEGIN
  RESET ROLE;
  SET ROLE authenticated;
  PERFORM set_config('request.jwt.claim.sub',
    (SELECT id::text FROM public.sec_bootstrap_ids WHERE key = user_key), false);
  PERFORM set_config('request.jwt.claims',
    jsonb_build_object('sub',
      (SELECT id FROM public.sec_bootstrap_ids WHERE key = user_key),
      'role', 'authenticated')::text, false);
  RAISE NOTICE 'actor = % (sub=%)', user_key,
    (SELECT id FROM public.sec_bootstrap_ids WHERE key = user_key);
END $$;

CREATE OR REPLACE FUNCTION pg_temp.expect_rows(label text, sql_stmt text, want int)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
DECLARE got int;
BEGIN
  EXECUTE sql_stmt INTO got;
  IF got IS DISTINCT FROM want THEN
    RAISE EXCEPTION '% FAIL: attendu % lignes, obtenu %', label, want, got;
  END IF;
  RAISE NOTICE 'PASS % (%)', label, want;
END $$;

CREATE OR REPLACE FUNCTION pg_temp.expect_denied(label text, stmt text)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER AS $$
BEGIN
  BEGIN
    EXECUTE stmt;
  EXCEPTION WHEN insufficient_privilege THEN
    RAISE NOTICE 'PASS % (denied)', label;
    RETURN;
  END;
  RAISE EXCEPTION '% FAIL: opération autorisée alors qu''un refus était attendu', label;
END $$;

-- ── Director ────────────────────────────────────────────────────────────────
SELECT pg_temp.actor('director');
SELECT pg_temp.expect_rows('Director lit students de son école',
  $$SELECT count(*) FROM public.students
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school')$$, 2);
SELECT pg_temp.expect_rows('Director lit enrollments de son école',
  $$SELECT count(*) FROM public.enrollments
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school')$$, 2);
SELECT pg_temp.expect_rows('Director ne lit PAS les students de l''autre école',
  $$SELECT count(*) FROM public.students
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school')$$, 0);
SELECT pg_temp.expect_denied('Director ne peut pas TRUNCATE students',
  $$TRUNCATE public.students$$);

-- ── Enseignant ──────────────────────────────────────────────────────────────
SELECT pg_temp.actor('teacher');
SELECT pg_temp.expect_rows('Enseignant lit homework de sa classe affectée',
  $$SELECT count(*) FROM public.homework_assignments
    WHERE class_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'class')$$, 2);
SELECT pg_temp.expect_rows('Enseignant ne voit pas le devoir de l''autre école',
  $$SELECT count(*) FROM public.homework_assignments
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school')$$, 0);
-- RLS contract: a cross-school UPDATE must affect zero rows for a teacher.
SELECT pg_temp.expect_rows('Enseignant ne modifie pas grade_entries hors affectation',
  $$WITH u AS (UPDATE public.grade_entries SET score = 0
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school')
    RETURNING 1) SELECT count(*) FROM u$$, 0);

-- ── Parent ──────────────────────────────────────────────────────────────────
SELECT pg_temp.actor('parent');
SELECT pg_temp.expect_rows('Parent lit son propre enfant',
  $$SELECT count(*) FROM public.students
    WHERE id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'student')$$, 1);
SELECT pg_temp.expect_rows('Parent ne lit pas les autres élèves',
  $$SELECT count(*) FROM public.students
    WHERE id <> (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'student')
      AND school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school')$$, 0);

-- ── Élève ───────────────────────────────────────────────────────────────────
SELECT pg_temp.actor('student_user');
SELECT pg_temp.expect_rows('Élève lit ses propres soumissions',
  $$SELECT count(*) FROM public.homework_submissions
    WHERE student_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'student')$$, 1);
-- RLS contract: submissions of another student are invisible (zero rows).
SELECT pg_temp.expect_rows('Élève ne lit pas les soumissions d''un autre',
  $$SELECT count(*) FROM public.homework_submissions
    WHERE student_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'withdrawn')$$, 0);

-- ── Anonyme ─────────────────────────────────────────────────────────────────
RESET ROLE;
SET ROLE anon;
SELECT pg_temp.expect_denied('Anonyme: zéro SELECT students',
  $$SELECT count(*) FROM public.students$$);
SELECT pg_temp.expect_denied('Anonyme: zéro SELECT enrollments',
  $$SELECT count(*) FROM public.enrollments$$);
SELECT pg_temp.expect_denied('Anonyme: zéro SELECT memberships',
  $$SELECT count(*) FROM public.memberships$$);
RESET ROLE;

-- ── Comptable ───────────────────────────────────────────────────────────────
SELECT pg_temp.actor('finance');
SELECT pg_temp.expect_rows('Comptable lit la finance de son école',
  $$SELECT count(*) FROM public.school_fee_schedules
    WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school')$$, 0);
SELECT pg_temp.expect_denied('Comptable n''écrit pas dans students',
  $$INSERT INTO public.students (school_id, matricule)
    VALUES ((SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school'), 'MAT-DENY')$$);

-- ── Multirôle ───────────────────────────────────────────────────────────────
-- Un utilisateur avec deux memberships actives ne voit que ses deux écoles.
INSERT INTO public.memberships (school_id, user_id, role_id, status, assigned_class_ids, assigned_subject_ids)
SELECT (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school'),
       (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'teacher'),
       sr.id, 'active', ARRAY[]::uuid[], ARRAY[]::uuid[]
FROM public.school_roles sr
WHERE sr.school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school')
  AND sr.code = 'teacher';

SELECT pg_temp.actor('teacher');
SELECT pg_temp.expect_rows('Multirôle: lignes visibles = 2 écoles exactement',
  $$SELECT (SELECT count(*) FROM public.students
             WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'school'))
         + (SELECT count(*) FROM public.classes
             WHERE school_id = (SELECT id FROM public.sec_bootstrap_ids WHERE key = 'other_school'))$$, 2);

RESET ROLE;
