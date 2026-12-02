-- 20261202_bug002_finance_direct_write_lock
-- BUG-002: interdire les ecritures financieres directes par authenticated.
-- Les ecritures passent exclusivement par les RPC securises :
--   sms_create_school_invoice / sms_record_school_payment / sms_open_school_cash_register /
--   sms_close_school_cash_register / v1_create_invoice / v1_record_payment
-- Lecture conservee. TRUNCATE revoked partout (aucun flux applicatif legitime).
-- Appliquee a sms-pro-dev (jnqxiggbzpbrbuydvlwf) le 2026-12-02, version 20261202210303.

REVOKE TRUNCATE ON ALL TABLES IN SCHEMA public FROM authenticated;

REVOKE INSERT, UPDATE, DELETE ON TABLE
  public.school_invoices,
  public.school_payments,
  public.school_cash_registers,
  public.invoices,
  public.payments
FROM authenticated;