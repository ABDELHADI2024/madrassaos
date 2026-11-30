-- Remote migration 20261021123920 (v1_remove_anonymous_security_definer_function_access)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


do $$
declare p record;
begin
 for p in
  select oid,proname,pg_get_function_identity_arguments(oid) as args
  from pg_proc where pronamespace='public'::regnamespace and prosecdef
    and proname in ('get_user_school_id','is_school_admin','is_school_manager','is_school_member',
      'is_school_staff','is_staff_member','is_staff_or_admin','is_super_admin')
 loop
   execute format('revoke execute on function public.%I(%s) from public,anon',p.proname,p.args);
   execute format('grant execute on function public.%I(%s) to authenticated',p.proname,p.args);
 end loop;
end $$;
