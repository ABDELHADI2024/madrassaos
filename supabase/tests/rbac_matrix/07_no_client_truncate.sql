-- NO-OP test: verify TRUNCATE is revoked from client roles on hr_payroll
-- This test confirms the SEC-A revocation is in effect.

\set ON_ERROR_STOP on
DO $$
BEGIN
  IF current_setting('madrassaos.isolated_test', true) IS DISTINCT FROM 'on' THEN
    RAISE EXCEPTION 'Local isolated database required for TRUNCATE test';
  END IF;
END $$;

-- Verify TRUNCATE is revoked from anon on hr_payroll
DO $$
BEGIN
  PERFORM rbac_expect_no_privilege('anon', 'public.hr_payroll'::regclass, 'TRUNCATE');
END
$$;

-- Verify TRUNCATE is revoked from authenticated on hr_payroll
DO $$
BEGIN
  PERFORM rbac_expect_no_privilege('authenticated', 'public.hr_payroll'::regclass, 'TRUNCATE');
END
$$;

-- Verify TRUNCATE is revoked from anon on all public tables (comprehensive check)
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'hr_payroll','hr_contracts','hr_qualifications','hr_recruitment',
    'logistics_inventory','logistics_movements','logistics_maintenance',
    'logistics_purchases','logistics_activities','logistics_facilities',
    'logistics_infirmary','school_invoices','school_payments',
    'school_cash_registers','integration_webhooks'
  ] LOOP
    PERFORM rbac_expect_no_privilege('anon', t::regclass, 'TRUNCATE');
    PERFORM rbac_expect_no_privilege('authenticated', t::regclass, 'TRUNCATE');
  END LOOP;
  RAISE NOTICE 'TRUNCATE revocation verified for all protected tables';
END
$$;

DO $$
BEGIN
  RAISE NOTICE 'SEC-A: TRUNCATE access revoked from client roles - PASS';
END
$$;
