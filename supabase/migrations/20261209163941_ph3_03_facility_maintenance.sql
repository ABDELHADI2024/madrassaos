create table public.facility_maintenance_requests (
 id uuid primary key default gen_random_uuid(), school_id uuid not null references public.schools(id),
 facility_id uuid not null references public.logistics_facilities(id), description text not null check(length(trim(description)) between 5 and 2000),
 priority text not null check(priority in ('normal','urgent')), status text not null default 'open' check(status in ('open','in_progress','resolved')),
 created_by uuid not null default auth.uid(), created_at timestamptz not null default now(), resolved_at timestamptz
);
create index on public.facility_maintenance_requests(school_id,facility_id,status);
alter table public.facility_maintenance_requests enable row level security;
revoke all on public.facility_maintenance_requests from public,anon,authenticated;
grant select on public.facility_maintenance_requests to authenticated;
grant insert(school_id,facility_id,description,priority) on public.facility_maintenance_requests to authenticated;
grant update(status) on public.facility_maintenance_requests to authenticated;
create policy maintenance_read on public.facility_maintenance_requests for select to authenticated using(auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'logistics.read') or public.has_permission(school_id,'logistics.manage')));
create policy maintenance_insert on public.facility_maintenance_requests for insert to authenticated with check(auth.uid()=created_by and (public.is_platform_admin() or public.has_permission(school_id,'logistics.manage')) and exists(select 1 from public.logistics_facilities f where f.id=facility_id and f.school_id=facility_maintenance_requests.school_id and f.is_active));
create policy maintenance_update on public.facility_maintenance_requests for update to authenticated using(auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'logistics.manage'))) with check(auth.uid() is not null and (public.is_platform_admin() or public.has_permission(school_id,'logistics.manage')));
create function public.ph3_maintenance_transition() returns trigger language plpgsql security invoker set search_path=public as $$
begin
 if old.status=new.status then return new; end if;
 if not ((old.status='open' and new.status='in_progress') or (old.status='in_progress' and new.status='resolved')) then raise exception 'INVALID_MAINTENANCE_TRANSITION'; end if;
 if new.status='resolved' then new.resolved_at=now(); end if;
 return new;
end $$;
revoke all on function public.ph3_maintenance_transition() from public,anon,authenticated;
create trigger maintenance_transition before update on public.facility_maintenance_requests for each row execute function public.ph3_maintenance_transition();
