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
