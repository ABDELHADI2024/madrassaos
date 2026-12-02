-- SMS-FINAL-01 corrected hardening. Supersedes 20261202150000_v1_final_harden_anon_security_definer.sql; do not apply that file.
-- Fixes: inherited PUBLIC EXECUTE, search_path-stable function identity, no broad anon table revocation that would break public commercial reads.
revoke create on schema public from public;
grant usage on schema public to anon, authenticated;

revoke execute on all functions in schema public from public;
grant execute on all functions in schema public to authenticated;

-- Public allowlist only: branding and prospect submission.
grant execute on function public.v3_branding_public(text) to anon;
grant execute on function public.v3_submit_saas_prospect(text, text, text, text, text, text) to anon;

do $$
declare f record;
begin
  for f in
    select p.proname || '(' || pg_get_function_identity_arguments(p.oid) || ')' as sig
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prosecdef
  loop
    if f.sig not in (
      'v3_branding_public(text)',
      'v3_submit_saas_prospect(text, text, text, text, text, text)'
    ) then
      execute format('revoke execute on function public.%I(%s) from anon', p.proname, pg_get_function_identity_arguments(p.oid));
    end if;
  end loop;
end $$;

do $$
declare t text;
begin
  foreach t in array array['profiles','memberships','school_memberships','school_roles','schools','admissions','students','enrollments','attendance_records','attendance_justifications','school_invoices','school_payments','school_cash_registers','school_expenses','notifications_log','tasks']
  loop
    if to_regclass(format('public.%I', t)) is not null then
      execute format('revoke all on public.%I from anon', t);
    end if;
  end loop;
end $$;
