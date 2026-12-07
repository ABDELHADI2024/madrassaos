# MADRASSAOS — Base de données (REF-003)

Date : 2026-12-06. Supabase DEV sms-pro-dev. Baseline applicative 5d7b64ca2335783ccb6a86538803104a47a1b38b. Statut : REF-003 clôturée sur le périmètre documentaire A à E. Lecture seule des catalogues, aucune donnée métier consultée.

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

95 tables recensées lors de la lecture initiale. Cette livraison couvre 95 tables par ordre alphabétique. Colonnes : nom, type information_schema, nullabilité. Contraintes : PK, FK, UNIQUE. Index : définition PostgreSQL. Domaine indicatif déduit du nom, à confirmer par analyse métier. RLS activée ne certifie pas la qualité des politiques.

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

### REF-003-B3 — Tables 51 à 75

#### 51. role_permissions

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; role_id uuid NOT NULL; permission_code text NOT NULL; scope_rule text NOT NULL

Contraintes et relations :
- role_permissions_pkey: PRIMARY KEY (id)
- role_permissions_role_id_fkey: FOREIGN KEY (role_id) REFERENCES school_roles(id) ON DELETE CASCADE
- role_permissions_role_id_permission_code_key: UNIQUE (role_id, permission_code)

Index :
- CREATE UNIQUE INDEX role_permissions_pkey ON public.role_permissions USING btree (id)
- CREATE UNIQUE INDEX role_permissions_role_id_permission_code_key ON public.role_permissions USING btree (role_id, permission_code)

#### 52. rooms

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; name text NOT NULL; capacity integer; type text NOT NULL; created_at timestamp with time zone

Contraintes et relations :
- rooms_pkey: PRIMARY KEY (id)
- rooms_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE INDEX idx_rooms_school ON public.rooms USING btree (school_id)
- CREATE UNIQUE INDEX rooms_pkey ON public.rooms USING btree (id)

#### 53. saas_commercial_agreements

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; prospect_id uuid; school_id uuid; plan_id uuid NOT NULL; reference text; currency_code character NOT NULL; base_amount_cents integer NOT NULL; options_amount_cents integer NOT NULL; discount_cents integer NOT NULL; agreed_amount_cents integer NOT NULL; included_modules ARRAY NOT NULL; optional_modules ARRAY NOT NULL; starts_on date NOT NULL; ends_on date NOT NULL; billing_cycle_months integer NOT NULL; terms text; status text NOT NULL; created_by uuid; validated_by uuid; created_at timestamp with time zone NOT NULL; validated_at timestamp with time zone

Contraintes et relations :
- saas_commercial_agreements_created_by_fkey: FOREIGN KEY (created_by) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_commercial_agreements_pkey: PRIMARY KEY (id)
- saas_commercial_agreements_plan_id_fkey: FOREIGN KEY (plan_id) REFERENCES saas_plans(id) ON DELETE RESTRICT
- saas_commercial_agreements_prospect_id_fkey: FOREIGN KEY (prospect_id) REFERENCES saas_prospects(id) ON DELETE RESTRICT
- saas_commercial_agreements_reference_key: UNIQUE (reference)
- saas_commercial_agreements_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_commercial_agreements_validated_by_fkey: FOREIGN KEY (validated_by) REFERENCES profiles(id) ON DELETE RESTRICT

Index :
- CREATE INDEX idx_saas_agreements_prospect ON public.saas_commercial_agreements USING btree (prospect_id)
- CREATE INDEX idx_saas_agreements_school ON public.saas_commercial_agreements USING btree (school_id)
- CREATE UNIQUE INDEX saas_commercial_agreements_pkey ON public.saas_commercial_agreements USING btree (id)
- CREATE UNIQUE INDEX saas_commercial_agreements_reference_key ON public.saas_commercial_agreements USING btree (reference)

#### 54. saas_invitation_send_reservations

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; email text NOT NULL; send_key uuid NOT NULL; status text NOT NULL; reserved_at timestamp with time zone NOT NULL; completed_at timestamp with time zone; error_message text; is_resend boolean

Contraintes et relations :
- saas_invitation_send_reservations_pkey: PRIMARY KEY (id)
- saas_invitation_send_reservations_school_id_email_key: UNIQUE (school_id, email)
- saas_invitation_send_reservations_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX saas_invitation_send_reservations_pkey ON public.saas_invitation_send_reservations USING btree (id)
- CREATE UNIQUE INDEX saas_invitation_send_reservations_school_id_email_key ON public.saas_invitation_send_reservations USING btree (school_id, email)

#### 55. saas_invoices

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; subscription_id uuid NOT NULL; invoice_number text NOT NULL; period_start date NOT NULL; period_end date NOT NULL; amount_cents integer NOT NULL; paid_cents integer NOT NULL; status USER-DEFINED NOT NULL; created_at timestamp with time zone NOT NULL; currency_code character NOT NULL; agreement_id uuid

Contraintes et relations :
- saas_invoices_agreement_id_fkey: FOREIGN KEY (agreement_id) REFERENCES saas_commercial_agreements(id) ON DELETE RESTRICT
- saas_invoices_invoice_number_key: UNIQUE (invoice_number)
- saas_invoices_pkey: PRIMARY KEY (id)
- saas_invoices_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_invoices_subscription_id_fkey: FOREIGN KEY (subscription_id) REFERENCES saas_subscriptions(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX saas_invoices_invoice_number_key ON public.saas_invoices USING btree (invoice_number)
- CREATE UNIQUE INDEX saas_invoices_pkey ON public.saas_invoices USING btree (id)

#### 56. saas_owner_invitations

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; email text NOT NULL; first_name text NOT NULL; last_name text NOT NULL; status text NOT NULL; invited_by uuid; accepted_user_id uuid; resend_count integer NOT NULL; expires_at timestamp with time zone; sent_at timestamp with time zone; accepted_at timestamp with time zone; revoked_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- saas_owner_invitations_accepted_user_id_fkey: FOREIGN KEY (accepted_user_id) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_owner_invitations_invited_by_fkey: FOREIGN KEY (invited_by) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_owner_invitations_pkey: PRIMARY KEY (id)
- saas_owner_invitations_school_id_email_key: UNIQUE (school_id, email)
- saas_owner_invitations_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT

Index :
- CREATE INDEX idx_saas_owner_invitations_school_status ON public.saas_owner_invitations USING btree (school_id, status)
- CREATE UNIQUE INDEX saas_owner_invitations_pkey ON public.saas_owner_invitations USING btree (id)
- CREATE UNIQUE INDEX saas_owner_invitations_school_id_email_key ON public.saas_owner_invitations USING btree (school_id, email)

#### 57. saas_payments

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; saas_invoice_id uuid NOT NULL; amount_cents integer NOT NULL; idempotency_key text NOT NULL; method USER-DEFINED NOT NULL; reference text; recorded_by uuid; paid_at timestamp with time zone NOT NULL; currency_code character NOT NULL; request_fingerprint text

Contraintes et relations :
- saas_payments_idempotency_key_key: UNIQUE (idempotency_key)
- saas_payments_pkey: PRIMARY KEY (id)
- saas_payments_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- saas_payments_saas_invoice_id_fkey: FOREIGN KEY (saas_invoice_id) REFERENCES saas_invoices(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX saas_payments_idempotency_key_key ON public.saas_payments USING btree (idempotency_key)
- CREATE UNIQUE INDEX saas_payments_pkey ON public.saas_payments USING btree (id)

#### 58. saas_plans

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; code text NOT NULL; name text NOT NULL; price_cents integer NOT NULL; billing_cycle_months integer NOT NULL; included_modules ARRAY NOT NULL; max_students integer NOT NULL; is_trial_plan boolean NOT NULL; is_active boolean NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- saas_plans_code_key: UNIQUE (code)
- saas_plans_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX saas_plans_code_key ON public.saas_plans USING btree (code)
- CREATE UNIQUE INDEX saas_plans_pkey ON public.saas_plans USING btree (id)

#### 59. saas_prospect_events

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; prospect_id uuid NOT NULL; from_stage text; to_stage text NOT NULL; note text; actor_user_id uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- saas_prospect_events_actor_user_id_fkey: FOREIGN KEY (actor_user_id) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_prospect_events_pkey: PRIMARY KEY (id)
- saas_prospect_events_prospect_id_fkey: FOREIGN KEY (prospect_id) REFERENCES saas_prospects(id) ON DELETE RESTRICT

Index :
- CREATE INDEX idx_saas_prospect_events_prospect_created ON public.saas_prospect_events USING btree (prospect_id, created_at DESC)
- CREATE UNIQUE INDEX saas_prospect_events_pkey ON public.saas_prospect_events USING btree (id)

#### 60. saas_prospects

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_name text NOT NULL; contact_name text NOT NULL; contact_email text NOT NULL; contact_phone text; city text; country_code character NOT NULL; stage text NOT NULL; assigned_to uuid; notes text; created_at timestamp with time zone NOT NULL; converted_school_id uuid; converted_at timestamp with time zone; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- saas_prospects_assigned_to_fkey: FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- saas_prospects_converted_school_id_fkey: FOREIGN KEY (converted_school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_prospects_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX idx_saas_prospects_converted_school_unique ON public.saas_prospects USING btree (converted_school_id) WHERE (converted_school_id IS NOT NULL)
- CREATE UNIQUE INDEX saas_prospects_pkey ON public.saas_prospects USING btree (id)

#### 61. saas_subscriptions

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; plan_id uuid NOT NULL; status USER-DEFINED NOT NULL; starts_on date NOT NULL; ends_on date NOT NULL; auto_renew boolean NOT NULL; revision integer NOT NULL; created_at timestamp with time zone NOT NULL; currency_code character NOT NULL; agreed_amount_cents integer; agreement_id uuid

Contraintes et relations :
- saas_subscriptions_agreement_id_fkey: FOREIGN KEY (agreement_id) REFERENCES saas_commercial_agreements(id) ON DELETE RESTRICT
- saas_subscriptions_pkey: PRIMARY KEY (id)
- saas_subscriptions_plan_id_fkey: FOREIGN KEY (plan_id) REFERENCES saas_plans(id) ON DELETE RESTRICT
- saas_subscriptions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX saas_subscriptions_pkey ON public.saas_subscriptions USING btree (id)

#### 62. saas_support_tickets

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; created_by uuid NOT NULL; assigned_to uuid; subject text NOT NULL; priority text NOT NULL; status text NOT NULL; created_at timestamp with time zone NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- saas_support_tickets_assigned_to_fkey: FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- saas_support_tickets_created_by_fkey: FOREIGN KEY (created_by) REFERENCES profiles(id)
- saas_support_tickets_pkey: PRIMARY KEY (id)
- saas_support_tickets_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL

Index :
- CREATE UNIQUE INDEX saas_support_tickets_pkey ON public.saas_support_tickets USING btree (id)

#### 63. school_branding

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : school_id uuid NOT NULL; draft jsonb NOT NULL; published jsonb NOT NULL; version integer NOT NULL; published_at timestamp with time zone; updated_at timestamp with time zone NOT NULL; updated_by uuid

Contraintes et relations :
- school_branding_pkey: PRIMARY KEY (school_id)
- school_branding_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_branding_updated_by_fkey: FOREIGN KEY (updated_by) REFERENCES auth.users(id)

Index :
- CREATE UNIQUE INDEX school_branding_pkey ON public.school_branding USING btree (school_id)

#### 64. school_cash_registers

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; opened_by uuid NOT NULL; closed_by uuid; opening_balance_cents integer NOT NULL; closing_balance_cents integer; status text NOT NULL; opened_at timestamp with time zone NOT NULL; closed_at timestamp with time zone

Contraintes et relations :
- school_cash_registers_closed_by_fkey: FOREIGN KEY (closed_by) REFERENCES profiles(id)
- school_cash_registers_opened_by_fkey: FOREIGN KEY (opened_by) REFERENCES profiles(id)
- school_cash_registers_pkey: PRIMARY KEY (id)
- school_cash_registers_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_cash_registers_pkey ON public.school_cash_registers USING btree (id)
- CREATE UNIQUE INDEX sms_one_open_cash_register_per_school ON public.school_cash_registers USING btree (school_id) WHERE (status = 'open'::text)

#### 65. school_credit_counters

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : school_id uuid NOT NULL; last_number bigint NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_credit_counters_pkey: PRIMARY KEY (school_id)
- school_credit_counters_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_credit_counters_pkey ON public.school_credit_counters USING btree (school_id)

#### 66. school_document_grants

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; storage_bucket text NOT NULL; storage_path text NOT NULL; user_id uuid NOT NULL; granted_by uuid NOT NULL; reason text; expires_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_document_grants_granted_by_fkey: FOREIGN KEY (granted_by) REFERENCES auth.users(id)
- school_document_grants_pkey: PRIMARY KEY (id)
- school_document_grants_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_document_grants_storage_bucket_storage_path_user_id_key: UNIQUE (storage_bucket, storage_path, user_id)
- school_document_grants_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_document_grants_pkey ON public.school_document_grants USING btree (id)
- CREATE UNIQUE INDEX school_document_grants_storage_bucket_storage_path_user_id_key ON public.school_document_grants USING btree (storage_bucket, storage_path, user_id)

#### 67. school_documents

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; owner_entity_type text NOT NULL; owner_entity_id uuid; storage_bucket text NOT NULL; storage_path text NOT NULL; file_name text NOT NULL; mime_type text NOT NULL; size_bytes bigint NOT NULL; uploaded_by uuid NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_documents_pkey: PRIMARY KEY (id)
- school_documents_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_documents_uploaded_by_fkey: FOREIGN KEY (uploaded_by) REFERENCES profiles(id)

Index :
- CREATE UNIQUE INDEX school_documents_pkey ON public.school_documents USING btree (id)

#### 68. school_expenses

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; category text NOT NULL; label text NOT NULL; amount_cents integer NOT NULL; status text NOT NULL; requested_by uuid NOT NULL; approved_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_expenses_approved_by_fkey: FOREIGN KEY (approved_by) REFERENCES profiles(id)
- school_expenses_pkey: PRIMARY KEY (id)
- school_expenses_requested_by_fkey: FOREIGN KEY (requested_by) REFERENCES profiles(id)
- school_expenses_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_expenses_pkey ON public.school_expenses USING btree (id)

#### 69. school_fee_schedules

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; academic_year_id uuid NOT NULL; level_name text NOT NULL; fee_type text NOT NULL; label text NOT NULL; amount_cents integer NOT NULL; installments_count integer NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_fee_schedules_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- school_fee_schedules_pkey: PRIMARY KEY (id)
- school_fee_schedules_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_fee_schedules_pkey ON public.school_fee_schedules USING btree (id)

#### 70. school_groups

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; code text NOT NULL; name text NOT NULL; owner_user_id uuid NOT NULL; shared_policies jsonb NOT NULL; created_at timestamp with time zone NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_groups_code_key: UNIQUE (code)
- school_groups_owner_user_id_fkey: FOREIGN KEY (owner_user_id) REFERENCES profiles(id)
- school_groups_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX school_groups_code_key ON public.school_groups USING btree (code)
- CREATE UNIQUE INDEX school_groups_pkey ON public.school_groups USING btree (id)

#### 71. school_invoice_counters

Domaine : Finance. RLS : activée.

Colonnes : school_id uuid NOT NULL; last_number bigint NOT NULL

Contraintes et relations :
- school_invoice_counters_pkey: PRIMARY KEY (school_id)
- school_invoice_counters_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_invoice_counters_pkey ON public.school_invoice_counters USING btree (school_id)

#### 72. school_invoices

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; academic_year_id uuid NOT NULL; student_id uuid NOT NULL; invoice_number text NOT NULL; due_date date NOT NULL; total_cents integer NOT NULL; paid_cents integer NOT NULL; status USER-DEFINED NOT NULL; created_at timestamp with time zone NOT NULL; origin_invoice_id uuid; credit_note_number text; reason text; fee_schedule_id uuid; installment_no integer; label text

Contraintes et relations :
- school_invoices_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- school_invoices_fee_schedule_id_fkey: FOREIGN KEY (fee_schedule_id) REFERENCES school_fee_schedules(id)
- school_invoices_origin_invoice_id_fkey: FOREIGN KEY (origin_invoice_id) REFERENCES school_invoices(id)
- school_invoices_pkey: PRIMARY KEY (id)
- school_invoices_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_invoices_school_id_invoice_number_key: UNIQUE (school_id, invoice_number)
- school_invoices_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE RESTRICT

Index :
- CREATE UNIQUE INDEX school_invoices_credit_note_number_uq ON public.school_invoices USING btree (credit_note_number) WHERE (credit_note_number IS NOT NULL)
- CREATE UNIQUE INDEX school_invoices_pkey ON public.school_invoices USING btree (id)
- CREATE UNIQUE INDEX school_invoices_schedule_installment_uq ON public.school_invoices USING btree (fee_schedule_id, installment_no) WHERE (fee_schedule_id IS NOT NULL)
- CREATE UNIQUE INDEX school_invoices_school_id_invoice_number_key ON public.school_invoices USING btree (school_id, invoice_number)

#### 73. school_membership_audit

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id bigint NOT NULL; school_id uuid NOT NULL; target_user_id uuid NOT NULL; changed_by uuid NOT NULL; old_role text; old_status text; new_role text NOT NULL; new_status text NOT NULL; changed_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_membership_audit_changed_by_fkey: FOREIGN KEY (changed_by) REFERENCES auth.users(id)
- school_membership_audit_pkey: PRIMARY KEY (id)
- school_membership_audit_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)
- school_membership_audit_target_user_id_fkey: FOREIGN KEY (target_user_id) REFERENCES auth.users(id)

Index :
- CREATE UNIQUE INDEX school_membership_audit_pkey ON public.school_membership_audit USING btree (id)

#### 74. school_memberships

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; user_id uuid NOT NULL; school_id uuid NOT NULL; role text NOT NULL; status text NOT NULL; effective_from timestamp with time zone NOT NULL; effective_to timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_memberships_pkey: PRIMARY KEY (id)
- school_memberships_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_memberships_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
- school_memberships_user_id_school_id_key: UNIQUE (user_id, school_id)

Index :
- CREATE UNIQUE INDEX school_memberships_pkey ON public.school_memberships USING btree (id)
- CREATE INDEX school_memberships_school_role_idx ON public.school_memberships USING btree (school_id, role, status)
- CREATE UNIQUE INDEX school_memberships_user_id_school_id_key ON public.school_memberships USING btree (user_id, school_id)

#### 75. school_modules

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; module_id character varying; is_enabled boolean; activated_at timestamp with time zone; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_modules_module_id_fkey: FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
- school_modules_pkey: PRIMARY KEY (id)
- school_modules_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_modules_school_id_module_id_key: UNIQUE (school_id, module_id)

Index :
- CREATE INDEX idx_school_modules_module ON public.school_modules USING btree (module_id)
- CREATE INDEX idx_school_modules_school ON public.school_modules USING btree (school_id)
- CREATE UNIQUE INDEX school_modules_pkey ON public.school_modules USING btree (id)
- CREATE UNIQUE INDEX school_modules_school_id_module_id_key ON public.school_modules USING btree (school_id, module_id)

### REF-003-B4 — Tables 76 à 95

#### 76. school_payments

Domaine : Finance. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; invoice_id uuid NOT NULL; amount_cents integer NOT NULL; idempotency_key text NOT NULL; method USER-DEFINED NOT NULL; reference text; status USER-DEFINED NOT NULL; recorded_by uuid NOT NULL; paid_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_payments_invoice_id_fkey: FOREIGN KEY (invoice_id) REFERENCES school_invoices(id) ON DELETE RESTRICT
- school_payments_pkey: PRIMARY KEY (id)
- school_payments_recorded_by_fkey: FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- school_payments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_payments_school_id_idempotency_key_key: UNIQUE (school_id, idempotency_key)

Index :
- CREATE UNIQUE INDEX school_payments_pkey ON public.school_payments USING btree (id)
- CREATE UNIQUE INDEX school_payments_school_id_idempotency_key_key ON public.school_payments USING btree (school_id, idempotency_key)

#### 77. school_roles

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; code text NOT NULL; origin text NOT NULL; route text NOT NULL; label text NOT NULL; is_sensitive boolean NOT NULL; created_at timestamp with time zone NOT NULL; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_roles_pkey: PRIMARY KEY (id)
- school_roles_school_id_code_key: UNIQUE (school_id, code)
- school_roles_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- v2_role_school_unique: UNIQUE (id, school_id)

Index :
- CREATE UNIQUE INDEX school_roles_pkey ON public.school_roles USING btree (id)
- CREATE UNIQUE INDEX school_roles_school_id_code_key ON public.school_roles USING btree (school_id, code)
- CREATE UNIQUE INDEX v2_role_school_unique ON public.school_roles USING btree (id, school_id)

#### 78. school_scholarships

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; academic_year_id uuid NOT NULL; label text NOT NULL; discount_percent numeric; discount_cents integer; approved_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_scholarships_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- school_scholarships_approved_by_fkey: FOREIGN KEY (approved_by) REFERENCES profiles(id)
- school_scholarships_pkey: PRIMARY KEY (id)
- school_scholarships_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_scholarships_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX school_scholarships_pkey ON public.school_scholarships USING btree (id)

#### 79. school_tasks

Domaine : Communication. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; title text NOT NULL; assigned_to uuid; due_date date; status text NOT NULL; created_by uuid NOT NULL; created_at timestamp with time zone NOT NULL; description text; priority text NOT NULL; due_at timestamp with time zone; assignee_user_id uuid; escalated_at timestamp with time zone; completed_at timestamp with time zone; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- school_tasks_assigned_to_fkey: FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- school_tasks_assignee_user_id_fkey: FOREIGN KEY (assignee_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- school_tasks_created_by_fkey: FOREIGN KEY (created_by) REFERENCES profiles(id)
- school_tasks_pkey: PRIMARY KEY (id)
- school_tasks_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE INDEX idx_school_tasks_due ON public.school_tasks USING btree (school_id, due_at) WHERE ((due_at IS NOT NULL) AND (status <> ALL (ARRAY['done'::text, 'cancelled'::text])))
- CREATE INDEX idx_school_tasks_school_status ON public.school_tasks USING btree (school_id, status)
- CREATE UNIQUE INDEX school_tasks_pkey ON public.school_tasks USING btree (id)

#### 80. schools

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; name character varying NOT NULL; slug character varying NOT NULL; logo_url text; primary_color character varying; secondary_color character varying; phone character varying; email character varying; address text; is_active boolean; created_at timestamp with time zone; updated_at timestamp with time zone; city text; currency text; code text; group_id uuid; owner_user_id uuid; status USER-DEFINED NOT NULL; official_name text; commercial_name text; banner_url text; accent_color text NOT NULL; country_code character NOT NULL; currency_code character NOT NULL; timezone text NOT NULL; enabled_modules ARRAY NOT NULL

Contraintes et relations :
- schools_group_id_fkey: FOREIGN KEY (group_id) REFERENCES school_groups(id) ON DELETE SET NULL
- schools_owner_user_id_fkey: FOREIGN KEY (owner_user_id) REFERENCES profiles(id)
- schools_pkey: PRIMARY KEY (id)
- schools_slug_key: UNIQUE (slug)

Index :
- CREATE UNIQUE INDEX idx_schools_code_unique ON public.schools USING btree (code) WHERE (code IS NOT NULL)
- CREATE INDEX idx_schools_is_active ON public.schools USING btree (is_active)
- CREATE INDEX idx_schools_slug ON public.schools USING btree (slug)
- CREATE UNIQUE INDEX schools_pkey ON public.schools USING btree (id)
- CREATE UNIQUE INDEX schools_slug_key ON public.schools USING btree (slug)

#### 81. student_canteen_subscriptions

Domaine : Logistique. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; plan_id uuid; start_date date NOT NULL; end_date date; status text NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- student_canteen_subscriptions_pkey: PRIMARY KEY (id)
- student_canteen_subscriptions_plan_id_fkey: FOREIGN KEY (plan_id) REFERENCES canteen_plans(id) ON DELETE SET NULL
- student_canteen_subscriptions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- student_canteen_subscriptions_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX student_canteen_subscriptions_pkey ON public.student_canteen_subscriptions USING btree (id)

#### 82. student_enrollments

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; academic_year_id uuid NOT NULL; class_id uuid NOT NULL; status text NOT NULL; enrolled_on date NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- enrollment_class_same_school: FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- enrollment_student_same_school: FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)
- student_enrollments_academic_year_id_school_id_fkey: FOREIGN KEY (academic_year_id, school_id) REFERENCES academic_years(id, school_id)
- student_enrollments_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id)
- student_enrollments_pkey: PRIMARY KEY (id)
- student_enrollments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)
- student_enrollments_student_id_academic_year_id_key: UNIQUE (student_id, academic_year_id)
- student_enrollments_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id)

Index :
- CREATE UNIQUE INDEX student_enrollments_pkey ON public.student_enrollments USING btree (id)
- CREATE INDEX student_enrollments_school_year_idx ON public.student_enrollments USING btree (school_id, academic_year_id, class_id)
- CREATE UNIQUE INDEX student_enrollments_student_id_academic_year_id_key ON public.student_enrollments USING btree (student_id, academic_year_id)

#### 83. student_guardians

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; student_id uuid NOT NULL; guardian_id uuid NOT NULL; relationship text NOT NULL; is_primary boolean NOT NULL; is_financial_responsible boolean NOT NULL

Contraintes et relations :
- student_guardians_guardian_id_fkey: FOREIGN KEY (guardian_id) REFERENCES guardians(id) ON DELETE CASCADE
- student_guardians_pkey: PRIMARY KEY (id)
- student_guardians_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- student_guardians_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- student_guardians_student_id_guardian_id_key: UNIQUE (student_id, guardian_id)

Index :
- CREATE UNIQUE INDEX student_guardians_pkey ON public.student_guardians USING btree (id)
- CREATE UNIQUE INDEX student_guardians_student_id_guardian_id_key ON public.student_guardians USING btree (student_id, guardian_id)

#### 84. students

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; class_id uuid; matricule character varying NOT NULL; first_name character varying NOT NULL; last_name character varying NOT NULL; gender character varying; birth_date date; parent_name character varying; parent_phone character varying; parent_email character varying; is_active boolean NOT NULL; created_at timestamp with time zone; parent_user_id uuid; status character varying NOT NULL; address text; medical_notes text; remarks text; student_number text; user_id uuid; updated_at timestamp with time zone NOT NULL

Contraintes et relations :
- students_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE SET NULL
- students_parent_user_id_fkey: FOREIGN KEY (parent_user_id) REFERENCES auth.users(id) ON DELETE SET NULL
- students_pkey: PRIMARY KEY (id)
- students_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- students_school_id_matricule_key: UNIQUE (school_id, matricule)
- students_user_id_fkey: FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL
- v1_student_class_same_school: FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)

Index :
- CREATE INDEX idx_students_class ON public.students USING btree (class_id)
- CREATE INDEX idx_students_matricule ON public.students USING btree (matricule)
- CREATE INDEX idx_students_parent_user ON public.students USING btree (parent_user_id)
- CREATE INDEX idx_students_school ON public.students USING btree (school_id)
- CREATE UNIQUE INDEX students_id_school_unique ON public.students USING btree (id, school_id)
- CREATE UNIQUE INDEX students_pkey ON public.students USING btree (id)
- CREATE UNIQUE INDEX students_school_id_matricule_key ON public.students USING btree (school_id, matricule)
- CREATE UNIQUE INDEX v1_students_school_matricule_unique ON public.students USING btree (school_id, matricule) WHERE (school_id IS NOT NULL)

#### 85. subjects

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid; name character varying NOT NULL; code character varying; created_at timestamp with time zone; coefficient numeric; default_color character varying; name_ar text; name_en text; is_active boolean NOT NULL

Contraintes et relations :
- subjects_pkey: PRIMARY KEY (id)
- subjects_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE INDEX idx_subjects_school ON public.subjects USING btree (school_id)
- CREATE UNIQUE INDEX subjects_id_school_unique ON public.subjects USING btree (id, school_id)
- CREATE UNIQUE INDEX subjects_pkey ON public.subjects USING btree (id)
- CREATE UNIQUE INDEX v1_subject_school_code_unique ON public.subjects USING btree (school_id, code) WHERE (code IS NOT NULL)

#### 86. teachers

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; user_id uuid; first_name text NOT NULL; last_name text NOT NULL; email text; phone text; specialty text; created_at timestamp with time zone

Contraintes et relations :
- teachers_pkey: PRIMARY KEY (id)
- teachers_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- teachers_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL

Index :
- CREATE INDEX idx_teachers_school ON public.teachers USING btree (school_id)
- CREATE UNIQUE INDEX teachers_pkey ON public.teachers USING btree (id)
- CREATE UNIQUE INDEX v1_teachers_school_id_unique ON public.teachers USING btree (id, school_id)
- CREATE UNIQUE INDEX v1_teachers_school_user_unique ON public.teachers USING btree (school_id, user_id) WHERE (user_id IS NOT NULL)

#### 87. timetable_slots

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; class_id uuid NOT NULL; subject_id uuid NOT NULL; teacher_id uuid; room_id uuid; day_of_week integer NOT NULL; start_time time without time zone NOT NULL; end_time time without time zone NOT NULL; color text; created_at timestamp with time zone; academic_year_id uuid; teacher_user_id uuid

Contraintes et relations :
- timetable_slots_academic_year_id_fkey: FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- timetable_slots_class_id_fkey: FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- timetable_slots_pkey: PRIMARY KEY (id)
- timetable_slots_room_id_fkey: FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE SET NULL
- timetable_slots_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- timetable_slots_subject_id_fkey: FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- timetable_slots_teacher_id_fkey: FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL
- timetable_slots_teacher_user_id_fkey: FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL

Index :
- CREATE INDEX idx_timetable_class ON public.timetable_slots USING btree (class_id)
- CREATE INDEX idx_timetable_day ON public.timetable_slots USING btree (day_of_week)
- CREATE INDEX idx_timetable_room ON public.timetable_slots USING btree (room_id)
- CREATE INDEX idx_timetable_school ON public.timetable_slots USING btree (school_id)
- CREATE INDEX idx_timetable_teacher ON public.timetable_slots USING btree (teacher_id)
- CREATE UNIQUE INDEX timetable_slots_pkey ON public.timetable_slots USING btree (id)

#### 88. transport_enrollments

Domaine : Pédagogie. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; route_id uuid NOT NULL; student_id uuid NOT NULL; stop_name text NOT NULL; active boolean NOT NULL

Contraintes et relations :
- transport_enrollments_pkey: PRIMARY KEY (id)
- transport_enrollments_route_id_fkey: FOREIGN KEY (route_id) REFERENCES transport_routes(id) ON DELETE CASCADE
- transport_enrollments_route_id_student_id_key: UNIQUE (route_id, student_id)
- transport_enrollments_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- transport_enrollments_student_id_fkey: FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX transport_enrollments_pkey ON public.transport_enrollments USING btree (id)
- CREATE UNIQUE INDEX transport_enrollments_route_id_student_id_key ON public.transport_enrollments USING btree (route_id, student_id)

#### 89. transport_routes

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; code text NOT NULL; label text NOT NULL; driver_name text; vehicle_plate text; capacity integer NOT NULL

Contraintes et relations :
- transport_routes_pkey: PRIMARY KEY (id)
- transport_routes_school_id_code_key: UNIQUE (school_id, code)
- transport_routes_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE

Index :
- CREATE UNIQUE INDEX transport_routes_pkey ON public.transport_routes USING btree (id)
- CREATE UNIQUE INDEX transport_routes_school_id_code_key ON public.transport_routes USING btree (school_id, code)

#### 90. user_modules

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; user_id uuid NOT NULL; school_id uuid NOT NULL; module_id text NOT NULL; created_at timestamp with time zone

Contraintes et relations :
- user_modules_pkey: PRIMARY KEY (id)
- user_modules_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- user_modules_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
- user_modules_user_id_school_id_module_id_key: UNIQUE (user_id, school_id, module_id)

Index :
- CREATE INDEX idx_user_modules_module_id ON public.user_modules USING btree (module_id)
- CREATE INDEX idx_user_modules_school_id ON public.user_modules USING btree (school_id)
- CREATE INDEX idx_user_modules_user_id ON public.user_modules USING btree (user_id)
- CREATE UNIQUE INDEX user_modules_pkey ON public.user_modules USING btree (id)
- CREATE UNIQUE INDEX user_modules_user_id_school_id_module_id_key ON public.user_modules USING btree (user_id, school_id, module_id)

#### 91. user_profiles

Domaine : Transversal / à qualifier. RLS : activée.

Colonnes : id uuid NOT NULL; user_id uuid NOT NULL; full_name text; role text NOT NULL; school_id uuid; created_at timestamp with time zone

Contraintes et relations :
- user_profiles_pkey: PRIMARY KEY (id)
- user_profiles_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL
- user_profiles_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
- user_profiles_user_id_key: UNIQUE (user_id)

Index :
- CREATE INDEX idx_user_profiles_role ON public.user_profiles USING btree (role)
- CREATE INDEX idx_user_profiles_school_id ON public.user_profiles USING btree (school_id)
- CREATE INDEX idx_user_profiles_user_id ON public.user_profiles USING btree (user_id)
- CREATE UNIQUE INDEX user_profiles_pkey ON public.user_profiles USING btree (id)
- CREATE UNIQUE INDEX user_profiles_user_id_key ON public.user_profiles USING btree (user_id)

#### 92. v1_grade_revisions

Domaine : Pédagogie. RLS : activée.

Colonnes : id bigint NOT NULL; school_id uuid NOT NULL; grade_id uuid NOT NULL; changed_by uuid NOT NULL; previous_score numeric; updated_score numeric; previous_comment text; updated_comment text; changed_at timestamp with time zone NOT NULL

Contraintes et relations :
- v1_grade_revisions_changed_by_fkey: FOREIGN KEY (changed_by) REFERENCES auth.users(id)
- v1_grade_revisions_grade_id_fkey: FOREIGN KEY (grade_id) REFERENCES grades(id)
- v1_grade_revisions_pkey: PRIMARY KEY (id)
- v1_grade_revisions_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)

Index :
- CREATE UNIQUE INDEX v1_grade_revisions_pkey ON public.v1_grade_revisions USING btree (id)

#### 93. v1_platform_school_audit

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; actor_id uuid NOT NULL; action text NOT NULL; before_data jsonb; after_data jsonb; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- v1_platform_school_audit_actor_id_fkey: FOREIGN KEY (actor_id) REFERENCES auth.users(id)
- v1_platform_school_audit_pkey: PRIMARY KEY (id)
- v1_platform_school_audit_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id)

Index :
- CREATE UNIQUE INDEX v1_platform_school_audit_pkey ON public.v1_platform_school_audit USING btree (id)

#### 94. v2_platform_audit

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; actor_id uuid NOT NULL; action text NOT NULL; target_type text NOT NULL; target_id text; details jsonb NOT NULL; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- v2_platform_audit_actor_id_fkey: FOREIGN KEY (actor_id) REFERENCES auth.users(id)
- v2_platform_audit_pkey: PRIMARY KEY (id)

Index :
- CREATE UNIQUE INDEX v2_platform_audit_pkey ON public.v2_platform_audit USING btree (id)

#### 95. v4_school_responsibilities

Domaine : Gouvernance / sécurité. RLS : activée.

Colonnes : id uuid NOT NULL; school_id uuid NOT NULL; responsibility_code text NOT NULL; role_code text NOT NULL; created_by uuid; created_at timestamp with time zone NOT NULL

Contraintes et relations :
- v4_school_responsibilities_pkey: PRIMARY KEY (id)
- v4_school_responsibilities_school_id_fkey: FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- v4_school_responsibilities_school_id_responsibility_code_ro_key: UNIQUE (school_id, responsibility_code, role_code)

Index :
- CREATE UNIQUE INDEX v4_school_responsibilities_pkey ON public.v4_school_responsibilities USING btree (id)
- CREATE UNIQUE INDEX v4_school_responsibilities_school_id_responsibility_code_ro_key ON public.v4_school_responsibilities USING btree (school_id, responsibility_code, role_code)

## 3. Fonctions et RPC

### REF-003-C1/C2 — Fonctions 1 à 100

Ordre : proname puis OID (surcharges). Métadonnées pg_proc, droits effectifs via has_function_privilege (héritage inclus), PUBLIC via ACL explicite ou par défaut. Une autorisation EXECUTE ne garantit pas la réussite d'un appel. search_path absent signifie aucune configuration locale de la routine, pas nécessairement un chemin vide. Les routines d'extension ne sont pas automatiquement des RPC métier. Domaine indicatif par nom ; les corps SQL et autres rôles personnalisés ne sont pas audités ici. OID propre à DEV.

#### REF-003-C1 — 1 à 50

##### Fonction 1 — _saas_actor_profile_id

- OID : 23008 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `_saas_actor_profile_id() → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 2 — array_to_halfvec

- OID : 19669 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_halfvec(integer[], integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 3 — array_to_halfvec

- OID : 19670 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_halfvec(real[], integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 4 — array_to_halfvec

- OID : 19671 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_halfvec(double precision[], integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 5 — array_to_halfvec

- OID : 19672 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_halfvec(numeric[], integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 6 — array_to_sparsevec

- OID : 19793 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_sparsevec(integer[], integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 7 — array_to_sparsevec

- OID : 19794 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_sparsevec(real[], integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 8 — array_to_sparsevec

- OID : 19795 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_sparsevec(double precision[], integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 9 — array_to_sparsevec

- OID : 19796 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_sparsevec(numeric[], integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 10 — array_to_vector

- OID : 19554 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_vector(integer[], integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 11 — array_to_vector

- OID : 19555 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_vector(real[], integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 12 — array_to_vector

- OID : 19556 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_vector(double precision[], integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 13 — array_to_vector

- OID : 19557 ; domaine : Extension vector ; kind : f.
- Signature : `array_to_vector(numeric[], integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 14 — avg

- OID : 19551 ; domaine : Extension vector ; kind : a.
- Signature : `avg(vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 15 — avg

- OID : 19664 ; domaine : Extension vector ; kind : a.
- Signature : `avg(halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 16 — binary_quantize

- OID : 19532 ; domaine : Extension vector ; kind : f.
- Signature : `binary_quantize(vector) → bit`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 17 — binary_quantize

- OID : 19645 ; domaine : Extension vector ; kind : f.
- Signature : `binary_quantize(halfvec) → bit`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 18 — cosine_distance

- OID : 19527 ; domaine : Extension vector ; kind : f.
- Signature : `cosine_distance(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 19 — cosine_distance

- OID : 19640 ; domaine : Extension vector ; kind : f.
- Signature : `cosine_distance(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 20 — cosine_distance

- OID : 19775 ; domaine : Extension vector ; kind : f.
- Signature : `cosine_distance(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 21 — debug_rls_context

- OID : 20748 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `debug_rls_context() → json`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\"","row_security=off"]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 22 — get_user_school_id

- OID : 20749 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `get_user_school_id() → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\"","row_security=off"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 23 — guard_delegation_lifecycle

- OID : 23083 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `guard_delegation_lifecycle() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 24 — halfvec

- OID : 19666 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec(halfvec, integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 25 — halfvec_accum

- OID : 19661 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_accum(double precision[], halfvec) → double precision[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 26 — halfvec_add

- OID : 19647 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_add(halfvec, halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 27 — halfvec_avg

- OID : 19662 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_avg(double precision[]) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 28 — halfvec_cmp

- OID : 19657 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_cmp(halfvec, halfvec) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 29 — halfvec_combine

- OID : 19663 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_combine(double precision[], double precision[]) → double precision[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 30 — halfvec_concat

- OID : 19650 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_concat(halfvec, halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 31 — halfvec_eq

- OID : 19653 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_eq(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 32 — halfvec_ge

- OID : 19655 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_ge(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 33 — halfvec_gt

- OID : 19656 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_gt(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 34 — halfvec_in

- OID : 19632 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_in(cstring, oid, integer) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 35 — halfvec_l2_squared_distance

- OID : 19658 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_l2_squared_distance(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 36 — halfvec_le

- OID : 19652 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_le(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 37 — halfvec_lt

- OID : 19651 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_lt(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 38 — halfvec_mul

- OID : 19649 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_mul(halfvec, halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 39 — halfvec_ne

- OID : 19654 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_ne(halfvec, halfvec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 40 — halfvec_negative_inner_product

- OID : 19659 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_negative_inner_product(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 41 — halfvec_out

- OID : 19633 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_out(halfvec) → cstring`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 42 — halfvec_recv

- OID : 19635 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_recv(internal, oid, integer) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 43 — halfvec_send

- OID : 19636 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_send(halfvec) → bytea`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 44 — halfvec_spherical_distance

- OID : 19660 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_spherical_distance(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 45 — halfvec_sub

- OID : 19648 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_sub(halfvec, halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 46 — halfvec_to_float4

- OID : 19673 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_to_float4(halfvec, integer, boolean) → real[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 47 — halfvec_to_sparsevec

- OID : 19791 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_to_sparsevec(halfvec, integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 48 — halfvec_to_vector

- OID : 19667 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_to_vector(halfvec, integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 49 — halfvec_typmod_in

- OID : 19634 ; domaine : Extension vector ; kind : f.
- Signature : `halfvec_typmod_in(cstring[]) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 50 — hamming_distance

- OID : 19746 ; domaine : Extension vector ; kind : f.
- Signature : `hamming_distance(bit, bit) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

#### REF-003-C2 — 51 à 100

##### Fonction 51 — has_school_membership

- OID : 20750 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `has_school_membership(p_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 52 — has_school_role

- OID : 20751 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `has_school_role(p_school_id uuid, p_roles text[]) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 53 — hnsw_bit_support

- OID : 19586 ; domaine : Extension vector ; kind : f.
- Signature : `hnsw_bit_support(internal) → internal`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 54 — hnsw_halfvec_support

- OID : 19585 ; domaine : Extension vector ; kind : f.
- Signature : `hnsw_halfvec_support(internal) → internal`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 55 — hnsw_sparsevec_support

- OID : 19587 ; domaine : Extension vector ; kind : f.
- Signature : `hnsw_sparsevec_support(internal) → internal`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 56 — hnswhandler

- OID : 19581 ; domaine : Extension vector ; kind : f.
- Signature : `hnswhandler(internal) → index_am_handler`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 57 — inner_product

- OID : 19526 ; domaine : Extension vector ; kind : f.
- Signature : `inner_product(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 58 — inner_product

- OID : 19639 ; domaine : Extension vector ; kind : f.
- Signature : `inner_product(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 59 — inner_product

- OID : 19774 ; domaine : Extension vector ; kind : f.
- Signature : `inner_product(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 60 — invoice_status

- OID : 20752 ; domaine : Finance ; kind : f.
- Signature : `invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) → text`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 61 — is_aal2_verified

- OID : 20753 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `is_aal2_verified() → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 62 — is_parent_of_student

- OID : 20754 ; domaine : Pédagogie ; kind : f.
- Signature : `is_parent_of_student(p_student_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 63 — is_platform_admin

- OID : 20755 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_platform_admin() → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 64 — is_school_admin

- OID : 20756 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_school_admin(target_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 65 — is_school_manager

- OID : 20757 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_school_manager(target_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 66 — is_school_member

- OID : 20758 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_school_member(target_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 67 — is_school_owner

- OID : 20759 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_school_owner(p_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 68 — is_school_staff

- OID : 20760 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_school_staff(target_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 69 — is_staff_member

- OID : 20761 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `is_staff_member() → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 70 — is_staff_or_admin

- OID : 20762 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `is_staff_or_admin() → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\"","row_security=off"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 71 — is_strict_school_owner

- OID : 23068 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `is_strict_school_owner(p_school uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 72 — is_student_self

- OID : 20763 ; domaine : Pédagogie ; kind : f.
- Signature : `is_student_self(p_student_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 73 — is_super_admin

- OID : 20764 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `is_super_admin() → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\"","row_security=off"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 74 — ivfflat_bit_support

- OID : 19584 ; domaine : Extension vector ; kind : f.
- Signature : `ivfflat_bit_support(internal) → internal`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 75 — ivfflat_halfvec_support

- OID : 19583 ; domaine : Extension vector ; kind : f.
- Signature : `ivfflat_halfvec_support(internal) → internal`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 76 — ivfflathandler

- OID : 19579 ; domaine : Extension vector ; kind : f.
- Signature : `ivfflathandler(internal) → index_am_handler`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 77 — jaccard_distance

- OID : 19747 ; domaine : Extension vector ; kind : f.
- Signature : `jaccard_distance(bit, bit) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 78 — l1_distance

- OID : 19528 ; domaine : Extension vector ; kind : f.
- Signature : `l1_distance(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 79 — l1_distance

- OID : 19641 ; domaine : Extension vector ; kind : f.
- Signature : `l1_distance(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 80 — l1_distance

- OID : 19776 ; domaine : Extension vector ; kind : f.
- Signature : `l1_distance(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 81 — l2_distance

- OID : 19525 ; domaine : Extension vector ; kind : f.
- Signature : `l2_distance(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 82 — l2_distance

- OID : 19638 ; domaine : Extension vector ; kind : f.
- Signature : `l2_distance(halfvec, halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 83 — l2_distance

- OID : 19773 ; domaine : Extension vector ; kind : f.
- Signature : `l2_distance(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 84 — l2_norm

- OID : 19643 ; domaine : Extension vector ; kind : f.
- Signature : `l2_norm(halfvec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 85 — l2_norm

- OID : 19777 ; domaine : Extension vector ; kind : f.
- Signature : `l2_norm(sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 86 — l2_normalize

- OID : 19531 ; domaine : Extension vector ; kind : f.
- Signature : `l2_normalize(vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 87 — l2_normalize

- OID : 19644 ; domaine : Extension vector ; kind : f.
- Signature : `l2_normalize(halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 88 — l2_normalize

- OID : 19778 ; domaine : Extension vector ; kind : f.
- Signature : `l2_normalize(sparsevec) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 89 — mark_overdue_invoices

- OID : 20765 ; domaine : Finance ; kind : f.
- Signature : `mark_overdue_invoices() → void`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 90 — record_payment

- OID : 20766 ; domaine : Finance ; kind : f.
- Signature : `record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text, p_payment_date date, p_reference text, p_note text, p_recorded_by uuid) → payments`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 91 — saas_complete_invitation_send

- OID : 23063 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_complete_invitation_send(p_send_key uuid, p_is_resend boolean) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 92 — saas_convert_prospect_to_school

- OID : 23014 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_convert_prospect_to_school(p_prospect_id uuid, p_school_name text, p_school_code text, p_city text, p_agreement_id uuid) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 93 — saas_create_subscription_with_invoice

- OID : 23012 ; domaine : Finance ; kind : f.
- Signature : `saas_create_subscription_with_invoice(p_school_id uuid, p_plan_id uuid, p_starts_on date, p_ends_on date, p_agreement_id uuid, p_currency_code character) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 94 — saas_manage_owner_invitation

- OID : 23015 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_manage_owner_invitation(p_action text, p_school_id uuid, p_email text, p_first_name text, p_last_name text, p_accepted_user_id uuid) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 95 — saas_record_payment

- OID : 23010 ; domaine : Finance ; kind : f.
- Signature : `saas_record_payment(p_invoice_id uuid, p_amount_cents integer, p_currency_code character, p_method payment_method, p_reference text, p_idempotency_key text) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 96 — saas_release_invitation_send

- OID : 23064 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_release_invitation_send(p_send_key uuid, p_error text) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 97 — saas_reserve_invitation_send

- OID : 23062 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_reserve_invitation_send(p_school_id uuid, p_email text, p_is_resend boolean) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 98 — saas_transition_school_status

- OID : 23009 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_transition_school_status(p_school_id uuid, p_next_status school_status, p_reason text) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 99 — saas_update_school_modules

- OID : 23032 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `saas_update_school_modules(p_school_id uuid, p_modules text[]) → void`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 100 — search_articles

- OID : 20767 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `search_articles(query_embedding vector, match_threshold double precision, match_count integer) → TABLE(id uuid, article_number character varying, content text, code_name character varying, book character varying, chapter character varying, page_number integer, similarity double precision)`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

### REF-003-C3/C4 — Fonctions 101 à 210

Même méthode et limites que C1/C2. Total public vérifié : 210 routines.

#### REF-003-C3 — 101 à 150

##### Fonction 101 — sms_cancel_school_invoice

- OID : 23310 ; domaine : Finance ; kind : f.
- Signature : `sms_cancel_school_invoice(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_reason text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 102 — sms_close_school_cash_register

- OID : 23137 ; domaine : Finance ; kind : f.
- Signature : `sms_close_school_cash_register(p_school_id uuid, p_register_id uuid, p_closing_balance_cents integer) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 103 — sms_convert_admission

- OID : 23110 ; domaine : Pédagogie ; kind : f.
- Signature : `sms_convert_admission(p_school uuid, p_year uuid, p_admission uuid, p_class uuid, p_student uuid) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 104 — sms_create_school_credit_note

- OID : 23409 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `sms_create_school_credit_note(p_school_id uuid, p_year_id uuid, p_origin_invoice_id uuid, p_amount_cents integer, p_reason text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 105 — sms_create_school_invoice

- OID : 23135 ; domaine : Finance ; kind : f.
- Signature : `sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 106 — sms_create_school_invoice

- OID : 23697 ; domaine : Finance ; kind : f.
- Signature : `sms_create_school_invoice(p_school_id uuid, p_student_id uuid, p_academic_year_id uuid, p_amount_cents integer, p_due_date date, p_label text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui. **Alerte : SECURITY DEFINER accessible à anon, contrôle du corps requis.**

##### Fonction 107 — sms_generate_schedule_invoices

- OID : 23417 ; domaine : Finance ; kind : f.
- Signature : `sms_generate_schedule_invoices(p_school_id uuid, p_year_id uuid, p_student_id uuid, p_first_due_date date, p_interval_days integer) → integer`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 108 — sms_guard_attendance_scope

- OID : 23116 ; domaine : Pédagogie ; kind : f.
- Signature : `sms_guard_attendance_scope() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 109 — sms_guard_enrollment_scope

- OID : 23092 ; domaine : Pédagogie ; kind : f.
- Signature : `sms_guard_enrollment_scope() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 110 — sms_guard_task_assignee_update

- OID : 23292 ; domaine : Communication ; kind : f.
- Signature : `sms_guard_task_assignee_update() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 111 — sms_mark_overdue_school_invoices

- OID : 23320 ; domaine : Finance ; kind : f.
- Signature : `sms_mark_overdue_school_invoices(p_school_id uuid, p_year_id uuid) → integer`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 112 — sms_notify_attendance_late

- OID : 23112 ; domaine : Pédagogie ; kind : f.
- Signature : `sms_notify_attendance_late() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 113 — sms_open_school_cash_register

- OID : 23136 ; domaine : Finance ; kind : f.
- Signature : `sms_open_school_cash_register(p_school_id uuid, p_opening_balance_cents integer) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 114 — sms_prevent_closed_cash_register_mutation

- OID : 23133 ; domaine : Finance ; kind : f.
- Signature : `sms_prevent_closed_cash_register_mutation() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 115 — sms_record_school_payment

- OID : 23109 ; domaine : Finance ; kind : f.
- Signature : `sms_record_school_payment(p_school_id uuid, p_year_id uuid, p_invoice_id uuid, p_amount integer, p_method payment_method, p_reference text, p_key text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 116 — sms_reverse_school_payment

- OID : 23309 ; domaine : Finance ; kind : f.
- Signature : `sms_reverse_school_payment(p_school_id uuid, p_year_id uuid, p_payment_id uuid, p_reason text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 117 — sms_review_attendance_justification

- OID : 23111 ; domaine : Pédagogie ; kind : f.
- Signature : `sms_review_attendance_justification(p_school uuid, p_year uuid, p_id uuid, p_status text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 118 — sparsevec

- OID : 19788 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec(sparsevec, integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 119 — sparsevec_cmp

- OID : 19785 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_cmp(sparsevec, sparsevec) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 120 — sparsevec_eq

- OID : 19781 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_eq(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 121 — sparsevec_ge

- OID : 19783 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_ge(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 122 — sparsevec_gt

- OID : 19784 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_gt(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 123 — sparsevec_in

- OID : 19767 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_in(cstring, oid, integer) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 124 — sparsevec_l2_squared_distance

- OID : 19786 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_l2_squared_distance(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 125 — sparsevec_le

- OID : 19780 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_le(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 126 — sparsevec_lt

- OID : 19779 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_lt(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 127 — sparsevec_ne

- OID : 19782 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_ne(sparsevec, sparsevec) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 128 — sparsevec_negative_inner_product

- OID : 19787 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_negative_inner_product(sparsevec, sparsevec) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 129 — sparsevec_out

- OID : 19768 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_out(sparsevec) → cstring`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 130 — sparsevec_recv

- OID : 19770 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_recv(internal, oid, integer) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 131 — sparsevec_send

- OID : 19771 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_send(sparsevec) → bytea`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 132 — sparsevec_to_halfvec

- OID : 19792 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_to_halfvec(sparsevec, integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 133 — sparsevec_to_vector

- OID : 19790 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_to_vector(sparsevec, integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 134 — sparsevec_typmod_in

- OID : 19769 ; domaine : Extension vector ; kind : f.
- Signature : `sparsevec_typmod_in(cstring[]) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 135 — subvector

- OID : 19533 ; domaine : Extension vector ; kind : f.
- Signature : `subvector(vector, integer, integer) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 136 — subvector

- OID : 19646 ; domaine : Extension vector ; kind : f.
- Signature : `subvector(halfvec, integer, integer) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 137 — sum

- OID : 19552 ; domaine : Extension vector ; kind : a.
- Signature : `sum(vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 138 — sum

- OID : 19665 ; domaine : Extension vector ; kind : a.
- Signature : `sum(halfvec) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 139 — sync_student_active_status

- OID : 20768 ; domaine : Pédagogie ; kind : f.
- Signature : `sync_student_active_status() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 140 — tg_block_commercial_history_mutation

- OID : 23002 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `tg_block_commercial_history_mutation() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 141 — tg_guard_owner_invitation_transition

- OID : 23004 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `tg_guard_owner_invitation_transition() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 142 — tg_guard_school_activation

- OID : 23006 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `tg_guard_school_activation() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 143 — tg_guard_school_commercial_fields

- OID : 23030 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `tg_guard_school_commercial_fields() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 144 — tg_seed_default_school_roles

- OID : 23025 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `tg_seed_default_school_roles() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 145 — tg_seed_school_owner_role

- OID : 23023 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `tg_seed_school_owner_role() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 146 — update_invoice_status

- OID : 20769 ; domaine : Finance ; kind : f.
- Signature : `update_invoice_status() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 147 — update_invoice_status_on_invoice

- OID : 20770 ; domaine : Finance ; kind : f.
- Signature : `update_invoice_status_on_invoice() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 148 — v1_assign_teacher

- OID : 20771 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric) → class_subjects`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 149 — v1_create_class

- OID : 20772 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer) → classes`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 150 — v1_create_evaluation

- OID : 20773 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric) → evaluations`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

#### REF-003-C4 — 151 à 210

##### Fonction 151 — v1_create_invoice

- OID : 20774 ; domaine : Finance ; kind : f.
- Signature : `v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text) → invoices`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 152 — v1_create_student

- OID : 20775 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text) → students`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 153 — v1_create_subject

- OID : 20776 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric) → subjects`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 154 — v1_enroll_student

- OID : 20777 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date) → student_enrollments`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 155 — v1_link_guardian

- OID : 20778 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean) → guardian_relationships`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 156 — v1_manage_academic_year

- OID : 20779 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text) → academic_years`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 157 — v1_manage_school_membership

- OID : 20780 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone) → school_memberships`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 158 — v1_platform_manage_school

- OID : 20781 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean) → schools`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 159 — v1_record_payment

- OID : 20782 ; domaine : Finance ; kind : f.
- Signature : `v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text) → payments`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 160 — v1_register_teacher

- OID : 20783 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text) → teachers`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 161 — v1_save_grade

- OID : 20784 ; domaine : Pédagogie ; kind : f.
- Signature : `v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text) → grades`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 162 — v2_class_open_year

- OID : 20785 ; domaine : Pédagogie ; kind : f.
- Signature : `v2_class_open_year() → trigger`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 163 — v2_platform_execute

- OID : 20786 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v2_platform_execute(p_action text, p_payload jsonb) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 164 — v2_platform_snapshot

- OID : 20788 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v2_platform_snapshot() → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 165 — v3_branding_can_manage

- OID : 20789 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v3_branding_can_manage(p_school_id uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 166 — v3_branding_manage

- OID : 20790 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 167 — v3_branding_public

- OID : 20791 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v3_branding_public(p_school_slug text) → jsonb`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC non. **Alerte : SECURITY DEFINER accessible à anon, contrôle du corps requis.**

##### Fonction 168 — v3_branding_validate_logo

- OID : 20792 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v3_branding_validate_logo() → trigger`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 169 — v3_submit_saas_prospect

- OID : 20793 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) → uuid`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui. **Alerte : SECURITY DEFINER accessible à anon, contrôle du corps requis.**

##### Fonction 170 — v4_attendance_for_slot

- OID : 23097 ; domaine : Pédagogie ; kind : f.
- Signature : `v4_attendance_for_slot(p_school_id uuid, p_slot_id uuid) → SETOF attendance_records`.
- Exécution : SECURITY INVOKER ; propriétaire : postgres.
- search_path : search_path=public ; configuration complète : `["search_path=public"]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 171 — v4_direct_roles

- OID : 22673 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v4_direct_roles(p_school uuid, p_user uuid) → text[]`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated non ; service_role oui ; PUBLIC non.

##### Fonction 172 — v4_has_responsibility

- OID : 22700 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_has_responsibility(p_school uuid, p_code text) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 173 — v4_has_role

- OID : 22675 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v4_has_role(p_school uuid, p_roles text[]) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 174 — v4_is_management

- OID : 22677 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_is_management(p_school uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 175 — v4_is_member

- OID : 22676 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_is_member(p_school uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 176 — v4_is_office_staff

- OID : 22678 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_is_office_staff(p_school uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 177 — v4_module_enabled

- OID : 22681 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_module_enabled(p_school uuid, p_code text) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 178 — v4_roles_for_policy

- OID : 23346 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v4_roles_for_policy(p_school uuid, p_user uuid) → text[]`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 179 — v4_teacher_can

- OID : 22679 ; domaine : Transversal / à qualifier ; kind : f.
- Signature : `v4_teacher_can(p_school uuid, p_class uuid, p_subject uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 180 — v4_teacher_sees_student

- OID : 22680 ; domaine : Pédagogie ; kind : f.
- Signature : `v4_teacher_sees_student(p_school uuid, p_student uuid) → boolean`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 181 — v4_user_roles

- OID : 22674 ; domaine : Gouvernance / sécurité ; kind : f.
- Signature : `v4_user_roles(p_school uuid) → text[]`.
- Exécution : SECURITY DEFINER — sensible ; propriétaire : postgres.
- search_path : search_path="" ; configuration complète : `["search_path=\"\""]`.
- EXECUTE : anon non ; authenticated oui ; service_role oui ; PUBLIC non.

##### Fonction 182 — vector

- OID : 19553 ; domaine : Extension vector ; kind : f.
- Signature : `vector(vector, integer, boolean) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 183 — vector_accum

- OID : 19548 ; domaine : Extension vector ; kind : f.
- Signature : `vector_accum(double precision[], vector) → double precision[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 184 — vector_add

- OID : 19534 ; domaine : Extension vector ; kind : f.
- Signature : `vector_add(vector, vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 185 — vector_avg

- OID : 19549 ; domaine : Extension vector ; kind : f.
- Signature : `vector_avg(double precision[]) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 186 — vector_cmp

- OID : 19544 ; domaine : Extension vector ; kind : f.
- Signature : `vector_cmp(vector, vector) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 187 — vector_combine

- OID : 19550 ; domaine : Extension vector ; kind : f.
- Signature : `vector_combine(double precision[], double precision[]) → double precision[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 188 — vector_concat

- OID : 19537 ; domaine : Extension vector ; kind : f.
- Signature : `vector_concat(vector, vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 189 — vector_dims

- OID : 19529 ; domaine : Extension vector ; kind : f.
- Signature : `vector_dims(vector) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 190 — vector_dims

- OID : 19642 ; domaine : Extension vector ; kind : f.
- Signature : `vector_dims(halfvec) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 191 — vector_eq

- OID : 19540 ; domaine : Extension vector ; kind : f.
- Signature : `vector_eq(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 192 — vector_ge

- OID : 19542 ; domaine : Extension vector ; kind : f.
- Signature : `vector_ge(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 193 — vector_gt

- OID : 19543 ; domaine : Extension vector ; kind : f.
- Signature : `vector_gt(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 194 — vector_in

- OID : 19519 ; domaine : Extension vector ; kind : f.
- Signature : `vector_in(cstring, oid, integer) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 195 — vector_l2_squared_distance

- OID : 19545 ; domaine : Extension vector ; kind : f.
- Signature : `vector_l2_squared_distance(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 196 — vector_le

- OID : 19539 ; domaine : Extension vector ; kind : f.
- Signature : `vector_le(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 197 — vector_lt

- OID : 19538 ; domaine : Extension vector ; kind : f.
- Signature : `vector_lt(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 198 — vector_mul

- OID : 19536 ; domaine : Extension vector ; kind : f.
- Signature : `vector_mul(vector, vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 199 — vector_ne

- OID : 19541 ; domaine : Extension vector ; kind : f.
- Signature : `vector_ne(vector, vector) → boolean`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 200 — vector_negative_inner_product

- OID : 19546 ; domaine : Extension vector ; kind : f.
- Signature : `vector_negative_inner_product(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 201 — vector_norm

- OID : 19530 ; domaine : Extension vector ; kind : f.
- Signature : `vector_norm(vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 202 — vector_out

- OID : 19520 ; domaine : Extension vector ; kind : f.
- Signature : `vector_out(vector) → cstring`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 203 — vector_recv

- OID : 19522 ; domaine : Extension vector ; kind : f.
- Signature : `vector_recv(internal, oid, integer) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 204 — vector_send

- OID : 19523 ; domaine : Extension vector ; kind : f.
- Signature : `vector_send(vector) → bytea`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 205 — vector_spherical_distance

- OID : 19547 ; domaine : Extension vector ; kind : f.
- Signature : `vector_spherical_distance(vector, vector) → double precision`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 206 — vector_sub

- OID : 19535 ; domaine : Extension vector ; kind : f.
- Signature : `vector_sub(vector, vector) → vector`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 207 — vector_to_float4

- OID : 19558 ; domaine : Extension vector ; kind : f.
- Signature : `vector_to_float4(vector, integer, boolean) → real[]`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 208 — vector_to_halfvec

- OID : 19668 ; domaine : Extension vector ; kind : f.
- Signature : `vector_to_halfvec(vector, integer, boolean) → halfvec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 209 — vector_to_sparsevec

- OID : 19789 ; domaine : Extension vector ; kind : f.
- Signature : `vector_to_sparsevec(vector, integer, boolean) → sparsevec`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

##### Fonction 210 — vector_typmod_in

- OID : 19521 ; domaine : Extension vector ; kind : f.
- Signature : `vector_typmod_in(cstring[]) → integer`.
- Exécution : SECURITY INVOKER ; propriétaire : supabase_admin.
- search_path : non configuré localement ; configuration complète : `[]`.
- EXECUTE : anon oui ; authenticated oui ; service_role oui ; PUBLIC oui.

## 4. Anomalies et dettes SQL

### 4.1 — FK sans index couvrant (P1)

186 sur 261 contraintes FK publiques. Critère : absence d'index valide, prêt, non partiel dont les premières colonnes clés correspondent à la FK (ordre quelconque). Ne mesure ni le coût réel ni les index partiels utilisables dans certains cas. Prioriser les tables à fort volume et les suppressions/mises à jour des parents ; vérifier EXPLAIN et statistiques ; créer les index nécessaires via migration revue, éventuellement CONCURRENTLY hors transaction. Ne pas créer 186 index aveuglément.

- admissions / admissions_converted_student_id_fkey : FOREIGN KEY (converted_student_id) REFERENCES students(id)
- admissions / admissions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- admissions / admissions_target_academic_year_id_fkey : FOREIGN KEY (target_academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- announcement_targets / announcement_targets_announcement_id_fkey : FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE
- announcement_targets / announcement_targets_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- announcement_targets / announcement_targets_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- announcements / announcements_created_by_fkey : FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL
- approval_requests / approval_requests_approver_user_id_fkey : FOREIGN KEY (approver_user_id) REFERENCES profiles(id)
- approval_requests / approval_requests_executor_user_id_fkey : FOREIGN KEY (executor_user_id) REFERENCES profiles(id)
- approval_requests / approval_requests_requester_user_id_fkey : FOREIGN KEY (requester_user_id) REFERENCES profiles(id)
- approval_requests / approval_requests_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance / attendance_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES auth.users(id)
- attendance_justifications / attendance_justifications_attendance_record_id_fkey : FOREIGN KEY (attendance_record_id) REFERENCES attendance_records(id) ON DELETE CASCADE
- attendance_justifications / attendance_justifications_reviewed_by_fkey : FOREIGN KEY (reviewed_by) REFERENCES profiles(id)
- attendance_justifications / attendance_justifications_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance_justifications / attendance_justifications_submitted_by_fkey : FOREIGN KEY (submitted_by) REFERENCES profiles(id)
- attendance_records / attendance_records_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- attendance_records / attendance_records_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- attendance_records / attendance_records_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- attendance_records / attendance_records_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- attendance_records / attendance_records_timetable_slot_id_fkey : FOREIGN KEY (timetable_slot_id) REFERENCES timetable_slots(id) ON DELETE SET NULL
- audit_logs / audit_logs_actor_user_id_fkey : FOREIGN KEY (actor_user_id) REFERENCES profiles(id)
- bus_assignments / bus_assignments_line_id_fkey : FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE
- bus_assignments / bus_assignments_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- bus_assignments / bus_assignments_stop_id_fkey : FOREIGN KEY (stop_id) REFERENCES bus_stops(id) ON DELETE SET NULL
- bus_assignments / bus_assignments_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- bus_lines / bus_lines_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- bus_stops / bus_stops_line_id_fkey : FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE
- bus_stops / bus_stops_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_attendance / canteen_attendance_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES auth.users(id) ON DELETE SET NULL
- canteen_attendance / canteen_attendance_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_plans / canteen_plans_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- canteen_reservations / canteen_reservations_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- class_subject_coefficients / class_subject_coefficients_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- class_subject_coefficients / class_subject_coefficients_subject_id_fkey : FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- class_subject_coefficients / class_subject_coefficients_teacher_user_id_fkey : FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- class_subjects / v1_class_subject_class_tenant : FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- class_subjects / v1_class_subject_subject_tenant : FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id)
- class_subjects / v1_class_subject_teacher_tenant : FOREIGN KEY (teacher_id, school_id) REFERENCES teachers(id, school_id)
- classes / classes_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- classes / classes_homeroom_teacher_id_fkey : FOREIGN KEY (homeroom_teacher_id) REFERENCES profiles(id)
- classes / v2_class_year_school : FOREIGN KEY (academic_year_id, school_id) REFERENCES academic_years(id, school_id)
- competency_assessments / competency_assessments_assessed_by_fkey : FOREIGN KEY (assessed_by) REFERENCES profiles(id)
- competency_assessments / competency_assessments_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- competency_assessments / competency_assessments_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- competency_assessments / competency_assessments_subject_id_fkey : FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- delegations / delegations_delegate_user_id_fkey : FOREIGN KEY (delegate_user_id) REFERENCES profiles(id)
- delegations / delegations_delegator_user_id_fkey : FOREIGN KEY (delegator_user_id) REFERENCES profiles(id)
- delegations / delegations_revoked_by_fkey : FOREIGN KEY (revoked_by) REFERENCES profiles(id)
- delegations / delegations_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- discipline_events / discipline_events_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- discipline_events / discipline_events_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- discipline_events / discipline_events_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- enrollments / enrollments_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- enrollments / enrollments_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE RESTRICT
- enrollments / enrollments_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- evaluations / evaluations_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- evaluations / evaluations_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- evaluations / evaluations_subject_id_fkey : FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- evaluations / evaluations_teacher_user_id_fkey : FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- evaluations / v1_evaluation_class_same_school : FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- evaluations / v1_evaluation_subject_same_school : FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id)
- fee_class_prices / fee_class_prices_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- grade_entries / grade_entries_entered_by_fkey : FOREIGN KEY (entered_by) REFERENCES profiles(id)
- grade_entries / grade_entries_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- grade_entries / grade_entries_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- grades / grades_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- grades / v1_grade_evaluation_same_school : FOREIGN KEY (evaluation_id, school_id) REFERENCES evaluations(id, school_id)
- grades / v1_grade_student_same_school : FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)
- guardian_relationships / guardian_relationships_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id)
- guardians / guardians_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- guardians / guardians_user_id_fkey : FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL
- homework_assignments / homework_assignments_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- homework_assignments / homework_assignments_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- homework_assignments / homework_assignments_subject_id_fkey : FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- homework_assignments / homework_assignments_teacher_user_id_fkey : FOREIGN KEY (teacher_user_id) REFERENCES profiles(id)
- homework_submissions / homework_submissions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- homework_submissions / homework_submissions_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- hr_employees / hr_employees_user_id_fkey : FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL
- hr_leaves / hr_leaves_approved_by_fkey : FOREIGN KEY (approved_by) REFERENCES profiles(id)
- hr_leaves / hr_leaves_employee_id_fkey : FOREIGN KEY (employee_id) REFERENCES hr_employees(id) ON DELETE CASCADE
- hr_leaves / hr_leaves_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- invoices / invoices_fee_type_id_fkey : FOREIGN KEY (fee_type_id) REFERENCES fee_types(id) ON DELETE SET NULL
- invoices / v1_invoice_fee_same_school : FOREIGN KEY (fee_type_id, school_id) REFERENCES fee_types(id, school_id)
- invoices / v1_invoice_student_same_school : FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)
- library_books / library_books_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- library_loans / library_loans_book_id_fkey : FOREIGN KEY (book_id) REFERENCES library_books(id) ON DELETE CASCADE
- library_loans / library_loans_borrower_profile_id_fkey : FOREIGN KEY (borrower_profile_id) REFERENCES profiles(id) ON DELETE CASCADE
- library_loans / library_loans_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- massar_import_batches / massar_import_batches_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- massar_import_batches / massar_import_batches_created_by_fkey : FOREIGN KEY (created_by) REFERENCES profiles(id)
- massar_import_batches / massar_import_batches_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- memberships / memberships_role_id_fkey : FOREIGN KEY (role_id) REFERENCES school_roles(id) ON DELETE RESTRICT
- memberships / memberships_user_id_fkey : FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE
- memberships / v2_membership_role_school : FOREIGN KEY (role_id, school_id) REFERENCES school_roles(id, school_id)
- messages / messages_recipient_user_id_fkey : FOREIGN KEY (recipient_user_id) REFERENCES profiles(id)
- messages / messages_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- messages / messages_sender_user_id_fkey : FOREIGN KEY (sender_user_id) REFERENCES profiles(id)
- notifications_log / notifications_log_read_by_fkey : FOREIGN KEY (read_by) REFERENCES auth.users(id) ON DELETE SET NULL
- notifications_log / notifications_log_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- payments / payments_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES auth.users(id)
- payments / v1_payment_invoice_same_school : FOREIGN KEY (invoice_id, school_id) REFERENCES invoices(id, school_id)
- platform_admins / platform_admins_granted_by_fkey : FOREIGN KEY (granted_by) REFERENCES profiles(id)
- platform_billing_documents / platform_billing_documents_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id)
- platform_billing_documents / platform_billing_documents_subscription_id_fkey : FOREIGN KEY (subscription_id) REFERENCES platform_subscriptions(id)
- platform_subscriptions / platform_subscriptions_plan_id_fkey : FOREIGN KEY (plan_id) REFERENCES platform_plans(id)
- platform_subscriptions / platform_subscriptions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id)
- profiles / profiles_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- report_card_snapshots / report_card_snapshots_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- report_card_snapshots / report_card_snapshots_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
- report_card_snapshots / report_card_snapshots_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- report_card_snapshots / report_card_snapshots_visa_signed_by_fkey : FOREIGN KEY (visa_signed_by) REFERENCES profiles(id)
- saas_commercial_agreements / saas_commercial_agreements_created_by_fkey : FOREIGN KEY (created_by) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_commercial_agreements / saas_commercial_agreements_plan_id_fkey : FOREIGN KEY (plan_id) REFERENCES saas_plans(id) ON DELETE RESTRICT
- saas_commercial_agreements / saas_commercial_agreements_validated_by_fkey : FOREIGN KEY (validated_by) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_invoices / saas_invoices_agreement_id_fkey : FOREIGN KEY (agreement_id) REFERENCES saas_commercial_agreements(id) ON DELETE RESTRICT
- saas_invoices / saas_invoices_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_invoices / saas_invoices_subscription_id_fkey : FOREIGN KEY (subscription_id) REFERENCES saas_subscriptions(id) ON DELETE RESTRICT
- saas_owner_invitations / saas_owner_invitations_accepted_user_id_fkey : FOREIGN KEY (accepted_user_id) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_owner_invitations / saas_owner_invitations_invited_by_fkey : FOREIGN KEY (invited_by) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_payments / saas_payments_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- saas_payments / saas_payments_saas_invoice_id_fkey : FOREIGN KEY (saas_invoice_id) REFERENCES saas_invoices(id) ON DELETE RESTRICT
- saas_prospect_events / saas_prospect_events_actor_user_id_fkey : FOREIGN KEY (actor_user_id) REFERENCES profiles(id) ON DELETE RESTRICT
- saas_prospects / saas_prospects_assigned_to_fkey : FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- saas_prospects / saas_prospects_converted_school_id_fkey : FOREIGN KEY (converted_school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_subscriptions / saas_subscriptions_agreement_id_fkey : FOREIGN KEY (agreement_id) REFERENCES saas_commercial_agreements(id) ON DELETE RESTRICT
- saas_subscriptions / saas_subscriptions_plan_id_fkey : FOREIGN KEY (plan_id) REFERENCES saas_plans(id) ON DELETE RESTRICT
- saas_subscriptions / saas_subscriptions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT
- saas_support_tickets / saas_support_tickets_assigned_to_fkey : FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- saas_support_tickets / saas_support_tickets_created_by_fkey : FOREIGN KEY (created_by) REFERENCES profiles(id)
- saas_support_tickets / saas_support_tickets_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL
- school_branding / school_branding_updated_by_fkey : FOREIGN KEY (updated_by) REFERENCES auth.users(id)
- school_cash_registers / school_cash_registers_closed_by_fkey : FOREIGN KEY (closed_by) REFERENCES profiles(id)
- school_cash_registers / school_cash_registers_opened_by_fkey : FOREIGN KEY (opened_by) REFERENCES profiles(id)
- school_cash_registers / school_cash_registers_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_document_grants / school_document_grants_granted_by_fkey : FOREIGN KEY (granted_by) REFERENCES auth.users(id)
- school_document_grants / school_document_grants_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_document_grants / school_document_grants_user_id_fkey : FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
- school_documents / school_documents_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_documents / school_documents_uploaded_by_fkey : FOREIGN KEY (uploaded_by) REFERENCES profiles(id)
- school_expenses / school_expenses_approved_by_fkey : FOREIGN KEY (approved_by) REFERENCES profiles(id)
- school_expenses / school_expenses_requested_by_fkey : FOREIGN KEY (requested_by) REFERENCES profiles(id)
- school_expenses / school_expenses_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_fee_schedules / school_fee_schedules_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- school_fee_schedules / school_fee_schedules_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_groups / school_groups_owner_user_id_fkey : FOREIGN KEY (owner_user_id) REFERENCES profiles(id)
- school_invoices / school_invoices_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT
- school_invoices / school_invoices_fee_schedule_id_fkey : FOREIGN KEY (fee_schedule_id) REFERENCES school_fee_schedules(id)
- school_invoices / school_invoices_origin_invoice_id_fkey : FOREIGN KEY (origin_invoice_id) REFERENCES school_invoices(id)
- school_invoices / school_invoices_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE RESTRICT
- school_membership_audit / school_membership_audit_changed_by_fkey : FOREIGN KEY (changed_by) REFERENCES auth.users(id)
- school_membership_audit / school_membership_audit_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id)
- school_membership_audit / school_membership_audit_target_user_id_fkey : FOREIGN KEY (target_user_id) REFERENCES auth.users(id)
- school_payments / school_payments_invoice_id_fkey : FOREIGN KEY (invoice_id) REFERENCES school_invoices(id) ON DELETE RESTRICT
- school_payments / school_payments_recorded_by_fkey : FOREIGN KEY (recorded_by) REFERENCES profiles(id)
- school_scholarships / school_scholarships_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- school_scholarships / school_scholarships_approved_by_fkey : FOREIGN KEY (approved_by) REFERENCES profiles(id)
- school_scholarships / school_scholarships_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- school_scholarships / school_scholarships_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- school_tasks / school_tasks_assigned_to_fkey : FOREIGN KEY (assigned_to) REFERENCES profiles(id)
- school_tasks / school_tasks_assignee_user_id_fkey : FOREIGN KEY (assignee_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- school_tasks / school_tasks_created_by_fkey : FOREIGN KEY (created_by) REFERENCES profiles(id)
- schools / schools_group_id_fkey : FOREIGN KEY (group_id) REFERENCES school_groups(id) ON DELETE SET NULL
- schools / schools_owner_user_id_fkey : FOREIGN KEY (owner_user_id) REFERENCES profiles(id)
- student_canteen_subscriptions / student_canteen_subscriptions_plan_id_fkey : FOREIGN KEY (plan_id) REFERENCES canteen_plans(id) ON DELETE SET NULL
- student_canteen_subscriptions / student_canteen_subscriptions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- student_canteen_subscriptions / student_canteen_subscriptions_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- student_enrollments / enrollment_class_same_school : FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- student_enrollments / enrollment_student_same_school : FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id)
- student_enrollments / student_enrollments_class_id_fkey : FOREIGN KEY (class_id) REFERENCES classes(id)
- student_guardians / student_guardians_guardian_id_fkey : FOREIGN KEY (guardian_id) REFERENCES guardians(id) ON DELETE CASCADE
- student_guardians / student_guardians_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- students / students_user_id_fkey : FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL
- students / v1_student_class_same_school : FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id)
- teachers / teachers_user_id_fkey : FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL
- timetable_slots / timetable_slots_academic_year_id_fkey : FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE
- timetable_slots / timetable_slots_subject_id_fkey : FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
- timetable_slots / timetable_slots_teacher_user_id_fkey : FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL
- transport_enrollments / transport_enrollments_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
- transport_enrollments / transport_enrollments_student_id_fkey : FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
- v1_grade_revisions / v1_grade_revisions_changed_by_fkey : FOREIGN KEY (changed_by) REFERENCES auth.users(id)
- v1_grade_revisions / v1_grade_revisions_grade_id_fkey : FOREIGN KEY (grade_id) REFERENCES grades(id)
- v1_grade_revisions / v1_grade_revisions_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id)
- v1_platform_school_audit / v1_platform_school_audit_actor_id_fkey : FOREIGN KEY (actor_id) REFERENCES auth.users(id)
- v1_platform_school_audit / v1_platform_school_audit_school_id_fkey : FOREIGN KEY (school_id) REFERENCES schools(id)
- v2_platform_audit / v2_platform_audit_actor_id_fkey : FOREIGN KEY (actor_id) REFERENCES auth.users(id)

### 4.2 — Index redondants potentiels (P2)

Trois paires détectées par égalité des clés, méthode, classes, collations, options, unicité, expressions et prédicat. Vérifier INCLUDE, dépendances FK, contraintes, validité et usage avant suppression ; privilégier la conservation des index supportant les contraintes. Ne jamais DROP CASCADE pour ce nettoyage.

- academic_years / academic_year_one_active_school : CREATE UNIQUE INDEX academic_year_one_active_school ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text) ; contraintes liées : aucune recensée
- academic_years / academic_years_id_school_id_key : CREATE UNIQUE INDEX academic_years_id_school_id_key ON public.academic_years USING btree (id, school_id) ; contraintes liées : academic_years_id_school_id_key, v2_class_year_school, student_enrollments_academic_year_id_school_id_fkey
- academic_years / v2_one_active_year : CREATE UNIQUE INDEX v2_one_active_year ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text) ; contraintes liées : aucune recensée
- academic_years / v2_year_school_unique : CREATE UNIQUE INDEX v2_year_school_unique ON public.academic_years USING btree (id, school_id) ; contraintes liées : v2_year_school_unique
- invoices / invoices_school_reference_idx : CREATE UNIQUE INDEX invoices_school_reference_idx ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL) ; contraintes liées : aucune recensée
- invoices / invoices_school_reference_unique : CREATE UNIQUE INDEX invoices_school_reference_unique ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL) ; contraintes liées : aucune recensée

### 4.3 — Coexistence structurelle des adhésions (P0)

- school_memberships : user_id, school_id, role textuel, status, effective_from/effective_to ; modèle historique.
- memberships : user_id, school_id, role_id, status, assigned_class_ids, assigned_subject_ids ; modèle normalisé avec school_roles (code, origin, route, label, is_sensitive) et role_permissions (role_id, permission_code, scope_rule).
- Risque : divergence de statut, dates, rôle et périmètre entre chemins d'autorisation. Coexistence confirmée par schéma ; duplication effective des lignes ou usage exclusif non démontrés.
- Cible proposée, à valider : memberships + school_roles + role_permissions, préserver les dates d'effet et les affectations ; inventorier tous les consommateurs SQL/RLS/UI, établir correspondance des rôles par école, contrôler conflits et orphelins par agrégats, migrer de manière idempotente, comparer les droits avant/après, basculer les lecteurs puis retirer l'ancien modèle seulement après recette et sauvegarde. Aucun retrait immédiat.

### 4.4 — Coexistence SaaS (P1, P0 si divergence financière)

| Historique | Cible candidate | Écart |
|---|---|---|
| platform_plans | saas_plans | prix mensuel MAD vs cents, cycle, modules, plafond élèves |
| platform_subscriptions | saas_subscriptions | dates, révision, renouvellement, devise, accord commercial |
| platform_billing_documents | saas_invoices | montant MAD vs cents, période, payé, devise, accord |

platform_admins n'a pas d'équivalent saas_* évident : conserver comme référentiel d'autorité jusqu'à preuve contraire. saas_payments, saas_commercial_agreements, saas_prospects, saas_prospect_events, saas_owner_invitations, saas_invitation_send_reservations, saas_support_tickets étendent le domaine et ne sont pas des doublons automatiques. Les deux familles existent ; équivalence des données et consommateurs non prouvée. Cible proposée saas_* pour commerce/facturation : cartographier FK et usages, convertir MAD en cents avec règle d'arrondi explicite, préserver références et historiques, rapprocher soldes et devises, vérifier idempotence, basculer progressivement ; ne pas mélanger avec school_invoices/school_payments.

### 4.5 — Fonctions sensibles et droits (P0/P1/P2)

77 SECURITY DEFINER sur 210 routines ; 3 EXECUTE anon effectifs. Lecture des trois corps SQL :

- P0 sms_create_school_invoice : search_path vide ; refuse auth.uid() null avec 42501, exige v4_has_role(owner,director,finance,school_admin) et module M05, vérifie élève et année de la même école, montant positif, compteur atomique via upsert. Exposition anon confirmée, contournement non démontré. Recommander REVOKE EXECUTE de PUBLIC et anon sur signature exacte, GRANT aux seuls rôles nécessaires après validation ; vérifier v4_has_role, v4_module_enabled, tests HTTP anon/parent/finance/tenant étranger et concurrence. Arbitrer school_admin selon matrice validée.
- P1 v3_submit_saas_prospect : insertion publique dans saas_prospects, contrôle minimal de longueur du nom école et email, search_path public. Si accès public voulu, conserver uniquement après validation stricte des champs, limites de taille, anti-abus/rate limiting côté entrée, confidentialité et tests ; sinon retirer EXECUTE anon.
- P2 v3_branding_public : search_path vide, slug borné, école active, retourne branding et identifiants publics. Vérifier que seules données publiées sont exposées et que le fallback logo/couleurs est autorisé ; tester écoles inactives et slug invalide. Ne pas révoquer automatiquement si nécessaire au portail public.

25 SECURITY DEFINER avec search_path=public constatées par requête dédiée ; durcir vers chemin vide et qualification explicite après revue des dépendances, contrôler CREATE sur schéma public et tests de non-régression. Liste issue de l'inventaire : _saas_actor_profile_id, has_school_membership, has_school_role, is_aal2_verified, is_parent_of_student, is_platform_admin, is_school_admin, is_school_manager, is_school_member, is_school_owner, is_school_staff, is_staff_member, is_student_self, record_payment, saas_complete_invitation_send, saas_convert_prospect_to_school, saas_create_subscription_with_invoice, saas_manage_owner_invitation, saas_record_payment, saas_release_invitation_send, saas_reserve_invitation_send, saas_transition_school_status, tg_guard_school_activation, tg_seed_default_school_roles, v3_submit_saas_prospect. Aucun search_path local absent parmi les 77 ; configuration présente ne suffit pas. Les autres corps sensibles (finance, autorisation, délégations, invitations) restent à auditer en REF-004 ; pas de certification d'exploitabilité.

### 4.6 — Registre priorisé et plan de nettoyage

| Priorité | Dette | Action / preuve de sortie |
|---|---|---|
| P0 | 23 versions DEV seules, 2 Git seules | comparer statements et définitions effectives, sauvegarde, réconciliation revue ; ne pas réparer l'historique à l'aveugle |
| P0 | Double adhésion | modèle canonique validé, tests de parité des droits et isolation inter-écoles |
| P0 | RPC facture accessible anon | revue des helpers, moindre privilège, tests HTTP négatifs et concurrence |
| P0 | Finance SaaS/scolaire et caisse | vérifier atomicité, idempotence, soldes et migration caisse manquante ; tests authentifiés |
| P1 | 186 FK sans couverture | mesurer et indexer selon charge, vérifier plans |
| P1 | 25 search_path public | revue des corps, qualification et droits CREATE, tests |
| P1 | Double modèle SaaS | rapprochement financier et bascule contrôlée |
| P1 | Prospection publique | validation, anti-abus, tests |
| P2 | 3 paires d'index | vérifier dépendances puis retirer uniquement les index inutiles |
| P2 | Branding public | vérifier contrat de publication et minimisation |
| P3 | Documentation et conventions | nomenclature, dictionnaire des données, automatiser contrôle drift et inventaire |

Ordre proposé : sauvegarde et preuve de restauration, réconciliation des migrations, sécurité/adhésions, rapprochement financier, index et nettoyage, recette complète. Aucune correction exécutée. Les doublons de lignes, CHECK/defaults/triggers et dépendances applicatives exhaustives ne sont pas certifiés par cet audit de métadonnées.

## 6. Consolidation REF-003-E

Compteurs live : 95 tables, 210 routines, 359 politiques publiques. Inventaire publié : 95 tables, 210 OID, 76 fichiers Git/97 versions DEV comparés, 186 FK signalées, 3 paires d'index, coexistences structurelles et registre priorisé. Clôture documentaire du périmètre REF-003, pas GO production. REF-004 doit analyser les politiques, rôles, permissions et corps sensibles. Aucun changement Supabase ni applicatif.

## 5. Limites

Extraction paginée de métadonnées, sans snapshot transactionnel commun ; vérifier les compteurs en clôture. Les CHECK, defaults, triggers et politiques détaillées ne sont pas inclus. Aucun changement applicatif ou SQL. REF-003 clôturée sur le périmètre documentaire ; réserves ci-dessus.
