create table public.school_org_positions (
 id uuid primary key default gen_random_uuid(), school_id uuid not null references public.schools(id),
 code text not null check (length(trim(code)) between 2 and 50), name text not null check (length(trim(name)) between 2 and 120),
 department text not null check (length(trim(department)) between 1 and 120), description text not null default '',
 parent_id uuid, active boolean not null default true, created_at timestamptz not null default now(),
 unique(school_id,id), unique(school_id,code), foreign key(school_id,parent_id) references public.school_org_positions(school_id,id), check(parent_id is distinct from id)
);
create table public.school_org_assignments (
 id uuid primary key default gen_random_uuid(), school_id uuid not null references public.schools(id),
 position_id uuid not null, employee_id uuid not null references public.hr_employees(id),
 starts_on date not null, ends_on date, created_at timestamptz not null default now(),
 foreign key(school_id,position_id) references public.school_org_positions(school_id,id),
 check(ends_on is null or ends_on >= starts_on), unique(position_id,employee_id,starts_on)
);
create index on public.school_org_assignments(school_id,employee_id);
create function public.ph3_org_validate() returns trigger language plpgsql security invoker set search_path = public as $$
begin
 perform pg_advisory_xact_lock(hashtextextended(new.school_id::text, 3101));
 if tg_table_name = 'school_org_positions' then
   if new.parent_id is not null and exists (
     with recursive ancestors(id,parent_id) as (
       select p.id,p.parent_id from public.school_org_positions p where p.school_id=new.school_id and p.id=new.parent_id
       union
       select p.id,p.parent_id from public.school_org_positions p join ancestors a on p.id=a.parent_id where p.school_id=new.school_id
     ) select 1 from ancestors where id=new.id
   ) then raise exception 'ORG_CYCLE'; end if;
 else
   if not exists(select 1 from public.hr_employees e where e.id=new.employee_id and e.school_id=new.school_id) then raise exception 'ORG_EMPLOYEE_SCOPE'; end if;
   if tg_op = 'INSERT' and not exists(select 1 from public.school_org_positions p where p.id=new.position_id and p.school_id=new.school_id and p.active) then raise exception 'ORG_POSITION_INACTIVE'; end if;
   if exists(select 1 from public.school_org_assignments a where a.school_id=new.school_id and a.position_id=new.position_id and a.employee_id=new.employee_id and a.id<>new.id and daterange(a.starts_on,a.ends_on,'[]') && daterange(new.starts_on,new.ends_on,'[]')) then raise exception 'ORG_ASSIGNMENT_OVERLAP'; end if;
 end if;
 return new;
end $$;
revoke all on function public.ph3_org_validate() from public,anon,authenticated;
create trigger org_position_validate before insert or update on public.school_org_positions for each row execute function public.ph3_org_validate();
create trigger org_assignment_validate before insert or update on public.school_org_assignments for each row execute function public.ph3_org_validate();
alter table public.school_org_positions enable row level security;
alter table public.school_org_assignments enable row level security;
revoke all on public.school_org_positions,public.school_org_assignments from public,anon,authenticated;
grant select,insert on public.school_org_positions,public.school_org_assignments to authenticated;
grant update(name,department,description,parent_id,active) on public.school_org_positions to authenticated;
grant update(ends_on) on public.school_org_assignments to authenticated;
create policy org_read on public.school_org_positions for select to authenticated using (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage') or public.has_permission(school_id,'governance.read')));
create policy org_insert on public.school_org_positions for insert to authenticated with check (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage')));
create policy org_update on public.school_org_positions for update to authenticated using (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage'))) with check (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage')));
create policy org_read on public.school_org_assignments for select to authenticated using (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage') or public.has_permission(school_id,'governance.read')));
create policy org_insert on public.school_org_assignments for insert to authenticated with check (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage')));
create policy org_update on public.school_org_assignments for update to authenticated using (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage'))) with check (auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'hr.manage')));
