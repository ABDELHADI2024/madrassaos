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
CREATE POLICY v3_report_cards_delete
  ON public.report_card_snapshots
  AS RESTRICTIVE FOR DELETE
  TO authenticated
  USING (false);

-- 4. Row scope for updates stays management-only (replaces the FOR ALL
--    policy's write side; SELECT keeps the existing v3_report_cards_read).
DROP POLICY IF EXISTS v3_report_cards_write ON public.report_card_snapshots;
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
