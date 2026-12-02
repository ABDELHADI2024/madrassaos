-- CHANTIER 01 — CORRECTIF CTO 04
-- Réservation idempotente et sérialisée des envois d’invitations propriétaire.
-- Ne pas appliquer sur une base distante sans autorisation CTO et instance isolée.

CREATE TABLE IF NOT EXISTS public.saas_invitation_send_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE RESTRICT,
  email TEXT NOT NULL,
  send_key UUID NOT NULL DEFAULT gen_random_uuid(),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved','sent','failed')),
  reserved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  error_message TEXT,
  UNIQUE (school_id, email)
);

ALTER TABLE public.saas_invitation_send_reservations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS saas_invitation_send_reservations_select ON public.saas_invitation_send_reservations;
DROP POLICY IF EXISTS saas_invitation_send_reservations_insert ON public.saas_invitation_send_reservations;
DROP POLICY IF EXISTS saas_invitation_send_reservations_update ON public.saas_invitation_send_reservations;

CREATE POLICY saas_invitation_send_reservations_select
  FOR SELECT TO authenticated
  USING (public.is_platform_admin());
CREATE POLICY saas_invitation_send_reservations_insert
  FOR INSERT TO authenticated
  WITH CHECK (public.is_platform_admin());
CREATE POLICY saas_invitation_send_reservations_update
  FOR UPDATE TO authenticated
  USING (public.is_platform_admin())
  WITH CHECK (public.is_platform_admin());

CREATE OR REPLACE FUNCTION public.saas_reserve_invitation_send(
  p_school_id UUID,
  p_email TEXT,
  p_is_resend BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_school RECORD;
  v_inv RECORD;
  v_res RECORD;
  v_email TEXT;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
  END IF;
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;
  IF v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;
  IF v_school.status NOT IN ('active', 'trial') THEN
    RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations
  WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'INVITATION_NOT_FOUND';
  END IF;
  IF v_inv.status IN ('accepted', 'revoked') THEN
    RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
  END IF;
  IF NOT p_is_resend AND v_inv.status <> 'pending' THEN
    RAISE EXCEPTION 'INVITATION_ALREADY_SENT';
  END IF;
  IF p_is_resend AND v_inv.status NOT IN ('sent', 'expired') THEN
    RAISE EXCEPTION 'INVITATION_NOT_RESENDABLE';
  END IF;

  PERFORM pg_advisory_xact_lock(hashtext('sms:invitation-send:' || p_school_id::text || ':' || v_email));

  INSERT INTO public.saas_invitation_send_reservations (school_id, email, status)
  VALUES (p_school_id, v_email, 'reserved')
  ON CONFLICT (school_id, email) DO UPDATE
  SET send_key = gen_random_uuid(),
      status = 'reserved',
      reserved_at = NOW(),
      completed_at = NULL,
      error_message = NULL
  WHERE public.saas_invitation_send_reservations.status <> 'reserved'
     OR public.saas_invitation_send_reservations.reserved_at < NOW() - INTERVAL '10 minutes'
  RETURNING * INTO v_res;

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'send_key', NULL,
      'status', 'busy',
      'reason', 'INVITATION_SEND_IN_PROGRESS'
    );
  END IF;

  RETURN jsonb_build_object('send_key', v_res.send_key, 'status', 'reserved');
END;
$$;

CREATE OR REPLACE FUNCTION public.saas_complete_invitation_send(
  p_send_key UUID,
  p_is_resend BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_res RECORD;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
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
  WHERE school_id = v_res.school_id AND email = v_res.email;

  INSERT INTO public.audit_logs (
    domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata
  )
  VALUES (
    'saas', v_res.school_id, NULL, 'SAAS_OWNER_INVITATION_SEND_COMPLETED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'is_resend', p_is_resend, 'result', 'success')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'sent');
END;
$$;

CREATE OR REPLACE FUNCTION public.saas_release_invitation_send(
  p_send_key UUID,
  p_error TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_res RECORD;
BEGIN
  IF NOT public.is_platform_admin() THEN
    RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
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
    'saas', v_res.school_id, NULL, 'SAAS_OWNER_INVITATION_SEND_RELEASED',
    'saas_invitation_send_reservation', v_res.id::text,
    jsonb_build_object('send_key', p_send_key, 'error', p_error, 'result', 'failure')
  );

  RETURN jsonb_build_object('send_key', p_send_key, 'status', 'failed');
END;
$$;

GRANT EXECUTE ON FUNCTION public.saas_reserve_invitation_send(UUID, TEXT, BOOLEAN) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_complete_invitation_send(UUID, BOOLEAN) TO authenticated;
GRANT EXECUTE ON FUNCTION public.saas_release_invitation_send(UUID, TEXT) TO authenticated;
