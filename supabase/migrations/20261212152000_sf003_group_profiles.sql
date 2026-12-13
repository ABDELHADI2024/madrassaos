-- SF003-L05 (additif) : deux profils groupe supplémentaires du référentiel validé
-- (administration, secrétariat) — la contrainte role_code est élargie, jamais réduite.

do $$
declare c_name text;
begin
  select conname into c_name
  from pg_constraint
  where conrelid = 'public.group_memberships'::regclass
    and contype = 'c'
    and pg_get_constraintdef(oid) like '%role_code%';
  if c_name is not null then
    execute format('alter table public.group_memberships drop constraint %I', c_name);
  end if;
end $$;

alter table public.group_memberships
  add constraint group_memberships_role_code_check
  check (role_code in ('group_owner','group_director','group_administration','group_secretary','group_finance','group_pedagogy','group_auditor'));
