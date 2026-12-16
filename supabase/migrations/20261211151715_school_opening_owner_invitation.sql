CREATE OR REPLACE FUNCTION public.saas_manage_owner_invitation(p_action text, p_school_id uuid, p_email text, p_first_name text DEFAULT NULL::text, p_last_name text DEFAULT NULL::text, p_accepted_user_id uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_school RECORD;
  v_sub RECORD;
  v_inv RECORD;
  v_actor UUID;
  v_email TEXT;
  v_owner_role_id UUID;
BEGIN
  v_email := lower(btrim(COALESCE(p_email, '')));
  IF v_email = '' THEN
    RAISE EXCEPTION 'INVALID_EMAIL';
  END IF;

  IF p_action IN ('prepare', 'mark_sent', 'resend', 'revoke') THEN
    IF NOT public.is_platform_admin() THEN
      RAISE EXCEPTION 'FORBIDDEN_PLATFORM_ADMIN_REQUIRED';
    END IF;
  ELSIF p_action = 'accept' THEN
    IF auth.uid() IS NULL OR p_accepted_user_id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'FORBIDDEN_ACCEPT_SELF_ONLY';
    END IF;
    IF NOT EXISTS (SELECT 1 FROM auth.users u WHERE u.id = auth.uid() AND lower(btrim(u.email)) = v_email AND u.email_confirmed_at IS NOT NULL) THEN
      RAISE EXCEPTION 'INVITATION_EMAIL_MISMATCH_OR_UNVERIFIED';
    END IF;
  ELSE
    RAISE EXCEPTION 'UNKNOWN_INVITATION_ACTION';
  END IF;

  SELECT * INTO v_school FROM public.schools WHERE id = p_school_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'SCHOOL_NOT_FOUND';
  END IF;

  IF p_action <> 'revoke' THEN
    IF v_school.status = 'trial' THEN
      SELECT * INTO v_sub FROM public.saas_subscriptions WHERE school_id = p_school_id AND status = 'trial' ORDER BY created_at DESC LIMIT 1;
      IF NOT FOUND OR v_sub.starts_on > CURRENT_DATE OR v_sub.ends_on < CURRENT_DATE THEN
        RAISE EXCEPTION 'TRIAL_EXPIRED_CANNOT_INVITE';
      END IF;
    ELSIF v_school.status <> 'active'
      AND NOT (v_school.status = 'draft' AND v_school.opening_review_required) THEN
      RAISE EXCEPTION 'SCHOOL_MUST_BE_ACTIVE_OR_VALID_TRIAL';
    END IF;
  END IF;

  SELECT * INTO v_inv FROM public.saas_owner_invitations WHERE school_id = p_school_id AND email = v_email FOR UPDATE;
  IF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;
    INSERT INTO public.profiles (id, school_id, role, first_name, last_name, email, full_name)
    VALUES (auth.uid(), p_school_id, 'school_admin', v_inv.first_name, v_inv.last_name, v_email,
            btrim(v_inv.first_name || ' ' || v_inv.last_name))
    ON CONFLICT (id) DO NOTHING;
  END IF;
  v_actor := public._saas_actor_profile_id();

  IF p_action IN ('prepare', 'mark_sent', 'resend') AND v_school.owner_user_id IS NOT NULL THEN
    RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
  END IF;

  IF p_action = 'prepare' THEN
    IF v_inv.id IS NOT NULL AND v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE_CANNOT_REPREPARE';
    END IF;
    IF v_inv.id IS NULL THEN
      INSERT INTO public.saas_owner_invitations (school_id, email, first_name, last_name, status, invited_by, expires_at)
      VALUES (p_school_id, v_email, COALESCE(p_first_name, ''), COALESCE(p_last_name, ''), 'pending', v_actor, NOW() + INTERVAL '7 days')
      RETURNING * INTO v_inv;
    ELSE
      UPDATE public.saas_owner_invitations
         SET first_name = COALESCE(NULLIF(btrim(p_first_name), ''), first_name),
             last_name = COALESCE(NULLIF(btrim(p_last_name), ''), last_name),
             expires_at = NOW() + INTERVAL '7 days'
       WHERE id = v_inv.id
      RETURNING * INTO v_inv;
    END IF;
  ELSIF p_action IN ('mark_sent', 'resend') THEN
    IF v_inv.id IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status IN ('accepted', 'revoked') THEN
      RAISE EXCEPTION 'INVITATION_TERMINAL_STATE';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'sent',
           sent_at = NOW(),
           expires_at = NOW() + INTERVAL '7 days',
           resend_count = CASE WHEN p_action = 'resend' THEN resend_count + 1 ELSE resend_count END
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'revoke' THEN
    IF NOT FOUND THEN
      RAISE EXCEPTION 'INVITATION_NOT_FOUND';
    END IF;
    IF v_inv.status = 'accepted' THEN
      RAISE EXCEPTION 'CANNOT_REVOKE_ACCEPTED_INVITATION';
    END IF;
    UPDATE public.saas_owner_invitations
       SET status = 'revoked', revoked_at = NOW()
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;
  ELSIF p_action = 'accept' THEN
    IF v_inv.id IS NULL OR v_inv.status <> 'sent' OR v_inv.sent_at IS NULL THEN
      RAISE EXCEPTION 'INVITATION_NOT_ACCEPTABLE';
    END IF;
    IF v_inv.expires_at IS NOT NULL AND v_inv.expires_at < NOW() THEN
      UPDATE public.saas_owner_invitations SET status = 'expired' WHERE id = v_inv.id;
      RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', 'expired', 'error', 'INVITATION_EXPIRED');
    END IF;

    IF v_school.owner_user_id IS NOT NULL AND v_school.owner_user_id IS DISTINCT FROM p_accepted_user_id THEN
      RAISE EXCEPTION 'SCHOOL_ALREADY_HAS_OWNER';
    END IF;

    UPDATE public.saas_owner_invitations
       SET status = 'accepted', accepted_at = NOW(), accepted_user_id = p_accepted_user_id
     WHERE id = v_inv.id
    RETURNING * INTO v_inv;

    UPDATE public.schools SET owner_user_id = p_accepted_user_id
     WHERE id = p_school_id AND (owner_user_id IS NULL OR owner_user_id = p_accepted_user_id);
    IF NOT FOUND THEN
      RAISE EXCEPTION 'SCHOOL_OWNER_ALREADY_ASSIGNED';
    END IF;

    SELECT id INTO v_owner_role_id FROM public.school_roles WHERE school_id = p_school_id AND code = 'owner' LIMIT 1;
    IF v_owner_role_id IS NULL THEN
      RAISE EXCEPTION 'OWNER_ROLE_NOT_CONFIGURED';
    END IF;
    INSERT INTO public.memberships (school_id, user_id, role_id, status)
    VALUES (p_school_id, p_accepted_user_id, v_owner_role_id, 'active')
    ON CONFLICT DO NOTHING;
    IF NOT EXISTS (SELECT 1 FROM public.memberships WHERE school_id = p_school_id AND user_id = p_accepted_user_id AND role_id = v_owner_role_id AND status = 'active') THEN
      RAISE EXCEPTION 'OWNER_MEMBERSHIP_NOT_ACTIVE';
    END IF;
  END IF;

  INSERT INTO public.audit_logs (domain, school_id, actor_user_id, action_code, entity_type, entity_id, metadata)
  VALUES (
    'saas', p_school_id, v_actor, 'SAAS_OWNER_INVITATION_' || upper(p_action),
    'saas_owner_invitation', v_inv.id::text,
    jsonb_build_object('status', v_inv.status, 'resend_count', v_inv.resend_count, 'result', 'success')
  );

  RETURN jsonb_build_object('invitation_id', v_inv.id, 'status', v_inv.status, 'resend_count', v_inv.resend_count);
END;
$function$;
