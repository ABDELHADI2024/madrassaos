begin;
do $$
declare t text;
begin
 foreach t in array array['school_org_positions','school_org_assignments'] loop
  if not exists(select 1 from pg_class where oid=to_regclass('public.'||t) and relrowsecurity) then raise exception 'Missing RLS: %',t; end if;
  if has_table_privilege('anon','public.'||t,'SELECT,INSERT,UPDATE,DELETE,TRUNCATE') then raise exception 'Anonymous privilege: %',t; end if;
  if has_table_privilege('authenticated','public.'||t,'DELETE,TRUNCATE') then raise exception 'Destructive privilege: %',t; end if;
  if (select count(*) from pg_policy where polrelid=to_regclass('public.'||t))<>3 then raise exception 'Unexpected policies: %',t; end if;
  if not exists(select 1 from pg_trigger where tgrelid=to_regclass('public.'||t) and not tgisinternal and tgfoid='public.ph3_org_validate()'::regprocedure and tgenabled='O') then raise exception 'Missing validation trigger: %',t; end if;
 end loop;
end $$;
rollback;
