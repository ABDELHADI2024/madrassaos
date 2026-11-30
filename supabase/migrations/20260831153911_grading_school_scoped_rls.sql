-- Remote migration 20260831153911 (grading_school_scoped_rls)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.

drop policy if exists "Allow all on evaluations" on public.evaluations;
drop policy if exists "Allow all on grades" on public.grades;

create policy "School members read evaluations"
on public.evaluations for select
to authenticated
using (
  is_super_admin()
  or exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members insert evaluations"
on public.evaluations for insert
to authenticated
with check (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members update evaluations"
on public.evaluations for update
to authenticated
using (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

create policy "School members delete evaluations"
on public.evaluations for delete
to authenticated
using (
  exists (
    select 1 from public.user_profiles up
    where up.user_id = auth.uid() and up.school_id = evaluations.school_id
  )
);

-- grades: scoped through their evaluation's school_id
create policy "School members read grades"
on public.grades for select
to authenticated
using (
  is_super_admin()
  or exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members insert grades"
on public.grades for insert
to authenticated
with check (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members update grades"
on public.grades for update
to authenticated
using (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);

create policy "School members delete grades"
on public.grades for delete
to authenticated
using (
  exists (
    select 1
    from public.evaluations e
    join public.user_profiles up on up.user_id = auth.uid() and up.school_id = e.school_id
    where e.id = grades.evaluation_id
  )
);
