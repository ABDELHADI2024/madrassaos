-- DEV ONLY; source snapshot dad3a6f9.
CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA public;
SET search_path = public, extensions, pg_catalog;
-- Source catalog: schools; schema only; not yet applied.
CREATE TYPE public.academic_year_status AS ENUM ('preparation', 'active', 'closed', 'archived');
CREATE TYPE public.approval_domain AS ENUM ('school', 'saas');
CREATE TYPE public.approval_status AS ENUM ('pending', 'approved', 'rejected', 'executed', 'cancelled');
CREATE TYPE public.attendance_status AS ENUM ('present', 'absent', 'late', 'excused');
CREATE TYPE public.delegation_status AS ENUM ('pending', 'active', 'revoked', 'expired');
CREATE TYPE public.enrollment_status AS ENUM ('enrolled', 'promoted', 'retained', 'transferred', 'withdrawn');
CREATE TYPE public.evaluation_status AS ENUM ('draft', 'ready', 'locked');
CREATE TYPE public.grade_special_status AS ENUM ('numeric', 'absent', 'exempt', 'not_entered');
CREATE TYPE public.invoice_status AS ENUM ('draft', 'issued', 'partial', 'paid', 'cancelled');
CREATE TYPE public.membership_status AS ENUM ('active', 'suspended', 'revoked');
CREATE TYPE public.payment_method AS ENUM ('cash', 'check', 'transfer', 'online');
CREATE TYPE public.payment_status AS ENUM ('recorded', 'reversed');
CREATE TYPE public.platform_role_code AS ENUM ('super_admin', 'tech_admin', 'client_manager', 'billing_manager', 'support_agent', 'sales_rep', 'auditor');
CREATE TYPE public.school_status AS ENUM ('draft', 'trial', 'active', 'suspended', 'archived');
CREATE TYPE public.subscription_status AS ENUM ('trial', 'active', 'past_due', 'suspended', 'cancelled');
CREATE TYPE public.user_role AS ENUM ('super_admin', 'school_admin', 'staff', 'teacher', 'student', 'parent');


-- Source catalog: schools; table definitions only; constraints and grants separate.
-- Review defaults, identity sequence ownership and function dependencies before restore.
CREATE TABLE public.academic_years (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  name text NOT NULL,
  starts_on date NOT NULL,
  ends_on date NOT NULL,
  status text DEFAULT 'draft'::text NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  label text,
  is_current boolean DEFAULT false NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.admissions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  target_academic_year_id uuid NOT NULL,
  candidate_first_name text NOT NULL,
  candidate_last_name text NOT NULL,
  desired_level text NOT NULL,
  guardian_name text NOT NULL,
  guardian_phone text NOT NULL,
  guardian_email text,
  stage text DEFAULT 'submitted'::text NOT NULL,
  documents_checklist jsonb DEFAULT '[]'::jsonb NOT NULL,
  converted_student_id uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.announcement_targets (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  announcement_id uuid NOT NULL,
  class_id uuid NOT NULL,
  school_id uuid NOT NULL
);

CREATE TABLE public.announcements (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  title text NOT NULL,
  content text,
  target text DEFAULT 'all'::text NOT NULL,
  created_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.approval_requests (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  domain approval_domain NOT NULL,
  school_id uuid,
  action_type text NOT NULL,
  target_table text NOT NULL,
  target_id uuid,
  payload jsonb DEFAULT '{}'::jsonb NOT NULL,
  status approval_status DEFAULT 'pending'::approval_status NOT NULL,
  requester_user_id uuid NOT NULL,
  approver_user_id uuid,
  executor_user_id uuid,
  requested_at timestamp with time zone DEFAULT now() NOT NULL,
  decided_at timestamp with time zone,
  executed_at timestamp with time zone
);

CREATE TABLE public.attendance (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  class_id uuid NOT NULL,
  student_id uuid NOT NULL,
  date date NOT NULL,
  status text DEFAULT 'present'::text NOT NULL,
  note text,
  recorded_by uuid,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.attendance_justifications (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  attendance_record_id uuid NOT NULL,
  submitted_by uuid NOT NULL,
  reason text NOT NULL,
  attachment_path text,
  status text DEFAULT 'pending'::text NOT NULL,
  reviewed_by uuid,
  reviewed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.attendance_records (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  class_id uuid NOT NULL,
  student_id uuid NOT NULL,
  timetable_slot_id uuid,
  attendance_date date NOT NULL,
  status attendance_status NOT NULL,
  late_minutes integer DEFAULT 0 NOT NULL,
  recorded_by uuid,
  note text,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.audit_logs (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  domain approval_domain DEFAULT 'school'::approval_domain NOT NULL,
  school_id uuid,
  actor_user_id uuid,
  action_code text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  metadata jsonb DEFAULT '{}'::jsonb NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.bus_assignments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  line_id uuid NOT NULL,
  stop_id uuid,
  direction text DEFAULT 'both'::text NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.bus_lines (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  name text NOT NULL,
  zone text,
  driver_name text,
  driver_phone text,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.bus_stops (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  line_id uuid NOT NULL,
  name text NOT NULL,
  stop_order integer DEFAULT 0 NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.canteen_attendance (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  meal_date date DEFAULT CURRENT_DATE NOT NULL,
  meal_type text DEFAULT 'lunch'::text NOT NULL,
  status text DEFAULT 'served'::text NOT NULL,
  recorded_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.canteen_menus (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  menu_date date NOT NULL,
  title text NOT NULL,
  items jsonb DEFAULT '[]'::jsonb NOT NULL
);

CREATE TABLE public.canteen_plans (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  name text NOT NULL,
  price numeric(12,2) DEFAULT 0 NOT NULL,
  description text,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.canteen_reservations (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  service_date date NOT NULL,
  status text DEFAULT 'reserved'::text NOT NULL
);

CREATE TABLE public.class_subject_coefficients (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  class_id uuid NOT NULL,
  subject_id uuid NOT NULL,
  coefficient numeric(5,2) DEFAULT 1.00 NOT NULL,
  teacher_user_id uuid
);

CREATE TABLE public.class_subjects (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  class_id uuid NOT NULL,
  subject_id uuid NOT NULL,
  teacher_id uuid,
  coefficient numeric DEFAULT 1.0,
  created_at timestamp with time zone DEFAULT now(),
  school_id uuid NOT NULL
);

CREATE TABLE public.classes (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid,
  name character varying(100) NOT NULL,
  level character varying(50) DEFAULT 'college'::character varying NOT NULL,
  academic_year character varying(20) DEFAULT '2026-2027'::character varying,
  created_at timestamp with time zone DEFAULT now(),
  max_students integer,
  main_teacher_id uuid,
  academic_year_id uuid,
  level_name text,
  capacity integer DEFAULT 30 NOT NULL,
  homeroom_teacher_id uuid,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.competency_assessments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  subject_id uuid NOT NULL,
  term text NOT NULL,
  competency_label text NOT NULL,
  level text NOT NULL,
  assessed_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.delegations (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  delegator_user_id uuid NOT NULL,
  delegate_user_id uuid NOT NULL,
  granted_permissions text[] NOT NULL,
  starts_at timestamp with time zone NOT NULL,
  ends_at timestamp with time zone NOT NULL,
  status delegation_status DEFAULT 'pending'::delegation_status NOT NULL,
  reason text NOT NULL,
  revoked_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.discipline_events (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  event_type text NOT NULL,
  severity text DEFAULT 'low'::text NOT NULL,
  description text NOT NULL,
  recorded_by uuid NOT NULL,
  occurred_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.enrollments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  class_id uuid NOT NULL,
  status enrollment_status DEFAULT 'enrolled'::enrollment_status NOT NULL,
  enrolled_at date DEFAULT CURRENT_DATE NOT NULL
);

CREATE TABLE public.evaluations (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  class_id uuid,
  subject_id uuid,
  title character varying(150) NOT NULL,
  coefficient numeric(4,2) DEFAULT 1.0,
  max_score numeric(5,2) DEFAULT 20.0,
  evaluation_date date DEFAULT CURRENT_DATE,
  term character varying(20) DEFAULT 'Trimestre 1'::character varying,
  created_at timestamp with time zone DEFAULT now(),
  type text DEFAULT 'devoir'::text NOT NULL,
  academic_year_id uuid,
  teacher_user_id uuid,
  is_formative boolean DEFAULT false NOT NULL,
  weight numeric(5,2) DEFAULT 1.00 NOT NULL,
  status evaluation_status DEFAULT 'draft'::evaluation_status NOT NULL
);

CREATE TABLE public.fee_class_prices (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  fee_type_id uuid NOT NULL,
  class_id uuid NOT NULL,
  amount numeric DEFAULT 0 NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  school_id uuid NOT NULL
);

CREATE TABLE public.fee_types (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  name text NOT NULL,
  amount numeric(12,2) DEFAULT 0 NOT NULL,
  description text,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  category text DEFAULT 'ecolage'::text NOT NULL
);

CREATE TABLE public.grade_entries (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  evaluation_id uuid NOT NULL,
  student_id uuid NOT NULL,
  special_status grade_special_status DEFAULT 'not_entered'::grade_special_status NOT NULL,
  score numeric(5,2),
  comment text,
  entered_by uuid,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.grades (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  evaluation_id uuid,
  student_id uuid,
  score numeric(5,2),
  comment text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.guardian_relationships (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  guardian_user_id uuid NOT NULL,
  relationship text NOT NULL,
  is_primary boolean DEFAULT false NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.guardians (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  user_id uuid,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text,
  national_id text,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.homework_assignments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  class_id uuid NOT NULL,
  subject_id uuid NOT NULL,
  teacher_user_id uuid NOT NULL,
  title text NOT NULL,
  instructions text NOT NULL,
  due_at timestamp with time zone NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.homework_submissions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  assignment_id uuid NOT NULL,
  student_id uuid NOT NULL,
  content text,
  attachment_path text,
  submitted_at timestamp with time zone DEFAULT now() NOT NULL,
  teacher_feedback text,
  status text DEFAULT 'submitted'::text NOT NULL
);

CREATE TABLE public.hr_employees (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  user_id uuid,
  employee_code text NOT NULL,
  full_name text NOT NULL,
  job_title text NOT NULL,
  contract_type text DEFAULT 'CDI'::text NOT NULL,
  hired_on date DEFAULT CURRENT_DATE NOT NULL
);

CREATE TABLE public.hr_leaves (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  employee_id uuid NOT NULL,
  starts_on date NOT NULL,
  ends_on date NOT NULL,
  reason text NOT NULL,
  status text DEFAULT 'pending'::text NOT NULL,
  approved_by uuid
);

CREATE TABLE public.invoices (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  fee_type_id uuid,
  title text NOT NULL,
  amount_due numeric(12,2) DEFAULT 0 NOT NULL,
  amount_paid numeric(12,2) DEFAULT 0 NOT NULL,
  due_date date,
  status text DEFAULT 'pending'::text NOT NULL,
  note text,
  created_at timestamp with time zone DEFAULT now(),
  reference text
);

CREATE TABLE public.legal_articles (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  code_name character varying(100) NOT NULL,
  article_number character varying(50) NOT NULL,
  content text NOT NULL,
  book character varying(200),
  chapter character varying(200),
  page_number integer,
  embedding vector(2048),
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.library_books (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  isbn text,
  title text NOT NULL,
  author text NOT NULL,
  copies_total integer DEFAULT 1 NOT NULL,
  copies_available integer DEFAULT 1 NOT NULL
);

CREATE TABLE public.library_loans (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  book_id uuid NOT NULL,
  borrower_profile_id uuid NOT NULL,
  due_date date NOT NULL,
  returned_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.massar_import_batches (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  import_mode text NOT NULL,
  status text DEFAULT 'previewed'::text NOT NULL,
  total_rows integer DEFAULT 0 NOT NULL,
  valid_rows integer DEFAULT 0 NOT NULL,
  rejected_rows integer DEFAULT 0 NOT NULL,
  errors_summary jsonb DEFAULT '[]'::jsonb NOT NULL,
  created_by uuid NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.memberships (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  user_id uuid NOT NULL,
  role_id uuid NOT NULL,
  status membership_status DEFAULT 'active'::membership_status NOT NULL,
  assigned_class_ids uuid[] DEFAULT ARRAY[]::uuid[] NOT NULL,
  assigned_subject_ids uuid[] DEFAULT ARRAY[]::uuid[] NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.messages (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  sender_user_id uuid NOT NULL,
  recipient_user_id uuid,
  subject text NOT NULL,
  body text NOT NULL,
  is_announcement boolean DEFAULT false NOT NULL,
  read_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.modules (
  id character varying(50) NOT NULL,
  name character varying(100) NOT NULL,
  description text,
  is_core boolean DEFAULT false,
  pillar text
);

CREATE TABLE public.notifications_log (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid,
  type text DEFAULT 'info'::text NOT NULL,
  message text NOT NULL,
  read_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.payments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  invoice_id uuid NOT NULL,
  amount_paid numeric(12,2) DEFAULT 0 NOT NULL,
  payment_method text DEFAULT 'cash'::text NOT NULL,
  payment_date date DEFAULT CURRENT_DATE NOT NULL,
  reference text,
  note text,
  recorded_by uuid,
  created_at timestamp with time zone DEFAULT now(),
  idempotency_key uuid
);

CREATE TABLE public.platform_admins (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL,
  role_code platform_role_code NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  granted_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.platform_billing_documents (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  subscription_id uuid,
  reference text NOT NULL,
  amount_due_mad numeric(12,2) NOT NULL,
  status text DEFAULT 'draft'::text NOT NULL,
  issued_on date,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.platform_plans (
  id text NOT NULL,
  display_name text NOT NULL,
  monthly_price_mad numeric(12,2) NOT NULL,
  currency text DEFAULT 'MAD'::text NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.platform_subscriptions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  plan_id text NOT NULL,
  status text DEFAULT 'trial'::text NOT NULL,
  starts_at timestamp with time zone DEFAULT now() NOT NULL,
  ends_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.profiles (
  id uuid NOT NULL,
  school_id uuid,
  role user_role DEFAULT 'student'::user_role NOT NULL,
  first_name character varying(100) NOT NULL,
  last_name character varying(100) NOT NULL,
  email character varying(255) NOT NULL,
  phone character varying(50),
  avatar_url text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  full_name text,
  preferred_locale text DEFAULT 'fr'::text NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.report_card_snapshots (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  class_id uuid NOT NULL,
  student_id uuid NOT NULL,
  term text NOT NULL,
  version integer DEFAULT 1 NOT NULL,
  general_average numeric(5,2) NOT NULL,
  class_rank integer,
  total_students integer,
  decision text,
  payload jsonb NOT NULL,
  payload_hash text NOT NULL,
  visa_signed_by uuid,
  visa_signed_at timestamp with time zone,
  is_published_to_family boolean DEFAULT false NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.role_permissions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  role_id uuid NOT NULL,
  permission_code text NOT NULL,
  scope_rule text DEFAULT 'school'::text NOT NULL
);

CREATE TABLE public.rooms (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  name text NOT NULL,
  capacity integer DEFAULT 30,
  type text DEFAULT 'classroom'::text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.saas_invoices (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  subscription_id uuid NOT NULL,
  invoice_number text NOT NULL,
  period_start date NOT NULL,
  period_end date NOT NULL,
  amount_cents integer NOT NULL,
  paid_cents integer DEFAULT 0 NOT NULL,
  status invoice_status DEFAULT 'issued'::invoice_status NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.saas_payments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  saas_invoice_id uuid NOT NULL,
  amount_cents integer NOT NULL,
  idempotency_key text NOT NULL,
  method payment_method DEFAULT 'transfer'::payment_method NOT NULL,
  reference text,
  recorded_by uuid,
  paid_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.saas_plans (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  code text NOT NULL,
  name text NOT NULL,
  price_cents integer NOT NULL,
  billing_cycle_months integer DEFAULT 12 NOT NULL,
  included_modules text[] DEFAULT ARRAY['M01'::text, 'M02'::text, 'M03'::text] NOT NULL,
  max_students integer DEFAULT 500 NOT NULL,
  is_trial_plan boolean DEFAULT false NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.saas_prospects (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_name text NOT NULL,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text,
  city text,
  country_code character(2) DEFAULT 'MA'::bpchar NOT NULL,
  stage text DEFAULT 'lead'::text NOT NULL,
  assigned_to uuid,
  notes text,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.saas_subscriptions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  plan_id uuid NOT NULL,
  status subscription_status DEFAULT 'trial'::subscription_status NOT NULL,
  starts_on date NOT NULL,
  ends_on date NOT NULL,
  auto_renew boolean DEFAULT true NOT NULL,
  revision integer DEFAULT 1 NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.saas_support_tickets (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid,
  created_by uuid NOT NULL,
  assigned_to uuid,
  subject text NOT NULL,
  priority text DEFAULT 'normal'::text NOT NULL,
  status text DEFAULT 'open'::text NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_branding (
  school_id uuid NOT NULL,
  draft jsonb DEFAULT '{}'::jsonb NOT NULL,
  published jsonb DEFAULT '{}'::jsonb NOT NULL,
  version integer DEFAULT 0 NOT NULL,
  published_at timestamp with time zone,
  updated_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_by uuid
);

CREATE TABLE public.school_cash_registers (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  opened_by uuid NOT NULL,
  closed_by uuid,
  opening_balance_cents integer DEFAULT 0 NOT NULL,
  closing_balance_cents integer,
  status text DEFAULT 'open'::text NOT NULL,
  opened_at timestamp with time zone DEFAULT now() NOT NULL,
  closed_at timestamp with time zone
);

CREATE TABLE public.school_documents (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  owner_entity_type text NOT NULL,
  owner_entity_id uuid,
  storage_bucket text DEFAULT 'school-documents'::text NOT NULL,
  storage_path text NOT NULL,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  size_bytes bigint NOT NULL,
  uploaded_by uuid NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_expenses (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  category text NOT NULL,
  label text NOT NULL,
  amount_cents integer NOT NULL,
  status text DEFAULT 'pending'::text NOT NULL,
  requested_by uuid NOT NULL,
  approved_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_fee_schedules (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  level_name text NOT NULL,
  fee_type text NOT NULL,
  label text NOT NULL,
  amount_cents integer NOT NULL,
  installments_count integer DEFAULT 1 NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_groups (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  code text NOT NULL,
  name text NOT NULL,
  owner_user_id uuid NOT NULL,
  shared_policies jsonb DEFAULT '{}'::jsonb NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_invoices (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  student_id uuid NOT NULL,
  invoice_number text NOT NULL,
  due_date date NOT NULL,
  total_cents integer NOT NULL,
  paid_cents integer DEFAULT 0 NOT NULL,
  status invoice_status DEFAULT 'issued'::invoice_status NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_membership_audit (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  school_id uuid NOT NULL,
  target_user_id uuid NOT NULL,
  changed_by uuid NOT NULL,
  old_role text,
  old_status text,
  new_role text NOT NULL,
  new_status text NOT NULL,
  changed_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_memberships (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL,
  school_id uuid NOT NULL,
  role text NOT NULL,
  status text DEFAULT 'active'::text NOT NULL,
  effective_from timestamp with time zone DEFAULT now() NOT NULL,
  effective_to timestamp with time zone,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_modules (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid,
  module_id character varying(50),
  is_enabled boolean DEFAULT true,
  activated_at timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_payments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  invoice_id uuid NOT NULL,
  amount_cents integer NOT NULL,
  idempotency_key text NOT NULL,
  method payment_method DEFAULT 'cash'::payment_method NOT NULL,
  reference text,
  status payment_status DEFAULT 'recorded'::payment_status NOT NULL,
  recorded_by uuid NOT NULL,
  paid_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_roles (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  code text NOT NULL,
  origin text NOT NULL,
  route text NOT NULL,
  label text NOT NULL,
  is_sensitive boolean DEFAULT false NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_scholarships (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  label text NOT NULL,
  discount_percent numeric(5,2),
  discount_cents integer,
  approved_by uuid,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.school_tasks (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  title text NOT NULL,
  assigned_to uuid,
  due_date date,
  status text DEFAULT 'todo'::text NOT NULL,
  created_by uuid NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.schools (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  name character varying(255) NOT NULL,
  slug character varying(100) NOT NULL,
  logo_url text,
  primary_color character varying(7) DEFAULT '#2563eb'::character varying,
  secondary_color character varying(7) DEFAULT '#1e40af'::character varying,
  phone character varying(50),
  email character varying(255),
  address text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  city text DEFAULT 'Casablanca'::text,
  currency text DEFAULT 'DH'::text,
  code text,
  group_id uuid,
  owner_user_id uuid,
  status school_status DEFAULT 'active'::school_status NOT NULL,
  official_name text,
  commercial_name text,
  banner_url text,
  accent_color text DEFAULT '#087F78'::text NOT NULL,
  country_code character(2) DEFAULT 'MA'::bpchar NOT NULL,
  currency_code character(3) DEFAULT 'MAD'::bpchar NOT NULL,
  timezone text DEFAULT 'Africa/Casablanca'::text NOT NULL,
  enabled_modules text[] DEFAULT ARRAY['M01'::text, 'M02'::text, 'M03'::text, 'M04'::text, 'M05'::text, 'M06'::text, 'M07'::text, 'M08'::text, 'M09'::text, 'M10'::text, 'M11'::text, 'M12'::text, 'M13'::text, 'M14'::text] NOT NULL
);

CREATE TABLE public.student_canteen_subscriptions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  plan_id uuid,
  start_date date DEFAULT CURRENT_DATE NOT NULL,
  end_date date,
  status text DEFAULT 'active'::text NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.student_enrollments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  class_id uuid NOT NULL,
  status text DEFAULT 'active'::text NOT NULL,
  enrolled_on date DEFAULT CURRENT_DATE NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.student_guardians (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  student_id uuid NOT NULL,
  guardian_id uuid NOT NULL,
  relationship text DEFAULT 'parent'::text NOT NULL,
  is_primary boolean DEFAULT false NOT NULL,
  is_financial_responsible boolean DEFAULT true NOT NULL
);

CREATE TABLE public.students (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid,
  class_id uuid,
  matricule character varying(50) NOT NULL,
  first_name character varying(100) NOT NULL,
  last_name character varying(100) NOT NULL,
  gender character varying(10),
  birth_date date,
  parent_name character varying(150),
  parent_phone character varying(50),
  parent_email character varying(255),
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamp with time zone DEFAULT now(),
  parent_user_id uuid,
  status character varying DEFAULT 'active'::character varying NOT NULL,
  address text,
  medical_notes text,
  remarks text,
  student_number text,
  user_id uuid,
  updated_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.subjects (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid,
  name character varying(100) NOT NULL,
  code character varying(20),
  created_at timestamp with time zone DEFAULT now(),
  coefficient numeric DEFAULT 1.0,
  default_color character varying DEFAULT '#4F46E5'::character varying,
  name_ar text,
  name_en text,
  is_active boolean DEFAULT true NOT NULL
);

CREATE TABLE public.teachers (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  user_id uuid,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text,
  phone text,
  specialty text,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.timetable_slots (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  class_id uuid NOT NULL,
  subject_id uuid NOT NULL,
  teacher_id uuid,
  room_id uuid,
  day_of_week integer NOT NULL,
  start_time time without time zone NOT NULL,
  end_time time without time zone NOT NULL,
  color text DEFAULT '#4F46E5'::text,
  created_at timestamp with time zone DEFAULT now(),
  academic_year_id uuid,
  teacher_user_id uuid
);

CREATE TABLE public.transport_enrollments (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  route_id uuid NOT NULL,
  student_id uuid NOT NULL,
  stop_name text NOT NULL,
  active boolean DEFAULT true NOT NULL
);

CREATE TABLE public.transport_routes (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  code text NOT NULL,
  label text NOT NULL,
  driver_name text,
  vehicle_plate text,
  capacity integer DEFAULT 30 NOT NULL
);

CREATE TABLE public.user_modules (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL,
  school_id uuid NOT NULL,
  module_id text NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.user_profiles (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  user_id uuid NOT NULL,
  full_name text,
  role text DEFAULT 'school_admin'::text NOT NULL,
  school_id uuid,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.v1_grade_revisions (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  school_id uuid NOT NULL,
  grade_id uuid NOT NULL,
  changed_by uuid NOT NULL,
  previous_score numeric,
  updated_score numeric,
  previous_comment text,
  updated_comment text,
  changed_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.v1_platform_school_audit (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  school_id uuid NOT NULL,
  actor_id uuid NOT NULL,
  action text NOT NULL,
  before_data jsonb,
  after_data jsonb,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public.v2_platform_audit (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  actor_id uuid NOT NULL,
  action text NOT NULL,
  target_type text NOT NULL,
  target_id text,
  details jsonb DEFAULT '{}'::jsonb NOT NULL,
  created_at timestamp with time zone DEFAULT now() NOT NULL
);


-- 45 application functions; extension members excluded. Review security before restore.
SET check_function_bodies = false;
CREATE OR REPLACE FUNCTION public.debug_rls_context()
 RETURNS json
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT json_build_object(
    'auth_uid', auth.uid(),
    'is_staff_or_admin', public.is_staff_or_admin(),
    'is_super_admin', public.is_super_admin(),
    'school_id', public.get_user_school_id()
  );
$function$;

CREATE OR REPLACE FUNCTION public.get_user_school_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT up.school_id
  FROM public.user_profiles AS up
  WHERE up.user_id = auth.uid()
  LIMIT 1;
$function$;

CREATE OR REPLACE FUNCTION public.has_school_membership(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships
    WHERE school_id = p_school_id AND user_id = auth.uid() AND status = 'active'
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships
    WHERE school_id = p_school_id
      AND user_id = auth.uid()
      AND status = 'active'
      AND effective_from <= NOW()
      AND (effective_to IS NULL OR effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.has_school_role(p_school_id uuid, p_roles text[])
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code = ANY(p_roles)
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role = ANY(p_roles)
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select case
    when p_amount_paid >= p_amount_due and p_amount_due > 0 then 'paid'
    when p_amount_paid > 0 then 'partial'
    when p_due_date is not null and p_due_date < current_date then 'overdue'
    else 'pending'
  end;
$function$;

CREATE OR REPLACE FUNCTION public.is_aal2_verified()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT COALESCE((auth.jwt() ->> 'aal') = 'aal2', FALSE);
$function$;

CREATE OR REPLACE FUNCTION public.is_parent_of_student(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.student_guardians sg
    JOIN public.guardians g ON g.id = sg.guardian_id
    WHERE sg.student_id = p_student_id AND g.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.guardian_relationships gr
    WHERE gr.student_id = p_student_id AND gr.guardian_user_id = auth.uid() AND gr.is_active = TRUE
  ) OR EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.parent_user_id = auth.uid()
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_platform_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.platform_admins
    WHERE user_id = auth.uid() AND is_active = TRUE
  ) OR public.is_super_admin();
$function$;

CREATE OR REPLACE FUNCTION public.is_school_admin(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role = 'school_admin'
      AND up.school_id = target_school_id
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_manager(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_member(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid() AND up.school_id = target_school_id
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_owner(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.schools
    WHERE id = p_school_id AND owner_user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM public.memberships m
    JOIN public.school_roles sr ON sr.id = m.role_id
    WHERE m.school_id = p_school_id
      AND m.user_id = auth.uid()
      AND m.status = 'active'
      AND sr.code IN ('owner', 'director', 'school_admin')
  ) OR EXISTS (
    SELECT 1 FROM public.school_memberships sm
    WHERE sm.school_id = p_school_id
      AND sm.user_id = auth.uid()
      AND sm.status = 'active'
      AND sm.role IN ('owner', 'director', 'school_admin')
      AND sm.effective_from <= NOW()
      AND (sm.effective_to IS NULL OR sm.effective_to > NOW())
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_school_staff(target_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles
    WHERE user_id = auth.uid()
      AND school_id = target_school_id
      AND role IN (
        'school_admin',
        'director',
        'staff',
        'teacher'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_staff_member()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM user_profiles up
    WHERE up.user_id = auth.uid()
      AND up.role IN ('school_admin', 'director', 'staff', 'teacher')
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_staff_or_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role IN (
        'super_admin',
        'school_admin',
        'owner',
        'director',
        'teacher',
        'staff'
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_student_self(p_student_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.students s
    WHERE s.id = p_student_id AND s.user_id = auth.uid()
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
 SET row_security TO 'off'
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_profiles AS up
    WHERE up.user_id = auth.uid()
      AND up.role = 'super_admin'
  );
$function$;

CREATE OR REPLACE FUNCTION public.mark_overdue_invoices()
 RETURNS void
 LANGUAGE sql
 SET search_path TO 'public'
AS $function$
  UPDATE invoices
  SET status = 'overdue'
  WHERE status = 'pending'
    AND due_date < CURRENT_DATE;
$function$;

CREATE OR REPLACE FUNCTION public.record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text DEFAULT 'cash'::text, p_payment_date date DEFAULT CURRENT_DATE, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text, p_recorded_by uuid DEFAULT NULL::uuid)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  target_invoice public.invoices;
  new_payment public.payments;
  new_amount_paid NUMERIC;
BEGIN

  IF p_amount_paid IS NULL OR p_amount_paid <= 0 THEN
    RAISE EXCEPTION
      'Le montant du paiement doit être positif';
  END IF;


  SELECT *
  INTO target_invoice
  FROM public.invoices
  WHERE id = p_invoice_id
    AND school_id = p_school_id
  FOR UPDATE;


  IF NOT FOUND THEN
    RAISE EXCEPTION
      'Facture introuvable pour cette école';
  END IF;


  IF p_amount_paid >
     target_invoice.amount_due - target_invoice.amount_paid
  THEN
    RAISE EXCEPTION
      'Le paiement dépasse le solde de la facture';
  END IF;


  INSERT INTO public.payments (
    school_id,
    invoice_id,
    amount_paid,
    payment_method,
    payment_date,
    reference,
    note,
    recorded_by
  )
  VALUES (
    p_school_id,
    p_invoice_id,
    p_amount_paid,
    p_payment_method,
    p_payment_date,
    p_reference,
    p_note,
    p_recorded_by
  )
  RETURNING *
  INTO new_payment;


  SELECT COALESCE(
    SUM(amount_paid),
    0
  )
  INTO new_amount_paid
  FROM public.payments
  WHERE invoice_id = p_invoice_id;


  UPDATE public.invoices
  SET
    amount_paid = new_amount_paid,
    status =
      CASE
        WHEN new_amount_paid >= amount_due
          THEN 'paid'

        WHEN new_amount_paid > 0
          THEN 'partial'

        WHEN due_date IS NOT NULL
             AND due_date < CURRENT_DATE
          THEN 'overdue'

        ELSE 'pending'
      END
  WHERE id = p_invoice_id
    AND school_id = p_school_id;


  RETURN new_payment;

END;
$function$;

CREATE OR REPLACE FUNCTION public.search_articles(query_embedding vector, match_threshold double precision DEFAULT 0.65, match_count integer DEFAULT 8)
 RETURNS TABLE(id uuid, article_number character varying, content text, code_name character varying, book character varying, chapter character varying, page_number integer, similarity double precision)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  SELECT 
    id, 
    article_number, 
    content, 
    code_name,
    book,
    chapter,
    page_number,
    1 - (embedding <=> query_embedding) AS similarity
  FROM legal_articles
  WHERE 1 - (embedding <=> query_embedding) > match_threshold
  ORDER BY embedding <=> query_embedding
  LIMIT match_count;
$function$;

CREATE OR REPLACE FUNCTION public.sync_student_active_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN

    IF NEW.status = 'inactive' THEN
      NEW.is_active := false;
    ELSE
      NEW.status := 'active';
      NEW.is_active := true;
    END IF;

  ELSE

    IF NEW.is_active IS DISTINCT FROM OLD.is_active THEN
      NEW.status :=
        CASE
          WHEN NEW.is_active THEN 'active'
          ELSE 'inactive'
        END;

    ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
      NEW.is_active := (NEW.status = 'active');

    END IF;

  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_invoice_status()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  UPDATE invoices
  SET amount_paid = (
    SELECT COALESCE(SUM(amount_paid), 0)
    FROM payments
    WHERE invoice_id = NEW.invoice_id
  ),
  status = CASE
    WHEN (SELECT COALESCE(SUM(amount_paid), 0) FROM payments WHERE invoice_id = NEW.invoice_id) >=
         (SELECT amount_due FROM invoices WHERE id = NEW.invoice_id) THEN 'paid'
    WHEN (SELECT COALESCE(SUM(amount_paid), 0) FROM payments WHERE invoice_id = NEW.invoice_id) > 0 THEN 'partial'
    WHEN (SELECT due_date FROM invoices WHERE id = NEW.invoice_id) < CURRENT_DATE THEN 'overdue'
    ELSE 'pending'
  END
  WHERE id = NEW.invoice_id;
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.update_invoice_status_on_invoice()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE
  paid NUMERIC(12,2);
BEGIN
  SELECT COALESCE(SUM(payments.amount_paid), 0) INTO paid FROM payments WHERE invoice_id = NEW.id;

  NEW.amount_paid := paid;

  IF paid >= NEW.amount_due THEN
    NEW.status := 'paid';
  ELSIF paid > 0 THEN
    NEW.status := 'partial';
  ELSIF NEW.due_date IS NOT NULL AND NEW.due_date < CURRENT_DATE THEN
    NEW.status := 'overdue';
  ELSE
    NEW.status := 'pending';
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric DEFAULT 1)
 RETURNS class_subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer DEFAULT NULL::integer)
 RETURNS classes
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); v_year public.academic_years; result public.classes;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Class management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_level is null or btrim(p_level)=''
 or p_capacity is not null and (p_capacity<1 or p_capacity>500)
 then raise exception 'Invalid class attributes' using errcode='22023'; end if;
 select * into v_year from public.academic_years
 where id=p_year_id and school_id=p_school_id and status in ('draft','active');
 if not found then raise exception 'Unknown or closed academic year' using errcode='22023'; end if;
 if exists(select 1 from public.classes c
 where c.school_id=p_school_id and c.name=p_name and c.academic_year=v_year.name)
 then raise exception 'Class already exists for this school year' using errcode='23505'; end if;
 insert into public.classes(school_id,name,level,academic_year,max_students)
 values(p_school_id,p_name,p_level,v_year.name,p_capacity) returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date DEFAULT CURRENT_DATE, p_coefficient numeric DEFAULT 1)
 RETURNS evaluations
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date DEFAULT NULL::date, p_fee_type_id uuid DEFAULT NULL::uuid, p_note text DEFAULT NULL::text)
 RETURNS invoices
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); existing public.invoices; output public.invoices;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('finance','school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Invoice access denied' using errcode='42501'; end if;
 if p_title is null or btrim(p_title)='' or p_reference is null or btrim(p_reference)=''
    or p_amount_due is null or p_amount_due<=0 or p_amount_due>999999999
 then raise exception 'Invalid invoice data' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to the school' using errcode='22023'; end if;
 if p_fee_type_id is not null and not exists (
  select 1 from public.fee_types f where f.id=p_fee_type_id and f.school_id=p_school_id)
 then raise exception 'Fee type does not belong to the school' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_school_id::text||':'||p_reference,0));
 select * into existing from public.invoices where school_id=p_school_id and reference=p_reference;
 if found then
   if existing.student_id <> p_student_id or existing.title <> p_title or existing.amount_due <> p_amount_due
    or existing.due_date is distinct from p_due_date
    or existing.fee_type_id is distinct from p_fee_type_id
   then raise exception 'Invoice reference reused with different data' using errcode='23505'; end if;
   return existing;
 end if;
 insert into public.invoices(school_id,student_id,fee_type_id,title,amount_due,amount_paid,due_date,status,note,reference)
 values(p_school_id,p_student_id,p_fee_type_id,p_title,p_amount_due,0,p_due_date,
   case when p_due_date is not null and p_due_date<current_date then 'overdue' else 'pending' end,p_note,p_reference)
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date DEFAULT NULL::date, p_gender text DEFAULT NULL::text)
 RETURNS students
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.students;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Student creation denied' using errcode='42501'; end if;
 if p_matricule is null or btrim(p_matricule)='' or p_first_name is null or btrim(p_first_name)=''
 or p_last_name is null or btrim(p_last_name)='' or length(p_matricule)>70
 then raise exception 'Invalid student identity' using errcode='22023'; end if;
 if p_birth_date is not null and p_birth_date>current_date
 then raise exception 'Invalid birth date' using errcode='22023'; end if;
 insert into public.students(school_id,matricule,first_name,last_name,birth_date,gender)
 values(p_school_id,btrim(p_matricule),btrim(p_first_name),btrim(p_last_name),p_birth_date,p_gender)
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text DEFAULT NULL::text, p_coefficient numeric DEFAULT 1)
 RETURNS subjects
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.subjects;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
  and m.school_id=p_school_id and m.role in ('school_admin','director')
  and m.status='active' and m.effective_from<=now()
  and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Subject management denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_coefficient is null or p_coefficient<=0
 then raise exception 'Invalid subject attributes' using errcode='22023'; end if;
 if p_code is not null and exists(select 1 from public.subjects s where s.school_id=p_school_id
  and s.code=p_code) then raise exception 'Subject code already used' using errcode='23505'; end if;
 insert into public.subjects(school_id,name,code,coefficient)
 values (p_school_id,btrim(p_name),nullif(btrim(p_code),''),p_coefficient)
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date DEFAULT CURRENT_DATE)
 RETURNS student_enrollments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.student_enrollments;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Enrollment access denied' using errcode='42501'; end if;
 if not exists(select 1 from public.academic_years y where y.id=p_year_id and y.school_id=p_school_id and y.status in ('draft','active')
    and p_enrolled_on between y.starts_on and y.ends_on)
 then raise exception 'Academic year does not allow enrollment on that date' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
    or not exists(select 1 from public.classes c where c.id=p_class_id and c.school_id=p_school_id)
 then raise exception 'Student and class must belong to this school' using errcode='22023'; end if;
 insert into public.student_enrollments(school_id,student_id,academic_year_id,class_id,enrolled_on)
 values(p_school_id,p_student_id,p_year_id,p_class_id,p_enrolled_on)
 on conflict (student_id,academic_year_id) do update set
   class_id=excluded.class_id,status='active',enrolled_on=excluded.enrolled_on
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean DEFAULT false)
 RETURNS guardian_relationships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.guardian_relationships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor
 and m.school_id=p_school_id and m.role in ('school_admin','director','staff')
 and m.status='active' and m.effective_from<=now()
 and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian linking denied' using errcode='42501'; end if;
 if p_relationship is null or p_relationship not in ('mother','father','legal_guardian','other')
 then raise exception 'Invalid guardian relationship' using errcode='22023'; end if;
 if not exists(select 1 from public.students s where s.id=p_student_id and s.school_id=p_school_id)
 then raise exception 'Student does not belong to school' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_guardian_user_id
 and m.school_id=p_school_id and m.role='parent' and m.status='active'
 and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Guardian must have active parent membership' using errcode='22023'; end if;
 insert into public.guardian_relationships(school_id,student_id,guardian_user_id,relationship,is_primary,is_active)
 values(p_school_id,p_student_id,p_guardian_user_id,p_relationship,coalesce(p_is_primary,false),true)
 on conflict (school_id,student_id,guardian_user_id) do update
 set relationship=excluded.relationship,is_primary=excluded.is_primary,is_active=true
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text DEFAULT 'draft'::text)
 RETURNS academic_years
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid := auth.uid(); output public.academic_years;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists (select 1 from public.school_memberships m
  where m.user_id=actor and m.school_id=p_school_id and m.role in ('school_admin','director')
   and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Academic year access denied' using errcode='42501'; end if;
 if p_name is null or btrim(p_name)='' or p_starts_on is null or p_ends_on is null or p_starts_on>=p_ends_on
  or p_status is null or p_status not in ('draft','active','closed')
 then raise exception 'Invalid academic year data' using errcode='22023'; end if;
 if p_status='active' and exists(select 1 from public.academic_years y
    where y.school_id=p_school_id and y.status='active' and y.name<>p_name)
 then raise exception 'Another academic year is already active' using errcode='23505'; end if;
 insert into public.academic_years(school_id,name,starts_on,ends_on,status)
 values (p_school_id,p_name,p_starts_on,p_ends_on,p_status)
 on conflict (school_id,name) do update set
   starts_on=excluded.starts_on,ends_on=excluded.ends_on,status=excluded.status
 returning * into output;
 return output;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text DEFAULT 'active'::text, p_effective_from timestamp with time zone DEFAULT now(), p_effective_to timestamp with time zone DEFAULT NULL::timestamp with time zone)
 RETURNS school_memberships
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 actor uuid := auth.uid();
 global_admin boolean := false;
 school_admin boolean := false;
 old_row public.school_memberships;
 result_row public.school_memberships;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_role is null or p_role not in ('school_admin','director','staff','teacher','parent','student','finance') then
   raise exception 'Invalid school role' using errcode='22023';
 end if;
 if p_status is null or p_status not in ('active','suspended','revoked') then
   raise exception 'Invalid membership status' using errcode='22023';
 end if;
 if p_effective_from is null or (p_effective_to is not null and p_effective_to <= p_effective_from) then
   raise exception 'Invalid membership dates' using errcode='22023';
 end if;
 if not exists (select 1 from public.schools s where s.id=p_school_id and s.is_active is true) then
   raise exception 'School missing or inactive' using errcode='22023';
 end if;
 if not exists (select 1 from auth.users u where u.id=p_user_id) then
   raise exception 'User must exist in Supabase Auth' using errcode='22023';
 end if;
 select exists(select 1 from public.user_profiles up where up.user_id=actor and up.role='super_admin')
 into global_admin;
 select exists(select 1 from public.school_memberships m
   where m.user_id=actor and m.school_id=p_school_id and m.role='school_admin'
     and m.status='active' and m.effective_from <= now()
     and (m.effective_to is null or m.effective_to > now()))
 into school_admin;
 if not global_admin and not school_admin then
   raise exception 'School membership management denied' using errcode='42501';
 end if;
 if not global_admin and p_role in ('school_admin','director','finance') then
   raise exception 'Only platform admin can grant privileged roles' using errcode='42501';
 end if;
 select * into old_row from public.school_memberships
 where school_id=p_school_id and user_id=p_user_id for update;
 if found and not global_admin and old_row.role in ('school_admin','director','finance') then
   raise exception 'Cannot change privileged school membership' using errcode='42501';
 end if;
 insert into public.school_memberships
   (user_id,school_id,role,status,effective_from,effective_to)
 values (p_user_id,p_school_id,p_role,p_status,p_effective_from,p_effective_to)
 on conflict (user_id,school_id) do update set
  role=excluded.role,status=excluded.status,
  effective_from=excluded.effective_from,effective_to=excluded.effective_to
 returning * into result_row;
 insert into public.school_membership_audit
 (school_id,target_user_id,changed_by,old_role,old_status,new_role,new_status)
 values (p_school_id,p_user_id,actor,old_row.role,old_row.status,p_role,p_status);
 return result_row;
end;
$function$;

CREATE OR REPLACE FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid DEFAULT NULL::uuid, p_name text DEFAULT NULL::text, p_slug text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_email text DEFAULT NULL::text, p_phone text DEFAULT NULL::text, p_address text DEFAULT NULL::text, p_is_active boolean DEFAULT NULL::boolean)
 RETURNS schools
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_actor uuid;v_before public.schools;v_after public.schools;v_slug text;
begin
 v_actor:=auth.uid();
 if v_actor is null or not public.is_super_admin() then raise exception 'Accès Super Admin requis' using errcode='42501'; end if;
 if p_action not in ('create','update','set_status') then raise exception 'Action invalide';end if;
 if p_action='create' then
  if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide (3 à 150 caractères)';end if;
  v_slug:=lower(btrim(coalesce(p_slug,'')));
  if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
  if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
  insert into public.schools(name,slug,city,email,phone,address,is_active)
  values(btrim(p_name),v_slug,nullif(btrim(p_city),''),nullif(btrim(p_email),''),nullif(btrim(p_phone),''),nullif(btrim(p_address),''),true)
  returning * into v_after;
 else
  if p_school_id is null then raise exception 'Identifiant école requis';end if;
  select * into v_before from public.schools where id=p_school_id for update;
  if not found then raise exception 'École introuvable';end if;
  if p_action='set_status' then
   if p_is_active is null then raise exception 'Statut requis';end if;
   update public.schools set is_active=p_is_active,updated_at=now() where id=p_school_id returning * into v_after;
  else
   if p_name is null or length(btrim(p_name))<3 or length(btrim(p_name))>150 then raise exception 'Nom invalide';end if;
   v_slug:=lower(btrim(coalesce(p_slug,'')));
   if v_slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' or length(v_slug)>80 then raise exception 'Slug invalide';end if;
   if p_email is not null and p_email<>'' and p_email !~* '^[^@ ]+@[^@ ]+[.][^@ ]+$' then raise exception 'Email invalide';end if;
   update public.schools set name=btrim(p_name),slug=v_slug,city=nullif(btrim(p_city),''),email=nullif(btrim(p_email),''),
   phone=nullif(btrim(p_phone),''),address=nullif(btrim(p_address),''),updated_at=now()
   where id=p_school_id returning * into v_after;
  end if;
 end if;
 insert into public.v1_platform_school_audit(school_id,actor_id,action,before_data,after_data)
 values(v_after.id,v_actor,p_action,to_jsonb(v_before),to_jsonb(v_after));
 return v_after;
end $function$;

CREATE OR REPLACE FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text DEFAULT NULL::text, p_note text DEFAULT NULL::text)
 RETURNS payments
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 caller uuid := auth.uid();
 existing public.payments;
 created public.payments;
begin
 if caller is null then
   raise exception 'Authentication required' using errcode='28000';
 end if;
 if p_school_id is null or p_invoice_id is null or p_idempotency_key is null then
   raise exception 'Missing payment identifiers' using errcode='22023';
 end if;
 if p_amount is null or p_amount <= 0 or p_method is null or btrim(p_method)='' then
   raise exception 'Invalid payment data' using errcode='22023';
 end if;
 if not exists (
   select 1 from public.school_memberships m
   where m.user_id=caller and m.school_id=p_school_id
     and m.role in ('finance','school_admin','director')
     and m.status='active' and m.effective_from<=now()
     and (m.effective_to is null or m.effective_to>now())
 ) then
   raise exception 'Payment access denied' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_idempotency_key::text,0));
 select * into existing from public.payments
 where school_id=p_school_id and idempotency_key=p_idempotency_key;
 if found then
   if existing.invoice_id <> p_invoice_id or existing.amount_paid <> p_amount
      or existing.payment_method <> p_method then
       raise exception 'Idempotency key reused for a different payment' using errcode='23505';
   end if;
   return existing;
 end if;
 created := public.record_payment(p_school_id,p_invoice_id,p_amount,p_method,
                  current_date,p_reference,p_note,caller);
 update public.payments set idempotency_key=p_idempotency_key where id=created.id;
 select * into created from public.payments where id=created.id;
 return created;
end;
$function$;

CREATE OR REPLACE FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text DEFAULT NULL::text)
 RETURNS teachers
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare actor uuid:=auth.uid(); result public.teachers;
begin
 if actor is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=actor and m.school_id=p_school_id
  and m.role in ('school_admin','director') and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher registration denied' using errcode='42501'; end if;
 if p_first_name is null or btrim(p_first_name)='' or p_last_name is null or btrim(p_last_name)=''
 then raise exception 'Invalid teacher name' using errcode='22023'; end if;
 if not exists(select 1 from public.school_memberships m where m.user_id=p_user_id
  and m.school_id=p_school_id and m.role='teacher' and m.status='active'
  and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()))
 then raise exception 'Teacher requires active school membership' using errcode='22023'; end if;
 insert into public.teachers(school_id,user_id,first_name,last_name,specialty)
 values (p_school_id,p_user_id,btrim(p_first_name),btrim(p_last_name),p_specialty)
 on conflict(school_id,user_id) where user_id is not null
 do update set first_name=excluded.first_name,last_name=excluded.last_name,specialty=excluded.specialty
 returning * into result;
 return result;
end
$function$;

CREATE OR REPLACE FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text DEFAULT NULL::text)
 RETURNS grades
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$;

CREATE OR REPLACE FUNCTION public.v2_class_open_year()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.academic_year_id IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM public.academic_years
      WHERE id = NEW.academic_year_id
        AND school_id = NEW.school_id
        AND status IN ('draft', 'preparation', 'active')
    ) THEN
      RAISE EXCEPTION 'Invalid or closed academic year';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
 v_actor uuid:=auth.uid(); v_id uuid;v_school uuid;v_module text;v_plan text;v_status text;
 v_result jsonb;v_target text;v_before jsonb;v_name text;v_amount numeric;v_user uuid;
begin
 if v_actor is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 if p_payload is null or jsonb_typeof(p_payload)<>'object' then raise exception 'Invalid payload' using errcode='22023';end if;
 if p_action='module_set' then
   v_school:=(p_payload->>'school_id')::uuid;v_module:=p_payload->>'module_id';
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.modules where id=v_module) then raise exception 'Module not found';end if;
   if jsonb_typeof(p_payload->'enabled')<>'boolean' then raise exception 'Enabled must be boolean';end if;
   if (p_payload->>'enabled')::boolean=false and exists(select 1 from public.modules where id=v_module and is_core=true) then
     raise exception 'Core module cannot be disabled';
   end if;
   insert into public.school_modules(school_id,module_id,is_enabled,activated_at)
   values(v_school,v_module,(p_payload->>'enabled')::boolean,case when (p_payload->>'enabled')::boolean then now() else null end)
   on conflict(school_id,module_id) do update set is_enabled=excluded.is_enabled,
     activated_at=case when excluded.is_enabled then coalesce(public.school_modules.activated_at,now()) else null end
   returning to_jsonb(public.school_modules.*) into v_result;
   v_target:=v_school::text||':'||v_module;
 elsif p_action='module_save' then
   v_module:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'name');
   if v_module !~ '^[a-z][a-z0-9_]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid module ID or name';end if;
   select to_jsonb(x) into v_before from public.modules x where x.id=v_module;
   if v_before is not null and (v_before->>'is_core')::boolean <> coalesce((p_payload->>'is_core')::boolean,false) then raise exception 'Core classification cannot be changed';end if;
   insert into public.modules(id,name,description,is_core,pillar)
   values(v_module,v_name,nullif(btrim(p_payload->>'description'),''),coalesce((p_payload->>'is_core')::boolean,false),nullif(btrim(p_payload->>'pillar'),''))
   on conflict(id) do update set name=excluded.name,description=excluded.description,pillar=excluded.pillar
   returning to_jsonb(public.modules.*) into v_result;
   v_target:=v_module;
 elsif p_action='plan_save' then
   v_plan:=lower(btrim(p_payload->>'id'));v_name:=btrim(p_payload->>'display_name');
   if v_plan !~ '^[a-z][a-z0-9_-]{1,49}$' or length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid plan ID or name';end if;
   v_amount:=(p_payload->>'monthly_price_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid price';end if;
   select to_jsonb(x) into v_before from public.platform_plans x where x.id=v_plan;
   insert into public.platform_plans(id,display_name,monthly_price_mad,currency,is_active)
   values(v_plan,v_name,v_amount,'MAD',coalesce((p_payload->>'is_active')::boolean,true))
   on conflict(id) do update set display_name=excluded.display_name,monthly_price_mad=excluded.monthly_price_mad,is_active=excluded.is_active
   returning to_jsonb(public.platform_plans.*) into v_result;
   v_target:=v_plan;
 elsif p_action='subscription_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_plan:=p_payload->>'plan_id';
   v_status:=p_payload->>'status';
   if v_status not in ('trial','active','past_due','suspended','cancelled') then raise exception 'Invalid subscription status';end if;
   if not exists(select 1 from public.schools where id=v_school) then raise exception 'School not found';end if;
   if not exists(select 1 from public.platform_plans where id=v_plan) then raise exception 'Plan not found';end if;
   if nullif(p_payload->>'id','') is not null then
     v_id:=(p_payload->>'id')::uuid;
     select to_jsonb(x) into v_before from public.platform_subscriptions x where x.id=v_id and x.school_id=v_school for update;
     if v_before is null then raise exception 'Subscription not found for school';end if;
     update public.platform_subscriptions set plan_id=v_plan,status=v_status,
       starts_at=coalesce((p_payload->>'starts_at')::timestamptz,starts_at),
       ends_at=(p_payload->>'ends_at')::timestamptz
     where id=v_id returning to_jsonb(public.platform_subscriptions.*) into v_result;
   else
     insert into public.platform_subscriptions(school_id,plan_id,status,starts_at,ends_at)
     values(v_school,v_plan,v_status,coalesce((p_payload->>'starts_at')::timestamptz,now()),(p_payload->>'ends_at')::timestamptz)
     returning to_jsonb(public.platform_subscriptions.*) into v_result;
   end if;
   v_target:=v_result->>'id';
 elsif p_action='membership_save' then
   v_school:=(p_payload->>'school_id')::uuid;v_user:=(p_payload->>'user_id')::uuid;
   v_result:=to_jsonb(public.v1_manage_school_membership(v_school,v_user,p_payload->>'role',coalesce(p_payload->>'status','active'),now(),null));
   v_target:=v_user::text||':'||v_school::text;
 elsif p_action='billing_create' then
   v_school:=(p_payload->>'school_id')::uuid;
   v_amount:=(p_payload->>'amount_due_mad')::numeric;
   if v_amount<0 or v_amount>10000000 or scale(v_amount)>2 then raise exception 'Invalid billing amount';end if;
   v_name:=btrim(p_payload->>'reference');
   if length(v_name)<3 or length(v_name)>100 then raise exception 'Invalid reference';end if;
   v_id:=(p_payload->>'subscription_id')::uuid;
   if not exists(select 1 from public.platform_subscriptions where id=v_id and school_id=v_school) then raise exception 'Subscription does not belong to school';end if;
   insert into public.platform_billing_documents(school_id,subscription_id,reference,amount_due_mad,status,issued_on)
   values(v_school,v_id,v_name,v_amount,'issued',coalesce((p_payload->>'issued_on')::date,current_date))
   returning to_jsonb(public.platform_billing_documents.*) into v_result;
   v_target:=v_result->>'id';
 else
   raise exception 'Unsupported platform action' using errcode='22023';
 end if;
 insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
 values(v_actor,p_action,split_part(p_action,'_',1),v_target,jsonb_build_object('before',v_before,'after',v_result));
 return v_result;
end $function$;

CREATE OR REPLACE FUNCTION public.v2_platform_snapshot()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
 if auth.uid() is null or not public.is_super_admin() then raise exception 'Super Admin required' using errcode='42501';end if;
 return jsonb_build_object(
  'schools',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.schools x),'[]'::jsonb),
  'modules',coalesce((select jsonb_agg(to_jsonb(x) order by x.pillar,x.name) from public.modules x),'[]'::jsonb),
  'links',coalesce((select jsonb_agg(to_jsonb(x)) from public.school_modules x),'[]'::jsonb),
  'plans',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_plans x),'[]'::jsonb),
  'subscriptions',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_subscriptions x),'[]'::jsonb),
  'billing',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.platform_billing_documents x),'[]'::jsonb),
  'users',coalesce((select jsonb_agg(jsonb_build_object('user_id',u.id,'email',u.email,'created_at',u.created_at,'last_sign_in_at',u.last_sign_in_at,'full_name',p.full_name,'global_role',p.role) order by u.created_at desc)
    from auth.users u left join public.user_profiles p on p.user_id=u.id),'[]'::jsonb),
  'memberships',coalesce((select jsonb_agg(to_jsonb(x) order by x.created_at desc) from public.school_memberships x),'[]'::jsonb),
  'activity',coalesce((select jsonb_agg(to_jsonb(a) order by a.created_at desc) from (select * from public.v2_platform_audit order by created_at desc limit 150) a),'[]'::jsonb),
  'school_audit',coalesce((select jsonb_agg(jsonb_build_object('school_id',a.school_id,'action',a.action,'actor_id',a.actor_id,'created_at',a.created_at) order by a.created_at desc) from (select * from public.v1_platform_school_audit order by created_at desc limit 100) a),'[]'::jsonb)
 );
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_can_manage(p_school_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
select auth.uid() is not null and (
 public.is_super_admin()
 or exists(select 1 from public.school_memberships m join public.schools s on s.id=m.school_id
  where m.school_id=p_school_id and m.user_id=auth.uid() and m.role='school_admin'
  and m.status='active' and m.effective_from<=now() and (m.effective_to is null or m.effective_to>now()) and s.is_active)
 or (
  not exists(select 1 from public.school_memberships m where m.user_id=auth.uid() and m.school_id=p_school_id)
  and exists(select 1 from public.user_profiles u join public.schools s on s.id=u.school_id
   where u.user_id=auth.uid() and u.school_id=p_school_id and u.role='school_admin' and s.is_active)
 )
) $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_row public.school_branding;v_brand jsonb;v_logo text;v_primary text;v_secondary text;v_before jsonb;
begin
 if not public.v3_branding_can_manage(p_school_id) then raise exception 'Accès refusé' using errcode='42501';end if;
 if not exists(select 1 from public.schools where id=p_school_id) then raise exception 'École introuvable';end if;
 insert into public.school_branding(school_id) values(p_school_id) on conflict do nothing;
 select * into v_row from public.school_branding where school_id=p_school_id for update;
 if p_action='get' then
   return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
 elsif p_action='save_draft' then
   if jsonb_typeof(p_brand)<>'object' then raise exception 'Configuration invalide';end if;
   if (select count(*) from jsonb_object_keys(p_brand))<>3 or not (p_brand ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Champs inattendus';end if;
   v_primary:=p_brand->>'primary_color';v_secondary:=p_brand->>'secondary_color';v_logo:=p_brand->>'logo_path';
   if v_primary !~ '^#[0-9A-Fa-f]{6}$' or v_secondary !~ '^#[0-9A-Fa-f]{6}$' then raise exception 'Couleurs invalides';end if;
   if v_logo is not null and v_logo<>'' and v_logo !~ ('^'||p_school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Logo non autorisé';end if;
   v_brand:=jsonb_build_object('primary_color',upper(v_primary),'secondary_color',upper(v_secondary),'logo_path',coalesce(v_logo,''));
   update public.school_branding set draft=v_brand,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 elsif p_action='publish' then
   if not (v_row.draft ?& array['primary_color','secondary_color','logo_path']) then raise exception 'Enregistrez le brouillon avant publication';end if;
   v_before:=v_row.published;
   update public.school_branding set published=draft,version=version+1,published_at=now(),updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
   update public.schools set primary_color=v_row.published->>'primary_color',secondary_color=v_row.published->>'secondary_color',
     logo_url=case when nullif(v_row.published->>'logo_path','') is null then null else 'https://jnqxiggbzpbrbuydvlwf.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_row.published->>'logo_path') end,updated_at=now()
   where id=p_school_id;
   insert into public.v2_platform_audit(actor_id,action,target_type,target_id,details)
   values(auth.uid(),'branding_publish','school',p_school_id::text,jsonb_build_object('previous',v_before,'published',v_row.published,'version',v_row.version));
 elsif p_action='reset_draft' then
   update public.school_branding set draft=published,updated_at=now(),updated_by=auth.uid() where school_id=p_school_id returning * into v_row;
 else raise exception 'Action inconnue';end if;
 return jsonb_build_object('school_id',p_school_id,'draft',v_row.draft,'published',v_row.published,'version',v_row.version,'published_at',v_row.published_at);
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_public(p_school_slug text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_school public.schools;v_brand jsonb;v_version integer;
begin
 if p_school_slug is null or length(p_school_slug)>80 then return null;end if;
 select * into v_school from public.schools where slug=p_school_slug and is_active=true;
 if not found then return null;end if;
 select published,version into v_brand,v_version from public.school_branding where school_id=v_school.id;
 return jsonb_build_object('school_id',v_school.id,'school_name',v_school.name,'slug',v_school.slug,
   'primary_color',coalesce(v_brand->>'primary_color',v_school.primary_color,'#4165E8'),
   'secondary_color',coalesce(v_brand->>'secondary_color',v_school.secondary_color,'#17A98B'),
   'logo_url',case when nullif(v_brand->>'logo_path','') is not null then 'https://jnqxiggbzpbrbuydvlwf.supabase.co/storage/v1/object/public/madrassaos-branding/'||(v_brand->>'logo_path') else v_school.logo_url end,
   'version',coalesce(v_version,0));
end $function$;

CREATE OR REPLACE FUNCTION public.v3_branding_validate_logo()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare v_path text;
begin
 v_path:=new.draft->>'logo_path';
 if v_path is not null and v_path<>'' then
  if v_path !~ ('^'||new.school_id::text||'/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$') then raise exception 'Chemin de logo invalide';end if;
  if not exists(select 1 from storage.objects o where o.bucket_id='madrassaos-branding' and o.name=v_path) then raise exception 'Le fichier du logo est introuvable';end if;
 end if;
 return new;
end $function$;

CREATE OR REPLACE FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text DEFAULT NULL::text, p_city text DEFAULT NULL::text, p_notes text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE v_id UUID;
BEGIN
  IF length(trim(coalesce(p_school_name, ''))) < 2 OR length(trim(coalesce(p_contact_email, ''))) < 5 THEN
    RAISE EXCEPTION 'Invalid prospect payload';
  END IF;
  INSERT INTO public.saas_prospects (school_name, contact_name, contact_email, contact_phone, city, notes, stage)
  VALUES (trim(p_school_name), trim(p_contact_name), trim(p_contact_email), nullif(trim(p_contact_phone), ''), nullif(trim(p_city), ''), nullif(trim(p_notes), ''), 'lead')
  RETURNING id INTO v_id;
  RETURN v_id;
END;
$function$;
RESET check_function_bodies;


-- Live catalog; review dependencies before restore.
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_pkey PRIMARY KEY (id);
ALTER TABLE public.admissions ADD CONSTRAINT admissions_pkey PRIMARY KEY (id);
ALTER TABLE public.announcement_targets ADD CONSTRAINT announcement_targets_pkey PRIMARY KEY (id);
ALTER TABLE public.announcements ADD CONSTRAINT announcements_pkey PRIMARY KEY (id);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_pkey PRIMARY KEY (id);
ALTER TABLE public.attendance ADD CONSTRAINT attendance_pkey PRIMARY KEY (id);
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_pkey PRIMARY KEY (id);
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_pkey PRIMARY KEY (id);
ALTER TABLE public.audit_logs ADD CONSTRAINT audit_logs_pkey PRIMARY KEY (id);
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_pkey PRIMARY KEY (id);
ALTER TABLE public.bus_lines ADD CONSTRAINT bus_lines_pkey PRIMARY KEY (id);
ALTER TABLE public.bus_stops ADD CONSTRAINT bus_stops_pkey PRIMARY KEY (id);
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_pkey PRIMARY KEY (id);
ALTER TABLE public.canteen_menus ADD CONSTRAINT canteen_menus_pkey PRIMARY KEY (id);
ALTER TABLE public.canteen_plans ADD CONSTRAINT canteen_plans_pkey PRIMARY KEY (id);
ALTER TABLE public.canteen_reservations ADD CONSTRAINT canteen_reservations_pkey PRIMARY KEY (id);
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_pkey PRIMARY KEY (id);
ALTER TABLE public.class_subjects ADD CONSTRAINT class_subjects_pkey PRIMARY KEY (id);
ALTER TABLE public.classes ADD CONSTRAINT classes_pkey PRIMARY KEY (id);
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_pkey PRIMARY KEY (id);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_pkey PRIMARY KEY (id);
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_pkey PRIMARY KEY (id);
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_pkey PRIMARY KEY (id);
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_pkey PRIMARY KEY (id);
ALTER TABLE public.fee_class_prices ADD CONSTRAINT fee_class_prices_pkey PRIMARY KEY (id);
ALTER TABLE public.fee_types ADD CONSTRAINT fee_types_pkey PRIMARY KEY (id);
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_pkey PRIMARY KEY (id);
ALTER TABLE public.grades ADD CONSTRAINT grades_pkey PRIMARY KEY (id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_pkey PRIMARY KEY (id);
ALTER TABLE public.guardians ADD CONSTRAINT guardians_pkey PRIMARY KEY (id);
ALTER TABLE public.homework_assignments ADD CONSTRAINT homework_assignments_pkey PRIMARY KEY (id);
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_pkey PRIMARY KEY (id);
ALTER TABLE public.hr_employees ADD CONSTRAINT hr_employees_pkey PRIMARY KEY (id);
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_pkey PRIMARY KEY (id);
ALTER TABLE public.invoices ADD CONSTRAINT invoices_pkey PRIMARY KEY (id);
ALTER TABLE public.legal_articles ADD CONSTRAINT legal_articles_pkey PRIMARY KEY (id);
ALTER TABLE public.library_books ADD CONSTRAINT library_books_pkey PRIMARY KEY (id);
ALTER TABLE public.library_loans ADD CONSTRAINT library_loans_pkey PRIMARY KEY (id);
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_pkey PRIMARY KEY (id);
ALTER TABLE public.memberships ADD CONSTRAINT memberships_pkey PRIMARY KEY (id);
ALTER TABLE public.messages ADD CONSTRAINT messages_pkey PRIMARY KEY (id);
ALTER TABLE public.modules ADD CONSTRAINT modules_pkey PRIMARY KEY (id);
ALTER TABLE public.notifications_log ADD CONSTRAINT notifications_log_pkey PRIMARY KEY (id);
ALTER TABLE public.payments ADD CONSTRAINT payments_pkey PRIMARY KEY (id);
ALTER TABLE public.platform_admins ADD CONSTRAINT platform_admins_pkey PRIMARY KEY (id);
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_pkey PRIMARY KEY (id);
ALTER TABLE public.platform_plans ADD CONSTRAINT platform_plans_pkey PRIMARY KEY (id);
ALTER TABLE public.platform_subscriptions ADD CONSTRAINT platform_subscriptions_pkey PRIMARY KEY (id);
ALTER TABLE public.profiles ADD CONSTRAINT profiles_pkey PRIMARY KEY (id);
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_pkey PRIMARY KEY (id);
ALTER TABLE public.role_permissions ADD CONSTRAINT role_permissions_pkey PRIMARY KEY (id);
ALTER TABLE public.rooms ADD CONSTRAINT rooms_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_payments ADD CONSTRAINT saas_payments_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_plans ADD CONSTRAINT saas_plans_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_prospects ADD CONSTRAINT saas_prospects_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_subscriptions ADD CONSTRAINT saas_subscriptions_pkey PRIMARY KEY (id);
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_pkey PRIMARY KEY (id);
ALTER TABLE public.school_branding ADD CONSTRAINT school_branding_pkey PRIMARY KEY (school_id);
ALTER TABLE public.school_cash_registers ADD CONSTRAINT school_cash_registers_pkey PRIMARY KEY (id);
ALTER TABLE public.school_documents ADD CONSTRAINT school_documents_pkey PRIMARY KEY (id);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_pkey PRIMARY KEY (id);
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_pkey PRIMARY KEY (id);
ALTER TABLE public.school_groups ADD CONSTRAINT school_groups_pkey PRIMARY KEY (id);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_pkey PRIMARY KEY (id);
ALTER TABLE public.school_membership_audit ADD CONSTRAINT school_membership_audit_pkey PRIMARY KEY (id);
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_pkey PRIMARY KEY (id);
ALTER TABLE public.school_modules ADD CONSTRAINT school_modules_pkey PRIMARY KEY (id);
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_pkey PRIMARY KEY (id);
ALTER TABLE public.school_roles ADD CONSTRAINT school_roles_pkey PRIMARY KEY (id);
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_pkey PRIMARY KEY (id);
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_pkey PRIMARY KEY (id);
ALTER TABLE public.schools ADD CONSTRAINT schools_pkey PRIMARY KEY (id);
ALTER TABLE public.student_canteen_subscriptions ADD CONSTRAINT student_canteen_subscriptions_pkey PRIMARY KEY (id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_pkey PRIMARY KEY (id);
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_pkey PRIMARY KEY (id);
ALTER TABLE public.students ADD CONSTRAINT students_pkey PRIMARY KEY (id);
ALTER TABLE public.subjects ADD CONSTRAINT subjects_pkey PRIMARY KEY (id);
ALTER TABLE public.teachers ADD CONSTRAINT teachers_pkey PRIMARY KEY (id);
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_pkey PRIMARY KEY (id);
ALTER TABLE public.transport_enrollments ADD CONSTRAINT transport_enrollments_pkey PRIMARY KEY (id);
ALTER TABLE public.transport_routes ADD CONSTRAINT transport_routes_pkey PRIMARY KEY (id);
ALTER TABLE public.user_modules ADD CONSTRAINT user_modules_pkey PRIMARY KEY (id);
ALTER TABLE public.user_profiles ADD CONSTRAINT user_profiles_pkey PRIMARY KEY (id);
ALTER TABLE public.v1_grade_revisions ADD CONSTRAINT v1_grade_revisions_pkey PRIMARY KEY (id);
ALTER TABLE public.v1_platform_school_audit ADD CONSTRAINT v1_platform_school_audit_pkey PRIMARY KEY (id);
ALTER TABLE public.v2_platform_audit ADD CONSTRAINT v2_platform_audit_pkey PRIMARY KEY (id);
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_id_school_id_key UNIQUE (id, school_id);
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_school_id_name_key UNIQUE (school_id, name);
ALTER TABLE public.academic_years ADD CONSTRAINT v2_year_school_unique UNIQUE (id, school_id);
ALTER TABLE public.attendance ADD CONSTRAINT attendance_class_id_student_id_date_key UNIQUE (class_id, student_id, date);
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_student_id_meal_date_meal_type_key UNIQUE (student_id, meal_date, meal_type);
ALTER TABLE public.canteen_menus ADD CONSTRAINT canteen_menus_school_id_menu_date_key UNIQUE (school_id, menu_date);
ALTER TABLE public.canteen_reservations ADD CONSTRAINT canteen_reservations_student_id_service_date_key UNIQUE (student_id, service_date);
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_class_id_subject_id_key UNIQUE (class_id, subject_id);
ALTER TABLE public.class_subjects ADD CONSTRAINT class_subjects_class_id_subject_id_key UNIQUE (class_id, subject_id);
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_student_id_academic_year_id_key UNIQUE (student_id, academic_year_id);
ALTER TABLE public.fee_class_prices ADD CONSTRAINT fee_class_prices_fee_type_id_class_id_key UNIQUE (fee_type_id, class_id);
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_evaluation_id_student_id_key UNIQUE (evaluation_id, student_id);
ALTER TABLE public.grades ADD CONSTRAINT grades_evaluation_id_student_id_key UNIQUE (evaluation_id, student_id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_school_id_student_id_guardian_user_i_key UNIQUE (school_id, student_id, guardian_user_id);
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_assignment_id_student_id_key UNIQUE (assignment_id, student_id);
ALTER TABLE public.hr_employees ADD CONSTRAINT hr_employees_school_id_employee_code_key UNIQUE (school_id, employee_code);
ALTER TABLE public.memberships ADD CONSTRAINT memberships_school_id_user_id_role_id_key UNIQUE (school_id, user_id, role_id);
ALTER TABLE public.platform_admins ADD CONSTRAINT platform_admins_user_id_role_code_key UNIQUE (user_id, role_code);
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_reference_key UNIQUE (reference);
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_student_id_academic_year_id_term_vers_key UNIQUE (student_id, academic_year_id, term, version);
ALTER TABLE public.role_permissions ADD CONSTRAINT role_permissions_role_id_permission_code_key UNIQUE (role_id, permission_code);
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_invoice_number_key UNIQUE (invoice_number);
ALTER TABLE public.saas_payments ADD CONSTRAINT saas_payments_idempotency_key_key UNIQUE (idempotency_key);
ALTER TABLE public.saas_plans ADD CONSTRAINT saas_plans_code_key UNIQUE (code);
ALTER TABLE public.school_groups ADD CONSTRAINT school_groups_code_key UNIQUE (code);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_school_id_invoice_number_key UNIQUE (school_id, invoice_number);
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_user_id_school_id_key UNIQUE (user_id, school_id);
ALTER TABLE public.school_modules ADD CONSTRAINT school_modules_school_id_module_id_key UNIQUE (school_id, module_id);
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_school_id_idempotency_key_key UNIQUE (school_id, idempotency_key);
ALTER TABLE public.school_roles ADD CONSTRAINT school_roles_school_id_code_key UNIQUE (school_id, code);
ALTER TABLE public.school_roles ADD CONSTRAINT v2_role_school_unique UNIQUE (id, school_id);
ALTER TABLE public.schools ADD CONSTRAINT schools_slug_key UNIQUE (slug);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_student_id_academic_year_id_key UNIQUE (student_id, academic_year_id);
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_student_id_guardian_id_key UNIQUE (student_id, guardian_id);
ALTER TABLE public.students ADD CONSTRAINT students_school_id_matricule_key UNIQUE (school_id, matricule);
ALTER TABLE public.transport_enrollments ADD CONSTRAINT transport_enrollments_route_id_student_id_key UNIQUE (route_id, student_id);
ALTER TABLE public.transport_routes ADD CONSTRAINT transport_routes_school_id_code_key UNIQUE (school_id, code);
ALTER TABLE public.user_modules ADD CONSTRAINT user_modules_user_id_school_id_module_id_key UNIQUE (user_id, school_id, module_id);
ALTER TABLE public.user_profiles ADD CONSTRAINT user_profiles_user_id_key UNIQUE (user_id);
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_check CHECK (starts_on < ends_on);
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_status_check CHECK (status = ANY (ARRAY['draft'::text, 'active'::text, 'closed'::text]));
ALTER TABLE public.admissions ADD CONSTRAINT admissions_stage_check CHECK (stage = ANY (ARRAY['submitted'::text, 'reviewing'::text, 'accepted'::text, 'waitlist'::text, 'rejected'::text, 'converted'::text]));
ALTER TABLE public.announcements ADD CONSTRAINT announcements_target_check CHECK (target = ANY (ARRAY['all'::text, 'classes'::text]));
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_check CHECK (domain = 'saas'::approval_domain OR school_id IS NOT NULL);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_check1 CHECK (approver_user_id IS NULL OR approver_user_id <> requester_user_id);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_check2 CHECK (executor_user_id IS NULL OR executor_user_id <> requester_user_id);
ALTER TABLE public.attendance ADD CONSTRAINT attendance_status_check CHECK (status = ANY (ARRAY['present'::text, 'absent'::text, 'late'::text, 'excused'::text]));
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_status_check CHECK (status = ANY (ARRAY['pending'::text, 'accepted'::text, 'rejected'::text]));
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_late_minutes_check CHECK (late_minutes >= 0);
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_direction_check CHECK (direction = ANY (ARRAY['morning'::text, 'evening'::text, 'both'::text]));
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_meal_type_check CHECK (meal_type = ANY (ARRAY['lunch'::text, 'snack'::text]));
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_status_check CHECK (status = ANY (ARRAY['served'::text, 'absent'::text, 'excused'::text]));
ALTER TABLE public.canteen_reservations ADD CONSTRAINT canteen_reservations_status_check CHECK (status = ANY (ARRAY['reserved'::text, 'consumed'::text, 'cancelled'::text]));
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_coefficient_check CHECK (coefficient > 0::numeric);
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_level_check CHECK (level = ANY (ARRAY['not_acquired'::text, 'in_progress'::text, 'acquired'::text, 'mastered'::text]));
ALTER TABLE public.delegations ADD CONSTRAINT delegations_check CHECK (ends_at > starts_at);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_check1 CHECK (delegator_user_id <> delegate_user_id);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_granted_permissions_check CHECK (cardinality(granted_permissions) > 0);
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_event_type_check CHECK (event_type = ANY (ARRAY['incident'::text, 'warning'::text, 'sanction'::text, 'reward'::text]));
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_severity_check CHECK (severity = ANY (ARRAY['low'::text, 'medium'::text, 'high'::text]));
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_type_check CHECK (type = ANY (ARRAY['devoir'::text, 'interro'::text, 'examen'::text]));
ALTER TABLE public.fee_types ADD CONSTRAINT fee_types_category_check CHECK (category = ANY (ARRAY['inscription'::text, 'ecolage'::text, 'cantine'::text, 'transport'::text, 'autres'::text]));
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_check CHECK (special_status = 'numeric'::grade_special_status AND score IS NOT NULL OR (special_status = ANY (ARRAY['absent'::grade_special_status, 'exempt'::grade_special_status, 'not_entered'::grade_special_status])) AND score IS NULL);
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_score_check CHECK (score >= 0::numeric AND score <= 20::numeric);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_relationship_check CHECK (relationship = ANY (ARRAY['mother'::text, 'father'::text, 'legal_guardian'::text, 'other'::text]));
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_status_check CHECK (status = ANY (ARRAY['submitted'::text, 'reviewed'::text, 'returned'::text]));
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_check CHECK (ends_on >= starts_on);
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_status_check CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text]));
ALTER TABLE public.invoices ADD CONSTRAINT invoices_status_check CHECK (status = ANY (ARRAY['pending'::text, 'partial'::text, 'paid'::text, 'overdue'::text]));
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_import_mode_check CHECK (import_mode = ANY (ARRAY['strict'::text, 'partial'::text]));
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_status_check CHECK (status = ANY (ARRAY['previewed'::text, 'committed'::text, 'failed'::text]));
ALTER TABLE public.notifications_log ADD CONSTRAINT notifications_log_type_check CHECK (type = ANY (ARRAY['absence_late'::text, 'finance_due'::text, 'payment_receipt'::text, 'announcement'::text, 'info'::text]));
ALTER TABLE public.payments ADD CONSTRAINT payments_payment_method_check CHECK (payment_method = ANY (ARRAY['cash'::text, 'bank_transfer'::text, 'check'::text, 'card'::text]));
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_amount_due_mad_check CHECK (amount_due_mad >= 0::numeric);
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_status_check CHECK (status = ANY (ARRAY['draft'::text, 'issued'::text, 'paid'::text, 'void'::text]));
ALTER TABLE public.platform_plans ADD CONSTRAINT platform_plans_currency_check CHECK (currency = 'MAD'::text);
ALTER TABLE public.platform_plans ADD CONSTRAINT platform_plans_monthly_price_mad_check CHECK (monthly_price_mad >= 0::numeric);
ALTER TABLE public.platform_subscriptions ADD CONSTRAINT platform_subscriptions_check CHECK (ends_at IS NULL OR ends_at > starts_at);
ALTER TABLE public.platform_subscriptions ADD CONSTRAINT platform_subscriptions_status_check CHECK (status = ANY (ARRAY['trial'::text, 'active'::text, 'past_due'::text, 'suspended'::text, 'cancelled'::text]));
ALTER TABLE public.profiles ADD CONSTRAINT profiles_preferred_locale_check CHECK (preferred_locale = ANY (ARRAY['fr'::text, 'ar'::text, 'en'::text]));
ALTER TABLE public.role_permissions ADD CONSTRAINT role_permissions_scope_rule_check CHECK (scope_rule = ANY (ARRAY['school'::text, 'assigned_classes'::text, 'assigned_subjects'::text, 'self'::text, 'children'::text]));
ALTER TABLE public.rooms ADD CONSTRAINT rooms_type_check CHECK (type = ANY (ARRAY['classroom'::text, 'lab'::text, 'sport'::text, 'library'::text, 'computer'::text, 'auditorium'::text, 'other'::text]));
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_amount_cents_check CHECK (amount_cents >= 0);
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_check CHECK (paid_cents <= amount_cents OR status = 'cancelled'::invoice_status);
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_paid_cents_check CHECK (paid_cents >= 0);
ALTER TABLE public.saas_payments ADD CONSTRAINT saas_payments_amount_cents_check CHECK (amount_cents > 0);
ALTER TABLE public.saas_plans ADD CONSTRAINT saas_plans_billing_cycle_months_check CHECK (billing_cycle_months > 0);
ALTER TABLE public.saas_plans ADD CONSTRAINT saas_plans_price_cents_check CHECK (price_cents >= 0);
ALTER TABLE public.saas_prospects ADD CONSTRAINT saas_prospects_stage_check CHECK (stage = ANY (ARRAY['lead'::text, 'qualified'::text, 'proposal'::text, 'won'::text, 'lost'::text]));
ALTER TABLE public.saas_subscriptions ADD CONSTRAINT saas_subscriptions_check CHECK (ends_on > starts_on);
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_priority_check CHECK (priority = ANY (ARRAY['low'::text, 'normal'::text, 'high'::text, 'urgent'::text]));
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_status_check CHECK (status = ANY (ARRAY['open'::text, 'in_progress'::text, 'waiting_client'::text, 'resolved'::text, 'closed'::text]));
ALTER TABLE public.school_cash_registers ADD CONSTRAINT school_cash_registers_status_check CHECK (status = ANY (ARRAY['open'::text, 'closed'::text]));
ALTER TABLE public.school_documents ADD CONSTRAINT school_documents_size_bytes_check CHECK (size_bytes >= 0);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_amount_cents_check CHECK (amount_cents > 0);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_status_check CHECK (status = ANY (ARRAY['pending'::text, 'approved'::text, 'paid'::text, 'rejected'::text]));
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_amount_cents_check CHECK (amount_cents >= 0);
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_fee_type_check CHECK (fee_type = ANY (ARRAY['registration'::text, 'tuition'::text, 'transport'::text, 'canteen'::text, 'activity'::text, 'other'::text]));
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_installments_count_check CHECK (installments_count > 0);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_check CHECK (paid_cents <= total_cents OR status = 'cancelled'::invoice_status);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_paid_cents_check CHECK (paid_cents >= 0);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_total_cents_check CHECK (total_cents >= 0);
ALTER TABLE public.school_memberships ADD CONSTRAINT membership_period_valid CHECK (effective_to IS NULL OR effective_to > effective_from);
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_role_check CHECK (role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'teacher'::text, 'parent'::text, 'student'::text, 'finance'::text]));
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_status_check CHECK (status = ANY (ARRAY['active'::text, 'suspended'::text, 'revoked'::text]));
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_amount_cents_check CHECK (amount_cents > 0);
ALTER TABLE public.school_roles ADD CONSTRAINT school_roles_origin_check CHECK (origin = ANY (ARRAY['system'::text, 'custom'::text]));
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_discount_cents_check CHECK (discount_cents >= 0);
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_discount_percent_check CHECK (discount_percent >= 0::numeric AND discount_percent <= 100::numeric);
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_status_check CHECK (status = ANY (ARRAY['todo'::text, 'in_progress'::text, 'done'::text]));
ALTER TABLE public.student_canteen_subscriptions ADD CONSTRAINT student_canteen_subscriptions_status_check CHECK (status = ANY (ARRAY['active'::text, 'paused'::text, 'cancelled'::text]));
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_status_check CHECK (status = ANY (ARRAY['active'::text, 'transferred'::text, 'withdrawn'::text, 'completed'::text]));
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_relationship_check CHECK (relationship = ANY (ARRAY['father'::text, 'mother'::text, 'tutor'::text, 'parent'::text]));
ALTER TABLE public.students ADD CONSTRAINT students_status_check CHECK (status::text = ANY (ARRAY['active'::character varying, 'suspended'::character varying, 'inactive'::character varying]::text[]));
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_day_of_week_check CHECK (day_of_week >= 1 AND day_of_week <= 6);
ALTER TABLE public.user_profiles ADD CONSTRAINT user_profiles_role_check CHECK (role = ANY (ARRAY['super_admin'::text, 'school_admin'::text, 'director'::text, 'staff'::text, 'teacher'::text, 'parent'::text, 'student'::text, 'secretariat'::text, 'reception'::text]));


-- Live catalog; review dependencies before restore.
CREATE UNIQUE INDEX academic_year_one_active_school ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text);
CREATE UNIQUE INDEX v2_one_active_year ON public.academic_years USING btree (school_id) WHERE (status = 'active'::text);
CREATE INDEX idx_announcements_school ON public.announcements USING btree (school_id);
CREATE INDEX idx_attendance_school_id ON public.attendance USING btree (school_id);
CREATE INDEX idx_attendance_class_date ON public.attendance USING btree (class_id, date);
CREATE INDEX idx_attendance_student ON public.attendance USING btree (student_id);
CREATE INDEX idx_attendance_date ON public.attendance USING btree (date);
CREATE INDEX idx_audit_logs_school_created ON public.audit_logs USING btree (school_id, created_at DESC);
CREATE INDEX idx_class_subjects_class ON public.class_subjects USING btree (class_id);
CREATE INDEX idx_class_subjects_subject ON public.class_subjects USING btree (subject_id);
CREATE INDEX idx_class_subjects_school ON public.class_subjects USING btree (school_id);
CREATE INDEX idx_classes_school ON public.classes USING btree (school_id);
CREATE UNIQUE INDEX classes_id_school_unique ON public.classes USING btree (id, school_id);
CREATE INDEX idx_evaluations_school ON public.evaluations USING btree (school_id);
CREATE UNIQUE INDEX evaluations_id_school_unique ON public.evaluations USING btree (id, school_id);
CREATE INDEX idx_fee_class_prices_school ON public.fee_class_prices USING btree (school_id);
CREATE INDEX idx_fee_types_school ON public.fee_types USING btree (school_id);
CREATE UNIQUE INDEX fee_types_id_school_unique ON public.fee_types USING btree (id, school_id);
CREATE INDEX idx_grades_school ON public.grades USING btree (school_id);
CREATE INDEX guardian_relations_guardian_idx ON public.guardian_relationships USING btree (guardian_user_id, school_id);
CREATE INDEX idx_invoices_school ON public.invoices USING btree (school_id);
CREATE INDEX idx_invoices_student ON public.invoices USING btree (student_id);
CREATE INDEX idx_invoices_status ON public.invoices USING btree (status);
CREATE INDEX idx_invoices_due_date ON public.invoices USING btree (due_date);
CREATE UNIQUE INDEX invoices_school_reference_idx ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL);
CREATE UNIQUE INDEX invoices_school_reference_unique ON public.invoices USING btree (school_id, reference) WHERE (reference IS NOT NULL);
CREATE UNIQUE INDEX invoices_id_school_unique ON public.invoices USING btree (id, school_id);
CREATE INDEX idx_notifications_school ON public.notifications_log USING btree (school_id);
CREATE INDEX idx_payments_school ON public.payments USING btree (school_id);
CREATE INDEX idx_payments_invoice ON public.payments USING btree (invoice_id);
CREATE INDEX idx_payments_date ON public.payments USING btree (payment_date);
CREATE UNIQUE INDEX payments_school_idempotency_key_unique ON public.payments USING btree (school_id, idempotency_key) WHERE (idempotency_key IS NOT NULL);
CREATE UNIQUE INDEX v1_one_current_platform_subscription ON public.platform_subscriptions USING btree (school_id) WHERE (status = ANY (ARRAY['trial'::text, 'active'::text, 'past_due'::text, 'suspended'::text]));
CREATE INDEX idx_rooms_school ON public.rooms USING btree (school_id);
CREATE INDEX school_memberships_school_role_idx ON public.school_memberships USING btree (school_id, role, status);
CREATE INDEX idx_school_modules_school ON public.school_modules USING btree (school_id);
CREATE INDEX idx_school_modules_module ON public.school_modules USING btree (module_id);
CREATE INDEX idx_schools_slug ON public.schools USING btree (slug);
CREATE INDEX idx_schools_is_active ON public.schools USING btree (is_active);
CREATE UNIQUE INDEX idx_schools_code_unique ON public.schools USING btree (code) WHERE (code IS NOT NULL);
CREATE INDEX student_enrollments_school_year_idx ON public.student_enrollments USING btree (school_id, academic_year_id, class_id);
CREATE INDEX idx_students_school ON public.students USING btree (school_id);
CREATE INDEX idx_students_class ON public.students USING btree (class_id);
CREATE INDEX idx_students_matricule ON public.students USING btree (matricule);
CREATE INDEX idx_students_parent_user ON public.students USING btree (parent_user_id);
CREATE UNIQUE INDEX students_id_school_unique ON public.students USING btree (id, school_id);
CREATE UNIQUE INDEX v1_students_school_matricule_unique ON public.students USING btree (school_id, matricule) WHERE (school_id IS NOT NULL);
CREATE INDEX idx_subjects_school ON public.subjects USING btree (school_id);
CREATE UNIQUE INDEX subjects_id_school_unique ON public.subjects USING btree (id, school_id);
CREATE UNIQUE INDEX v1_subject_school_code_unique ON public.subjects USING btree (school_id, code) WHERE (code IS NOT NULL);
CREATE INDEX idx_teachers_school ON public.teachers USING btree (school_id);
CREATE UNIQUE INDEX v1_teachers_school_user_unique ON public.teachers USING btree (school_id, user_id) WHERE (user_id IS NOT NULL);
CREATE UNIQUE INDEX v1_teachers_school_id_unique ON public.teachers USING btree (id, school_id);
CREATE INDEX idx_timetable_school ON public.timetable_slots USING btree (school_id);
CREATE INDEX idx_timetable_class ON public.timetable_slots USING btree (class_id);
CREATE INDEX idx_timetable_teacher ON public.timetable_slots USING btree (teacher_id);
CREATE INDEX idx_timetable_room ON public.timetable_slots USING btree (room_id);
CREATE INDEX idx_timetable_day ON public.timetable_slots USING btree (day_of_week);
CREATE INDEX idx_user_modules_user_id ON public.user_modules USING btree (user_id);
CREATE INDEX idx_user_modules_school_id ON public.user_modules USING btree (school_id);
CREATE INDEX idx_user_modules_module_id ON public.user_modules USING btree (module_id);
CREATE INDEX idx_user_profiles_user_id ON public.user_profiles USING btree (user_id);
CREATE INDEX idx_user_profiles_school_id ON public.user_profiles USING btree (school_id);
CREATE INDEX idx_user_profiles_role ON public.user_profiles USING btree (role);

-- Foreign keys after independent unique indexes.
ALTER TABLE public.academic_years ADD CONSTRAINT academic_years_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.admissions ADD CONSTRAINT admissions_converted_student_id_fkey FOREIGN KEY (converted_student_id) REFERENCES students(id);
ALTER TABLE public.admissions ADD CONSTRAINT admissions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.admissions ADD CONSTRAINT admissions_target_academic_year_id_fkey FOREIGN KEY (target_academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT;
ALTER TABLE public.announcement_targets ADD CONSTRAINT announcement_targets_announcement_id_fkey FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE;
ALTER TABLE public.announcement_targets ADD CONSTRAINT announcement_targets_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.announcement_targets ADD CONSTRAINT announcement_targets_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.announcements ADD CONSTRAINT announcements_created_by_fkey FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.announcements ADD CONSTRAINT announcements_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_approver_user_id_fkey FOREIGN KEY (approver_user_id) REFERENCES profiles(id);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_executor_user_id_fkey FOREIGN KEY (executor_user_id) REFERENCES profiles(id);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_requester_user_id_fkey FOREIGN KEY (requester_user_id) REFERENCES profiles(id);
ALTER TABLE public.approval_requests ADD CONSTRAINT approval_requests_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.attendance ADD CONSTRAINT attendance_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.attendance ADD CONSTRAINT attendance_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES auth.users(id);
ALTER TABLE public.attendance ADD CONSTRAINT attendance_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.attendance ADD CONSTRAINT attendance_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_attendance_record_id_fkey FOREIGN KEY (attendance_record_id) REFERENCES attendance_records(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_reviewed_by_fkey FOREIGN KEY (reviewed_by) REFERENCES profiles(id);
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_justifications ADD CONSTRAINT attendance_justifications_submitted_by_fkey FOREIGN KEY (submitted_by) REFERENCES profiles(id);
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES profiles(id);
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.attendance_records ADD CONSTRAINT attendance_records_timetable_slot_id_fkey FOREIGN KEY (timetable_slot_id) REFERENCES timetable_slots(id) ON DELETE SET NULL;
ALTER TABLE public.audit_logs ADD CONSTRAINT audit_logs_actor_user_id_fkey FOREIGN KEY (actor_user_id) REFERENCES profiles(id);
ALTER TABLE public.audit_logs ADD CONSTRAINT audit_logs_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL;
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_line_id_fkey FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE;
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_stop_id_fkey FOREIGN KEY (stop_id) REFERENCES bus_stops(id) ON DELETE SET NULL;
ALTER TABLE public.bus_assignments ADD CONSTRAINT bus_assignments_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.bus_lines ADD CONSTRAINT bus_lines_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.bus_stops ADD CONSTRAINT bus_stops_line_id_fkey FOREIGN KEY (line_id) REFERENCES bus_lines(id) ON DELETE CASCADE;
ALTER TABLE public.bus_stops ADD CONSTRAINT bus_stops_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_attendance ADD CONSTRAINT canteen_attendance_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_menus ADD CONSTRAINT canteen_menus_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_plans ADD CONSTRAINT canteen_plans_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_reservations ADD CONSTRAINT canteen_reservations_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.canteen_reservations ADD CONSTRAINT canteen_reservations_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.class_subject_coefficients ADD CONSTRAINT class_subject_coefficients_teacher_user_id_fkey FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.class_subjects ADD CONSTRAINT class_subjects_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.class_subjects ADD CONSTRAINT class_subjects_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.class_subjects ADD CONSTRAINT class_subjects_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.class_subjects ADD CONSTRAINT v1_class_subject_class_tenant FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id);
ALTER TABLE public.class_subjects ADD CONSTRAINT v1_class_subject_subject_tenant FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id);
ALTER TABLE public.class_subjects ADD CONSTRAINT v1_class_subject_teacher_tenant FOREIGN KEY (teacher_id, school_id) REFERENCES teachers(id, school_id);
ALTER TABLE public.classes ADD CONSTRAINT classes_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT;
ALTER TABLE public.classes ADD CONSTRAINT classes_homeroom_teacher_id_fkey FOREIGN KEY (homeroom_teacher_id) REFERENCES profiles(id);
ALTER TABLE public.classes ADD CONSTRAINT classes_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.classes ADD CONSTRAINT v2_class_year_school FOREIGN KEY (academic_year_id, school_id) REFERENCES academic_years(id, school_id);
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_assessed_by_fkey FOREIGN KEY (assessed_by) REFERENCES profiles(id);
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.competency_assessments ADD CONSTRAINT competency_assessments_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.delegations ADD CONSTRAINT delegations_delegate_user_id_fkey FOREIGN KEY (delegate_user_id) REFERENCES profiles(id);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_delegator_user_id_fkey FOREIGN KEY (delegator_user_id) REFERENCES profiles(id);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_revoked_by_fkey FOREIGN KEY (revoked_by) REFERENCES profiles(id);
ALTER TABLE public.delegations ADD CONSTRAINT delegations_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES profiles(id);
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.discipline_events ADD CONSTRAINT discipline_events_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT;
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE RESTRICT;
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.enrollments ADD CONSTRAINT enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.evaluations ADD CONSTRAINT evaluations_teacher_user_id_fkey FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.evaluations ADD CONSTRAINT v1_evaluation_class_same_school FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id);
ALTER TABLE public.evaluations ADD CONSTRAINT v1_evaluation_subject_same_school FOREIGN KEY (subject_id, school_id) REFERENCES subjects(id, school_id);
ALTER TABLE public.fee_class_prices ADD CONSTRAINT fee_class_prices_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.fee_class_prices ADD CONSTRAINT fee_class_prices_fee_type_id_fkey FOREIGN KEY (fee_type_id) REFERENCES fee_types(id) ON DELETE CASCADE;
ALTER TABLE public.fee_class_prices ADD CONSTRAINT fee_class_prices_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.fee_types ADD CONSTRAINT fee_types_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_entered_by_fkey FOREIGN KEY (entered_by) REFERENCES profiles(id);
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_evaluation_id_fkey FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE;
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.grade_entries ADD CONSTRAINT grade_entries_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.grades ADD CONSTRAINT grades_evaluation_id_fkey FOREIGN KEY (evaluation_id) REFERENCES evaluations(id) ON DELETE CASCADE;
ALTER TABLE public.grades ADD CONSTRAINT grades_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.grades ADD CONSTRAINT grades_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.grades ADD CONSTRAINT v1_grade_evaluation_same_school FOREIGN KEY (evaluation_id, school_id) REFERENCES evaluations(id, school_id);
ALTER TABLE public.grades ADD CONSTRAINT v1_grade_student_same_school FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_guardian_user_id_fkey FOREIGN KEY (guardian_user_id) REFERENCES auth.users(id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_relationships_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id);
ALTER TABLE public.guardian_relationships ADD CONSTRAINT guardian_student_same_school FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id);
ALTER TABLE public.guardians ADD CONSTRAINT guardians_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.guardians ADD CONSTRAINT guardians_user_id_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.homework_assignments ADD CONSTRAINT homework_assignments_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.homework_assignments ADD CONSTRAINT homework_assignments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.homework_assignments ADD CONSTRAINT homework_assignments_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.homework_assignments ADD CONSTRAINT homework_assignments_teacher_user_id_fkey FOREIGN KEY (teacher_user_id) REFERENCES profiles(id);
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_assignment_id_fkey FOREIGN KEY (assignment_id) REFERENCES homework_assignments(id) ON DELETE CASCADE;
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.homework_submissions ADD CONSTRAINT homework_submissions_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.hr_employees ADD CONSTRAINT hr_employees_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.hr_employees ADD CONSTRAINT hr_employees_user_id_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_approved_by_fkey FOREIGN KEY (approved_by) REFERENCES profiles(id);
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_employee_id_fkey FOREIGN KEY (employee_id) REFERENCES hr_employees(id) ON DELETE CASCADE;
ALTER TABLE public.hr_leaves ADD CONSTRAINT hr_leaves_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.invoices ADD CONSTRAINT invoices_fee_type_id_fkey FOREIGN KEY (fee_type_id) REFERENCES fee_types(id) ON DELETE SET NULL;
ALTER TABLE public.invoices ADD CONSTRAINT invoices_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.invoices ADD CONSTRAINT invoices_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.invoices ADD CONSTRAINT v1_invoice_fee_same_school FOREIGN KEY (fee_type_id, school_id) REFERENCES fee_types(id, school_id);
ALTER TABLE public.invoices ADD CONSTRAINT v1_invoice_student_same_school FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id);
ALTER TABLE public.library_books ADD CONSTRAINT library_books_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.library_loans ADD CONSTRAINT library_loans_book_id_fkey FOREIGN KEY (book_id) REFERENCES library_books(id) ON DELETE CASCADE;
ALTER TABLE public.library_loans ADD CONSTRAINT library_loans_borrower_profile_id_fkey FOREIGN KEY (borrower_profile_id) REFERENCES profiles(id) ON DELETE CASCADE;
ALTER TABLE public.library_loans ADD CONSTRAINT library_loans_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_created_by_fkey FOREIGN KEY (created_by) REFERENCES profiles(id);
ALTER TABLE public.massar_import_batches ADD CONSTRAINT massar_import_batches_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.memberships ADD CONSTRAINT memberships_role_id_fkey FOREIGN KEY (role_id) REFERENCES school_roles(id) ON DELETE RESTRICT;
ALTER TABLE public.memberships ADD CONSTRAINT memberships_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.memberships ADD CONSTRAINT memberships_user_id_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
ALTER TABLE public.memberships ADD CONSTRAINT v2_membership_role_school FOREIGN KEY (role_id, school_id) REFERENCES school_roles(id, school_id);
ALTER TABLE public.messages ADD CONSTRAINT messages_recipient_user_id_fkey FOREIGN KEY (recipient_user_id) REFERENCES profiles(id);
ALTER TABLE public.messages ADD CONSTRAINT messages_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.messages ADD CONSTRAINT messages_sender_user_id_fkey FOREIGN KEY (sender_user_id) REFERENCES profiles(id);
ALTER TABLE public.notifications_log ADD CONSTRAINT notifications_log_read_by_fkey FOREIGN KEY (read_by) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.notifications_log ADD CONSTRAINT notifications_log_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.notifications_log ADD CONSTRAINT notifications_log_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.payments ADD CONSTRAINT payments_invoice_id_fkey FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE;
ALTER TABLE public.payments ADD CONSTRAINT payments_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES auth.users(id);
ALTER TABLE public.payments ADD CONSTRAINT payments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.payments ADD CONSTRAINT v1_payment_invoice_same_school FOREIGN KEY (invoice_id, school_id) REFERENCES invoices(id, school_id);
ALTER TABLE public.platform_admins ADD CONSTRAINT platform_admins_granted_by_fkey FOREIGN KEY (granted_by) REFERENCES profiles(id);
ALTER TABLE public.platform_admins ADD CONSTRAINT platform_admins_user_id_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.platform_billing_documents ADD CONSTRAINT platform_billing_documents_subscription_id_fkey FOREIGN KEY (subscription_id) REFERENCES platform_subscriptions(id);
ALTER TABLE public.platform_subscriptions ADD CONSTRAINT platform_subscriptions_plan_id_fkey FOREIGN KEY (plan_id) REFERENCES platform_plans(id);
ALTER TABLE public.platform_subscriptions ADD CONSTRAINT platform_subscriptions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.profiles ADD CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.report_card_snapshots ADD CONSTRAINT report_card_snapshots_visa_signed_by_fkey FOREIGN KEY (visa_signed_by) REFERENCES profiles(id);
ALTER TABLE public.role_permissions ADD CONSTRAINT role_permissions_role_id_fkey FOREIGN KEY (role_id) REFERENCES school_roles(id) ON DELETE CASCADE;
ALTER TABLE public.rooms ADD CONSTRAINT rooms_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT;
ALTER TABLE public.saas_invoices ADD CONSTRAINT saas_invoices_subscription_id_fkey FOREIGN KEY (subscription_id) REFERENCES saas_subscriptions(id) ON DELETE RESTRICT;
ALTER TABLE public.saas_payments ADD CONSTRAINT saas_payments_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES profiles(id);
ALTER TABLE public.saas_payments ADD CONSTRAINT saas_payments_saas_invoice_id_fkey FOREIGN KEY (saas_invoice_id) REFERENCES saas_invoices(id) ON DELETE RESTRICT;
ALTER TABLE public.saas_prospects ADD CONSTRAINT saas_prospects_assigned_to_fkey FOREIGN KEY (assigned_to) REFERENCES profiles(id);
ALTER TABLE public.saas_subscriptions ADD CONSTRAINT saas_subscriptions_plan_id_fkey FOREIGN KEY (plan_id) REFERENCES saas_plans(id) ON DELETE RESTRICT;
ALTER TABLE public.saas_subscriptions ADD CONSTRAINT saas_subscriptions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE RESTRICT;
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_assigned_to_fkey FOREIGN KEY (assigned_to) REFERENCES profiles(id);
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_created_by_fkey FOREIGN KEY (created_by) REFERENCES profiles(id);
ALTER TABLE public.saas_support_tickets ADD CONSTRAINT saas_support_tickets_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL;
ALTER TABLE public.school_branding ADD CONSTRAINT school_branding_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_branding ADD CONSTRAINT school_branding_updated_by_fkey FOREIGN KEY (updated_by) REFERENCES auth.users(id);
ALTER TABLE public.school_cash_registers ADD CONSTRAINT school_cash_registers_closed_by_fkey FOREIGN KEY (closed_by) REFERENCES profiles(id);
ALTER TABLE public.school_cash_registers ADD CONSTRAINT school_cash_registers_opened_by_fkey FOREIGN KEY (opened_by) REFERENCES profiles(id);
ALTER TABLE public.school_cash_registers ADD CONSTRAINT school_cash_registers_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_documents ADD CONSTRAINT school_documents_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_documents ADD CONSTRAINT school_documents_uploaded_by_fkey FOREIGN KEY (uploaded_by) REFERENCES profiles(id);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_approved_by_fkey FOREIGN KEY (approved_by) REFERENCES profiles(id);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_requested_by_fkey FOREIGN KEY (requested_by) REFERENCES profiles(id);
ALTER TABLE public.school_expenses ADD CONSTRAINT school_expenses_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.school_fee_schedules ADD CONSTRAINT school_fee_schedules_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_groups ADD CONSTRAINT school_groups_owner_user_id_fkey FOREIGN KEY (owner_user_id) REFERENCES profiles(id);
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT;
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_invoices ADD CONSTRAINT school_invoices_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE RESTRICT;
ALTER TABLE public.school_membership_audit ADD CONSTRAINT school_membership_audit_changed_by_fkey FOREIGN KEY (changed_by) REFERENCES auth.users(id);
ALTER TABLE public.school_membership_audit ADD CONSTRAINT school_membership_audit_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.school_membership_audit ADD CONSTRAINT school_membership_audit_target_user_id_fkey FOREIGN KEY (target_user_id) REFERENCES auth.users(id);
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_memberships ADD CONSTRAINT school_memberships_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.school_modules ADD CONSTRAINT school_modules_module_id_fkey FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE;
ALTER TABLE public.school_modules ADD CONSTRAINT school_modules_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_invoice_id_fkey FOREIGN KEY (invoice_id) REFERENCES school_invoices(id) ON DELETE RESTRICT;
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_recorded_by_fkey FOREIGN KEY (recorded_by) REFERENCES profiles(id);
ALTER TABLE public.school_payments ADD CONSTRAINT school_payments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_roles ADD CONSTRAINT school_roles_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_approved_by_fkey FOREIGN KEY (approved_by) REFERENCES profiles(id);
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.school_scholarships ADD CONSTRAINT school_scholarships_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_assigned_to_fkey FOREIGN KEY (assigned_to) REFERENCES profiles(id);
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_created_by_fkey FOREIGN KEY (created_by) REFERENCES profiles(id);
ALTER TABLE public.school_tasks ADD CONSTRAINT school_tasks_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.schools ADD CONSTRAINT schools_group_id_fkey FOREIGN KEY (group_id) REFERENCES school_groups(id) ON DELETE SET NULL;
ALTER TABLE public.schools ADD CONSTRAINT schools_owner_user_id_fkey FOREIGN KEY (owner_user_id) REFERENCES profiles(id);
ALTER TABLE public.student_canteen_subscriptions ADD CONSTRAINT student_canteen_subscriptions_plan_id_fkey FOREIGN KEY (plan_id) REFERENCES canteen_plans(id) ON DELETE SET NULL;
ALTER TABLE public.student_canteen_subscriptions ADD CONSTRAINT student_canteen_subscriptions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.student_canteen_subscriptions ADD CONSTRAINT student_canteen_subscriptions_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.student_enrollments ADD CONSTRAINT enrollment_class_same_school FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT enrollment_student_same_school FOREIGN KEY (student_id, school_id) REFERENCES students(id, school_id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_academic_year_id_school_id_fkey FOREIGN KEY (academic_year_id, school_id) REFERENCES academic_years(id, school_id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.student_enrollments ADD CONSTRAINT student_enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id);
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_guardian_id_fkey FOREIGN KEY (guardian_id) REFERENCES guardians(id) ON DELETE CASCADE;
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.student_guardians ADD CONSTRAINT student_guardians_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.students ADD CONSTRAINT students_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE SET NULL;
ALTER TABLE public.students ADD CONSTRAINT students_parent_user_id_fkey FOREIGN KEY (parent_user_id) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.students ADD CONSTRAINT students_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.students ADD CONSTRAINT students_user_id_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.students ADD CONSTRAINT v1_student_class_same_school FOREIGN KEY (class_id, school_id) REFERENCES classes(id, school_id);
ALTER TABLE public.subjects ADD CONSTRAINT subjects_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.teachers ADD CONSTRAINT teachers_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.teachers ADD CONSTRAINT teachers_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_academic_year_id_fkey FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_class_id_fkey FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_room_id_fkey FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE SET NULL;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_subject_id_fkey FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_teacher_id_fkey FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL;
ALTER TABLE public.timetable_slots ADD CONSTRAINT timetable_slots_teacher_user_id_fkey FOREIGN KEY (teacher_user_id) REFERENCES profiles(id) ON DELETE SET NULL;
ALTER TABLE public.transport_enrollments ADD CONSTRAINT transport_enrollments_route_id_fkey FOREIGN KEY (route_id) REFERENCES transport_routes(id) ON DELETE CASCADE;
ALTER TABLE public.transport_enrollments ADD CONSTRAINT transport_enrollments_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.transport_enrollments ADD CONSTRAINT transport_enrollments_student_id_fkey FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE;
ALTER TABLE public.transport_routes ADD CONSTRAINT transport_routes_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.user_modules ADD CONSTRAINT user_modules_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE;
ALTER TABLE public.user_modules ADD CONSTRAINT user_modules_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.user_profiles ADD CONSTRAINT user_profiles_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL;
ALTER TABLE public.user_profiles ADD CONSTRAINT user_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public.v1_grade_revisions ADD CONSTRAINT v1_grade_revisions_changed_by_fkey FOREIGN KEY (changed_by) REFERENCES auth.users(id);
ALTER TABLE public.v1_grade_revisions ADD CONSTRAINT v1_grade_revisions_grade_id_fkey FOREIGN KEY (grade_id) REFERENCES grades(id);
ALTER TABLE public.v1_grade_revisions ADD CONSTRAINT v1_grade_revisions_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.v1_platform_school_audit ADD CONSTRAINT v1_platform_school_audit_actor_id_fkey FOREIGN KEY (actor_id) REFERENCES auth.users(id);
ALTER TABLE public.v1_platform_school_audit ADD CONSTRAINT v1_platform_school_audit_school_id_fkey FOREIGN KEY (school_id) REFERENCES schools(id);
ALTER TABLE public.v2_platform_audit ADD CONSTRAINT v2_platform_audit_actor_id_fkey FOREIGN KEY (actor_id) REFERENCES auth.users(id);


-- Live catalog; review dependencies before restore.
CREATE TRIGGER v2_class_open_year BEFORE INSERT OR UPDATE ON classes FOR EACH ROW EXECUTE FUNCTION v2_class_open_year();
CREATE TRIGGER trg_update_invoice_status_on_invoice BEFORE INSERT OR UPDATE OF amount_due, due_date ON invoices FOR EACH ROW EXECUTE FUNCTION update_invoice_status_on_invoice();
CREATE TRIGGER trg_update_invoice_status AFTER INSERT OR UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_invoice_status();
CREATE TRIGGER v3_branding_check_uploaded_logo BEFORE INSERT OR UPDATE OF draft ON school_branding FOR EACH ROW EXECUTE FUNCTION v3_branding_validate_logo();
CREATE TRIGGER trg_sync_student_active_status BEFORE INSERT OR UPDATE ON students FOR EACH ROW EXECUTE FUNCTION sync_student_active_status();


-- Live RLS definitions; review before exposing DEV API.
ALTER TABLE public.academic_years ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.admissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.announcement_targets ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance_justifications ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.attendance_records ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_lines ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.bus_stops ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_attendance ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_menus ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.canteen_reservations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.class_subject_coefficients ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.class_subjects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.competency_assessments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.delegations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.discipline_events ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.evaluations ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.fee_class_prices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.fee_types ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.grade_entries ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.grades ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.guardian_relationships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.guardians ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.homework_assignments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.homework_submissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.hr_employees ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.hr_leaves ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.legal_articles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.library_books ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.library_loans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.massar_import_batches ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.notifications_log ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_admins ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_billing_documents ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.platform_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.report_card_snapshots ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_plans ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_prospects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.saas_support_tickets ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_branding ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_cash_registers ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_documents ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_expenses ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_fee_schedules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_groups ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_invoices ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_membership_audit ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_memberships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_payments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_roles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_scholarships ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.school_tasks ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.schools ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_canteen_subscriptions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.student_guardians ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.teachers ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.timetable_slots ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transport_enrollments ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.transport_routes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_modules ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v1_grade_revisions ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v1_platform_school_audit ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.v2_platform_audit ENABLE ROW LEVEL SECURITY;

CREATE POLICY v1_membership_read ON public.academic_years AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = academic_years.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_academic_years_manage ON public.academic_years AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY v3_admissions_access ON public.admissions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY "P0 managers delete announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read announcement_targets" ON public.announcement_targets AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.announcement_targets AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcement_targets.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcement_targets.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete announcements" ON public.announcements AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert announcements" ON public.announcements AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update announcements" ON public.announcements AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read announcements" ON public.announcements AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.announcements AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcements.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = announcements.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_approval_requests_access ON public.approval_requests AS PERMISSIVE FOR ALL TO authenticated USING ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id))))) WITH CHECK ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id)))));

CREATE POLICY "School members can delete attendance" ON public.attendance AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY "School members can insert attendance" ON public.attendance AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY "School members can read attendance" ON public.attendance AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id))))));

CREATE POLICY "School members can update attendance" ON public.attendance AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = attendance.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.attendance AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_attendance_staff_delete_guard ON public.attendance AS RESTRICTIVE FOR DELETE TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_attendance_staff_insert_guard ON public.attendance AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_staff_update_guard ON public.attendance AS RESTRICTIVE FOR UPDATE TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_justifications_access ON public.attendance_justifications AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR (submitted_by = auth.uid()) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_records_read ON public.attendance_records AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_attendance_records_write ON public.attendance_records AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_audit_logs_insert ON public.audit_logs AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((actor_user_id = auth.uid()) AND (is_platform_admin() OR ((school_id IS NOT NULL) AND has_school_membership(school_id)))));

CREATE POLICY v3_audit_logs_read ON public.audit_logs AS PERMISSIVE FOR SELECT TO authenticated USING ((((domain = 'saas'::approval_domain) AND is_platform_admin()) OR ((domain = 'school'::approval_domain) AND (school_id IS NOT NULL) AND (is_platform_admin() OR is_school_owner(school_id)))));

CREATE POLICY "P0 managers delete bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_assignments" ON public.bus_assignments AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_assignments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_assignments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_assignments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete bus_lines" ON public.bus_lines AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_lines" ON public.bus_lines AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_lines" ON public.bus_lines AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_lines" ON public.bus_lines AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_lines AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_lines.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_lines.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete bus_stops" ON public.bus_stops AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert bus_stops" ON public.bus_stops AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update bus_stops" ON public.bus_stops AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read bus_stops" ON public.bus_stops AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.bus_stops AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_stops.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = bus_stops.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read canteen_attendance" ON public.canteen_attendance AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.canteen_attendance AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_attendance.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.canteen_menus AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.canteen_menus AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "P0 managers delete canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read canteen_plans" ON public.canteen_plans AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.canteen_plans AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_plans.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = canteen_plans.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.canteen_reservations AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.canteen_reservations AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_csc_tenant ON public.class_subject_coefficients AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY "P0 managers delete class_subjects" ON public.class_subjects AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert class_subjects" ON public.class_subjects AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update class_subjects" ON public.class_subjects AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read class_subjects" ON public.class_subjects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.class_subjects AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = class_subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = class_subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete classes" ON public.classes AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_member(school_id));

CREATE POLICY "School members can insert classes" ON public.classes AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_member(school_id));

CREATE POLICY "School members can read classes" ON public.classes AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "School members can update classes" ON public.classes AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_member(school_id)) WITH CHECK (is_school_member(school_id));

CREATE POLICY v1_active_tenant_boundary ON public.classes AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = classes.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = classes.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_competency_access ON public.competency_assessments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_delegations_access ON public.delegations AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid()) OR (delegate_user_id = auth.uid()))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id) OR (delegator_user_id = auth.uid())));

CREATE POLICY v3_discipline_access ON public.discipline_events AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_enrollments_access ON public.enrollments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'finance'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY "P0 managers delete evaluations" ON public.evaluations AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert evaluations" ON public.evaluations AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update evaluations" ON public.evaluations AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read evaluations" ON public.evaluations AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.evaluations AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = evaluations.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = evaluations.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "P0 managers delete fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read fee_class_prices" ON public.fee_class_prices AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.fee_class_prices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.fee_class_prices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.fee_class_prices AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_class_prices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete fee_types" ON public.fee_types AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY "School members can insert fee_types" ON public.fee_types AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY "School members can read fee_types" ON public.fee_types AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id))))));

CREATE POLICY "School members can update fee_types" ON public.fee_types AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = fee_types.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.fee_types AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.fee_types AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.fee_types AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = fee_types.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_grade_entries_read ON public.grade_entries AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text])));

CREATE POLICY v3_grade_entries_write ON public.grade_entries AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY "P0 managers delete grades" ON public.grades AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert grades" ON public.grades AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update grades" ON public.grades AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read grades" ON public.grades AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.grades AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = grades.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = grades.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_guardians_own_relationships ON public.guardian_relationships AS PERMISSIVE FOR SELECT TO authenticated USING (((guardian_user_id = ( SELECT auth.uid() AS uid)) AND is_active AND (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = guardian_relationships.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v1_membership_read ON public.guardian_relationships AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = guardian_relationships.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_guardians_access ON public.guardians AS PERMISSIVE FOR ALL TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'finance'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_homework_assignments_access ON public.homework_assignments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_homework_submissions_access ON public.homework_submissions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_student_self(student_id) OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text]))) WITH CHECK ((is_platform_admin() OR is_student_self(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text])));

CREATE POLICY v3_tenant_manager_write ON public.hr_employees AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.hr_employees AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.hr_leaves AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.hr_leaves AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "School members can delete invoices" ON public.invoices AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY "School members can insert invoices" ON public.invoices AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY "School members can read invoices" ON public.invoices AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id))))));

CREATE POLICY "School members can update invoices" ON public.invoices AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = invoices.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.invoices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.invoices AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.invoices AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = invoices.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_legal_articles_auth_read ON public.legal_articles AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY v3_tenant_manager_write ON public.library_books AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.library_books AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.library_loans AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.library_loans AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.massar_import_batches AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.massar_import_batches AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_memberships_read ON public.memberships AS PERMISSIVE FOR SELECT TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin() OR is_school_owner(school_id) OR has_school_membership(school_id)));

CREATE POLICY v3_memberships_write ON public.memberships AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_messages_access ON public.messages AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (has_school_membership(school_id) AND ((is_announcement = true) OR (sender_user_id = auth.uid()) OR (recipient_user_id = auth.uid()) OR is_school_owner(school_id))))) WITH CHECK ((is_platform_admin() OR (has_school_membership(school_id) AND (sender_user_id = auth.uid()))));

CREATE POLICY "Authenticated users can read modules" ON public.modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() IS NOT NULL));

CREATE POLICY "Lecture modules pour tous" ON public.modules AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY "Super admins can delete modules" ON public.modules AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_super_admin());

CREATE POLICY "Super admins can insert modules" ON public.modules AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins can update modules" ON public.modules AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_super_admin()) WITH CHECK (is_super_admin());

CREATE POLICY "P0 managers delete notifications_log" ON public.notifications_log AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert notifications_log" ON public.notifications_log AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update notifications_log" ON public.notifications_log AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read notifications_log" ON public.notifications_log AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.notifications_log AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = notifications_log.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = notifications_log.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete payments" ON public.payments AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY "School members can insert payments" ON public.payments AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY "School members can read payments" ON public.payments AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id))))));

CREATE POLICY "School members can update payments" ON public.payments AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = payments.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.payments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_role_boundary ON public.payments AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_finance_staff_select ON public.payments AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = payments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['finance'::text, 'school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_platform_admins_access ON public.platform_admins AS PERMISSIVE FOR ALL TO authenticated USING (((user_id = auth.uid()) OR is_platform_admin())) WITH CHECK (is_platform_admin());

CREATE POLICY v3_platform_billing_docs_admin ON public.platform_billing_documents AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v1_plans_authenticated_read ON public.platform_plans AS PERMISSIVE FOR SELECT TO authenticated USING (true);

CREATE POLICY v1_platform_superadmin_plans_read ON public.platform_plans AS PERMISSIVE FOR SELECT TO authenticated USING (( SELECT is_super_admin() AS is_super_admin));

CREATE POLICY v1_platform_superadmin_read ON public.platform_subscriptions AS PERMISSIVE FOR SELECT TO authenticated USING (( SELECT is_super_admin() AS is_super_admin));

CREATE POLICY v1_subscription_school_read ON public.platform_subscriptions AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = platform_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text]))))));

CREATE POLICY v1_profiles_authorized_select ON public.profiles AS PERMISSIVE FOR SELECT TO authenticated USING (((id = ( SELECT auth.uid() AS uid)) OR ( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = profiles.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_report_cards_read ON public.report_card_snapshots AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]) OR ((is_published_to_family = true) AND (is_parent_of_student(student_id) OR is_student_self(student_id)))));

CREATE POLICY v3_report_cards_write ON public.report_card_snapshots AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])));

CREATE POLICY v3_role_permissions_access ON public.role_permissions AS PERMISSIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR has_school_membership(sr.school_id) OR is_school_owner(sr.school_id)))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_roles sr
  WHERE ((sr.id = role_permissions.role_id) AND (is_platform_admin() OR is_school_owner(sr.school_id))))));

CREATE POLICY "School members can delete rooms" ON public.rooms AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY "School members can insert rooms" ON public.rooms AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY "School members can read rooms" ON public.rooms AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id))))));

CREATE POLICY "School members can update rooms" ON public.rooms AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = rooms.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.rooms AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = rooms.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = rooms.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_saas_invoices_access ON public.saas_invoices AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_payments_admin ON public.saas_payments AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_plans_anon_read ON public.saas_plans AS PERMISSIVE FOR SELECT TO anon USING ((is_active = true));

CREATE POLICY v3_saas_plans_read ON public.saas_plans AS PERMISSIVE FOR SELECT TO authenticated USING (((is_active = true) OR is_platform_admin()));

CREATE POLICY v3_saas_plans_write ON public.saas_plans AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_prospects_admin ON public.saas_prospects AS PERMISSIVE FOR ALL TO authenticated USING (is_platform_admin()) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_subscriptions_access ON public.saas_subscriptions AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK (is_platform_admin());

CREATE POLICY v3_saas_tickets_access ON public.saas_support_tickets AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id)))) WITH CHECK ((is_platform_admin() OR (created_by = auth.uid()) OR ((school_id IS NOT NULL) AND is_school_owner(school_id))));

CREATE POLICY v3_school_branding_manage ON public.school_branding AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR v3_branding_can_manage(school_id))) WITH CHECK ((is_platform_admin() OR v3_branding_can_manage(school_id)));

CREATE POLICY v3_school_branding_read ON public.school_branding AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_cash_registers_access ON public.school_cash_registers AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text])));

CREATE POLICY v3_tenant_manager_write ON public.school_documents AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.school_documents AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_school_expenses_access ON public.school_expenses AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_fee_schedules_access ON public.school_fee_schedules AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_school_groups_access ON public.school_groups AS PERMISSIVE FOR ALL TO authenticated USING (((owner_user_id = auth.uid()) OR is_platform_admin())) WITH CHECK (((owner_user_id = auth.uid()) OR is_platform_admin()));

CREATE POLICY v3_school_invoices_access ON public.school_invoices AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_membership_audit_read ON public.school_membership_audit AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY membership_select_self ON public.school_memberships AS PERMISSIVE FOR SELECT TO authenticated USING ((user_id = ( SELECT auth.uid() AS uid)));

CREATE POLICY "School members can read school_modules" ON public.school_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "Super admins or school admins can delete school_modules" ON public.school_modules AS PERMISSIVE FOR DELETE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY "Super admins or school admins can insert school_modules" ON public.school_modules AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY "Super admins or school admins can update school_modules" ON public.school_modules AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id)))))) WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = school_modules.school_id))))));

CREATE POLICY v1_active_tenant_boundary ON public.school_modules AS RESTRICTIVE FOR ALL TO authenticated USING ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = school_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))))) WITH CHECK ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = school_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_school_payments_access ON public.school_payments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]) OR (EXISTS ( SELECT 1
   FROM school_invoices si
  WHERE ((si.id = school_payments.invoice_id) AND is_parent_of_student(si.student_id)))))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text])));

CREATE POLICY v3_school_roles_read ON public.school_roles AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id) OR is_school_owner(school_id)));

CREATE POLICY v3_school_roles_write ON public.school_roles AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_school_owner(school_id))) WITH CHECK ((is_platform_admin() OR is_school_owner(school_id)));

CREATE POLICY v3_scholarships_access ON public.school_scholarships AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text, 'school_admin'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'finance'::text])));

CREATE POLICY v3_tenant_manager_write ON public.school_tasks AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.school_tasks AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "Super admins can delete schools" ON public.schools AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_super_admin());

CREATE POLICY "Super admins can insert schools" ON public.schools AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins or school admins can update schools" ON public.schools AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id)))))) WITH CHECK ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.role = 'school_admin'::text) AND (up.school_id = schools.id))))));

CREATE POLICY v1_schools_authorized_select ON public.schools AS PERMISSIVE FOR SELECT TO authenticated USING ((( SELECT is_super_admin() AS is_super_admin) OR (EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = schools.id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))));

CREATE POLICY v3_schools_owner_or_member_select ON public.schools AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR (owner_user_id = auth.uid()) OR has_school_membership(id)));

CREATE POLICY v3_schools_owner_update ON public.schools AS PERMISSIVE FOR UPDATE TO authenticated USING ((is_platform_admin() OR (owner_user_id = auth.uid()))) WITH CHECK ((is_platform_admin() OR (owner_user_id = auth.uid())));

CREATE POLICY "P0 managers delete student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_manager(school_id));

CREATE POLICY "P0 managers insert student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 managers update student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_manager(school_id)) WITH CHECK (is_school_manager(school_id));

CREATE POLICY "P0 staff read student_canteen_subscriptions" ON public.student_canteen_subscriptions AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_staff(school_id)));

CREATE POLICY v1_active_tenant_boundary ON public.student_canteen_subscriptions AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_canteen_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_canteen_subscriptions.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v1_membership_read ON public.student_enrollments AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = student_enrollments.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())) AND (m.role = ANY (ARRAY['school_admin'::text, 'director'::text, 'staff'::text, 'finance'::text]))))));

CREATE POLICY v3_student_guardians_access ON public.student_guardians AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR is_parent_of_student(student_id) OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'teacher'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY students_parent_select ON public.students AS PERMISSIVE FOR SELECT TO authenticated USING ((parent_user_id = auth.uid()));

CREATE POLICY students_staff_delete ON public.students AS PERMISSIVE FOR DELETE TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_insert ON public.students AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_select ON public.students AS PERMISSIVE FOR SELECT TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY students_staff_update ON public.students AS PERMISSIVE FOR UPDATE TO authenticated USING ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id())))) WITH CHECK ((is_super_admin() OR (is_staff_or_admin() AND (school_id = get_user_school_id()))));

CREATE POLICY v1_active_tenant_boundary ON public.students AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = students.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = students.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete subjects" ON public.subjects AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_school_member(school_id));

CREATE POLICY "School members can insert subjects" ON public.subjects AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_member(school_id));

CREATE POLICY "School members can read subjects" ON public.subjects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR is_school_member(school_id)));

CREATE POLICY "School members can update subjects" ON public.subjects AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_school_member(school_id)) WITH CHECK (is_school_member(school_id));

CREATE POLICY v1_active_tenant_boundary ON public.subjects AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = subjects.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete teachers" ON public.teachers AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY "School members can insert teachers" ON public.teachers AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY "School members can read teachers" ON public.teachers AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id))))));

CREATE POLICY "School members can update teachers" ON public.teachers AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = teachers.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.teachers AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = teachers.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = teachers.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School members can delete timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR DELETE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY "School members can insert timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY "School members can read timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_super_admin() OR (EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id))))));

CREATE POLICY "School members can update timetable_slots" ON public.timetable_slots AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles up
  WHERE ((up.user_id = auth.uid()) AND (up.school_id = timetable_slots.school_id)))));

CREATE POLICY v1_active_tenant_boundary ON public.timetable_slots AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = timetable_slots.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = timetable_slots.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_tenant_manager_write ON public.transport_enrollments AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.transport_enrollments AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY v3_tenant_manager_write ON public.transport_routes AS PERMISSIVE FOR ALL TO authenticated USING ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text]))) WITH CHECK ((is_platform_admin() OR has_school_role(school_id, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text])));

CREATE POLICY v3_tenant_staff_read ON public.transport_routes AS PERMISSIVE FOR SELECT TO authenticated USING ((is_platform_admin() OR has_school_membership(school_id)));

CREATE POLICY "Directors can read user modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'director'::text) AND (user_profiles.school_id = user_modules.school_id)))));

CREATE POLICY "School admins can manage user modules" ON public.user_modules AS PERMISSIVE FOR ALL TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'school_admin'::text) AND (user_profiles.school_id = user_modules.school_id)))));

CREATE POLICY "Super admins can read all user modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((EXISTS ( SELECT 1
   FROM user_profiles
  WHERE ((user_profiles.user_id = auth.uid()) AND (user_profiles.role = 'super_admin'::text)))));

CREATE POLICY "Users can read own modules" ON public.user_modules AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY v1_active_tenant_boundary ON public.user_modules AS RESTRICTIVE FOR ALL TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = user_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now())))))) WITH CHECK ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.school_id = user_modules.school_id) AND (m.user_id = ( SELECT auth.uid() AS uid)) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY "School admins can create profiles for their school" ON public.user_profiles AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_school_admin(school_id));

CREATE POLICY "School admins can read profiles of their school" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_school_admin(school_id));

CREATE POLICY "Super admins can create profiles" ON public.user_profiles AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_super_admin());

CREATE POLICY "Super admins can read all profiles" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_super_admin());

CREATE POLICY "Users can read own profile" ON public.user_profiles AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY v1_revision_school_management_read ON public.v1_grade_revisions AS PERMISSIVE FOR SELECT TO authenticated USING ((EXISTS ( SELECT 1
   FROM school_memberships m
  WHERE ((m.user_id = ( SELECT auth.uid() AS uid)) AND (m.school_id = v1_grade_revisions.school_id) AND (m.role = ANY (ARRAY['director'::text, 'school_admin'::text])) AND (m.status = 'active'::text) AND (m.effective_from <= now()) AND ((m.effective_to IS NULL) OR (m.effective_to > now()))))));

CREATE POLICY v3_platform_school_audit_read ON public.v1_platform_school_audit AS PERMISSIVE FOR SELECT TO authenticated USING (is_platform_admin());

CREATE POLICY v3_platform_audit_read ON public.v2_platform_audit AS PERMISSIVE FOR SELECT TO authenticated USING (is_platform_admin());


-- Source ACLs for 89 relations and 45 functions. Review roles, grantors, default ACLs and security before restore.
REVOKE ALL ON FUNCTION public.debug_rls_context() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.debug_rls_context() TO service_role;

REVOKE ALL ON FUNCTION public.get_user_school_id() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_user_school_id() TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_user_school_id() TO service_role;

REVOKE ALL ON FUNCTION public.has_school_membership(p_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.has_school_membership(p_school_id uuid) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_school_membership(p_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_school_membership(p_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.has_school_role(p_school_id uuid, p_roles text[]) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.has_school_role(p_school_id uuid, p_roles text[]) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_school_role(p_school_id uuid, p_roles text[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.has_school_role(p_school_id uuid, p_roles text[]) TO service_role;

REVOKE ALL ON FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) TO anon;
GRANT EXECUTE ON FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) TO authenticated;
GRANT EXECUTE ON FUNCTION public.invoice_status(p_amount_due numeric, p_amount_paid numeric, p_due_date date) TO service_role;

REVOKE ALL ON FUNCTION public.is_aal2_verified() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_aal2_verified() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_aal2_verified() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_aal2_verified() TO service_role;

REVOKE ALL ON FUNCTION public.is_parent_of_student(p_student_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_parent_of_student(p_student_id uuid) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_parent_of_student(p_student_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_parent_of_student(p_student_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_platform_admin() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_platform_admin() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_platform_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_platform_admin() TO service_role;

REVOKE ALL ON FUNCTION public.is_school_admin(target_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_school_admin(target_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_school_admin(target_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_school_manager(target_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_school_manager(target_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_school_manager(target_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_school_member(target_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_school_member(target_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_school_member(target_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_school_owner(p_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_school_owner(p_school_id uuid) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_school_owner(p_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_school_owner(p_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_school_staff(target_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_school_staff(target_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_school_staff(target_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_staff_member() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_staff_member() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff_member() TO service_role;

REVOKE ALL ON FUNCTION public.is_staff_or_admin() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_staff_or_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff_or_admin() TO service_role;

REVOKE ALL ON FUNCTION public.is_student_self(p_student_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_student_self(p_student_id uuid) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_student_self(p_student_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_student_self(p_student_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.is_super_admin() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO service_role;

REVOKE ALL ON FUNCTION public.mark_overdue_invoices() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.mark_overdue_invoices() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.mark_overdue_invoices() TO anon;
GRANT EXECUTE ON FUNCTION public.mark_overdue_invoices() TO authenticated;
GRANT EXECUTE ON FUNCTION public.mark_overdue_invoices() TO service_role;

REVOKE ALL ON FUNCTION public.record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text, p_payment_date date, p_reference text, p_note text, p_recorded_by uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.record_payment(p_school_id uuid, p_invoice_id uuid, p_amount_paid numeric, p_payment_method text, p_payment_date date, p_reference text, p_note text, p_recorded_by uuid) TO service_role;

REVOKE ALL ON FUNCTION public.search_articles(query_embedding vector, match_threshold double precision, match_count integer) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.search_articles(query_embedding vector, match_threshold double precision, match_count integer) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.search_articles(query_embedding vector, match_threshold double precision, match_count integer) TO anon;
GRANT EXECUTE ON FUNCTION public.search_articles(query_embedding vector, match_threshold double precision, match_count integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.search_articles(query_embedding vector, match_threshold double precision, match_count integer) TO service_role;

REVOKE ALL ON FUNCTION public.sync_student_active_status() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.sync_student_active_status() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.sync_student_active_status() TO anon;
GRANT EXECUTE ON FUNCTION public.sync_student_active_status() TO authenticated;
GRANT EXECUTE ON FUNCTION public.sync_student_active_status() TO service_role;

REVOKE ALL ON FUNCTION public.update_invoice_status() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.update_invoice_status() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_invoice_status() TO anon;
GRANT EXECUTE ON FUNCTION public.update_invoice_status() TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_invoice_status() TO service_role;

REVOKE ALL ON FUNCTION public.update_invoice_status_on_invoice() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.update_invoice_status_on_invoice() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.update_invoice_status_on_invoice() TO anon;
GRANT EXECUTE ON FUNCTION public.update_invoice_status_on_invoice() TO authenticated;
GRANT EXECUTE ON FUNCTION public.update_invoice_status_on_invoice() TO service_role;

REVOKE ALL ON FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_assign_teacher(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_teacher_id uuid, p_coefficient numeric) TO service_role;

REVOKE ALL ON FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_create_class(p_school_id uuid, p_name text, p_level text, p_year_id uuid, p_capacity integer) TO service_role;

REVOKE ALL ON FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_create_evaluation(p_school_id uuid, p_class_id uuid, p_subject_id uuid, p_title text, p_max_score numeric, p_type text, p_date date, p_coefficient numeric) TO service_role;

REVOKE ALL ON FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_create_invoice(p_school_id uuid, p_student_id uuid, p_title text, p_amount_due numeric, p_reference text, p_due_date date, p_fee_type_id uuid, p_note text) TO service_role;

REVOKE ALL ON FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_create_student(p_school_id uuid, p_matricule text, p_first_name text, p_last_name text, p_birth_date date, p_gender text) TO service_role;

REVOKE ALL ON FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_create_subject(p_school_id uuid, p_name text, p_code text, p_coefficient numeric) TO service_role;

REVOKE ALL ON FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_enroll_student(p_school_id uuid, p_student_id uuid, p_year_id uuid, p_class_id uuid, p_enrolled_on date) TO service_role;

REVOKE ALL ON FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_link_guardian(p_school_id uuid, p_student_id uuid, p_guardian_user_id uuid, p_relationship text, p_is_primary boolean) TO service_role;

REVOKE ALL ON FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_manage_academic_year(p_school_id uuid, p_name text, p_starts_on date, p_ends_on date, p_status text) TO service_role;

REVOKE ALL ON FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_manage_school_membership(p_school_id uuid, p_user_id uuid, p_role text, p_status text, p_effective_from timestamp with time zone, p_effective_to timestamp with time zone) TO service_role;

REVOKE ALL ON FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_platform_manage_school(p_action text, p_school_id uuid, p_name text, p_slug text, p_city text, p_email text, p_phone text, p_address text, p_is_active boolean) TO service_role;

REVOKE ALL ON FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_record_payment(p_school_id uuid, p_invoice_id uuid, p_amount numeric, p_method text, p_idempotency_key uuid, p_reference text, p_note text) TO service_role;

REVOKE ALL ON FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_register_teacher(p_school_id uuid, p_user_id uuid, p_first_name text, p_last_name text, p_specialty text) TO service_role;

REVOKE ALL ON FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v1_save_grade(p_school_id uuid, p_evaluation_id uuid, p_student_id uuid, p_score numeric, p_comment text) TO service_role;

REVOKE ALL ON FUNCTION public.v2_class_open_year() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v2_class_open_year() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.v2_class_open_year() TO anon;
GRANT EXECUTE ON FUNCTION public.v2_class_open_year() TO authenticated;
GRANT EXECUTE ON FUNCTION public.v2_class_open_year() TO service_role;

REVOKE ALL ON FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v2_platform_execute(p_action text, p_payload jsonb) TO service_role;

REVOKE ALL ON FUNCTION public.v2_platform_snapshot() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v2_platform_snapshot() TO authenticated;
GRANT EXECUTE ON FUNCTION public.v2_platform_snapshot() TO service_role;

REVOKE ALL ON FUNCTION public.v3_branding_can_manage(p_school_id uuid) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v3_branding_can_manage(p_school_id uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v3_branding_can_manage(p_school_id uuid) TO service_role;

REVOKE ALL ON FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v3_branding_manage(p_school_id uuid, p_action text, p_brand jsonb) TO service_role;

REVOKE ALL ON FUNCTION public.v3_branding_public(p_school_slug text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v3_branding_public(p_school_slug text) TO anon;
GRANT EXECUTE ON FUNCTION public.v3_branding_public(p_school_slug text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v3_branding_public(p_school_slug text) TO service_role;

REVOKE ALL ON FUNCTION public.v3_branding_validate_logo() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v3_branding_validate_logo() TO service_role;

REVOKE ALL ON FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) TO anon;
GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.v3_submit_saas_prospect(p_school_name text, p_contact_name text, p_contact_email text, p_contact_phone text, p_city text, p_notes text) TO service_role;

REVOKE ALL ON SEQUENCE public.school_membership_audit_id_seq FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON SEQUENCE public.school_membership_audit_id_seq TO anon;
GRANT UPDATE ON SEQUENCE public.school_membership_audit_id_seq TO anon;
GRANT USAGE ON SEQUENCE public.school_membership_audit_id_seq TO anon;
GRANT SELECT ON SEQUENCE public.school_membership_audit_id_seq TO authenticated;
GRANT UPDATE ON SEQUENCE public.school_membership_audit_id_seq TO authenticated;
GRANT USAGE ON SEQUENCE public.school_membership_audit_id_seq TO authenticated;
GRANT SELECT ON SEQUENCE public.school_membership_audit_id_seq TO service_role;
GRANT UPDATE ON SEQUENCE public.school_membership_audit_id_seq TO service_role;
GRANT USAGE ON SEQUENCE public.school_membership_audit_id_seq TO service_role;

REVOKE ALL ON SEQUENCE public.v1_grade_revisions_id_seq FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON SEQUENCE public.v1_grade_revisions_id_seq TO anon;
GRANT UPDATE ON SEQUENCE public.v1_grade_revisions_id_seq TO anon;
GRANT USAGE ON SEQUENCE public.v1_grade_revisions_id_seq TO anon;
GRANT SELECT ON SEQUENCE public.v1_grade_revisions_id_seq TO authenticated;
GRANT UPDATE ON SEQUENCE public.v1_grade_revisions_id_seq TO authenticated;
GRANT USAGE ON SEQUENCE public.v1_grade_revisions_id_seq TO authenticated;
GRANT SELECT ON SEQUENCE public.v1_grade_revisions_id_seq TO service_role;
GRANT UPDATE ON SEQUENCE public.v1_grade_revisions_id_seq TO service_role;
GRANT USAGE ON SEQUENCE public.v1_grade_revisions_id_seq TO service_role;

REVOKE ALL ON TABLE public.academic_years FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.academic_years TO authenticated;
GRANT DELETE ON TABLE public.academic_years TO service_role;
GRANT INSERT ON TABLE public.academic_years TO service_role;
GRANT MAINTAIN ON TABLE public.academic_years TO service_role;
GRANT REFERENCES ON TABLE public.academic_years TO service_role;
GRANT SELECT ON TABLE public.academic_years TO service_role;
GRANT TRIGGER ON TABLE public.academic_years TO service_role;
GRANT TRUNCATE ON TABLE public.academic_years TO service_role;
GRANT UPDATE ON TABLE public.academic_years TO service_role;

REVOKE ALL ON TABLE public.admissions FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.admissions TO authenticated;
GRANT INSERT ON TABLE public.admissions TO authenticated;
GRANT MAINTAIN ON TABLE public.admissions TO authenticated;
GRANT REFERENCES ON TABLE public.admissions TO authenticated;
GRANT SELECT ON TABLE public.admissions TO authenticated;
GRANT TRIGGER ON TABLE public.admissions TO authenticated;
GRANT TRUNCATE ON TABLE public.admissions TO authenticated;
GRANT UPDATE ON TABLE public.admissions TO authenticated;
GRANT DELETE ON TABLE public.admissions TO service_role;
GRANT INSERT ON TABLE public.admissions TO service_role;
GRANT MAINTAIN ON TABLE public.admissions TO service_role;
GRANT REFERENCES ON TABLE public.admissions TO service_role;
GRANT SELECT ON TABLE public.admissions TO service_role;
GRANT TRIGGER ON TABLE public.admissions TO service_role;
GRANT TRUNCATE ON TABLE public.admissions TO service_role;
GRANT UPDATE ON TABLE public.admissions TO service_role;

REVOKE ALL ON TABLE public.announcement_targets FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.announcement_targets TO authenticated;
GRANT INSERT ON TABLE public.announcement_targets TO authenticated;
GRANT MAINTAIN ON TABLE public.announcement_targets TO authenticated;
GRANT REFERENCES ON TABLE public.announcement_targets TO authenticated;
GRANT SELECT ON TABLE public.announcement_targets TO authenticated;
GRANT TRIGGER ON TABLE public.announcement_targets TO authenticated;
GRANT TRUNCATE ON TABLE public.announcement_targets TO authenticated;
GRANT UPDATE ON TABLE public.announcement_targets TO authenticated;
GRANT DELETE ON TABLE public.announcement_targets TO service_role;
GRANT INSERT ON TABLE public.announcement_targets TO service_role;
GRANT MAINTAIN ON TABLE public.announcement_targets TO service_role;
GRANT REFERENCES ON TABLE public.announcement_targets TO service_role;
GRANT SELECT ON TABLE public.announcement_targets TO service_role;
GRANT TRIGGER ON TABLE public.announcement_targets TO service_role;
GRANT TRUNCATE ON TABLE public.announcement_targets TO service_role;
GRANT UPDATE ON TABLE public.announcement_targets TO service_role;

REVOKE ALL ON TABLE public.announcements FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.announcements TO authenticated;
GRANT INSERT ON TABLE public.announcements TO authenticated;
GRANT MAINTAIN ON TABLE public.announcements TO authenticated;
GRANT REFERENCES ON TABLE public.announcements TO authenticated;
GRANT SELECT ON TABLE public.announcements TO authenticated;
GRANT TRIGGER ON TABLE public.announcements TO authenticated;
GRANT TRUNCATE ON TABLE public.announcements TO authenticated;
GRANT UPDATE ON TABLE public.announcements TO authenticated;
GRANT DELETE ON TABLE public.announcements TO service_role;
GRANT INSERT ON TABLE public.announcements TO service_role;
GRANT MAINTAIN ON TABLE public.announcements TO service_role;
GRANT REFERENCES ON TABLE public.announcements TO service_role;
GRANT SELECT ON TABLE public.announcements TO service_role;
GRANT TRIGGER ON TABLE public.announcements TO service_role;
GRANT TRUNCATE ON TABLE public.announcements TO service_role;
GRANT UPDATE ON TABLE public.announcements TO service_role;

REVOKE ALL ON TABLE public.approval_requests FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.approval_requests TO authenticated;
GRANT INSERT ON TABLE public.approval_requests TO authenticated;
GRANT MAINTAIN ON TABLE public.approval_requests TO authenticated;
GRANT REFERENCES ON TABLE public.approval_requests TO authenticated;
GRANT SELECT ON TABLE public.approval_requests TO authenticated;
GRANT TRIGGER ON TABLE public.approval_requests TO authenticated;
GRANT TRUNCATE ON TABLE public.approval_requests TO authenticated;
GRANT UPDATE ON TABLE public.approval_requests TO authenticated;
GRANT DELETE ON TABLE public.approval_requests TO service_role;
GRANT INSERT ON TABLE public.approval_requests TO service_role;
GRANT MAINTAIN ON TABLE public.approval_requests TO service_role;
GRANT REFERENCES ON TABLE public.approval_requests TO service_role;
GRANT SELECT ON TABLE public.approval_requests TO service_role;
GRANT TRIGGER ON TABLE public.approval_requests TO service_role;
GRANT TRUNCATE ON TABLE public.approval_requests TO service_role;
GRANT UPDATE ON TABLE public.approval_requests TO service_role;

REVOKE ALL ON TABLE public.attendance FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.attendance TO authenticated;
GRANT INSERT ON TABLE public.attendance TO authenticated;
GRANT MAINTAIN ON TABLE public.attendance TO authenticated;
GRANT REFERENCES ON TABLE public.attendance TO authenticated;
GRANT SELECT ON TABLE public.attendance TO authenticated;
GRANT TRIGGER ON TABLE public.attendance TO authenticated;
GRANT TRUNCATE ON TABLE public.attendance TO authenticated;
GRANT UPDATE ON TABLE public.attendance TO authenticated;
GRANT DELETE ON TABLE public.attendance TO service_role;
GRANT INSERT ON TABLE public.attendance TO service_role;
GRANT MAINTAIN ON TABLE public.attendance TO service_role;
GRANT REFERENCES ON TABLE public.attendance TO service_role;
GRANT SELECT ON TABLE public.attendance TO service_role;
GRANT TRIGGER ON TABLE public.attendance TO service_role;
GRANT TRUNCATE ON TABLE public.attendance TO service_role;
GRANT UPDATE ON TABLE public.attendance TO service_role;

REVOKE ALL ON TABLE public.attendance_justifications FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.attendance_justifications TO authenticated;
GRANT INSERT ON TABLE public.attendance_justifications TO authenticated;
GRANT MAINTAIN ON TABLE public.attendance_justifications TO authenticated;
GRANT REFERENCES ON TABLE public.attendance_justifications TO authenticated;
GRANT SELECT ON TABLE public.attendance_justifications TO authenticated;
GRANT TRIGGER ON TABLE public.attendance_justifications TO authenticated;
GRANT TRUNCATE ON TABLE public.attendance_justifications TO authenticated;
GRANT UPDATE ON TABLE public.attendance_justifications TO authenticated;
GRANT DELETE ON TABLE public.attendance_justifications TO service_role;
GRANT INSERT ON TABLE public.attendance_justifications TO service_role;
GRANT MAINTAIN ON TABLE public.attendance_justifications TO service_role;
GRANT REFERENCES ON TABLE public.attendance_justifications TO service_role;
GRANT SELECT ON TABLE public.attendance_justifications TO service_role;
GRANT TRIGGER ON TABLE public.attendance_justifications TO service_role;
GRANT TRUNCATE ON TABLE public.attendance_justifications TO service_role;
GRANT UPDATE ON TABLE public.attendance_justifications TO service_role;

REVOKE ALL ON TABLE public.attendance_records FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.attendance_records TO authenticated;
GRANT INSERT ON TABLE public.attendance_records TO authenticated;
GRANT MAINTAIN ON TABLE public.attendance_records TO authenticated;
GRANT REFERENCES ON TABLE public.attendance_records TO authenticated;
GRANT SELECT ON TABLE public.attendance_records TO authenticated;
GRANT TRIGGER ON TABLE public.attendance_records TO authenticated;
GRANT TRUNCATE ON TABLE public.attendance_records TO authenticated;
GRANT UPDATE ON TABLE public.attendance_records TO authenticated;
GRANT DELETE ON TABLE public.attendance_records TO service_role;
GRANT INSERT ON TABLE public.attendance_records TO service_role;
GRANT MAINTAIN ON TABLE public.attendance_records TO service_role;
GRANT REFERENCES ON TABLE public.attendance_records TO service_role;
GRANT SELECT ON TABLE public.attendance_records TO service_role;
GRANT TRIGGER ON TABLE public.attendance_records TO service_role;
GRANT TRUNCATE ON TABLE public.attendance_records TO service_role;
GRANT UPDATE ON TABLE public.attendance_records TO service_role;

REVOKE ALL ON TABLE public.audit_logs FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.audit_logs TO authenticated;
GRANT INSERT ON TABLE public.audit_logs TO authenticated;
GRANT MAINTAIN ON TABLE public.audit_logs TO authenticated;
GRANT REFERENCES ON TABLE public.audit_logs TO authenticated;
GRANT SELECT ON TABLE public.audit_logs TO authenticated;
GRANT TRIGGER ON TABLE public.audit_logs TO authenticated;
GRANT TRUNCATE ON TABLE public.audit_logs TO authenticated;
GRANT UPDATE ON TABLE public.audit_logs TO authenticated;
GRANT DELETE ON TABLE public.audit_logs TO service_role;
GRANT INSERT ON TABLE public.audit_logs TO service_role;
GRANT MAINTAIN ON TABLE public.audit_logs TO service_role;
GRANT REFERENCES ON TABLE public.audit_logs TO service_role;
GRANT SELECT ON TABLE public.audit_logs TO service_role;
GRANT TRIGGER ON TABLE public.audit_logs TO service_role;
GRANT TRUNCATE ON TABLE public.audit_logs TO service_role;
GRANT UPDATE ON TABLE public.audit_logs TO service_role;

REVOKE ALL ON TABLE public.bus_assignments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.bus_assignments TO authenticated;
GRANT INSERT ON TABLE public.bus_assignments TO authenticated;
GRANT MAINTAIN ON TABLE public.bus_assignments TO authenticated;
GRANT REFERENCES ON TABLE public.bus_assignments TO authenticated;
GRANT SELECT ON TABLE public.bus_assignments TO authenticated;
GRANT TRIGGER ON TABLE public.bus_assignments TO authenticated;
GRANT TRUNCATE ON TABLE public.bus_assignments TO authenticated;
GRANT UPDATE ON TABLE public.bus_assignments TO authenticated;
GRANT DELETE ON TABLE public.bus_assignments TO service_role;
GRANT INSERT ON TABLE public.bus_assignments TO service_role;
GRANT MAINTAIN ON TABLE public.bus_assignments TO service_role;
GRANT REFERENCES ON TABLE public.bus_assignments TO service_role;
GRANT SELECT ON TABLE public.bus_assignments TO service_role;
GRANT TRIGGER ON TABLE public.bus_assignments TO service_role;
GRANT TRUNCATE ON TABLE public.bus_assignments TO service_role;
GRANT UPDATE ON TABLE public.bus_assignments TO service_role;

REVOKE ALL ON TABLE public.bus_lines FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.bus_lines TO authenticated;
GRANT INSERT ON TABLE public.bus_lines TO authenticated;
GRANT MAINTAIN ON TABLE public.bus_lines TO authenticated;
GRANT REFERENCES ON TABLE public.bus_lines TO authenticated;
GRANT SELECT ON TABLE public.bus_lines TO authenticated;
GRANT TRIGGER ON TABLE public.bus_lines TO authenticated;
GRANT TRUNCATE ON TABLE public.bus_lines TO authenticated;
GRANT UPDATE ON TABLE public.bus_lines TO authenticated;
GRANT DELETE ON TABLE public.bus_lines TO service_role;
GRANT INSERT ON TABLE public.bus_lines TO service_role;
GRANT MAINTAIN ON TABLE public.bus_lines TO service_role;
GRANT REFERENCES ON TABLE public.bus_lines TO service_role;
GRANT SELECT ON TABLE public.bus_lines TO service_role;
GRANT TRIGGER ON TABLE public.bus_lines TO service_role;
GRANT TRUNCATE ON TABLE public.bus_lines TO service_role;
GRANT UPDATE ON TABLE public.bus_lines TO service_role;

REVOKE ALL ON TABLE public.bus_stops FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.bus_stops TO authenticated;
GRANT INSERT ON TABLE public.bus_stops TO authenticated;
GRANT MAINTAIN ON TABLE public.bus_stops TO authenticated;
GRANT REFERENCES ON TABLE public.bus_stops TO authenticated;
GRANT SELECT ON TABLE public.bus_stops TO authenticated;
GRANT TRIGGER ON TABLE public.bus_stops TO authenticated;
GRANT TRUNCATE ON TABLE public.bus_stops TO authenticated;
GRANT UPDATE ON TABLE public.bus_stops TO authenticated;
GRANT DELETE ON TABLE public.bus_stops TO service_role;
GRANT INSERT ON TABLE public.bus_stops TO service_role;
GRANT MAINTAIN ON TABLE public.bus_stops TO service_role;
GRANT REFERENCES ON TABLE public.bus_stops TO service_role;
GRANT SELECT ON TABLE public.bus_stops TO service_role;
GRANT TRIGGER ON TABLE public.bus_stops TO service_role;
GRANT TRUNCATE ON TABLE public.bus_stops TO service_role;
GRANT UPDATE ON TABLE public.bus_stops TO service_role;

REVOKE ALL ON TABLE public.canteen_attendance FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.canteen_attendance TO authenticated;
GRANT INSERT ON TABLE public.canteen_attendance TO authenticated;
GRANT MAINTAIN ON TABLE public.canteen_attendance TO authenticated;
GRANT REFERENCES ON TABLE public.canteen_attendance TO authenticated;
GRANT SELECT ON TABLE public.canteen_attendance TO authenticated;
GRANT TRIGGER ON TABLE public.canteen_attendance TO authenticated;
GRANT TRUNCATE ON TABLE public.canteen_attendance TO authenticated;
GRANT UPDATE ON TABLE public.canteen_attendance TO authenticated;
GRANT DELETE ON TABLE public.canteen_attendance TO service_role;
GRANT INSERT ON TABLE public.canteen_attendance TO service_role;
GRANT MAINTAIN ON TABLE public.canteen_attendance TO service_role;
GRANT REFERENCES ON TABLE public.canteen_attendance TO service_role;
GRANT SELECT ON TABLE public.canteen_attendance TO service_role;
GRANT TRIGGER ON TABLE public.canteen_attendance TO service_role;
GRANT TRUNCATE ON TABLE public.canteen_attendance TO service_role;
GRANT UPDATE ON TABLE public.canteen_attendance TO service_role;

REVOKE ALL ON TABLE public.canteen_menus FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.canteen_menus TO authenticated;
GRANT INSERT ON TABLE public.canteen_menus TO authenticated;
GRANT MAINTAIN ON TABLE public.canteen_menus TO authenticated;
GRANT REFERENCES ON TABLE public.canteen_menus TO authenticated;
GRANT SELECT ON TABLE public.canteen_menus TO authenticated;
GRANT TRIGGER ON TABLE public.canteen_menus TO authenticated;
GRANT TRUNCATE ON TABLE public.canteen_menus TO authenticated;
GRANT UPDATE ON TABLE public.canteen_menus TO authenticated;
GRANT DELETE ON TABLE public.canteen_menus TO service_role;
GRANT INSERT ON TABLE public.canteen_menus TO service_role;
GRANT MAINTAIN ON TABLE public.canteen_menus TO service_role;
GRANT REFERENCES ON TABLE public.canteen_menus TO service_role;
GRANT SELECT ON TABLE public.canteen_menus TO service_role;
GRANT TRIGGER ON TABLE public.canteen_menus TO service_role;
GRANT TRUNCATE ON TABLE public.canteen_menus TO service_role;
GRANT UPDATE ON TABLE public.canteen_menus TO service_role;

REVOKE ALL ON TABLE public.canteen_plans FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.canteen_plans TO authenticated;
GRANT INSERT ON TABLE public.canteen_plans TO authenticated;
GRANT MAINTAIN ON TABLE public.canteen_plans TO authenticated;
GRANT REFERENCES ON TABLE public.canteen_plans TO authenticated;
GRANT SELECT ON TABLE public.canteen_plans TO authenticated;
GRANT TRIGGER ON TABLE public.canteen_plans TO authenticated;
GRANT TRUNCATE ON TABLE public.canteen_plans TO authenticated;
GRANT UPDATE ON TABLE public.canteen_plans TO authenticated;
GRANT DELETE ON TABLE public.canteen_plans TO service_role;
GRANT INSERT ON TABLE public.canteen_plans TO service_role;
GRANT MAINTAIN ON TABLE public.canteen_plans TO service_role;
GRANT REFERENCES ON TABLE public.canteen_plans TO service_role;
GRANT SELECT ON TABLE public.canteen_plans TO service_role;
GRANT TRIGGER ON TABLE public.canteen_plans TO service_role;
GRANT TRUNCATE ON TABLE public.canteen_plans TO service_role;
GRANT UPDATE ON TABLE public.canteen_plans TO service_role;

REVOKE ALL ON TABLE public.canteen_reservations FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.canteen_reservations TO authenticated;
GRANT INSERT ON TABLE public.canteen_reservations TO authenticated;
GRANT MAINTAIN ON TABLE public.canteen_reservations TO authenticated;
GRANT REFERENCES ON TABLE public.canteen_reservations TO authenticated;
GRANT SELECT ON TABLE public.canteen_reservations TO authenticated;
GRANT TRIGGER ON TABLE public.canteen_reservations TO authenticated;
GRANT TRUNCATE ON TABLE public.canteen_reservations TO authenticated;
GRANT UPDATE ON TABLE public.canteen_reservations TO authenticated;
GRANT DELETE ON TABLE public.canteen_reservations TO service_role;
GRANT INSERT ON TABLE public.canteen_reservations TO service_role;
GRANT MAINTAIN ON TABLE public.canteen_reservations TO service_role;
GRANT REFERENCES ON TABLE public.canteen_reservations TO service_role;
GRANT SELECT ON TABLE public.canteen_reservations TO service_role;
GRANT TRIGGER ON TABLE public.canteen_reservations TO service_role;
GRANT TRUNCATE ON TABLE public.canteen_reservations TO service_role;
GRANT UPDATE ON TABLE public.canteen_reservations TO service_role;

REVOKE ALL ON TABLE public.class_subject_coefficients FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.class_subject_coefficients TO authenticated;
GRANT INSERT ON TABLE public.class_subject_coefficients TO authenticated;
GRANT MAINTAIN ON TABLE public.class_subject_coefficients TO authenticated;
GRANT REFERENCES ON TABLE public.class_subject_coefficients TO authenticated;
GRANT SELECT ON TABLE public.class_subject_coefficients TO authenticated;
GRANT TRIGGER ON TABLE public.class_subject_coefficients TO authenticated;
GRANT TRUNCATE ON TABLE public.class_subject_coefficients TO authenticated;
GRANT UPDATE ON TABLE public.class_subject_coefficients TO authenticated;
GRANT DELETE ON TABLE public.class_subject_coefficients TO service_role;
GRANT INSERT ON TABLE public.class_subject_coefficients TO service_role;
GRANT MAINTAIN ON TABLE public.class_subject_coefficients TO service_role;
GRANT REFERENCES ON TABLE public.class_subject_coefficients TO service_role;
GRANT SELECT ON TABLE public.class_subject_coefficients TO service_role;
GRANT TRIGGER ON TABLE public.class_subject_coefficients TO service_role;
GRANT TRUNCATE ON TABLE public.class_subject_coefficients TO service_role;
GRANT UPDATE ON TABLE public.class_subject_coefficients TO service_role;

REVOKE ALL ON TABLE public.class_subjects FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.class_subjects TO authenticated;
GRANT REFERENCES ON TABLE public.class_subjects TO authenticated;
GRANT SELECT ON TABLE public.class_subjects TO authenticated;
GRANT TRIGGER ON TABLE public.class_subjects TO authenticated;
GRANT TRUNCATE ON TABLE public.class_subjects TO authenticated;
GRANT DELETE ON TABLE public.class_subjects TO service_role;
GRANT INSERT ON TABLE public.class_subjects TO service_role;
GRANT MAINTAIN ON TABLE public.class_subjects TO service_role;
GRANT REFERENCES ON TABLE public.class_subjects TO service_role;
GRANT SELECT ON TABLE public.class_subjects TO service_role;
GRANT TRIGGER ON TABLE public.class_subjects TO service_role;
GRANT TRUNCATE ON TABLE public.class_subjects TO service_role;
GRANT UPDATE ON TABLE public.class_subjects TO service_role;

REVOKE ALL ON TABLE public.classes FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.classes TO authenticated;
GRANT INSERT ON TABLE public.classes TO authenticated;
GRANT MAINTAIN ON TABLE public.classes TO authenticated;
GRANT REFERENCES ON TABLE public.classes TO authenticated;
GRANT SELECT ON TABLE public.classes TO authenticated;
GRANT TRIGGER ON TABLE public.classes TO authenticated;
GRANT TRUNCATE ON TABLE public.classes TO authenticated;
GRANT UPDATE ON TABLE public.classes TO authenticated;
GRANT DELETE ON TABLE public.classes TO service_role;
GRANT INSERT ON TABLE public.classes TO service_role;
GRANT MAINTAIN ON TABLE public.classes TO service_role;
GRANT REFERENCES ON TABLE public.classes TO service_role;
GRANT SELECT ON TABLE public.classes TO service_role;
GRANT TRIGGER ON TABLE public.classes TO service_role;
GRANT TRUNCATE ON TABLE public.classes TO service_role;
GRANT UPDATE ON TABLE public.classes TO service_role;

REVOKE ALL ON TABLE public.competency_assessments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.competency_assessments TO authenticated;
GRANT INSERT ON TABLE public.competency_assessments TO authenticated;
GRANT MAINTAIN ON TABLE public.competency_assessments TO authenticated;
GRANT REFERENCES ON TABLE public.competency_assessments TO authenticated;
GRANT SELECT ON TABLE public.competency_assessments TO authenticated;
GRANT TRIGGER ON TABLE public.competency_assessments TO authenticated;
GRANT TRUNCATE ON TABLE public.competency_assessments TO authenticated;
GRANT UPDATE ON TABLE public.competency_assessments TO authenticated;
GRANT DELETE ON TABLE public.competency_assessments TO service_role;
GRANT INSERT ON TABLE public.competency_assessments TO service_role;
GRANT MAINTAIN ON TABLE public.competency_assessments TO service_role;
GRANT REFERENCES ON TABLE public.competency_assessments TO service_role;
GRANT SELECT ON TABLE public.competency_assessments TO service_role;
GRANT TRIGGER ON TABLE public.competency_assessments TO service_role;
GRANT TRUNCATE ON TABLE public.competency_assessments TO service_role;
GRANT UPDATE ON TABLE public.competency_assessments TO service_role;

REVOKE ALL ON TABLE public.delegations FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.delegations TO authenticated;
GRANT INSERT ON TABLE public.delegations TO authenticated;
GRANT MAINTAIN ON TABLE public.delegations TO authenticated;
GRANT REFERENCES ON TABLE public.delegations TO authenticated;
GRANT SELECT ON TABLE public.delegations TO authenticated;
GRANT TRIGGER ON TABLE public.delegations TO authenticated;
GRANT TRUNCATE ON TABLE public.delegations TO authenticated;
GRANT UPDATE ON TABLE public.delegations TO authenticated;
GRANT DELETE ON TABLE public.delegations TO service_role;
GRANT INSERT ON TABLE public.delegations TO service_role;
GRANT MAINTAIN ON TABLE public.delegations TO service_role;
GRANT REFERENCES ON TABLE public.delegations TO service_role;
GRANT SELECT ON TABLE public.delegations TO service_role;
GRANT TRIGGER ON TABLE public.delegations TO service_role;
GRANT TRUNCATE ON TABLE public.delegations TO service_role;
GRANT UPDATE ON TABLE public.delegations TO service_role;

REVOKE ALL ON TABLE public.discipline_events FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.discipline_events TO authenticated;
GRANT INSERT ON TABLE public.discipline_events TO authenticated;
GRANT MAINTAIN ON TABLE public.discipline_events TO authenticated;
GRANT REFERENCES ON TABLE public.discipline_events TO authenticated;
GRANT SELECT ON TABLE public.discipline_events TO authenticated;
GRANT TRIGGER ON TABLE public.discipline_events TO authenticated;
GRANT TRUNCATE ON TABLE public.discipline_events TO authenticated;
GRANT UPDATE ON TABLE public.discipline_events TO authenticated;
GRANT DELETE ON TABLE public.discipline_events TO service_role;
GRANT INSERT ON TABLE public.discipline_events TO service_role;
GRANT MAINTAIN ON TABLE public.discipline_events TO service_role;
GRANT REFERENCES ON TABLE public.discipline_events TO service_role;
GRANT SELECT ON TABLE public.discipline_events TO service_role;
GRANT TRIGGER ON TABLE public.discipline_events TO service_role;
GRANT TRUNCATE ON TABLE public.discipline_events TO service_role;
GRANT UPDATE ON TABLE public.discipline_events TO service_role;

REVOKE ALL ON TABLE public.enrollments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.enrollments TO authenticated;
GRANT INSERT ON TABLE public.enrollments TO authenticated;
GRANT MAINTAIN ON TABLE public.enrollments TO authenticated;
GRANT REFERENCES ON TABLE public.enrollments TO authenticated;
GRANT SELECT ON TABLE public.enrollments TO authenticated;
GRANT TRIGGER ON TABLE public.enrollments TO authenticated;
GRANT TRUNCATE ON TABLE public.enrollments TO authenticated;
GRANT UPDATE ON TABLE public.enrollments TO authenticated;
GRANT DELETE ON TABLE public.enrollments TO service_role;
GRANT INSERT ON TABLE public.enrollments TO service_role;
GRANT MAINTAIN ON TABLE public.enrollments TO service_role;
GRANT REFERENCES ON TABLE public.enrollments TO service_role;
GRANT SELECT ON TABLE public.enrollments TO service_role;
GRANT TRIGGER ON TABLE public.enrollments TO service_role;
GRANT TRUNCATE ON TABLE public.enrollments TO service_role;
GRANT UPDATE ON TABLE public.enrollments TO service_role;

REVOKE ALL ON TABLE public.evaluations FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.evaluations TO authenticated;
GRANT REFERENCES ON TABLE public.evaluations TO authenticated;
GRANT SELECT ON TABLE public.evaluations TO authenticated;
GRANT TRIGGER ON TABLE public.evaluations TO authenticated;
GRANT TRUNCATE ON TABLE public.evaluations TO authenticated;
GRANT DELETE ON TABLE public.evaluations TO service_role;
GRANT INSERT ON TABLE public.evaluations TO service_role;
GRANT MAINTAIN ON TABLE public.evaluations TO service_role;
GRANT REFERENCES ON TABLE public.evaluations TO service_role;
GRANT SELECT ON TABLE public.evaluations TO service_role;
GRANT TRIGGER ON TABLE public.evaluations TO service_role;
GRANT TRUNCATE ON TABLE public.evaluations TO service_role;
GRANT UPDATE ON TABLE public.evaluations TO service_role;

REVOKE ALL ON TABLE public.fee_class_prices FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.fee_class_prices TO authenticated;
GRANT INSERT ON TABLE public.fee_class_prices TO authenticated;
GRANT MAINTAIN ON TABLE public.fee_class_prices TO authenticated;
GRANT REFERENCES ON TABLE public.fee_class_prices TO authenticated;
GRANT SELECT ON TABLE public.fee_class_prices TO authenticated;
GRANT TRIGGER ON TABLE public.fee_class_prices TO authenticated;
GRANT TRUNCATE ON TABLE public.fee_class_prices TO authenticated;
GRANT UPDATE ON TABLE public.fee_class_prices TO authenticated;
GRANT DELETE ON TABLE public.fee_class_prices TO service_role;
GRANT INSERT ON TABLE public.fee_class_prices TO service_role;
GRANT MAINTAIN ON TABLE public.fee_class_prices TO service_role;
GRANT REFERENCES ON TABLE public.fee_class_prices TO service_role;
GRANT SELECT ON TABLE public.fee_class_prices TO service_role;
GRANT TRIGGER ON TABLE public.fee_class_prices TO service_role;
GRANT TRUNCATE ON TABLE public.fee_class_prices TO service_role;
GRANT UPDATE ON TABLE public.fee_class_prices TO service_role;

REVOKE ALL ON TABLE public.fee_types FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.fee_types TO authenticated;
GRANT INSERT ON TABLE public.fee_types TO authenticated;
GRANT MAINTAIN ON TABLE public.fee_types TO authenticated;
GRANT REFERENCES ON TABLE public.fee_types TO authenticated;
GRANT SELECT ON TABLE public.fee_types TO authenticated;
GRANT TRIGGER ON TABLE public.fee_types TO authenticated;
GRANT TRUNCATE ON TABLE public.fee_types TO authenticated;
GRANT UPDATE ON TABLE public.fee_types TO authenticated;
GRANT DELETE ON TABLE public.fee_types TO service_role;
GRANT INSERT ON TABLE public.fee_types TO service_role;
GRANT MAINTAIN ON TABLE public.fee_types TO service_role;
GRANT REFERENCES ON TABLE public.fee_types TO service_role;
GRANT SELECT ON TABLE public.fee_types TO service_role;
GRANT TRIGGER ON TABLE public.fee_types TO service_role;
GRANT TRUNCATE ON TABLE public.fee_types TO service_role;
GRANT UPDATE ON TABLE public.fee_types TO service_role;

REVOKE ALL ON TABLE public.grade_entries FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.grade_entries TO authenticated;
GRANT INSERT ON TABLE public.grade_entries TO authenticated;
GRANT MAINTAIN ON TABLE public.grade_entries TO authenticated;
GRANT REFERENCES ON TABLE public.grade_entries TO authenticated;
GRANT SELECT ON TABLE public.grade_entries TO authenticated;
GRANT TRIGGER ON TABLE public.grade_entries TO authenticated;
GRANT TRUNCATE ON TABLE public.grade_entries TO authenticated;
GRANT UPDATE ON TABLE public.grade_entries TO authenticated;
GRANT DELETE ON TABLE public.grade_entries TO service_role;
GRANT INSERT ON TABLE public.grade_entries TO service_role;
GRANT MAINTAIN ON TABLE public.grade_entries TO service_role;
GRANT REFERENCES ON TABLE public.grade_entries TO service_role;
GRANT SELECT ON TABLE public.grade_entries TO service_role;
GRANT TRIGGER ON TABLE public.grade_entries TO service_role;
GRANT TRUNCATE ON TABLE public.grade_entries TO service_role;
GRANT UPDATE ON TABLE public.grade_entries TO service_role;

REVOKE ALL ON TABLE public.grades FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.grades TO authenticated;
GRANT REFERENCES ON TABLE public.grades TO authenticated;
GRANT SELECT ON TABLE public.grades TO authenticated;
GRANT TRIGGER ON TABLE public.grades TO authenticated;
GRANT TRUNCATE ON TABLE public.grades TO authenticated;
GRANT DELETE ON TABLE public.grades TO service_role;
GRANT INSERT ON TABLE public.grades TO service_role;
GRANT MAINTAIN ON TABLE public.grades TO service_role;
GRANT REFERENCES ON TABLE public.grades TO service_role;
GRANT SELECT ON TABLE public.grades TO service_role;
GRANT TRIGGER ON TABLE public.grades TO service_role;
GRANT TRUNCATE ON TABLE public.grades TO service_role;
GRANT UPDATE ON TABLE public.grades TO service_role;

REVOKE ALL ON TABLE public.guardian_relationships FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.guardian_relationships TO authenticated;
GRANT DELETE ON TABLE public.guardian_relationships TO service_role;
GRANT INSERT ON TABLE public.guardian_relationships TO service_role;
GRANT MAINTAIN ON TABLE public.guardian_relationships TO service_role;
GRANT REFERENCES ON TABLE public.guardian_relationships TO service_role;
GRANT SELECT ON TABLE public.guardian_relationships TO service_role;
GRANT TRIGGER ON TABLE public.guardian_relationships TO service_role;
GRANT TRUNCATE ON TABLE public.guardian_relationships TO service_role;
GRANT UPDATE ON TABLE public.guardian_relationships TO service_role;

REVOKE ALL ON TABLE public.guardians FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.guardians TO authenticated;
GRANT INSERT ON TABLE public.guardians TO authenticated;
GRANT MAINTAIN ON TABLE public.guardians TO authenticated;
GRANT REFERENCES ON TABLE public.guardians TO authenticated;
GRANT SELECT ON TABLE public.guardians TO authenticated;
GRANT TRIGGER ON TABLE public.guardians TO authenticated;
GRANT TRUNCATE ON TABLE public.guardians TO authenticated;
GRANT UPDATE ON TABLE public.guardians TO authenticated;
GRANT DELETE ON TABLE public.guardians TO service_role;
GRANT INSERT ON TABLE public.guardians TO service_role;
GRANT MAINTAIN ON TABLE public.guardians TO service_role;
GRANT REFERENCES ON TABLE public.guardians TO service_role;
GRANT SELECT ON TABLE public.guardians TO service_role;
GRANT TRIGGER ON TABLE public.guardians TO service_role;
GRANT TRUNCATE ON TABLE public.guardians TO service_role;
GRANT UPDATE ON TABLE public.guardians TO service_role;

REVOKE ALL ON TABLE public.homework_assignments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.homework_assignments TO authenticated;
GRANT INSERT ON TABLE public.homework_assignments TO authenticated;
GRANT MAINTAIN ON TABLE public.homework_assignments TO authenticated;
GRANT REFERENCES ON TABLE public.homework_assignments TO authenticated;
GRANT SELECT ON TABLE public.homework_assignments TO authenticated;
GRANT TRIGGER ON TABLE public.homework_assignments TO authenticated;
GRANT TRUNCATE ON TABLE public.homework_assignments TO authenticated;
GRANT UPDATE ON TABLE public.homework_assignments TO authenticated;
GRANT DELETE ON TABLE public.homework_assignments TO service_role;
GRANT INSERT ON TABLE public.homework_assignments TO service_role;
GRANT MAINTAIN ON TABLE public.homework_assignments TO service_role;
GRANT REFERENCES ON TABLE public.homework_assignments TO service_role;
GRANT SELECT ON TABLE public.homework_assignments TO service_role;
GRANT TRIGGER ON TABLE public.homework_assignments TO service_role;
GRANT TRUNCATE ON TABLE public.homework_assignments TO service_role;
GRANT UPDATE ON TABLE public.homework_assignments TO service_role;

REVOKE ALL ON TABLE public.homework_submissions FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.homework_submissions TO authenticated;
GRANT INSERT ON TABLE public.homework_submissions TO authenticated;
GRANT MAINTAIN ON TABLE public.homework_submissions TO authenticated;
GRANT REFERENCES ON TABLE public.homework_submissions TO authenticated;
GRANT SELECT ON TABLE public.homework_submissions TO authenticated;
GRANT TRIGGER ON TABLE public.homework_submissions TO authenticated;
GRANT TRUNCATE ON TABLE public.homework_submissions TO authenticated;
GRANT UPDATE ON TABLE public.homework_submissions TO authenticated;
GRANT DELETE ON TABLE public.homework_submissions TO service_role;
GRANT INSERT ON TABLE public.homework_submissions TO service_role;
GRANT MAINTAIN ON TABLE public.homework_submissions TO service_role;
GRANT REFERENCES ON TABLE public.homework_submissions TO service_role;
GRANT SELECT ON TABLE public.homework_submissions TO service_role;
GRANT TRIGGER ON TABLE public.homework_submissions TO service_role;
GRANT TRUNCATE ON TABLE public.homework_submissions TO service_role;
GRANT UPDATE ON TABLE public.homework_submissions TO service_role;

REVOKE ALL ON TABLE public.hr_employees FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.hr_employees TO authenticated;
GRANT INSERT ON TABLE public.hr_employees TO authenticated;
GRANT MAINTAIN ON TABLE public.hr_employees TO authenticated;
GRANT REFERENCES ON TABLE public.hr_employees TO authenticated;
GRANT SELECT ON TABLE public.hr_employees TO authenticated;
GRANT TRIGGER ON TABLE public.hr_employees TO authenticated;
GRANT TRUNCATE ON TABLE public.hr_employees TO authenticated;
GRANT UPDATE ON TABLE public.hr_employees TO authenticated;
GRANT DELETE ON TABLE public.hr_employees TO service_role;
GRANT INSERT ON TABLE public.hr_employees TO service_role;
GRANT MAINTAIN ON TABLE public.hr_employees TO service_role;
GRANT REFERENCES ON TABLE public.hr_employees TO service_role;
GRANT SELECT ON TABLE public.hr_employees TO service_role;
GRANT TRIGGER ON TABLE public.hr_employees TO service_role;
GRANT TRUNCATE ON TABLE public.hr_employees TO service_role;
GRANT UPDATE ON TABLE public.hr_employees TO service_role;

REVOKE ALL ON TABLE public.hr_leaves FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.hr_leaves TO authenticated;
GRANT INSERT ON TABLE public.hr_leaves TO authenticated;
GRANT MAINTAIN ON TABLE public.hr_leaves TO authenticated;
GRANT REFERENCES ON TABLE public.hr_leaves TO authenticated;
GRANT SELECT ON TABLE public.hr_leaves TO authenticated;
GRANT TRIGGER ON TABLE public.hr_leaves TO authenticated;
GRANT TRUNCATE ON TABLE public.hr_leaves TO authenticated;
GRANT UPDATE ON TABLE public.hr_leaves TO authenticated;
GRANT DELETE ON TABLE public.hr_leaves TO service_role;
GRANT INSERT ON TABLE public.hr_leaves TO service_role;
GRANT MAINTAIN ON TABLE public.hr_leaves TO service_role;
GRANT REFERENCES ON TABLE public.hr_leaves TO service_role;
GRANT SELECT ON TABLE public.hr_leaves TO service_role;
GRANT TRIGGER ON TABLE public.hr_leaves TO service_role;
GRANT TRUNCATE ON TABLE public.hr_leaves TO service_role;
GRANT UPDATE ON TABLE public.hr_leaves TO service_role;

REVOKE ALL ON TABLE public.invoices FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.invoices TO authenticated;
GRANT REFERENCES ON TABLE public.invoices TO authenticated;
GRANT SELECT ON TABLE public.invoices TO authenticated;
GRANT TRIGGER ON TABLE public.invoices TO authenticated;
GRANT TRUNCATE ON TABLE public.invoices TO authenticated;
GRANT DELETE ON TABLE public.invoices TO service_role;
GRANT INSERT ON TABLE public.invoices TO service_role;
GRANT MAINTAIN ON TABLE public.invoices TO service_role;
GRANT REFERENCES ON TABLE public.invoices TO service_role;
GRANT SELECT ON TABLE public.invoices TO service_role;
GRANT TRIGGER ON TABLE public.invoices TO service_role;
GRANT TRUNCATE ON TABLE public.invoices TO service_role;
GRANT UPDATE ON TABLE public.invoices TO service_role;

REVOKE ALL ON TABLE public.legal_articles FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.legal_articles TO authenticated;
GRANT INSERT ON TABLE public.legal_articles TO authenticated;
GRANT MAINTAIN ON TABLE public.legal_articles TO authenticated;
GRANT REFERENCES ON TABLE public.legal_articles TO authenticated;
GRANT SELECT ON TABLE public.legal_articles TO authenticated;
GRANT TRIGGER ON TABLE public.legal_articles TO authenticated;
GRANT TRUNCATE ON TABLE public.legal_articles TO authenticated;
GRANT UPDATE ON TABLE public.legal_articles TO authenticated;
GRANT DELETE ON TABLE public.legal_articles TO service_role;
GRANT INSERT ON TABLE public.legal_articles TO service_role;
GRANT MAINTAIN ON TABLE public.legal_articles TO service_role;
GRANT REFERENCES ON TABLE public.legal_articles TO service_role;
GRANT SELECT ON TABLE public.legal_articles TO service_role;
GRANT TRIGGER ON TABLE public.legal_articles TO service_role;
GRANT TRUNCATE ON TABLE public.legal_articles TO service_role;
GRANT UPDATE ON TABLE public.legal_articles TO service_role;

REVOKE ALL ON TABLE public.library_books FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.library_books TO authenticated;
GRANT INSERT ON TABLE public.library_books TO authenticated;
GRANT MAINTAIN ON TABLE public.library_books TO authenticated;
GRANT REFERENCES ON TABLE public.library_books TO authenticated;
GRANT SELECT ON TABLE public.library_books TO authenticated;
GRANT TRIGGER ON TABLE public.library_books TO authenticated;
GRANT TRUNCATE ON TABLE public.library_books TO authenticated;
GRANT UPDATE ON TABLE public.library_books TO authenticated;
GRANT DELETE ON TABLE public.library_books TO service_role;
GRANT INSERT ON TABLE public.library_books TO service_role;
GRANT MAINTAIN ON TABLE public.library_books TO service_role;
GRANT REFERENCES ON TABLE public.library_books TO service_role;
GRANT SELECT ON TABLE public.library_books TO service_role;
GRANT TRIGGER ON TABLE public.library_books TO service_role;
GRANT TRUNCATE ON TABLE public.library_books TO service_role;
GRANT UPDATE ON TABLE public.library_books TO service_role;

REVOKE ALL ON TABLE public.library_loans FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.library_loans TO authenticated;
GRANT INSERT ON TABLE public.library_loans TO authenticated;
GRANT MAINTAIN ON TABLE public.library_loans TO authenticated;
GRANT REFERENCES ON TABLE public.library_loans TO authenticated;
GRANT SELECT ON TABLE public.library_loans TO authenticated;
GRANT TRIGGER ON TABLE public.library_loans TO authenticated;
GRANT TRUNCATE ON TABLE public.library_loans TO authenticated;
GRANT UPDATE ON TABLE public.library_loans TO authenticated;
GRANT DELETE ON TABLE public.library_loans TO service_role;
GRANT INSERT ON TABLE public.library_loans TO service_role;
GRANT MAINTAIN ON TABLE public.library_loans TO service_role;
GRANT REFERENCES ON TABLE public.library_loans TO service_role;
GRANT SELECT ON TABLE public.library_loans TO service_role;
GRANT TRIGGER ON TABLE public.library_loans TO service_role;
GRANT TRUNCATE ON TABLE public.library_loans TO service_role;
GRANT UPDATE ON TABLE public.library_loans TO service_role;

REVOKE ALL ON TABLE public.massar_import_batches FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.massar_import_batches TO authenticated;
GRANT INSERT ON TABLE public.massar_import_batches TO authenticated;
GRANT MAINTAIN ON TABLE public.massar_import_batches TO authenticated;
GRANT REFERENCES ON TABLE public.massar_import_batches TO authenticated;
GRANT SELECT ON TABLE public.massar_import_batches TO authenticated;
GRANT TRIGGER ON TABLE public.massar_import_batches TO authenticated;
GRANT TRUNCATE ON TABLE public.massar_import_batches TO authenticated;
GRANT UPDATE ON TABLE public.massar_import_batches TO authenticated;
GRANT DELETE ON TABLE public.massar_import_batches TO service_role;
GRANT INSERT ON TABLE public.massar_import_batches TO service_role;
GRANT MAINTAIN ON TABLE public.massar_import_batches TO service_role;
GRANT REFERENCES ON TABLE public.massar_import_batches TO service_role;
GRANT SELECT ON TABLE public.massar_import_batches TO service_role;
GRANT TRIGGER ON TABLE public.massar_import_batches TO service_role;
GRANT TRUNCATE ON TABLE public.massar_import_batches TO service_role;
GRANT UPDATE ON TABLE public.massar_import_batches TO service_role;

REVOKE ALL ON TABLE public.memberships FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.memberships TO authenticated;
GRANT INSERT ON TABLE public.memberships TO authenticated;
GRANT MAINTAIN ON TABLE public.memberships TO authenticated;
GRANT REFERENCES ON TABLE public.memberships TO authenticated;
GRANT SELECT ON TABLE public.memberships TO authenticated;
GRANT TRIGGER ON TABLE public.memberships TO authenticated;
GRANT TRUNCATE ON TABLE public.memberships TO authenticated;
GRANT UPDATE ON TABLE public.memberships TO authenticated;
GRANT DELETE ON TABLE public.memberships TO service_role;
GRANT INSERT ON TABLE public.memberships TO service_role;
GRANT MAINTAIN ON TABLE public.memberships TO service_role;
GRANT REFERENCES ON TABLE public.memberships TO service_role;
GRANT SELECT ON TABLE public.memberships TO service_role;
GRANT TRIGGER ON TABLE public.memberships TO service_role;
GRANT TRUNCATE ON TABLE public.memberships TO service_role;
GRANT UPDATE ON TABLE public.memberships TO service_role;

REVOKE ALL ON TABLE public.messages FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.messages TO authenticated;
GRANT INSERT ON TABLE public.messages TO authenticated;
GRANT MAINTAIN ON TABLE public.messages TO authenticated;
GRANT REFERENCES ON TABLE public.messages TO authenticated;
GRANT SELECT ON TABLE public.messages TO authenticated;
GRANT TRIGGER ON TABLE public.messages TO authenticated;
GRANT TRUNCATE ON TABLE public.messages TO authenticated;
GRANT UPDATE ON TABLE public.messages TO authenticated;
GRANT DELETE ON TABLE public.messages TO service_role;
GRANT INSERT ON TABLE public.messages TO service_role;
GRANT MAINTAIN ON TABLE public.messages TO service_role;
GRANT REFERENCES ON TABLE public.messages TO service_role;
GRANT SELECT ON TABLE public.messages TO service_role;
GRANT TRIGGER ON TABLE public.messages TO service_role;
GRANT TRUNCATE ON TABLE public.messages TO service_role;
GRANT UPDATE ON TABLE public.messages TO service_role;

REVOKE ALL ON TABLE public.modules FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.modules TO authenticated;
GRANT REFERENCES ON TABLE public.modules TO authenticated;
GRANT SELECT ON TABLE public.modules TO authenticated;
GRANT TRIGGER ON TABLE public.modules TO authenticated;
GRANT TRUNCATE ON TABLE public.modules TO authenticated;
GRANT DELETE ON TABLE public.modules TO service_role;
GRANT INSERT ON TABLE public.modules TO service_role;
GRANT MAINTAIN ON TABLE public.modules TO service_role;
GRANT REFERENCES ON TABLE public.modules TO service_role;
GRANT SELECT ON TABLE public.modules TO service_role;
GRANT TRIGGER ON TABLE public.modules TO service_role;
GRANT TRUNCATE ON TABLE public.modules TO service_role;
GRANT UPDATE ON TABLE public.modules TO service_role;

REVOKE ALL ON TABLE public.notifications_log FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.notifications_log TO authenticated;
GRANT INSERT ON TABLE public.notifications_log TO authenticated;
GRANT MAINTAIN ON TABLE public.notifications_log TO authenticated;
GRANT REFERENCES ON TABLE public.notifications_log TO authenticated;
GRANT SELECT ON TABLE public.notifications_log TO authenticated;
GRANT TRIGGER ON TABLE public.notifications_log TO authenticated;
GRANT TRUNCATE ON TABLE public.notifications_log TO authenticated;
GRANT UPDATE ON TABLE public.notifications_log TO authenticated;
GRANT DELETE ON TABLE public.notifications_log TO service_role;
GRANT INSERT ON TABLE public.notifications_log TO service_role;
GRANT MAINTAIN ON TABLE public.notifications_log TO service_role;
GRANT REFERENCES ON TABLE public.notifications_log TO service_role;
GRANT SELECT ON TABLE public.notifications_log TO service_role;
GRANT TRIGGER ON TABLE public.notifications_log TO service_role;
GRANT TRUNCATE ON TABLE public.notifications_log TO service_role;
GRANT UPDATE ON TABLE public.notifications_log TO service_role;

REVOKE ALL ON TABLE public.payments FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.payments TO authenticated;
GRANT REFERENCES ON TABLE public.payments TO authenticated;
GRANT SELECT ON TABLE public.payments TO authenticated;
GRANT TRIGGER ON TABLE public.payments TO authenticated;
GRANT TRUNCATE ON TABLE public.payments TO authenticated;
GRANT DELETE ON TABLE public.payments TO service_role;
GRANT INSERT ON TABLE public.payments TO service_role;
GRANT MAINTAIN ON TABLE public.payments TO service_role;
GRANT REFERENCES ON TABLE public.payments TO service_role;
GRANT SELECT ON TABLE public.payments TO service_role;
GRANT TRIGGER ON TABLE public.payments TO service_role;
GRANT TRUNCATE ON TABLE public.payments TO service_role;
GRANT UPDATE ON TABLE public.payments TO service_role;

REVOKE ALL ON TABLE public.platform_admins FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.platform_admins TO authenticated;
GRANT INSERT ON TABLE public.platform_admins TO authenticated;
GRANT MAINTAIN ON TABLE public.platform_admins TO authenticated;
GRANT REFERENCES ON TABLE public.platform_admins TO authenticated;
GRANT SELECT ON TABLE public.platform_admins TO authenticated;
GRANT TRIGGER ON TABLE public.platform_admins TO authenticated;
GRANT TRUNCATE ON TABLE public.platform_admins TO authenticated;
GRANT UPDATE ON TABLE public.platform_admins TO authenticated;
GRANT DELETE ON TABLE public.platform_admins TO service_role;
GRANT INSERT ON TABLE public.platform_admins TO service_role;
GRANT MAINTAIN ON TABLE public.platform_admins TO service_role;
GRANT REFERENCES ON TABLE public.platform_admins TO service_role;
GRANT SELECT ON TABLE public.platform_admins TO service_role;
GRANT TRIGGER ON TABLE public.platform_admins TO service_role;
GRANT TRUNCATE ON TABLE public.platform_admins TO service_role;
GRANT UPDATE ON TABLE public.platform_admins TO service_role;

REVOKE ALL ON TABLE public.platform_billing_documents FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.platform_billing_documents TO service_role;
GRANT INSERT ON TABLE public.platform_billing_documents TO service_role;
GRANT MAINTAIN ON TABLE public.platform_billing_documents TO service_role;
GRANT REFERENCES ON TABLE public.platform_billing_documents TO service_role;
GRANT SELECT ON TABLE public.platform_billing_documents TO service_role;
GRANT TRIGGER ON TABLE public.platform_billing_documents TO service_role;
GRANT TRUNCATE ON TABLE public.platform_billing_documents TO service_role;
GRANT UPDATE ON TABLE public.platform_billing_documents TO service_role;

REVOKE ALL ON TABLE public.platform_plans FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.platform_plans TO authenticated;
GRANT DELETE ON TABLE public.platform_plans TO service_role;
GRANT INSERT ON TABLE public.platform_plans TO service_role;
GRANT MAINTAIN ON TABLE public.platform_plans TO service_role;
GRANT REFERENCES ON TABLE public.platform_plans TO service_role;
GRANT SELECT ON TABLE public.platform_plans TO service_role;
GRANT TRIGGER ON TABLE public.platform_plans TO service_role;
GRANT TRUNCATE ON TABLE public.platform_plans TO service_role;
GRANT UPDATE ON TABLE public.platform_plans TO service_role;

REVOKE ALL ON TABLE public.platform_subscriptions FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.platform_subscriptions TO authenticated;
GRANT DELETE ON TABLE public.platform_subscriptions TO service_role;
GRANT INSERT ON TABLE public.platform_subscriptions TO service_role;
GRANT MAINTAIN ON TABLE public.platform_subscriptions TO service_role;
GRANT REFERENCES ON TABLE public.platform_subscriptions TO service_role;
GRANT SELECT ON TABLE public.platform_subscriptions TO service_role;
GRANT TRIGGER ON TABLE public.platform_subscriptions TO service_role;
GRANT TRUNCATE ON TABLE public.platform_subscriptions TO service_role;
GRANT UPDATE ON TABLE public.platform_subscriptions TO service_role;

REVOKE ALL ON TABLE public.profiles FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.profiles TO authenticated;
GRANT REFERENCES ON TABLE public.profiles TO authenticated;
GRANT SELECT ON TABLE public.profiles TO authenticated;
GRANT TRIGGER ON TABLE public.profiles TO authenticated;
GRANT TRUNCATE ON TABLE public.profiles TO authenticated;
GRANT DELETE ON TABLE public.profiles TO service_role;
GRANT INSERT ON TABLE public.profiles TO service_role;
GRANT MAINTAIN ON TABLE public.profiles TO service_role;
GRANT REFERENCES ON TABLE public.profiles TO service_role;
GRANT SELECT ON TABLE public.profiles TO service_role;
GRANT TRIGGER ON TABLE public.profiles TO service_role;
GRANT TRUNCATE ON TABLE public.profiles TO service_role;
GRANT UPDATE ON TABLE public.profiles TO service_role;

REVOKE ALL ON TABLE public.report_card_snapshots FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.report_card_snapshots TO authenticated;
GRANT INSERT ON TABLE public.report_card_snapshots TO authenticated;
GRANT MAINTAIN ON TABLE public.report_card_snapshots TO authenticated;
GRANT REFERENCES ON TABLE public.report_card_snapshots TO authenticated;
GRANT SELECT ON TABLE public.report_card_snapshots TO authenticated;
GRANT TRIGGER ON TABLE public.report_card_snapshots TO authenticated;
GRANT TRUNCATE ON TABLE public.report_card_snapshots TO authenticated;
GRANT UPDATE ON TABLE public.report_card_snapshots TO authenticated;
GRANT DELETE ON TABLE public.report_card_snapshots TO service_role;
GRANT INSERT ON TABLE public.report_card_snapshots TO service_role;
GRANT MAINTAIN ON TABLE public.report_card_snapshots TO service_role;
GRANT REFERENCES ON TABLE public.report_card_snapshots TO service_role;
GRANT SELECT ON TABLE public.report_card_snapshots TO service_role;
GRANT TRIGGER ON TABLE public.report_card_snapshots TO service_role;
GRANT TRUNCATE ON TABLE public.report_card_snapshots TO service_role;
GRANT UPDATE ON TABLE public.report_card_snapshots TO service_role;

REVOKE ALL ON TABLE public.role_permissions FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.role_permissions TO authenticated;
GRANT INSERT ON TABLE public.role_permissions TO authenticated;
GRANT MAINTAIN ON TABLE public.role_permissions TO authenticated;
GRANT REFERENCES ON TABLE public.role_permissions TO authenticated;
GRANT SELECT ON TABLE public.role_permissions TO authenticated;
GRANT TRIGGER ON TABLE public.role_permissions TO authenticated;
GRANT TRUNCATE ON TABLE public.role_permissions TO authenticated;
GRANT UPDATE ON TABLE public.role_permissions TO authenticated;
GRANT DELETE ON TABLE public.role_permissions TO service_role;
GRANT INSERT ON TABLE public.role_permissions TO service_role;
GRANT MAINTAIN ON TABLE public.role_permissions TO service_role;
GRANT REFERENCES ON TABLE public.role_permissions TO service_role;
GRANT SELECT ON TABLE public.role_permissions TO service_role;
GRANT TRIGGER ON TABLE public.role_permissions TO service_role;
GRANT TRUNCATE ON TABLE public.role_permissions TO service_role;
GRANT UPDATE ON TABLE public.role_permissions TO service_role;

REVOKE ALL ON TABLE public.rooms FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.rooms TO authenticated;
GRANT INSERT ON TABLE public.rooms TO authenticated;
GRANT MAINTAIN ON TABLE public.rooms TO authenticated;
GRANT REFERENCES ON TABLE public.rooms TO authenticated;
GRANT SELECT ON TABLE public.rooms TO authenticated;
GRANT TRIGGER ON TABLE public.rooms TO authenticated;
GRANT TRUNCATE ON TABLE public.rooms TO authenticated;
GRANT UPDATE ON TABLE public.rooms TO authenticated;
GRANT DELETE ON TABLE public.rooms TO service_role;
GRANT INSERT ON TABLE public.rooms TO service_role;
GRANT MAINTAIN ON TABLE public.rooms TO service_role;
GRANT REFERENCES ON TABLE public.rooms TO service_role;
GRANT SELECT ON TABLE public.rooms TO service_role;
GRANT TRIGGER ON TABLE public.rooms TO service_role;
GRANT TRUNCATE ON TABLE public.rooms TO service_role;
GRANT UPDATE ON TABLE public.rooms TO service_role;

REVOKE ALL ON TABLE public.saas_invoices FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.saas_invoices TO authenticated;
GRANT INSERT ON TABLE public.saas_invoices TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_invoices TO authenticated;
GRANT REFERENCES ON TABLE public.saas_invoices TO authenticated;
GRANT SELECT ON TABLE public.saas_invoices TO authenticated;
GRANT TRIGGER ON TABLE public.saas_invoices TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_invoices TO authenticated;
GRANT UPDATE ON TABLE public.saas_invoices TO authenticated;
GRANT DELETE ON TABLE public.saas_invoices TO service_role;
GRANT INSERT ON TABLE public.saas_invoices TO service_role;
GRANT MAINTAIN ON TABLE public.saas_invoices TO service_role;
GRANT REFERENCES ON TABLE public.saas_invoices TO service_role;
GRANT SELECT ON TABLE public.saas_invoices TO service_role;
GRANT TRIGGER ON TABLE public.saas_invoices TO service_role;
GRANT TRUNCATE ON TABLE public.saas_invoices TO service_role;
GRANT UPDATE ON TABLE public.saas_invoices TO service_role;

REVOKE ALL ON TABLE public.saas_payments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.saas_payments TO authenticated;
GRANT INSERT ON TABLE public.saas_payments TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_payments TO authenticated;
GRANT REFERENCES ON TABLE public.saas_payments TO authenticated;
GRANT SELECT ON TABLE public.saas_payments TO authenticated;
GRANT TRIGGER ON TABLE public.saas_payments TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_payments TO authenticated;
GRANT UPDATE ON TABLE public.saas_payments TO authenticated;
GRANT DELETE ON TABLE public.saas_payments TO service_role;
GRANT INSERT ON TABLE public.saas_payments TO service_role;
GRANT MAINTAIN ON TABLE public.saas_payments TO service_role;
GRANT REFERENCES ON TABLE public.saas_payments TO service_role;
GRANT SELECT ON TABLE public.saas_payments TO service_role;
GRANT TRIGGER ON TABLE public.saas_payments TO service_role;
GRANT TRUNCATE ON TABLE public.saas_payments TO service_role;
GRANT UPDATE ON TABLE public.saas_payments TO service_role;

REVOKE ALL ON TABLE public.saas_plans FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.saas_plans TO anon;
GRANT DELETE ON TABLE public.saas_plans TO authenticated;
GRANT INSERT ON TABLE public.saas_plans TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_plans TO authenticated;
GRANT REFERENCES ON TABLE public.saas_plans TO authenticated;
GRANT SELECT ON TABLE public.saas_plans TO authenticated;
GRANT TRIGGER ON TABLE public.saas_plans TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_plans TO authenticated;
GRANT UPDATE ON TABLE public.saas_plans TO authenticated;
GRANT DELETE ON TABLE public.saas_plans TO service_role;
GRANT INSERT ON TABLE public.saas_plans TO service_role;
GRANT MAINTAIN ON TABLE public.saas_plans TO service_role;
GRANT REFERENCES ON TABLE public.saas_plans TO service_role;
GRANT SELECT ON TABLE public.saas_plans TO service_role;
GRANT TRIGGER ON TABLE public.saas_plans TO service_role;
GRANT TRUNCATE ON TABLE public.saas_plans TO service_role;
GRANT UPDATE ON TABLE public.saas_plans TO service_role;

REVOKE ALL ON TABLE public.saas_prospects FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.saas_prospects TO authenticated;
GRANT INSERT ON TABLE public.saas_prospects TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_prospects TO authenticated;
GRANT REFERENCES ON TABLE public.saas_prospects TO authenticated;
GRANT SELECT ON TABLE public.saas_prospects TO authenticated;
GRANT TRIGGER ON TABLE public.saas_prospects TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_prospects TO authenticated;
GRANT UPDATE ON TABLE public.saas_prospects TO authenticated;
GRANT DELETE ON TABLE public.saas_prospects TO service_role;
GRANT INSERT ON TABLE public.saas_prospects TO service_role;
GRANT MAINTAIN ON TABLE public.saas_prospects TO service_role;
GRANT REFERENCES ON TABLE public.saas_prospects TO service_role;
GRANT SELECT ON TABLE public.saas_prospects TO service_role;
GRANT TRIGGER ON TABLE public.saas_prospects TO service_role;
GRANT TRUNCATE ON TABLE public.saas_prospects TO service_role;
GRANT UPDATE ON TABLE public.saas_prospects TO service_role;

REVOKE ALL ON TABLE public.saas_subscriptions FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.saas_subscriptions TO authenticated;
GRANT INSERT ON TABLE public.saas_subscriptions TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_subscriptions TO authenticated;
GRANT REFERENCES ON TABLE public.saas_subscriptions TO authenticated;
GRANT SELECT ON TABLE public.saas_subscriptions TO authenticated;
GRANT TRIGGER ON TABLE public.saas_subscriptions TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_subscriptions TO authenticated;
GRANT UPDATE ON TABLE public.saas_subscriptions TO authenticated;
GRANT DELETE ON TABLE public.saas_subscriptions TO service_role;
GRANT INSERT ON TABLE public.saas_subscriptions TO service_role;
GRANT MAINTAIN ON TABLE public.saas_subscriptions TO service_role;
GRANT REFERENCES ON TABLE public.saas_subscriptions TO service_role;
GRANT SELECT ON TABLE public.saas_subscriptions TO service_role;
GRANT TRIGGER ON TABLE public.saas_subscriptions TO service_role;
GRANT TRUNCATE ON TABLE public.saas_subscriptions TO service_role;
GRANT UPDATE ON TABLE public.saas_subscriptions TO service_role;

REVOKE ALL ON TABLE public.saas_support_tickets FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.saas_support_tickets TO authenticated;
GRANT INSERT ON TABLE public.saas_support_tickets TO authenticated;
GRANT MAINTAIN ON TABLE public.saas_support_tickets TO authenticated;
GRANT REFERENCES ON TABLE public.saas_support_tickets TO authenticated;
GRANT SELECT ON TABLE public.saas_support_tickets TO authenticated;
GRANT TRIGGER ON TABLE public.saas_support_tickets TO authenticated;
GRANT TRUNCATE ON TABLE public.saas_support_tickets TO authenticated;
GRANT UPDATE ON TABLE public.saas_support_tickets TO authenticated;
GRANT DELETE ON TABLE public.saas_support_tickets TO service_role;
GRANT INSERT ON TABLE public.saas_support_tickets TO service_role;
GRANT MAINTAIN ON TABLE public.saas_support_tickets TO service_role;
GRANT REFERENCES ON TABLE public.saas_support_tickets TO service_role;
GRANT SELECT ON TABLE public.saas_support_tickets TO service_role;
GRANT TRIGGER ON TABLE public.saas_support_tickets TO service_role;
GRANT TRUNCATE ON TABLE public.saas_support_tickets TO service_role;
GRANT UPDATE ON TABLE public.saas_support_tickets TO service_role;

REVOKE ALL ON TABLE public.school_branding FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_branding TO service_role;
GRANT INSERT ON TABLE public.school_branding TO service_role;
GRANT MAINTAIN ON TABLE public.school_branding TO service_role;
GRANT REFERENCES ON TABLE public.school_branding TO service_role;
GRANT SELECT ON TABLE public.school_branding TO service_role;
GRANT TRIGGER ON TABLE public.school_branding TO service_role;
GRANT TRUNCATE ON TABLE public.school_branding TO service_role;
GRANT UPDATE ON TABLE public.school_branding TO service_role;

REVOKE ALL ON TABLE public.school_cash_registers FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_cash_registers TO authenticated;
GRANT INSERT ON TABLE public.school_cash_registers TO authenticated;
GRANT MAINTAIN ON TABLE public.school_cash_registers TO authenticated;
GRANT REFERENCES ON TABLE public.school_cash_registers TO authenticated;
GRANT SELECT ON TABLE public.school_cash_registers TO authenticated;
GRANT TRIGGER ON TABLE public.school_cash_registers TO authenticated;
GRANT TRUNCATE ON TABLE public.school_cash_registers TO authenticated;
GRANT UPDATE ON TABLE public.school_cash_registers TO authenticated;
GRANT DELETE ON TABLE public.school_cash_registers TO service_role;
GRANT INSERT ON TABLE public.school_cash_registers TO service_role;
GRANT MAINTAIN ON TABLE public.school_cash_registers TO service_role;
GRANT REFERENCES ON TABLE public.school_cash_registers TO service_role;
GRANT SELECT ON TABLE public.school_cash_registers TO service_role;
GRANT TRIGGER ON TABLE public.school_cash_registers TO service_role;
GRANT TRUNCATE ON TABLE public.school_cash_registers TO service_role;
GRANT UPDATE ON TABLE public.school_cash_registers TO service_role;

REVOKE ALL ON TABLE public.school_documents FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_documents TO authenticated;
GRANT INSERT ON TABLE public.school_documents TO authenticated;
GRANT MAINTAIN ON TABLE public.school_documents TO authenticated;
GRANT REFERENCES ON TABLE public.school_documents TO authenticated;
GRANT SELECT ON TABLE public.school_documents TO authenticated;
GRANT TRIGGER ON TABLE public.school_documents TO authenticated;
GRANT TRUNCATE ON TABLE public.school_documents TO authenticated;
GRANT UPDATE ON TABLE public.school_documents TO authenticated;
GRANT DELETE ON TABLE public.school_documents TO service_role;
GRANT INSERT ON TABLE public.school_documents TO service_role;
GRANT MAINTAIN ON TABLE public.school_documents TO service_role;
GRANT REFERENCES ON TABLE public.school_documents TO service_role;
GRANT SELECT ON TABLE public.school_documents TO service_role;
GRANT TRIGGER ON TABLE public.school_documents TO service_role;
GRANT TRUNCATE ON TABLE public.school_documents TO service_role;
GRANT UPDATE ON TABLE public.school_documents TO service_role;

REVOKE ALL ON TABLE public.school_expenses FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_expenses TO authenticated;
GRANT INSERT ON TABLE public.school_expenses TO authenticated;
GRANT MAINTAIN ON TABLE public.school_expenses TO authenticated;
GRANT REFERENCES ON TABLE public.school_expenses TO authenticated;
GRANT SELECT ON TABLE public.school_expenses TO authenticated;
GRANT TRIGGER ON TABLE public.school_expenses TO authenticated;
GRANT TRUNCATE ON TABLE public.school_expenses TO authenticated;
GRANT UPDATE ON TABLE public.school_expenses TO authenticated;
GRANT DELETE ON TABLE public.school_expenses TO service_role;
GRANT INSERT ON TABLE public.school_expenses TO service_role;
GRANT MAINTAIN ON TABLE public.school_expenses TO service_role;
GRANT REFERENCES ON TABLE public.school_expenses TO service_role;
GRANT SELECT ON TABLE public.school_expenses TO service_role;
GRANT TRIGGER ON TABLE public.school_expenses TO service_role;
GRANT TRUNCATE ON TABLE public.school_expenses TO service_role;
GRANT UPDATE ON TABLE public.school_expenses TO service_role;

REVOKE ALL ON TABLE public.school_fee_schedules FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_fee_schedules TO authenticated;
GRANT INSERT ON TABLE public.school_fee_schedules TO authenticated;
GRANT MAINTAIN ON TABLE public.school_fee_schedules TO authenticated;
GRANT REFERENCES ON TABLE public.school_fee_schedules TO authenticated;
GRANT SELECT ON TABLE public.school_fee_schedules TO authenticated;
GRANT TRIGGER ON TABLE public.school_fee_schedules TO authenticated;
GRANT TRUNCATE ON TABLE public.school_fee_schedules TO authenticated;
GRANT UPDATE ON TABLE public.school_fee_schedules TO authenticated;
GRANT DELETE ON TABLE public.school_fee_schedules TO service_role;
GRANT INSERT ON TABLE public.school_fee_schedules TO service_role;
GRANT MAINTAIN ON TABLE public.school_fee_schedules TO service_role;
GRANT REFERENCES ON TABLE public.school_fee_schedules TO service_role;
GRANT SELECT ON TABLE public.school_fee_schedules TO service_role;
GRANT TRIGGER ON TABLE public.school_fee_schedules TO service_role;
GRANT TRUNCATE ON TABLE public.school_fee_schedules TO service_role;
GRANT UPDATE ON TABLE public.school_fee_schedules TO service_role;

REVOKE ALL ON TABLE public.school_groups FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_groups TO authenticated;
GRANT INSERT ON TABLE public.school_groups TO authenticated;
GRANT MAINTAIN ON TABLE public.school_groups TO authenticated;
GRANT REFERENCES ON TABLE public.school_groups TO authenticated;
GRANT SELECT ON TABLE public.school_groups TO authenticated;
GRANT TRIGGER ON TABLE public.school_groups TO authenticated;
GRANT TRUNCATE ON TABLE public.school_groups TO authenticated;
GRANT UPDATE ON TABLE public.school_groups TO authenticated;
GRANT DELETE ON TABLE public.school_groups TO service_role;
GRANT INSERT ON TABLE public.school_groups TO service_role;
GRANT MAINTAIN ON TABLE public.school_groups TO service_role;
GRANT REFERENCES ON TABLE public.school_groups TO service_role;
GRANT SELECT ON TABLE public.school_groups TO service_role;
GRANT TRIGGER ON TABLE public.school_groups TO service_role;
GRANT TRUNCATE ON TABLE public.school_groups TO service_role;
GRANT UPDATE ON TABLE public.school_groups TO service_role;

REVOKE ALL ON TABLE public.school_invoices FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_invoices TO authenticated;
GRANT INSERT ON TABLE public.school_invoices TO authenticated;
GRANT MAINTAIN ON TABLE public.school_invoices TO authenticated;
GRANT REFERENCES ON TABLE public.school_invoices TO authenticated;
GRANT SELECT ON TABLE public.school_invoices TO authenticated;
GRANT TRIGGER ON TABLE public.school_invoices TO authenticated;
GRANT TRUNCATE ON TABLE public.school_invoices TO authenticated;
GRANT UPDATE ON TABLE public.school_invoices TO authenticated;
GRANT DELETE ON TABLE public.school_invoices TO service_role;
GRANT INSERT ON TABLE public.school_invoices TO service_role;
GRANT MAINTAIN ON TABLE public.school_invoices TO service_role;
GRANT REFERENCES ON TABLE public.school_invoices TO service_role;
GRANT SELECT ON TABLE public.school_invoices TO service_role;
GRANT TRIGGER ON TABLE public.school_invoices TO service_role;
GRANT TRUNCATE ON TABLE public.school_invoices TO service_role;
GRANT UPDATE ON TABLE public.school_invoices TO service_role;

REVOKE ALL ON TABLE public.school_membership_audit FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_membership_audit TO service_role;
GRANT INSERT ON TABLE public.school_membership_audit TO service_role;
GRANT MAINTAIN ON TABLE public.school_membership_audit TO service_role;
GRANT REFERENCES ON TABLE public.school_membership_audit TO service_role;
GRANT SELECT ON TABLE public.school_membership_audit TO service_role;
GRANT TRIGGER ON TABLE public.school_membership_audit TO service_role;
GRANT TRUNCATE ON TABLE public.school_membership_audit TO service_role;
GRANT UPDATE ON TABLE public.school_membership_audit TO service_role;

REVOKE ALL ON TABLE public.school_memberships FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.school_memberships TO authenticated;
GRANT DELETE ON TABLE public.school_memberships TO service_role;
GRANT INSERT ON TABLE public.school_memberships TO service_role;
GRANT MAINTAIN ON TABLE public.school_memberships TO service_role;
GRANT REFERENCES ON TABLE public.school_memberships TO service_role;
GRANT SELECT ON TABLE public.school_memberships TO service_role;
GRANT TRIGGER ON TABLE public.school_memberships TO service_role;
GRANT TRUNCATE ON TABLE public.school_memberships TO service_role;
GRANT UPDATE ON TABLE public.school_memberships TO service_role;

REVOKE ALL ON TABLE public.school_modules FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.school_modules TO authenticated;
GRANT REFERENCES ON TABLE public.school_modules TO authenticated;
GRANT SELECT ON TABLE public.school_modules TO authenticated;
GRANT TRIGGER ON TABLE public.school_modules TO authenticated;
GRANT TRUNCATE ON TABLE public.school_modules TO authenticated;
GRANT DELETE ON TABLE public.school_modules TO service_role;
GRANT INSERT ON TABLE public.school_modules TO service_role;
GRANT MAINTAIN ON TABLE public.school_modules TO service_role;
GRANT REFERENCES ON TABLE public.school_modules TO service_role;
GRANT SELECT ON TABLE public.school_modules TO service_role;
GRANT TRIGGER ON TABLE public.school_modules TO service_role;
GRANT TRUNCATE ON TABLE public.school_modules TO service_role;
GRANT UPDATE ON TABLE public.school_modules TO service_role;

REVOKE ALL ON TABLE public.school_payments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_payments TO authenticated;
GRANT INSERT ON TABLE public.school_payments TO authenticated;
GRANT MAINTAIN ON TABLE public.school_payments TO authenticated;
GRANT REFERENCES ON TABLE public.school_payments TO authenticated;
GRANT SELECT ON TABLE public.school_payments TO authenticated;
GRANT TRIGGER ON TABLE public.school_payments TO authenticated;
GRANT TRUNCATE ON TABLE public.school_payments TO authenticated;
GRANT UPDATE ON TABLE public.school_payments TO authenticated;
GRANT DELETE ON TABLE public.school_payments TO service_role;
GRANT INSERT ON TABLE public.school_payments TO service_role;
GRANT MAINTAIN ON TABLE public.school_payments TO service_role;
GRANT REFERENCES ON TABLE public.school_payments TO service_role;
GRANT SELECT ON TABLE public.school_payments TO service_role;
GRANT TRIGGER ON TABLE public.school_payments TO service_role;
GRANT TRUNCATE ON TABLE public.school_payments TO service_role;
GRANT UPDATE ON TABLE public.school_payments TO service_role;

REVOKE ALL ON TABLE public.school_roles FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_roles TO authenticated;
GRANT INSERT ON TABLE public.school_roles TO authenticated;
GRANT MAINTAIN ON TABLE public.school_roles TO authenticated;
GRANT REFERENCES ON TABLE public.school_roles TO authenticated;
GRANT SELECT ON TABLE public.school_roles TO authenticated;
GRANT TRIGGER ON TABLE public.school_roles TO authenticated;
GRANT TRUNCATE ON TABLE public.school_roles TO authenticated;
GRANT UPDATE ON TABLE public.school_roles TO authenticated;
GRANT DELETE ON TABLE public.school_roles TO service_role;
GRANT INSERT ON TABLE public.school_roles TO service_role;
GRANT MAINTAIN ON TABLE public.school_roles TO service_role;
GRANT REFERENCES ON TABLE public.school_roles TO service_role;
GRANT SELECT ON TABLE public.school_roles TO service_role;
GRANT TRIGGER ON TABLE public.school_roles TO service_role;
GRANT TRUNCATE ON TABLE public.school_roles TO service_role;
GRANT UPDATE ON TABLE public.school_roles TO service_role;

REVOKE ALL ON TABLE public.school_scholarships FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_scholarships TO authenticated;
GRANT INSERT ON TABLE public.school_scholarships TO authenticated;
GRANT MAINTAIN ON TABLE public.school_scholarships TO authenticated;
GRANT REFERENCES ON TABLE public.school_scholarships TO authenticated;
GRANT SELECT ON TABLE public.school_scholarships TO authenticated;
GRANT TRIGGER ON TABLE public.school_scholarships TO authenticated;
GRANT TRUNCATE ON TABLE public.school_scholarships TO authenticated;
GRANT UPDATE ON TABLE public.school_scholarships TO authenticated;
GRANT DELETE ON TABLE public.school_scholarships TO service_role;
GRANT INSERT ON TABLE public.school_scholarships TO service_role;
GRANT MAINTAIN ON TABLE public.school_scholarships TO service_role;
GRANT REFERENCES ON TABLE public.school_scholarships TO service_role;
GRANT SELECT ON TABLE public.school_scholarships TO service_role;
GRANT TRIGGER ON TABLE public.school_scholarships TO service_role;
GRANT TRUNCATE ON TABLE public.school_scholarships TO service_role;
GRANT UPDATE ON TABLE public.school_scholarships TO service_role;

REVOKE ALL ON TABLE public.school_tasks FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.school_tasks TO authenticated;
GRANT INSERT ON TABLE public.school_tasks TO authenticated;
GRANT MAINTAIN ON TABLE public.school_tasks TO authenticated;
GRANT REFERENCES ON TABLE public.school_tasks TO authenticated;
GRANT SELECT ON TABLE public.school_tasks TO authenticated;
GRANT TRIGGER ON TABLE public.school_tasks TO authenticated;
GRANT TRUNCATE ON TABLE public.school_tasks TO authenticated;
GRANT UPDATE ON TABLE public.school_tasks TO authenticated;
GRANT DELETE ON TABLE public.school_tasks TO service_role;
GRANT INSERT ON TABLE public.school_tasks TO service_role;
GRANT MAINTAIN ON TABLE public.school_tasks TO service_role;
GRANT REFERENCES ON TABLE public.school_tasks TO service_role;
GRANT SELECT ON TABLE public.school_tasks TO service_role;
GRANT TRIGGER ON TABLE public.school_tasks TO service_role;
GRANT TRUNCATE ON TABLE public.school_tasks TO service_role;
GRANT UPDATE ON TABLE public.school_tasks TO service_role;

REVOKE ALL ON TABLE public.schools FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.schools TO authenticated;
GRANT REFERENCES ON TABLE public.schools TO authenticated;
GRANT SELECT ON TABLE public.schools TO authenticated;
GRANT TRIGGER ON TABLE public.schools TO authenticated;
GRANT TRUNCATE ON TABLE public.schools TO authenticated;
GRANT DELETE ON TABLE public.schools TO service_role;
GRANT INSERT ON TABLE public.schools TO service_role;
GRANT MAINTAIN ON TABLE public.schools TO service_role;
GRANT REFERENCES ON TABLE public.schools TO service_role;
GRANT SELECT ON TABLE public.schools TO service_role;
GRANT TRIGGER ON TABLE public.schools TO service_role;
GRANT TRUNCATE ON TABLE public.schools TO service_role;
GRANT UPDATE ON TABLE public.schools TO service_role;

REVOKE ALL ON TABLE public.student_canteen_subscriptions FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT INSERT ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT MAINTAIN ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT REFERENCES ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT SELECT ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT TRIGGER ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT TRUNCATE ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT UPDATE ON TABLE public.student_canteen_subscriptions TO authenticated;
GRANT DELETE ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT INSERT ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT MAINTAIN ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT REFERENCES ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT SELECT ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT TRIGGER ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT TRUNCATE ON TABLE public.student_canteen_subscriptions TO service_role;
GRANT UPDATE ON TABLE public.student_canteen_subscriptions TO service_role;

REVOKE ALL ON TABLE public.student_enrollments FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.student_enrollments TO authenticated;
GRANT DELETE ON TABLE public.student_enrollments TO service_role;
GRANT INSERT ON TABLE public.student_enrollments TO service_role;
GRANT MAINTAIN ON TABLE public.student_enrollments TO service_role;
GRANT REFERENCES ON TABLE public.student_enrollments TO service_role;
GRANT SELECT ON TABLE public.student_enrollments TO service_role;
GRANT TRIGGER ON TABLE public.student_enrollments TO service_role;
GRANT TRUNCATE ON TABLE public.student_enrollments TO service_role;
GRANT UPDATE ON TABLE public.student_enrollments TO service_role;

REVOKE ALL ON TABLE public.student_guardians FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.student_guardians TO authenticated;
GRANT INSERT ON TABLE public.student_guardians TO authenticated;
GRANT MAINTAIN ON TABLE public.student_guardians TO authenticated;
GRANT REFERENCES ON TABLE public.student_guardians TO authenticated;
GRANT SELECT ON TABLE public.student_guardians TO authenticated;
GRANT TRIGGER ON TABLE public.student_guardians TO authenticated;
GRANT TRUNCATE ON TABLE public.student_guardians TO authenticated;
GRANT UPDATE ON TABLE public.student_guardians TO authenticated;
GRANT DELETE ON TABLE public.student_guardians TO service_role;
GRANT INSERT ON TABLE public.student_guardians TO service_role;
GRANT MAINTAIN ON TABLE public.student_guardians TO service_role;
GRANT REFERENCES ON TABLE public.student_guardians TO service_role;
GRANT SELECT ON TABLE public.student_guardians TO service_role;
GRANT TRIGGER ON TABLE public.student_guardians TO service_role;
GRANT TRUNCATE ON TABLE public.student_guardians TO service_role;
GRANT UPDATE ON TABLE public.student_guardians TO service_role;

REVOKE ALL ON TABLE public.students FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.students TO authenticated;
GRANT INSERT ON TABLE public.students TO authenticated;
GRANT MAINTAIN ON TABLE public.students TO authenticated;
GRANT REFERENCES ON TABLE public.students TO authenticated;
GRANT SELECT ON TABLE public.students TO authenticated;
GRANT TRIGGER ON TABLE public.students TO authenticated;
GRANT TRUNCATE ON TABLE public.students TO authenticated;
GRANT UPDATE ON TABLE public.students TO authenticated;
GRANT DELETE ON TABLE public.students TO service_role;
GRANT INSERT ON TABLE public.students TO service_role;
GRANT MAINTAIN ON TABLE public.students TO service_role;
GRANT REFERENCES ON TABLE public.students TO service_role;
GRANT SELECT ON TABLE public.students TO service_role;
GRANT TRIGGER ON TABLE public.students TO service_role;
GRANT TRUNCATE ON TABLE public.students TO service_role;
GRANT UPDATE ON TABLE public.students TO service_role;

REVOKE ALL ON TABLE public.subjects FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.subjects TO authenticated;
GRANT REFERENCES ON TABLE public.subjects TO authenticated;
GRANT SELECT ON TABLE public.subjects TO authenticated;
GRANT TRIGGER ON TABLE public.subjects TO authenticated;
GRANT TRUNCATE ON TABLE public.subjects TO authenticated;
GRANT DELETE ON TABLE public.subjects TO service_role;
GRANT INSERT ON TABLE public.subjects TO service_role;
GRANT MAINTAIN ON TABLE public.subjects TO service_role;
GRANT REFERENCES ON TABLE public.subjects TO service_role;
GRANT SELECT ON TABLE public.subjects TO service_role;
GRANT TRIGGER ON TABLE public.subjects TO service_role;
GRANT TRUNCATE ON TABLE public.subjects TO service_role;
GRANT UPDATE ON TABLE public.subjects TO service_role;

REVOKE ALL ON TABLE public.teachers FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.teachers TO authenticated;
GRANT REFERENCES ON TABLE public.teachers TO authenticated;
GRANT SELECT ON TABLE public.teachers TO authenticated;
GRANT TRIGGER ON TABLE public.teachers TO authenticated;
GRANT TRUNCATE ON TABLE public.teachers TO authenticated;
GRANT DELETE ON TABLE public.teachers TO service_role;
GRANT INSERT ON TABLE public.teachers TO service_role;
GRANT MAINTAIN ON TABLE public.teachers TO service_role;
GRANT REFERENCES ON TABLE public.teachers TO service_role;
GRANT SELECT ON TABLE public.teachers TO service_role;
GRANT TRIGGER ON TABLE public.teachers TO service_role;
GRANT TRUNCATE ON TABLE public.teachers TO service_role;
GRANT UPDATE ON TABLE public.teachers TO service_role;

REVOKE ALL ON TABLE public.timetable_slots FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.timetable_slots TO authenticated;
GRANT INSERT ON TABLE public.timetable_slots TO authenticated;
GRANT MAINTAIN ON TABLE public.timetable_slots TO authenticated;
GRANT REFERENCES ON TABLE public.timetable_slots TO authenticated;
GRANT SELECT ON TABLE public.timetable_slots TO authenticated;
GRANT TRIGGER ON TABLE public.timetable_slots TO authenticated;
GRANT TRUNCATE ON TABLE public.timetable_slots TO authenticated;
GRANT UPDATE ON TABLE public.timetable_slots TO authenticated;
GRANT DELETE ON TABLE public.timetable_slots TO service_role;
GRANT INSERT ON TABLE public.timetable_slots TO service_role;
GRANT MAINTAIN ON TABLE public.timetable_slots TO service_role;
GRANT REFERENCES ON TABLE public.timetable_slots TO service_role;
GRANT SELECT ON TABLE public.timetable_slots TO service_role;
GRANT TRIGGER ON TABLE public.timetable_slots TO service_role;
GRANT TRUNCATE ON TABLE public.timetable_slots TO service_role;
GRANT UPDATE ON TABLE public.timetable_slots TO service_role;

REVOKE ALL ON TABLE public.transport_enrollments FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.transport_enrollments TO authenticated;
GRANT INSERT ON TABLE public.transport_enrollments TO authenticated;
GRANT MAINTAIN ON TABLE public.transport_enrollments TO authenticated;
GRANT REFERENCES ON TABLE public.transport_enrollments TO authenticated;
GRANT SELECT ON TABLE public.transport_enrollments TO authenticated;
GRANT TRIGGER ON TABLE public.transport_enrollments TO authenticated;
GRANT TRUNCATE ON TABLE public.transport_enrollments TO authenticated;
GRANT UPDATE ON TABLE public.transport_enrollments TO authenticated;
GRANT DELETE ON TABLE public.transport_enrollments TO service_role;
GRANT INSERT ON TABLE public.transport_enrollments TO service_role;
GRANT MAINTAIN ON TABLE public.transport_enrollments TO service_role;
GRANT REFERENCES ON TABLE public.transport_enrollments TO service_role;
GRANT SELECT ON TABLE public.transport_enrollments TO service_role;
GRANT TRIGGER ON TABLE public.transport_enrollments TO service_role;
GRANT TRUNCATE ON TABLE public.transport_enrollments TO service_role;
GRANT UPDATE ON TABLE public.transport_enrollments TO service_role;

REVOKE ALL ON TABLE public.transport_routes FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.transport_routes TO authenticated;
GRANT INSERT ON TABLE public.transport_routes TO authenticated;
GRANT MAINTAIN ON TABLE public.transport_routes TO authenticated;
GRANT REFERENCES ON TABLE public.transport_routes TO authenticated;
GRANT SELECT ON TABLE public.transport_routes TO authenticated;
GRANT TRIGGER ON TABLE public.transport_routes TO authenticated;
GRANT TRUNCATE ON TABLE public.transport_routes TO authenticated;
GRANT UPDATE ON TABLE public.transport_routes TO authenticated;
GRANT DELETE ON TABLE public.transport_routes TO service_role;
GRANT INSERT ON TABLE public.transport_routes TO service_role;
GRANT MAINTAIN ON TABLE public.transport_routes TO service_role;
GRANT REFERENCES ON TABLE public.transport_routes TO service_role;
GRANT SELECT ON TABLE public.transport_routes TO service_role;
GRANT TRIGGER ON TABLE public.transport_routes TO service_role;
GRANT TRUNCATE ON TABLE public.transport_routes TO service_role;
GRANT UPDATE ON TABLE public.transport_routes TO service_role;

REVOKE ALL ON TABLE public.user_modules FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.user_modules TO authenticated;
GRANT INSERT ON TABLE public.user_modules TO authenticated;
GRANT MAINTAIN ON TABLE public.user_modules TO authenticated;
GRANT REFERENCES ON TABLE public.user_modules TO authenticated;
GRANT SELECT ON TABLE public.user_modules TO authenticated;
GRANT TRIGGER ON TABLE public.user_modules TO authenticated;
GRANT TRUNCATE ON TABLE public.user_modules TO authenticated;
GRANT UPDATE ON TABLE public.user_modules TO authenticated;
GRANT DELETE ON TABLE public.user_modules TO service_role;
GRANT INSERT ON TABLE public.user_modules TO service_role;
GRANT MAINTAIN ON TABLE public.user_modules TO service_role;
GRANT REFERENCES ON TABLE public.user_modules TO service_role;
GRANT SELECT ON TABLE public.user_modules TO service_role;
GRANT TRIGGER ON TABLE public.user_modules TO service_role;
GRANT TRUNCATE ON TABLE public.user_modules TO service_role;
GRANT UPDATE ON TABLE public.user_modules TO service_role;

REVOKE ALL ON TABLE public.user_profiles FROM PUBLIC, anon, authenticated, service_role;
GRANT MAINTAIN ON TABLE public.user_profiles TO authenticated;
GRANT REFERENCES ON TABLE public.user_profiles TO authenticated;
GRANT SELECT ON TABLE public.user_profiles TO authenticated;
GRANT TRIGGER ON TABLE public.user_profiles TO authenticated;
GRANT TRUNCATE ON TABLE public.user_profiles TO authenticated;
GRANT DELETE ON TABLE public.user_profiles TO service_role;
GRANT INSERT ON TABLE public.user_profiles TO service_role;
GRANT MAINTAIN ON TABLE public.user_profiles TO service_role;
GRANT REFERENCES ON TABLE public.user_profiles TO service_role;
GRANT SELECT ON TABLE public.user_profiles TO service_role;
GRANT TRIGGER ON TABLE public.user_profiles TO service_role;
GRANT TRUNCATE ON TABLE public.user_profiles TO service_role;
GRANT UPDATE ON TABLE public.user_profiles TO service_role;

REVOKE ALL ON TABLE public.v1_grade_revisions FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON TABLE public.v1_grade_revisions TO authenticated;
GRANT DELETE ON TABLE public.v1_grade_revisions TO service_role;
GRANT INSERT ON TABLE public.v1_grade_revisions TO service_role;
GRANT MAINTAIN ON TABLE public.v1_grade_revisions TO service_role;
GRANT REFERENCES ON TABLE public.v1_grade_revisions TO service_role;
GRANT SELECT ON TABLE public.v1_grade_revisions TO service_role;
GRANT TRIGGER ON TABLE public.v1_grade_revisions TO service_role;
GRANT TRUNCATE ON TABLE public.v1_grade_revisions TO service_role;
GRANT UPDATE ON TABLE public.v1_grade_revisions TO service_role;

REVOKE ALL ON TABLE public.v1_platform_school_audit FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.v1_platform_school_audit TO service_role;
GRANT INSERT ON TABLE public.v1_platform_school_audit TO service_role;
GRANT MAINTAIN ON TABLE public.v1_platform_school_audit TO service_role;
GRANT REFERENCES ON TABLE public.v1_platform_school_audit TO service_role;
GRANT SELECT ON TABLE public.v1_platform_school_audit TO service_role;
GRANT TRIGGER ON TABLE public.v1_platform_school_audit TO service_role;
GRANT TRUNCATE ON TABLE public.v1_platform_school_audit TO service_role;
GRANT UPDATE ON TABLE public.v1_platform_school_audit TO service_role;

REVOKE ALL ON TABLE public.v2_platform_audit FROM PUBLIC, anon, authenticated, service_role;
GRANT DELETE ON TABLE public.v2_platform_audit TO service_role;
GRANT INSERT ON TABLE public.v2_platform_audit TO service_role;
GRANT MAINTAIN ON TABLE public.v2_platform_audit TO service_role;
GRANT REFERENCES ON TABLE public.v2_platform_audit TO service_role;
GRANT SELECT ON TABLE public.v2_platform_audit TO service_role;
GRANT TRIGGER ON TABLE public.v2_platform_audit TO service_role;
GRANT TRUNCATE ON TABLE public.v2_platform_audit TO service_role;
GRANT UPDATE ON TABLE public.v2_platform_audit TO service_role;


-- Bucket configuration only, no stored files. Review policies before restore.
INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('logos','logos','t',NULL,NULL::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('madrassaos-branding','madrassaos-branding','t','2097152','{image/png,image/jpeg,image/webp}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('massar-imports','massar-imports','f','10485760','{text/csv,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('school-assets','school-assets','t',NULL,NULL::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('school-documents','school-documents','f','20971520','{application/pdf,image/png,image/jpeg,image/webp,application/vnd.openxmlformats-officedocument.wordprocessingml.document}'::text[]) ON CONFLICT (id) DO UPDATE SET name=excluded.name,public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;

CREATE POLICY "Auth Update school-assets" ON storage.objects AS PERMISSIVE FOR UPDATE TO authenticated USING ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY "Auth Upload school-assets" ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY "Public Read school-assets" ON storage.objects AS PERMISSIVE FOR SELECT TO PUBLIC USING ((bucket_id = ANY (ARRAY['school-assets'::text, 'logos'::text])));

CREATE POLICY v3_branding_upload ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'madrassaos-branding'::text) AND (name ~ '^[a-f0-9-]{36}/[a-f0-9-]{36}[.](png|jpg|jpeg|webp)$'::text) AND v3_branding_can_manage(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_legacy_assets_insert_guard ON storage.objects AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_legacy_assets_update_guard ON storage.objects AS RESTRICTIVE FOR UPDATE TO authenticated USING (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid))) WITH CHECK (((bucket_id <> ALL (ARRAY['school-assets'::text, 'logos'::text])) OR is_platform_admin() OR is_school_owner(((storage.foldername(name))[1])::uuid)));

CREATE POLICY v3_massar_imports_access ON storage.objects AS PERMISSIVE FOR ALL TO authenticated USING (((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text])))) WITH CHECK (((bucket_id = 'massar-imports'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text]))));

CREATE POLICY v3_school_docs_read ON storage.objects AS PERMISSIVE FOR SELECT TO authenticated USING (((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_membership(((storage.foldername(name))[1])::uuid))));

CREATE POLICY v3_school_docs_write ON storage.objects AS PERMISSIVE FOR INSERT TO authenticated WITH CHECK (((bucket_id = 'school-documents'::text) AND (is_platform_admin() OR has_school_role(((storage.foldername(name))[1])::uuid, ARRAY['owner'::text, 'director'::text, 'pedagogic_director'::text, 'school_admin'::text, 'staff'::text, 'teacher'::text]))));
