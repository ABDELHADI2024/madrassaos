\set ON_ERROR_STOP on
-- Functional cross-school denials require synthetic JWT identities and fixtures.
-- This file only validates the isolation harness is armed and core helpers exist.
-- Full actor-driven scenarios share fixtures with sec_eleve_functional when bootstrap is available.

DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION 'Isolated test opt-in required';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_proc p
    JOIN pg_namespace n ON n.oid = p.pronamespace
    WHERE n.nspname = 'public' AND p.proname IN ('has_school_membership', 'has_school_role')
  ) THEN
    RAISE EXCEPTION 'Core RBAC helper functions missing';
  END IF;

  RAISE NOTICE 'RBAC cross-school harness ready (actor scenarios require fixtures)';
END $$;
