-- EC-016: publication must require grades.validate at the database layer.
-- Direct client column UPDATE is fully revoked (20261209140000); this secured
-- RPC is the only path for visa stamping and family publication, refusing
-- actor spoofing and enforcing school isolation via school_id.

CREATE OR REPLACE FUNCTION public.sms_publish_report_card_snapshot(
  p_school_id uuid,
  p_snapshot_id uuid,
  p_actor uuid
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_updated int;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'NOT_AUTHENTICATED' USING ERRCODE = '42501';
  END IF;
  IF p_actor IS NULL OR p_actor IS DISTINCT FROM v_uid THEN
    RAISE EXCEPTION 'ACTOR_IDENTITY_MISMATCH' USING ERRCODE = '42501';
  END IF;
  IF NOT public.has_permission(p_school_id, 'grades.validate')
     AND NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'PERMISSION_DENIED:grades.validate' USING ERRCODE = '42501';
  END IF;

  UPDATE public.report_card_snapshots
     SET visa_signed_by = v_uid,
         visa_signed_at = now(),
         is_published_to_family = true
   WHERE id = p_snapshot_id
     AND school_id = p_school_id;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  IF v_updated = 0 THEN
    RAISE EXCEPTION 'SNAPSHOT_NOT_FOUND_OR_DENIED' USING ERRCODE = 'P0002';
  END IF;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) TO authenticated, service_role;

COMMENT ON FUNCTION public.sms_publish_report_card_snapshot(uuid, uuid, uuid) IS
  'Publish a report-card snapshot to families; requires grades.validate and matching auth.uid().';
