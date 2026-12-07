-- Targeted hardening: preserve authenticated grants and public commercial reads.
do $$
declare f regprocedure;
begin
  foreach f in array array[
    'public.is_platform_admin()'::regprocedure,
    'public.is_aal2_verified()'::regprocedure,
    'public.is_parent_of_student(uuid)'::regprocedure,
    'public.is_school_owner(uuid)'::regprocedure,
    'public.is_student_self(uuid)'::regprocedure,
    'public.tg_seed_default_school_roles()'::regprocedure
  ] loop
    execute format('revoke execute on function %s from public, anon', f);
    if has_function_privilege('anon', f::oid, 'EXECUTE') then
      raise exception 'Anonymous execution remains: %', f;
    end if;
    if not has_function_privilege('authenticated', f::oid, 'EXECUTE') then
      raise exception 'Existing authenticated access missing: %', f;
    end if;
  end loop;
  if not has_function_privilege('anon','public.v3_branding_public(text)','EXECUTE')
     or not has_function_privilege('anon','public.v3_submit_saas_prospect(text,text,text,text,text,text)','EXECUTE') then
    raise exception 'Public commercial RPC access missing';
  end if;
end $$;
