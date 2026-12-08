-- ============================================================================
-- 06_teacher_assignment_rpc.sql — LOT G : v1_assign_teacher
-- ============================================================================
-- v1_assign_teacher est définie dans 20261021150605 (v1, extraite verbatim)
-- et migrée vers le moteur v4 dans 20261202221309 (Tour 14).
-- Vérifie : fonction existante, exécutable par authenticated, refusée à anon.
-- ============================================================================

\set ON_ERROR_STOP on

DO $$
DECLARE fn record; has_execute boolean;
BEGIN
  SELECT p.proname, p.oid::regprocedure::text AS sig, p.prosecdef
    INTO fn
  FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
  WHERE n.nspname = 'public' AND p.proname = 'v1_assign_teacher'
  LIMIT 1;
  IF fn.proname IS NULL THEN
    RAISE EXCEPTION 'FAIL: v1_assign_teacher absente du schéma';
  END IF;
  RAISE NOTICE 'PASS v1_assign_teacher présente: %', fn.sig;

  SELECT has_function_privilege('authenticated', fn.sig, 'EXECUTE') INTO has_execute;
  IF NOT has_execute THEN
    RAISE EXCEPTION 'FAIL: authenticated ne peut pas exécuter v1_assign_teacher';
  END IF;
  RAISE NOTICE 'PASS authenticated peut exécuter v1_assign_teacher';

  IF has_function_privilege('anon', fn.sig, 'EXECUTE') THEN
    RAISE EXCEPTION 'FAIL: anon peut exécuter v1_assign_teacher';
  END IF;
  RAISE NOTICE 'PASS anon ne peut pas exécuter v1_assign_teacher';
END $$;
