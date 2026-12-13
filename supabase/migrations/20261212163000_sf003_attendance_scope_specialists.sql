-- SF003 (PR #23 chantier 3) : les policies RESTRICTIVE v4 sur attendance_records
-- excluaient les rôles surveillance ajoutés par 20261212160000 (permissive).
-- On les récrée à l'identique + surveillant/surveillant_general.

drop policy if exists v4_attendance_records_read_scope on public.attendance_records;
create policy v4_attendance_records_read_scope on public.attendance_records
  as restrictive for select to authenticated
  using (
    public.is_platform_admin()
    or public.v4_has_role(school_id, array['owner','director','pedagogic_director','school_admin','secretary','staff','surveillant','surveillant_general'])
    or public.v4_teacher_can(school_id, class_id, null::uuid)
    or public.is_parent_of_student(student_id)
    or public.is_student_self(student_id)
  );

drop policy if exists v4_attendance_records_write_ins on public.attendance_records;
create policy v4_attendance_records_write_ins on public.attendance_records
  as restrictive for insert to authenticated
  with check (
    public.is_platform_admin()
    or public.v4_has_role(school_id, array['secretary','staff','surveillant','surveillant_general'])
    or public.v4_teacher_can(school_id, class_id, (select ts.subject_id from public.timetable_slots ts where ts.id = attendance_records.timetable_slot_id))
  );

drop policy if exists v4_attendance_records_write_upd on public.attendance_records;
create policy v4_attendance_records_write_upd on public.attendance_records
  as restrictive for update to authenticated
  using (
    public.is_platform_admin()
    or public.v4_has_role(school_id, array['secretary','staff','surveillant','surveillant_general'])
    or public.v4_teacher_can(school_id, class_id, (select ts.subject_id from public.timetable_slots ts where ts.id = attendance_records.timetable_slot_id))
  )
  with check (
    public.is_platform_admin()
    or public.v4_has_role(school_id, array['secretary','staff','surveillant','surveillant_general'])
    or public.v4_teacher_can(school_id, class_id, (select ts.subject_id from public.timetable_slots ts where ts.id = attendance_records.timetable_slot_id))
  );
