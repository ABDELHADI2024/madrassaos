-- Remote migration 20261021123005 (v1_cross_school_foreign_key_integrity)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


create unique index if not exists students_id_school_unique on public.students(id,school_id);
create unique index if not exists classes_id_school_unique on public.classes(id,school_id);
alter table public.student_enrollments drop constraint if exists enrollment_student_same_school;
alter table public.student_enrollments drop constraint if exists enrollment_class_same_school;
alter table public.student_enrollments
  add constraint enrollment_student_same_school
    foreign key (student_id,school_id) references public.students(id,school_id),
  add constraint enrollment_class_same_school
    foreign key (class_id,school_id) references public.classes(id,school_id);
alter table public.guardian_relationships drop constraint if exists guardian_student_same_school;
alter table public.guardian_relationships
  add constraint guardian_student_same_school
    foreign key (student_id,school_id) references public.students(id,school_id);
