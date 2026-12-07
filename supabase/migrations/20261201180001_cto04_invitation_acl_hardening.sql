-- CHANTIER 01 — CORRECTIF CTO 04
-- Patch 2/15 : cto04-invitation-acl-hardening.sql
-- Durcit les ACL : REVOKE sur saas_invitation_send_reservations et saas_owner_invitations,
-- GRANT EXECUTE sélectif sur les 3 fonctions d’envoi uniquement à authenticated.

REVOKE ALL ON public.saas_invitation_send_reservations FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.saas_invitation_send_reservations TO authenticated;
REVOKE ALL ON public.saas_owner_invitations FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_release_invitation_send(p_send_key uuid, p_error text) TO authenticated;
REVOKE EXECUTE ON FUNCTION public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean) TO authenticated;
