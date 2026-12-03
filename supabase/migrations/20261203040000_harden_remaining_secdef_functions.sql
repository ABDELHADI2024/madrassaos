-- P1: Harden remaining SECURITY DEFINER functions (search_path + ACL)

-- 1. Set search_path = '' on all 28 SECURITY DEFINER functions that had search_path=public
alter function public._saas_actor_profile_id() set search_path = '';
alter function public.debug_rls_context() set search_path = '';
alter function public.get_user_school_id() set search_path = '';
alter function public.has_school_membership(uuid) set search_path = '';
alter function public.has_school_role(uuid, text[]) set search_path = '';
alter function public.is_aal2_verified() set search_path = '';
alter function public.is_parent_of_student(uuid) set search_path = '';
alter function public.is_platform_admin() set search_path = '';
alter function public.is_school_admin(uuid) set search_path = '';
alter function public.is_school_manager(uuid) set search_path = '';
alter function public.is_school_member(uuid) set search_path = '';
alter function public.is_school_owner(uuid) set search_path = '';
alter function public.is_school_staff(uuid) set search_path = '';
alter function public.is_staff_member() set search_path = '';
alter function public.is_staff_or_admin() set search_path = '';
alter function public.is_student_self(uuid) set search_path = '';
alter function public.is_super_admin() set search_path = '';
alter function public.record_payment(uuid, uuid, numeric, text, date, text, text, uuid) set search_path = '';
alter function public.saas_complete_invitation_send(uuid, boolean) set search_path = '';
alter function public.saas_convert_prospect_to_school(uuid, text, text, text, uuid) set search_path = '';
alter function public.saas_create_subscription_with_invoice(uuid, uuid, date, date, uuid, character) set search_path = '';
alter function public.saas_manage_owner_invitation(text, uuid, text, text, text, uuid) set search_path = '';
alter function public.saas_record_payment(uuid, integer, character, public.payment_method, text, text) set search_path = '';
alter function public.saas_release_invitation_send(uuid, text) set search_path = '';
alter function public.saas_reserve_invitation_send(uuid, text, boolean) set search_path = '';
alter function public.saas_transition_school_status(uuid, public.school_status, text) set search_path = '';
alter function public.tg_guard_school_activation() set search_path = '';
alter function public.v3_submit_saas_prospect(text, text, text, text, text, text) set search_path = '';

-- 2. Revoke PUBLIC/anon execute on internal functions, grant to authenticated/service_role
do $$
declare
  f record;
begin
  for f in
    select p.oid::regprocedure as sig, p.proname
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prosecdef
      and p.proname in (
        '_saas_actor_profile_id','debug_rls_context','get_user_school_id',
        'has_school_membership','has_school_role','is_aal2_verified',
        'is_parent_of_student','is_platform_admin','is_school_admin',
        'is_school_manager','is_school_member','is_school_owner','is_school_staff',
        'is_staff_member','is_staff_or_admin','is_student_self','is_super_admin',
        'record_payment','saas_complete_invitation_send','saas_convert_prospect_to_school',
        'saas_create_subscription_with_invoice','saas_manage_owner_invitation',
        'saas_record_payment','saas_release_invitation_send','saas_reserve_invitation_send',
        'saas_transition_school_status','tg_guard_school_activation'
      )
  loop
    execute format('revoke execute on function %s from public, anon', f.sig);
    execute format('grant execute on function %s to authenticated, service_role', f.sig);
  end loop;
end
$$;