-- 20261202230000_lock_fee_types_direct_writes
-- BUG-002 (suite): fee_types n'est pas utilisee en ecriture par apps/web
-- (verifie par search_code). Les ecritures de tarification passent par
-- school_fee_schedules / fee_class_prices (Server Actions finance, gardees).
-- Appliquee a sms-pro-dev le 2026-12-02, verifiee par role_table_grants.
REVOKE INSERT, UPDATE, DELETE ON TABLE public.fee_types FROM authenticated;