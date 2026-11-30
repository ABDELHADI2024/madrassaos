-- Remote migration 20261021150605 (v1_teacher_assignments_evaluations_audited_grades)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists v1_teachers_school_user_unique on public.teachers(school_id,user_id) where user_id is not null;
create unique index if not exists v1_teachers_school_id_unique on public.teachers(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_class_tenant
 foreign key(class_id,school_id) references public.classes(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_subject_tenant
 foreign key(subject_id,school_id) references public.subjects(id,school_id);
alter table public.class_subjects add constraint v1_class_subject_teacher_tenant
 foreign key(teacher_id,school_id) references public.teachers(id,school_id);

create table public.v1_grade_revisions (
 id bigint generated always as identity primary key,
 school_id uuid not null references public.schools(id),
 grade_id uuid not null references public.grades(id),
 changed_by uuid not null references auth.users(id),
 previous_score numeric,
 updated_score numeric,
 previous_comment text,
 updated_comment text,
 changed_at timestamptz not null default now()
);
alter table public.v1_grade_revisions enable row level security;
revoke all on public.v1_grade_revisions from public,anon,authenticated;
grant select on public.v1_grade_revisions to authenticated;
create policy v1_revision_school_management_read on public.v1_grade_revisions
for select to authenticated using (
 exists(select 1 from public.school_memberships m where m.user_id=(select auth.uid())
  and m.school_id=v1_grade_revisions.school_id and m.role in ('director','school_admin')
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
);
revoke insert,update,delete on public.grades,public.evaluations,public.class_subjects from authenticated;

create or replace function public.v1_assign_teacher(
 p_school_id uuid,p_class_id uuid,p_subject_id uuid,p_teacher_id uuid,p_coefficient numeric default 1
) returns public.class_subjects
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); output public.class_subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('director','school_admin')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now())) then
   raise exception 'Teacher assignment forbidden' using errcode='42501';
 end if;
 if p_coefficient is null or p_coefficient<=0 or p_coefficient>100 then
   raise exception 'Invalid coefficient' using errcode='22023';
 end if;
 if not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 or not exists(select 1 from public.subjects s where s.id=p_subject_id and s.school_id=p_school_id)
 or not exists(select 1 from public.teachers t where t.id=p_teacher_id and t.school_id=p_school_id
    and t.user_id is not null and exists(
     select 1 from public.school_memberships m where m.school_id=p_school_id
      and m.user_id=t.user_id and m.role='teacher' and m.status='active'
      and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now())))
 then raise exception 'Class, subject or active teacher unavailable in school' using errcode='22023'; end if;
 insert into public.class_subjects(school_id,class_id,subject_id,teacher_id,coefficient)
 values(p_school_id,p_class_id,p_subject_id,p_teacher_id,p_coefficient)
 on conflict(class_id,subject_id) do update set
  teacher_id=excluded.teacher_id,coefficient=excluded.coefficient
 returning * into output;
 return output;
end
$fn$;

create or replace function public.v1_create_evaluation(
 p_school_id uuid,p_class_id uuid,p_subject_id uuid,p_title text,p_max_score numeric,
 p_type text,p_date date default current_date,p_coefficient numeric default 1
) returns public.evaluations
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); output public.evaluations;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_title is null or btrim(p_title)='' or p_max_score is null or p_max_score<=0
 or p_max_score>1000 or p_coefficient is null or p_coefficient<=0
 or p_type not in ('devoir','interro','examen')
 then raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
 and cs.class_id=p_class_id and cs.subject_id=p_subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 )) then raise exception 'Not assigned to this class and subject' using errcode='42501'; end if;
 insert into public.evaluations(school_id,class_id,subject_id,title,max_score,coefficient,type,evaluation_date)
 values(p_school_id,p_class_id,p_subject_id,p_title,p_max_score,p_coefficient,p_type,p_date)
 returning * into output;
 return output;
end
$fn$;

create or replace function public.v1_save_grade(
 p_school_id uuid,p_evaluation_id uuid,p_student_id uuid,p_score numeric,p_comment text default null
) returns public.grades
language plpgsql security definer set search_path=''
as $fn$
declare actor uuid:=auth.uid(); ev public.evaluations; old_grade public.grades;
 output public.grades;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select * into ev from public.evaluations
 where id=p_evaluation_id and school_id=p_school_id for share;
 if not found or ev.class_id is null or ev.subject_id is null then
  raise exception 'Invalid evaluation' using errcode='22023'; end if;
 if p_score is null or p_score<0 or ev.max_score is null or p_score>ev.max_score
 then raise exception 'Score outside evaluation bounds' using errcode='22023'; end if;
 if not exists(select 1 from public.class_subjects cs where cs.school_id=p_school_id
  and cs.class_id=ev.class_id and cs.subject_id=ev.subject_id and (
   exists(select 1 from public.school_memberships m where m.user_id=actor
    and m.school_id=p_school_id and m.role in ('director','school_admin')
    and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
   or exists(select 1 from public.teachers t join public.school_memberships m
     on m.user_id=t.user_id and m.school_id=t.school_id where t.id=cs.teacher_id
     and t.school_id=p_school_id and t.user_id=actor and m.role='teacher'
     and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
  )) then raise exception 'Grade write not authorized' using errcode='42501'; end if;
 if not exists(select 1 from public.student_enrollments se
  where se.school_id=p_school_id and se.student_id=p_student_id
   and se.class_id=ev.class_id and se.status='active'
   and (ev.evaluation_date is null or
    exists(select 1 from public.academic_years y
    where y.id=se.academic_year_id and ev.evaluation_date between y.starts_on and y.ends_on)))
 then raise exception 'Student not enrolled for evaluation' using errcode='22023'; end if;
 select * into old_grade from public.grades where evaluation_id=p_evaluation_id
  and student_id=p_student_id for update;
 insert into public.grades(school_id,evaluation_id,student_id,score,comment)
 values(p_school_id,p_evaluation_id,p_student_id,p_score,p_comment)
 on conflict(evaluation_id,student_id) do update set
  score=excluded.score,comment=excluded.comment
 returning * into output;
 if old_grade.id is not null and
   (old_grade.score is distinct from output.score or old_grade.comment is distinct from output.comment) then
  insert into public.v1_grade_revisions(school_id,grade_id,changed_by,
   previous_score,updated_score,previous_comment,updated_comment)
  values(p_school_id,output.id,actor,old_grade.score,output.score,old_grade.comment,output.comment);
 end if;
 return output;
end
$fn$;
revoke all on function public.v1_assign_teacher(uuid,uuid,uuid,uuid,numeric) from public,anon;
revoke all on function public.v1_create_evaluation(uuid,uuid,uuid,text,numeric,text,date,numeric) from public,anon;
revoke all on function public.v1_save_grade(uuid,uuid,uuid,numeric,text) from public,anon;
grant execute on function public.v1_assign_teacher(uuid,uuid,uuid,uuid,numeric) to authenticated;
grant execute on function public.v1_create_evaluation(uuid,uuid,uuid,text,numeric,text,date,numeric) to authenticated;
grant execute on function public.v1_save_grade(uuid,uuid,uuid,numeric,text) to authenticated;
