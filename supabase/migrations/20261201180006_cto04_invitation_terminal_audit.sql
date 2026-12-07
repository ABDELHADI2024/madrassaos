-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 7/15 : invitation-terminal-state-audit.sql
-- États terminaux des invitations + audit avec _saas_actor_profile_id().

CREATE OR REPLACE FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean DEFAULT false)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_res RECORD;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN
    RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  UPDATE public.saas_invitation_send_reservations
  SET status = 'sent',
      completed_at = NOW()
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  UPDATE public.saas_owner_invitations
  SET status = 'sent',
      sent_at = NOW(),
      expires_at = NOW() + INTERVAL '7 days',
      resend_count = resend_count + CASE WHEN p_is_resend THEN 1 ELSE 0 END
  WHERE school_id = v_res.school_id AND email = v_res.email
    AND ((NOT p_is_resend AND status = 'pending') OR (p_is_resend AND status IN ('sent','expired')));
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_STATE_CHANGED';
  END IF;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_COMPLETED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'is_resend', p_is_resend, 'result', 'success')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'sent');
END;
$function$
;
CREATE OR REPLACE FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_res RECORD;
BEGIN
  IF auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false) THEN
    RAISE EXCEPTION 'ACCESS_DENIED' USING ERRCODE = '42501';
  END IF;
  SELECT * INTO v_res FROM public.saas_invitation_send_reservations
  WHERE send_key = p_send_key FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_FOUND';
  END IF;
  IF v_res.status <> 'reserved' THEN
    RAISE EXCEPTION 'INVITATION_SEND_NOT_RESERVED';
  END IF;

  UPDATE public.saas_invitation_send_reservations
  SET status = 'failed',
      completed_at = NOW(),
      error_message = COALESCE(p_error, 'INVITATION_EMAIL_FAILED')
  WHERE send_key = p_send_key
  RETURNING * INTO v_res;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, public._saas_actor_profile_id(), 'SAAS_OWNER_INVITATION_SEND_RELEASED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'error', p_error, 'result', 'failure')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'failed');
END;
$function$
;
