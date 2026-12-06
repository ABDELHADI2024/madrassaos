# MADRASSAOS — Base de données (REF-003)

Date : 2026-12-06. Supabase DEV sms-pro-dev. Baseline applicative 5d7b64ca2335783ccb6a86538803104a47a1b38b. Statut intermédiaire : A, B1, B2. Lecture seule des catalogues, aucune donnée métier consultée.

## 1. Réconciliation des migrations (REF-003-A)

Comparaison exacte des identifiants effectuée précédemment : 76 fichiers Git, 97 entrées DEV, 74 communes, 23 DEV seules, 2 Git seules ; écart net +21. Les versions ne prouvent pas l'identité du contenu SQL.

### Alerte : migrations Git absentes de l'historique DEV

- 20261203000000_p1_cash_reconciliation.sql
- 20261203040000_harden_remaining_secdef_functions.sql

Vérifier les définitions effectives de caisse et les privilèges des fonctions avant toute réparation. L'absence d'identifiant ne prouve pas l'absence du SQL.

### 23 entrées historiques DEV sans fichier de même version

- 20261202210303
- 20261202210541
- 20261202211432
- 20261202211613
- 20261202211754
- 20261202211817
- 20261202211826
- 20261202212034
- 20261202212049
- 20261202212054
- 20261202212107
- 20261202212128
- 20261202212134
- 20261202212157
- 20261202214329
- 20261202214334
- 20261202214806
- 20261202214954
- 20261202215601
- 20261202220503
- 20261202220653
- 20261202221309
- 20261202222035

Ne pas supprimer, rejouer ou réparer les versions sans comparaison du SQL et validation explicite.

## 2. Cartographie des tables publiques

95 tables recensées lors de la lecture initiale. Cette livraison couvre 50 tables par ordre alphabétique. Colonnes : nom, type information_schema, nullabilité. Contraintes : PK, FK, UNIQUE. Index : définition PostgreSQL. Domaine indicatif déduit du nom, à confirmer par analyse métier. RLS activée ne certifie pas la qualité des politiques.

### REF-003-B1 — Tables 1 à 25

#### 1. academic_years

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; name text NOT NULL; starts_on date NOT NULL; ends_on date NOT NULL; status text NOT NULL; created_at timestamp with time zone NOT NULL; label text; is_current boolean NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- academic_years_id_school_id_key: UNIQUE (id, school_id)
- academic_years_pkey: PRIMARY KEY (id)
- academic_years_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)
- academic_years_school_id_name_key: UNIQUE (school_id, name)
- v2_year_school_unique: UNIQUE (id, school_id)

Index :
- CREATE UNIQUE INDEX academic_year_one_active_school ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text)
- CREATE UNIQUE INDEX academic_years_id_school_id_key ON public.academic_years USING btree (id, school_id)
- CREATE UNIQUE INDEX academic_years_pkey ON public.academic_years USING btree (id)
- CREATE UNIQUE INDEX academic_years_school_id_name_key ON public.academic_years USING btree (school_id, name)
- CREATE UNIQUE INDEX v2_one_active_year ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text)
- CREATE UNIQUE INDEX v2_year_school_unique ON public.academic_years USING btree (id, school_id)

#### 2. admissions

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; target_academic_year_id uuid NOT NULL; candidate_first_name text NOT NULL; candidate_last_name text NOT NULL; desired_level text NOT NULL; guardian_name text NOT NULL; guardian_phone text NOT NULL; guardian_email text; stage text NOT NULL; documents_checklist jsonb NOT NULL; converted_student_id uuid; created_at timestamp with time zone NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- admissions_converted_student_id_fkey: FOREIGN KEY (converted_student_id) REFERENCES students(id)
- admissions_pkey: PRIMARY KEY (id)
- admissions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- admissions_target_academic_year_id_fkey: FOREIGN KEY (target_academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX admissions_pkey ON public.admissions USING btree (id)
- CREATE UNIQUE INDEX admissions_school_year_candidate_guardian_unique ON public.admissions USING btree (school_id, target_academic_year_id, lower(candidate_first_name), lower(candidate_last_name), COALESCE(guardian_phone, ''::text)) WHERE (stage <> 'converted'::text)

#### 3. announcement_targets

Domaine : Communication. RLS : activée.

Colonnes : id uuid NOT NULL; announcement_id uuid NOT NULL; class_id uuid NOT NULL; school_id uuid NOT NULL

Contraintes et relations :
- announcement_targets_announcement_id_fkey: FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE
- announcement_targets_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- announcement_targets_pkey: PRIMARY KEY (id)
- announcement_targets_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX announcement_targets_pkey ON public.announcement_targets USING btree (id)

#### 4. announcements

Domaine : Communication. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; title text NOT NULL; content text; target text NOT NULL; created_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- announcements_created_by_fkey: FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL
- announcements_pkey: PRIMARY KEY (id)
- announcements_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX announcements_pkey ON public.announcements USING btree (id)
- CREATE INDEX idx_announcements_school ON public.announcements USING btree (school_id)

#### 5. approval_requests

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; domain USER-DEFINED NOT NULL; school_id uuid; action_type text NOT NULL; target_table text NOT NULL; target_id uuid; payload jsonb NOT NULL; status USER-DEFINED NOT NULL; requester_user_id uuid NOT NULL; approver_user_id uuid; executor_user_id uuid; requested_at timestamp with time zone NOT NULL; decided_at timestamp with time zone; executed_at timestamp with time zone

Contraintes et relations :
- approval_requests_approver_user_id_fkey: FOREIGN KEY (approver_user_id) REFERENCES profiles(id)
- approval_requests_executor_user_id_fkey: FOREIGN KEY (executor_user_id) REFERENCES profiles(id)
- approval_requests_pkey: PRIMARY KEY (id)
- approval_requests_requester_user_id_fkey: FOREIGN KEY (requester_user_id) REFERENCES profiles(id)
- approval_requests_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX approval_requests_pkey ON public.approval_requests USING btree (id)

#### 6. attendance

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; class_id uuid NOT NULL; student_id uuid NOT NULL; date date NOT NULL; status text NOT NULL; note text; recorded_by uuid; created_at timestamp with time zone

Contraintes et relations :
- attendance_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- attendance_class_id_student_id_date_key: UNIQUE (class_id, student_id, date)
- attendance_pkey: PRIMARY KEY (id)
- attendance_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES auth.users(id)
- attendance_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX attendance_class_id_student_id_date_key ON public.attendance USING btree (class_id, student_id, date)
- CREATE UNIQUE INDEX attendance_pkey ON public.attendance USING btree (id)
- CREATE INDEX idx_attendance_class_date ON public.attendance USING btree (class_id, date)
- CREATE INDEX idx_attendance_date ON public.attendance USING btree (date)
- CREATE INDEX idx_attendance_school_id ON public.attendance USING btree (school_id)
- CREATE INDEX idx_attendance_student ON public.attendance USING btree (student_id)

#### 7. attendance_justifications

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; attendance_record_id uuid NOT NULL; submitted_by uuid NOT NULL; reason text NOT NULL; attachment_path text; status text NOT NULL; reviewed_by uuid; reviewed_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- attendance_justifications_attendance_record_id_fkey: FOREIGN KEY (attendance_record_id) REFERENCES attendance_records(id) ON DELETE CASCADE
- attendance_justifications_pkey: PRIMARY KEY (id)
- attendance_justifications_reviewed_by_fkey: FOREIGN KEY (reviewed_by) REFERENCES profiles(id)
- attendance_justifications_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance_justifications_submitted_by_fkey: FOREIGN KEY (submitted_by) REFERENCES profiles(id)

Index :
- CREATE UNIQUE INDEX attendance_justifications_pkey ON public.attendance_justifications USING btree (id)

#### 8. attendance_records

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; academic_year_id uuid NOT NULL; class_id uuid NOT NULL; student_id uuid NOT NULL; timetable_slot_id uuid; attendance_date date NOT NULL; status USER-DEFINED NOT NULL; late_minutes integer NOT NULL; recorded_by uuid; note text; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- attendance_records_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- attendance_records_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- attendance_records_pkey: PRIMARY KEY (id)
- attendance_records_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- attendance_records_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance_records_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- attendance_records_student_slot_unique: UNIQUE NULLS NOT DISTINCT (student_id, attendance_date, timetable_slot_id)
- attendance_records_timetable_slot_id_fkey: FOREIGN KEY (timetable_slot_id) REFERENCES timetable_slots(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX attendance_records_pkey ON public.attendance_records USING btree (id)
- CREATE UNIQUE INDEX attendance_records_student_slot_unique ON public.attendance_records USING btree (student_id, attendance_date, timetable_slot_id) NULLS NOT DISTINCT
- CREATE INDEX idx_attendance_records_slot ON public.attendance_records USING btree (school_id, timetable_slot_id) WHERE (timetable_slot_id IS NOT NULL)

#### 9. audit_logs

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; domain USER-DEFINED NOT NULL; school_id uuid; actor_user_id uuid; action_code text NOT NULL; entity_type text NOT NULL; entity_id text; metadata jsonb NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- audit_logs_actor_user_id_fkey: FOREIGN KEY (actor_user_id) REFERENCES profiles(id)
- audit_logs_pkey: PRIMARY KEY (id)
- audit_logs_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX audit_logs_pkey ON public.audit_logs USING btree (id)
- CREATE INDEX idx_audit_logs_school_created ON public.audit_logs USING btree (school_id, created_at DESC)

#### 10. bus_assignments

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; line_id uuid NOT NULL; stop_id uuid; direction text NOT NULL; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- bus_assignments_line_id_fkey: FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE
- bus_assignments_pkey: PRIMARY KEY (id)
- bus_assignments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- bus_assignments_stop_id_fkey: FOREIGN KEY (stop_id) REFERENCES bus_stops(id) ON DELETE SET NULL
- bus_assignments_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX bus_assignments_pkey ON public.bus_assignments USING btree (id)

#### 11. bus_lines

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; name text NOT NULL; zone text; driver_name text; driver_phone text; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- bus_lines_pkey: PRIMARY KEY (id)
- bus_lines_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX bus_lines_pkey ON public.bus_lines USING btree (id)

#### 12. bus_stops

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; line_id uuid NOT NULL; name text NOT NULL; stop_order integer NOT NULL; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- bus_stops_line_id_fkey: FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE
- bus_stops_pkey: PRIMARY KEY (id)
- bus_stops_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX bus_stops_pkey ON public.bus_stops USING btree (id)

#### 13. canteen_attendance

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; meal_date date NOT NULL; meal_type text NOT NULL; status text NOT NULL; recorded_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- canteen_attendance_pkey: PRIMARY KEY (id)
- canteen_attendance_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES auth.users(id) ON DELETE SET NULL
- canteen_attendance_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_attendance_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- canteen_attendance_student_id_meal_date_meal_type_key: UNIQUE (student_id, meal_date, meal_type)

Index :
- CREATE UNIQUE INDEX canteen_attendance_pkey ON public.canteen_attendance USING btree (id)
- CREATE UNIQUE INDEX canteen_attendance_student_id_meal_date_meal_type_key ON public.canteen_attendance USING btree (student_id, meal_date, meal_type)

#### 14. canteen_menus

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; menu_date date NOT NULL; title text NOT NULL; items jsonb NOT NULL

Contraintes et relations :
- canteen_menus_pkey: PRIMARY KEY (id)
- canteen_menus_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_menus_school_id_menu_date_key: UNIQUE (school_id, menu_date)

Index :
- CREATE UNIQUE INDEX canteen_menus_pkey ON public.canteen_menus USING btree (id)
- CREATE UNIQUE INDEX canteen_menus_school_id_menu_date_key ON public.canteen_menus USING btree (school_id, menu_date)

#### 15. canteen_plans

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; name text NOT NULL; price numeric NOT NULL; description text; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- canteen_plans_pkey: PRIMARY KEY (id)
- canteen_plans_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX canteen_plans_pkey ON public.canteen_plans USING btree (id)

#### 16. canteen_reservations

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; service_date date NOT NULL; status text NOT NULL

Contraintes et relations :
- canteen_reservations_pkey: PRIMARY KEY (id)
- canteen_reservations_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_reservations_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- canteen_reservations_student_id_service_date_key: UNIQUE (student_id, service_date)

Index :
- CREATE UNIQUE INDEX canteen_reservations_pkey ON public.canteen_reservations USING btree (id)
- CREATE UNIQUE INDEX canteen_reservations_student_id_service_date_key ON public.canteen_reservations USING btree (student_id, service_date)

#### 17. class_subject_coefficients

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; class_id uuid NOT NULL; subject_id uuid NOT NULL; coefficient numeric NOT NULL; teacher_user_id uuid

Contraintes et relations :
- class_subject_coefficients_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- class_subject_coefficients_class_id_subject_id_key: UNIQUE (class_id, subject_id)
- class_subject_coefficients_pkey: PRIMARY KEY (id)
- class_subject_coefficients_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- class_subject_coefficients_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- class_subject_coefficients_teacher_user_id_fkey: FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX class_subject_coefficients_class_id_subject_id_key ON public.class_subject_coefficients USING btree (class_id, subject_id)
- CREATE UNIQUE INDEX class_subject_coefficients_pkey ON public.class_subject_coefficients USING btree (id)

#### 18. class_subjects

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; class_id uuid NOT NULL; subject_id uuid NOT NULL; teacher_id uuid; coefficient numeric; created_at timestamp with time zone; school_id uuid NOT NULL

Contraintes et relations :
- class_subjects_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- class_subjects_class_id_subject_id_key: UNIQUE (class_id, subject_id)
- class_subjects_pkey: PRIMARY KEY (id)
- class_subjects_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- class_subjects_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- v1_class_subject_class_tenant: FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- v1_class_subject_subject_tenant: FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id)
- v1_class_subject_teacher_tenant: FOREIGN KEY (teacher_id, school_id) REFERENCES teachers(id, school_id)

Index :
- CREATE UNIQUE INDEX class_subjects_class_id_subject_id_key ON public.class_subjects USING btree (class_id, subject_id)
- CREATE UNIQUE INDEX class_subjects_pkey ON public.class_subjects USING btree (id)
- CREATE INDEX idx_class_subjects_class ON public.class_subjects USING btree (class_id)
- CREATE INDEX idx_class_subjects_school ON public.class_subjects USING btree (school_id)
- CREATE INDEX idx_class_subjects_subject ON public.class_subjects USING btree (subject_id)

#### 19. classes

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; name character varying NOT NULL; level character varying NOT NULL; academic_year character varying; created_at timestamp with time zone; max_students integer; main_teacher_id uuid; academic_year_id uuid; level_name text; capacity integer NOT NULL; homeroom_teacher_id uuid; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- classes_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- classes_homeroom_teacher_id_fkey: FOREIGN KEY (homeroom_teacher_id) REFERENCES profiles(id)
- classes_pkey: PRIMARY KEY (id)
- classes_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- v2_class_year_school: FOREIGN KEY (academic_year_id, school_id) REFERENCES academic_years(id, school_id)

Index :
- CREATE UNIQUE INDEX classes_id_school_unique ON public.classes USING btree (id, school_id)
- CREATE UNIQUE INDEX classes_pkey ON public.classes USING btree (id)
- CREATE INDEX idx_classes_school ON public.classes USING btree (school_id)

#### 20. competency_assessments

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; subject_id uuid NOT NULL; term text NOT NULL; competency_label text NOT NULL; level text NOT NULL; assessed_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- competency_assessments_assessed_by_fkey: FOREIGN KEY (assessed_by) REFERENCES profiles(id)
- competency_assessments_pkey: PRIMARY KEY (id)
- competency_assessments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- competency_assessments_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- competency_assessments_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX competency_assessments_pkey ON public.competency_assessments USING btree (id)

#### 21. delegations

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; delegator_user_id uuid NOT NULL; delegate_user_id uuid NOT NULL; granted_permissions ARRAY NOT NULL; starts_at timestamp with time zone NOT NULL; ends_at timestamp with time zone NOT NULL; status USER-DEFINED NOT NULL; reason text NOT NULL; revoked_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- delegations_delegate_user_id_fkey: FOREIGN KEY (delegate_user_id) REFERENCES profiles(id)
- delegations_delegator_user_id_fkey: FOREIGN KEY (delegator_user_id) REFERENCES profiles(id)
- delegations_pkey: PRIMARY KEY (id)
- delegations_revoked_by_fkey: FOREIGN KEY (revoked_by) REFERENCES profiles(id)
- delegations_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX delegations_pkey ON public.delegations USING btree (id)

#### 22. discipline_events

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; event_type text NOT NULL; severity text NOT NULL; description text NOT NULL; recorded_by uuid NOT NULL; occurred_at timestamp with time zone NOT NULL

Contraintes et relations :
- discipline_events_pkey: PRIMARY KEY (id)
- discipline_events_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- discipline_events_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- discipline_events_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX discipline_events_pkey ON public.discipline_events USING btree (id)

#### 23. enrollments

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; academic_year_id uuid NOT NULL; class_id uuid NOT NULL; status USER-DEFINED NOT NULL; enrolled_at date NOT NULL

Contraintes et relations :
- enrollments_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- enrollments_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE RESTRICT
- enrollments_pkey: PRIMARY KEY (id)
- enrollments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- enrollments_student_id_academic_year_id_key: UNIQUE (student_id, academic_year_id)
- enrollments_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX enrollments_pkey ON public.enrollments USING btree (id)
- CREATE UNIQUE INDEX enrollments_student_id_academic_year_id_key ON public.enrollments USING btree (student_id, academic_year_id)

#### 24. evaluations

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; class_id uuid; subject_id uuid; title character varying NOT NULL; coefficient numeric; max_score numeric; evaluation_date date; term character varying; created_at timestamp with time zone; type text NOT NULL; academic_year_id uuid; teacher_user_id uuid; is_formative boolean NOT NULL; weight numeric NOT NULL; status USER-DEFINED NOT NULL

Contraintes et relations :
- evaluations_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- evaluations_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- evaluations_pkey: PRIMARY KEY (id)
- evaluations_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- evaluations_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- evaluations_teacher_user_id_fkey: FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- v1_evaluation_class_same_school: FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- v1_evaluation_subject_same_school: FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id)

Index :
- CREATE UNIQUE INDEX evaluations_id_school_unique ON public.evaluations USING btree (id, school_id)
- CREATE UNIQUE INDEX evaluations_pkey ON public.evaluations USING btree (id)
- CREATE INDEX idx_evaluations_school ON public.evaluations USING btree (school_id)

#### 25. fee_class_prices

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; fee_type_id uuid NOT NULL; class_id uuid NOT NULL; amount numeric NOT NULL; created_at timestamp with time zone NOT NULL; school_id uuid NOT NULL

Contraintes et relations :
- fee_class_prices_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- fee_class_prices_fee_type_id_class_id_key: UNIQUE (fee_type_id, class_id)
- fee_class_prices_fee_type_id_fkey: FOREIGN KEY (fee_type_id) REFERENCES fee_types(id) ON DELETE CASCADE
- fee_class_prices_pkey: PRIMARY KEY (id)
- fee_class_prices_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX fee_class_prices_fee_type_id_class_id_key ON public.fee_class_prices USING btree (fee_type_id, class_id)
- CREATE UNIQUE INDEX fee_class_prices_pkey ON public.fee_class_prices USING btree (id)
- CREATE INDEX idx_fee_class_prices_school ON public.fee_class_prices USING btree (school_id)

### REF-003-B2 — Tables 26 à 50

#### 26. fee_types

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; name text NOT NULL; amount numeric NOT NULL; description text; is_active boolean NOT NULL; created_at timestamp with time zone; category text NOT NULL

Contraintes et relations :
- fee_types_pkey: PRIMARY KEY (id)
- fee_types_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX fee_types_id_school_unique ON public.fee_types USING btree (id, school_id)
- CREATE UNIQUE INDEX fee_types_pkey ON public.fee_types USING btree (id)
- CREATE INDEX idx_fee_types_school ON public.fee_types USING btree (school_id)

#### 27. grade_entries

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; evaluation_id uuid NOT NULL; student_id uuid NOT NULL; special_status USER-DEFINED NOT NULL; score numeric; comment text; entered_by uuid; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- grade_entries_entered_by_fkey: FOREIGN KEY (entered_by) REFERENCES profiles(id)
- grade_entries_evaluation_id_fkey: FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE
- grade_entries_evaluation_id_student_id_key: UNIQUE (evaluation_id, student_id)
- grade_entries_pkey: PRIMARY KEY (id)
- grade_entries_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- grade_entries_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX grade_entries_evaluation_id_student_id_key ON public.grade_entries USING btree (evaluation_id, student_id)
- CREATE UNIQUE INDEX grade_entries_pkey ON public.grade_entries USING btree (id)

#### 28. grades

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; evaluation_id uuid; student_id uuid; score numeric; comment text; created_at timestamp with time zone

Contraintes et relations :
- grades_evaluation_id_fkey: FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE
- grades_evaluation_id_student_id_key: UNIQUE (evaluation_id, student_id)
- grades_pkey: PRIMARY KEY (id)
- grades_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- grades_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- v1_grade_evaluation_same_school: FOREIGN KEY (evaluation_id, school_id) REFERENCES evaluations(id, school_id)
- v1_grade_student_same_school: FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)

Index :
- CREATE UNIQUE INDEX grades_evaluation_id_student_id_key ON public.grades USING btree (evaluation_id, student_id)
- CREATE UNIQUE INDEX grades_pkey ON public.grades USING btree (id)
- CREATE INDEX idx_grades_school ON public.grades USING btree (school_id)

#### 29. guardian_relationships

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; guardian_user_id uuid NOT NULL; relationship text NOT NULL; is_primary boolean NOT NULL; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- guardian_relationships_guardian_user_id_fkey: FOREIGN KEY (guardian_user_id) REFERENCES auth.users(id)
- guardian_relationships_pkey: PRIMARY KEY (id)
- guardian_relationships_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)
- guardian_relationships_school_id_student_id_guardian_user_i_key: UNIQUE (school_id, student_id, guardian_user_id)
- guardian_relationships_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id)
- guardian_student_same_school: FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)

Index :
- CREATE INDEX guardian_relations_guardian_idx ON public.guardian_relationships USING btree (guardian_user_id, school_id)
- CREATE UNIQUE INDEX guardian_relationships_pkey ON public.guardian_relationships USING btree (id)
- CREATE UNIQUE INDEX guardian_relationships_school_id_student_id_guardian_user_i_key ON public.guardian_relationships USING btree (school_id, student_id, guardian_user_id)

#### 30. guardians

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; user_id uuid; full_name text NOT NULL; phone text NOT NULL; email text; national_id text; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- guardians_pkey: PRIMARY KEY (id)
- guardians_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- guardians_user_id_fkey: FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX guardians_pkey ON public.guardians USING btree (id)

#### 31. homework_assignments

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; class_id uuid NOT NULL; subject_id uuid NOT NULL; teacher_user_id uuid NOT NULL; title text NOT NULL; instructions text NOT NULL; due_at timestamp with time zone NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- homework_assignments_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- homework_assignments_pkey: PRIMARY KEY (id)
- homework_assignments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- homework_assignments_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- homework_assignments_teacher_user_id_fkey: FOREIGN KEY (teacher_user_id) REFERENCES profiles(id)

Index :
- CREATE UNIQUE INDEX homework_assignments_pkey ON public.homework_assignments USING btree (id)

#### 32. homework_submissions

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; assignment_id uuid NOT NULL; student_id uuid NOT NULL; content text; attachment_path text; submitted_at timestamp with time zone NOT NULL; teacher_feedback text; status text NOT NULL

Contraintes et relations :
- homework_submissions_assignment_id_fkey: FOREIGN KEY (assignment_id) REFERENCES homework_assignments(id) ON DELETE CASCADE
- homework_submissions_assignment_id_student_id_key: UNIQUE (assignment_id, student_id)
- homework_submissions_pkey: PRIMARY KEY (id)
- homework_submissions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- homework_submissions_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX homework_submissions_assignment_id_student_id_key ON public.homework_submissions USING btree (assignment_id, student_id)
- CREATE UNIQUE INDEX homework_submissions_pkey ON public.homework_submissions USING btree (id)

#### 33. hr_employees

Domaine : RH. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; user_id uuid; employee_code text NOT NULL; full_name text NOT NULL; job_title text NOT NULL; contract_type text NOT NULL; hired_on date NOT NULL

Contraintes et relations :
- hr_employees_pkey: PRIMARY KEY (id)
- hr_employees_school_id_employee_code_key: UNIQUE (school_id, employee_code)
- hr_employees_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- hr_employees_user_id_fkey: FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX hr_employees_pkey ON public.hr_employees USING btree (id)
- CREATE UNIQUE INDEX hr_employees_school_id_employee_code_key ON public.hr_employees USING btree (school_id, employee_code)

#### 34. hr_leaves

Domaine : RH. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; employee_id uuid NOT NULL; starts_on date NOT NULL; ends_on date NOT NULL; reason text NOT NULL; status text NOT NULL; approved_by uuid

Contraintes et relations :
- hr_leaves_approved_by_fkey: FOREIGN KEY (approved_by) REFERENCES profiles(id)
- hr_leaves_employee_id_fkey: FOREIGN KEY (employee_id) REFERENCES hr_employees(id) ON DELETE CASCADE
- hr_leaves_pkey: PRIMARY KEY (id)
- hr_leaves_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX hr_leaves_pkey ON public.hr_leaves USING btree (id)

#### 35. invoices

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; fee_type_id uuid; title text NOT NULL; amount_due numeric NOT NULL; amount_paid numeric NOT NULL; due_date date; status text NOT NULL; note text; created_at timestamp with time zone; reference text

Contraintes et relations :
- invoices_fee_type_id_fkey: FOREIGN KEY (fee_type_id) REFERENCES fee_types(id) ON DELETE SET NULL
- invoices_pkey: PRIMARY KEY (id)
- invoices_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- invoices_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- v1_invoice_fee_same_school: FOREIGN KEY (fee_type_id, school_id) REFERENCES fee_types(id, school_id)
- v1_invoice_student_same_school: FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)

Index :
- CREATE INDEX idx_invoices_due_date ON public.invoices USING btree (due_date)
- CREATE INDEX idx_invoices_school ON public.invoices USING btree (school_id)
- CREATE INDEX idx_invoices_status ON public.invoices USING btree (status)
- CREATE INDEX idx_invoices_student ON public.invoices USING btree (student_id)
- CREATE UNIQUE INDEX invoices_id_school_unique ON public.invoices USING btree (id, school_id)
- CREATE UNIQUE INDEX invoices_pkey ON public.invoices USING btree (id)
- CREATE UNIQUE INDEX invoices_school_reference_idx ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL)
- CREATE UNIQUE INDEX invoices_school_reference_unique ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL)

#### 36. legal_articles

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; code_name character varying NOT NULL; article_number character varying NOT NULL; content text NOT NULL; book character varying; chapter character varying; page_number integer; embedding USER-DEFINED; created_at timestamp with time zone

Contraintes et relations :
- legal_articles_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX legal_articles_pkey ON public.legal_articles USING btree (id)

#### 37. library_books

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; isbn text; title text NOT NULL; author text NOT NULL; copies_total integer NOT NULL; copies_available integer NOT NULL

Contraintes et relations :
- library_books_pkey: PRIMARY KEY (id)
- library_books_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX library_books_pkey ON public.library_books USING btree (id)

#### 38. library_loans

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; book_id uuid NOT NULL; borrower_profile_id uuid NOT NULL; due_date date NOT NULL; returned_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- library_loans_book_id_fkey: FOREIGN KEY (book_id) REFERENCES library_books(id) ON DELETE CASCADE
- library_loans_borrower_profile_id_fkey: FOREIGN KEY (borrower_profile_id) REFERENCES profiles(id) ON DELETE CASCADE
- library_loans_pkey: PRIMARY KEY (id)
- library_loans_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX library_loans_pkey ON public.library_loans USING btree (id)

#### 39. massar_import_batches

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; academic_year_id uuid NOT NULL; import_mode text NOT NULL; status text NOT NULL; total_rows integer NOT NULL; valid_rows integer NOT NULL; rejected_rows integer NOT NULL; errors_summary jsonb NOT NULL; created_by uuid NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- massar_import_batches_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- massar_import_batches_created_by_fkey: FOREIGN KEY (created_by) REFERENCES profiles(id)
- massar_import_batches_pkey: PRIMARY KEY (id)
- massar_import_batches_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX massar_import_batches_pkey ON public.massar_import_batches USING btree (id)

#### 40. memberships

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; user_id uuid NOT NULL; role_id uuid NOT NULL; status USER-DEFINED NOT NULL; assigned_class_ids ARRAY NOT NULL; assigned_subject_ids ARRAY NOT NULL; created_at timestamp with time zone NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- memberships_pkey: PRIMARY KEY (id)
- memberships_role_id_fkey: FOREIGN KEY (role_id) REFERENCES school_roles(id) ON DELETE RESTRICT
- memberships_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- memberships_school_id_user_id_role_id_key: UNIQUE (school_id, user_id, role_id)
- memberships_user_id_fkey: FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
- v2_membership_role_school: FOREIGN KEY (role_id, school_id) REFERENCES school_roles(id, school_id)

Index :
- CREATE UNIQUE INDEX memberships_pkey ON public.memberships USING btree (id)
- CREATE UNIQUE INDEX memberships_school_id_user_id_role_id_key ON public.memberships USING btree (school_id, user_id, role_id)

#### 41. messages

Domaine : Communication. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; sender_user_id uuid NOT NULL; recipient_user_id uuid; subject text NOT NULL; body text NOT NULL; is_announcement boolean NOT NULL; read_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- messages_pkey: PRIMARY KEY (id)
- messages_recipient_user_id_fkey: FOREIGN KEY (recipient_user_id) REFERENCES profiles(id)
- messages_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- messages_sender_user_id_fkey: FOREIGN KEY (sender_user_id) REFERENCES profiles(id)

Index :
- CREATE UNIQUE INDEX messages_pkey ON public.messages USING btree (id)

#### 42. modules

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id character varying NOT NULL; name character varying NOT NULL; description text; is_core boolean; pillar text

Contraintes et relations :
- modules_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX modules_pkey ON public.modules USING btree (id)

#### 43. notifications_log

Domaine : Communication. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid; type text NOT NULL; message text NOT NULL; read_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- notifications_log_pkey: PRIMARY KEY (id)
- notifications_log_read_by_fkey: FOREIGN KEY (read_by) REFERENCES auth.users(id) ON DELETE SET NULL
- notifications_log_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- notifications_log_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE INDEX idx_notifications_school ON public.notifications_log USING btree (school_id)
- CREATE UNIQUE INDEX notifications_log_pkey ON public.notifications_log USING btree (id)

#### 44. payments

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; invoice_id uuid NOT NULL; amount_paid numeric NOT NULL; payment_method text NOT NULL; payment_date date NOT NULL; reference text; note text; recorded_by uuid; created_at timestamp with time zone; idempotency_key uuid

Contraintes et relations :
- payments_invoice_id_fkey: FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
- payments_pkey: PRIMARY KEY (id)
- payments_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES auth.users(id)
- payments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- v1_payment_invoice_same_school: FOREIGN KEY (invoice_id, school_id) REFERENCES invoices(id, school_id)

Index :
- CREATE INDEX idx_payments_date ON public.payments USING btree (payment_date)
- CREATE INDEX idx_payments_invoice ON public.payments USING btree (invoice_id)
- CREATE INDEX idx_payments_school ON public.payments USING btree (school_id)
- CREATE UNIQUE INDEX payments_pkey ON public.payments USING btree (id)
- CREATE UNIQUE INDEX payments_school_idempotency_key_unique ON public.payments USING btree (school_id, idempotency_key) WHERE (idempotency_key IS NOT NULL)

#### 45. platform_admins

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; user_id uuid NOT NULL; role_code USER-DEFINED NOT NULL; is_active boolean NOT NULL; granted_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- platform_admins_granted_by_fkey: FOREIGN KEY (granted_by) REFERENCES profiles(id)
- platform_admins_pkey: PRIMARY KEY (id)
- platform_admins_user_id_fkey: FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
- platform_admins_user_id_role_code_key: UNIQUE (user_id, role_code)

Index :
- CREATE UNIQUE INDEX platform_admins_pkey ON public.platform_admins USING btree (id)
- CREATE UNIQUE INDEX platform_admins_user_id_role_code_key ON public.platform_admins USING btree (user_id, role_code)

#### 46. platform_billing_documents

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; subscription_id uuid; reference text NOT NULL; amount_due_mad numeric NOT NULL; status text NOT NULL; issued_on date; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- platform_billing_documents_pkey: PRIMARY KEY (id)
- platform_billing_documents_reference_key: UNIQUE (reference)
- platform_billing_documents_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)
- platform_billing_documents_subscription_id_fkey: FOREIGN KEY (subscription_id) REFERENCES platform_subscriptions(id)

Index :
- CREATE UNIQUE INDEX platform_billing_documents_pkey ON public.platform_billing_documents USING btree (id)
- CREATE UNIQUE INDEX platform_billing_documents_reference_key ON public.platform_billing_documents USING btree (reference)

#### 47. platform_plans

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id text NOT NULL; display_name text NOT NULL; monthly_price_mad numeric NOT NULL; currency text NOT NULL; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- platform_plans_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX platform_plans_pkey ON public.platform_plans USING btree (id)

#### 48. platform_subscriptions

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; plan_id text NOT NULL; status text NOT NULL; starts_at timestamp with time zone NOT NULL; ends_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- platform_subscriptions_pkey: PRIMARY KEY (id)
- platform_subscriptions_plan_id_fkey: FOREIGN KEY (plan_id) REFERENCES platform_plans(id)
- platform_subscriptions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)

Index :
- CREATE UNIQUE INDEX platform_subscriptions_pkey ON public.platform_subscriptions USING btree (id)
- CREATE UNIQUE INDEX v1_one_current_platform_subscription ON public.platform_subscriptions USING btree (school_id) WHERE (status = ANY (ARRAY['trial'::text, 'active'::text, 'past_due'::text, 'suspended'::text]))

#### 49. profiles

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; role USER-DEFINED NOT NULL; first_name character varying NOT NULL; last_name character varying NOT NULL; email character varying NOT NULL; phone character varying; avatar_url text; is_active boolean; created_at timestamp with time zone; full_name text; preferred_locale text NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- profiles_id_fkey: FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
- profiles_pkey: PRIMARY KEY (id)
- profiles_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id)

#### 50. report_card_snapshots

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; academic_year_id uuid NOT NULL; class_id uuid NOT NULL; student_id uuid NOT NULL; term text NOT NULL; version integer NOT NULL; general_average numeric NOT NULL; class_rank integer; total_students integer; decision text; payload jsonb NOT NULL; payload_hash text NOT NULL; visa_signed_by uuid; visa_signed_at timestamp with time zone; is_published_to_family boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- report_card_snapshots_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- report_card_snapshots_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- report_card_snapshots_pkey: PRIMARY KEY (id)
- report_card_snapshots_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- report_card_snapshots_student_id_academic_year_id_term_vers_key: UNIQUE (student_id, academic_year_id, term, version)
- report_card_snapshots_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- report_card_snapshots_visa_signed_by_fkey: FOREIGN KEY (visa_signed_by) REFERENCES profiles(id)

Index :
- CREATE UNIQUE INDEX report_card_snapshots_pkey ON public.report_card_snapshots USING btree (id)
- CREATE UNIQUE INDEX report_card_snapshots_student_id_academic_year_id_term_vers_key ON public.report_card_snapshots USING btree (student_id, academic_year_id, term, version)

### REF-003-B3/B4 — Tables 51 à 95

En attente.

## 3. Fonctions et RPC

En attente REF-003-C1 à C4.

## 4. Anomalies et dettes SQL

En attente REF-003-D. L'écart de migrations est déjà confirmé. Aucun doublon de données ni FK sans index certifié à ce stade.

## 5. Limites

Extraction paginée de métadonnées, sans snapshot transactionnel commun ; vérifier les compteurs en clôture. Les CHECK, defaults, triggers et politiques détaillées ne sont pas inclus. Aucun changement applicatif ou SQL. REF-003 non clôturée.
