REVOKE ALL ON public.saas_invitation_send_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.saas_invitation_send_reservations TO authenticated;
REVOKE ALL ON public.saas_owner_invitations FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean) TO authenticated;