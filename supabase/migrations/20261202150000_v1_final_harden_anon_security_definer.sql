-- Finalisation V1: harden anonymous access to SECURITY DEFINER functions and direct tables.
-- Idempotent: safe to replay; only public allowlisted RPCs remain callable by anon.
revoke create on schema public from public, anon, authenticated;
revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;
revoke all on all functions in schema public from anon;

grant execute on function public.v3_branding_public(text) to anon;
grant execute on function public.v3_submit_saas_prospect(text, text, text, text, text, text) to anon;

do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as fn
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prosecdef
  loop
    if f.fn::text not in (
      'public.v3_branding_public(text)',
      'public.v3_submit_saas_prospect(text, text, text, text, text, text)'
    ) then
      execute format('revoke execute on function %s from anon', f.fn);
    end if;
  end loop;
end $$;

do $$
declare t record;
begin
  if exists (select 1 from pg_namespace where nspname = 'saas') then
    for t in select schemaname, tablename from pg_tables where schemaname = 'saas' loop
      execute format('revoke insert, update, delete, truncate on %I.%I from anon, authenticated, public', t.schemaname, t.tablename);
    end loop;
  end if;
end $$;
