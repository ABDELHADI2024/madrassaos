do $$
declare f regprocedure:='public.ph3_massar_import(uuid,uuid,jsonb,boolean)'::regprocedure;
begin
 if has_function_privilege('anon',f,'EXECUTE') or not has_function_privilege('authenticated',f,'EXECUTE') or (select prosecdef from pg_proc where oid=f) then raise exception 'Invalid Massar RPC ACL'; end if;
end $$;
