-- SF003 (PR #23 chantier 3) : les politiques RESTRICTIVE de périmètre excluaient
-- les rôles spécialistes malgré les policies permissives ajoutées (20261212160000).
-- On récrée les deux policies restrictives à l'identique + les rôles spécialistes.
-- Aucune autre politique n'est touchée ; les rôles historiques restent inclus via
-- les fonctions d'origine (v4_is_office_staff, enseignants, parents, élèves).

drop policy if exists v4_enrollments_scope on public.enrollments;
create policy v4_enrollments_scope on public.enrollments
  as restrictive for all to authenticated
  using (
    public.is_platform_admin()
    or public.v4_is_office_staff(school_id)
    or public.v4_teacher_can(school_id, class_id, null::uuid)
    or public.is_parent_of_student(student_id)
    or public.is_student_self(student_id)
    or public.has_school_role(school_id, array['surveillant','surveillant_general','hr','communication','librarian','transport_manager','canteen_manager','nurse'])
  )
  with check (
    public.is_platform_admin()
    or public.v4_is_office_staff(school_id)
    or public.v4_teacher_can(school_id, class_id, null::uuid)
    or public.is_parent_of_student(student_id)
    or public.is_student_self(student_id)
    or public.has_school_role(school_id, array['surveillant','surveillant_general','hr','communication','librarian','transport_manager','canteen_manager','nurse'])
  );

drop policy if exists v4_students_scope on public.students;
create policy v4_students_scope on public.students
  as restrictive for select to authenticated
  using (
    public.is_platform_admin()
    or public.v4_is_office_staff(school_id)
    or public.v4_teacher_sees_student(school_id, id)
    or public.is_parent_of_student(id)
    or public.is_student_self(id)
    or public.has_school_role(school_id, array['surveillant','surveillant_general','hr','communication','librarian','transport_manager','canteen_manager','nurse'])
  );
