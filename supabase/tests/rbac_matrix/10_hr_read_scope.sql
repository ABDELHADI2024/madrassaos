-- SEC-H: HR/payroll read scope assertions (disposable Factory only).
-- Payroll and HR records must not be readable by every school member.
\set ON_ERROR_STOP on

DO $$
DECLARE bad text;
BEGIN
  -- 1. The over-permissive lot12 read policies must be gone.
  SELECT string_agg(policyname, ', ') INTO bad
    FROM pg_policies
   WHERE schemaname = 'public'
     AND tablename IN ('hr_payroll','hr_contracts','hr_qualifications','hr_recruitment')
     AND policyname LIKE 'School members can read%';
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-H: member-wide HR read policies remain: %', bad;
  END IF;

  -- 2. The tightened policies must exist.
  SELECT string_agg(t.tbl, ', ') INTO bad
    FROM (VALUES ('hr_payroll'),('hr_contracts'),('hr_qualifications'),('hr_recruitment')) AS t(tbl)
    WHERE NOT EXISTS (
      SELECT 1 FROM pg_policies
       WHERE schemaname = 'public'
         AND tablename = t.tbl
         AND policyname = 'HR management can read ' || t.tbl
         AND cmd = 'SELECT');
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-H: tightened HR read policies missing for: %', bad;
  END IF;

  -- 3. RLS must be enabled on all HR tables.
  SELECT string_agg(c.relname, ', ') INTO bad
    FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
   WHERE n.nspname = 'public'
     AND c.relname IN ('hr_payroll','hr_contracts','hr_qualifications','hr_recruitment')
     AND NOT c.relrowsecurity;
  IF bad IS NOT NULL THEN
    RAISE EXCEPTION 'SEC-H: RLS disabled on: %', bad;
  END IF;
END $$;
