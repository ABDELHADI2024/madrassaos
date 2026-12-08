-- Remote migration 20261021145659 (v1_tenant_integrity_students_grades_finance)
-- Source: supabase_migrations.schema_migrations, project zgdjnaycsydohikejskk
-- Extracted verbatim for versioning (V4). Do not edit: already applied remotely.


-- Enforce matching tenant identity throughout core schooling and finance references.
create unique index if not exists evaluations_id_school_unique on public.evaluations(id,school_id);
create unique index if not exists invoices_id_school_unique on public.invoices(id,school_id);
create unique index if not exists subjects_id_school_unique on public.subjects(id,school_id);
create unique index if not exists fee_types_id_school_unique on public.fee_types(id,school_id);
alter table public.students drop constraint if exists v1_student_class_same_school;
alter table public.students add constraint v1_student_class_same_school
 foreign key (class_id,school_id) references public.classes(id,school_id) not valid;
alter table public.evaluations drop constraint if exists v1_evaluation_class_same_school;
alter table public.evaluations add constraint v1_evaluation_class_same_school
 foreign key (class_id,school_id) references public.classes(id,school_id) not valid;
alter table public.evaluations drop constraint if exists v1_evaluation_subject_same_school;
alter table public.evaluations add constraint v1_evaluation_subject_same_school
 foreign key (subject_id,school_id) references public.subjects(id,school_id) not valid;
alter table public.grades drop constraint if exists v1_grade_student_same_school;
alter table public.grades add constraint v1_grade_student_same_school
 foreign key (student_id,school_id) references public.students(id,school_id) not valid;
alter table public.grades drop constraint if exists v1_grade_evaluation_same_school;
alter table public.grades add constraint v1_grade_evaluation_same_school
 foreign key (evaluation_id,school_id) references public.evaluations(id,school_id) not valid;
alter table public.invoices drop constraint if exists v1_invoice_student_same_school;
alter table public.invoices add constraint v1_invoice_student_same_school
 foreign key (student_id,school_id) references public.students(id,school_id) not valid;
alter table public.invoices drop constraint if exists v1_invoice_fee_same_school;
alter table public.invoices add constraint v1_invoice_fee_same_school
 foreign key (fee_type_id,school_id) references public.fee_types(id,school_id) not valid;
alter table public.payments drop constraint if exists v1_payment_invoice_same_school;
alter table public.payments add constraint v1_payment_invoice_same_school
 foreign key (invoice_id,school_id) references public.invoices(id,school_id) not valid;
-- Explicitly validate the constraints (current business tables are empty).
alter table public.students validate constraint v1_student_class_same_school;
alter table public.evaluations validate constraint v1_evaluation_class_same_school;
alter table public.evaluations validate constraint v1_evaluation_subject_same_school;
alter table public.grades validate constraint v1_grade_student_same_school;
alter table public.grades validate constraint v1_grade_evaluation_same_school;
alter table public.invoices validate constraint v1_invoice_student_same_school;
alter table public.invoices validate constraint v1_invoice_fee_same_school;
alter table public.payments validate constraint v1_payment_invoice_same_school;
