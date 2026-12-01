-- ============================================================================
-- SCRIPTS SQL POUR REVUE CTO — PHASE C : NOUVEAUX MODULES FONCTIONNELS
-- ============================================================================
-- Généré automatiquement à partir des implémentations frontend
-- À exécuter sur l'instance DEV isolée après validation CTO
-- ============================================================================

-- ------------------------------------------------------------
-- 1. GOUVERNANCE — ORGANIGRAMME & POSTES (GOV-ORG)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS governance_positions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    holder_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE INDEX idx_gov_positions_school ON governance_positions(school_id);
CREATE INDEX idx_gov_positions_active ON governance_positions(school_id, is_active);

-- RLS
ALTER TABLE governance_positions ENABLE ROW LEVEL SECURITY;

CREATE POLICY gov_positions_select ON governance_positions
    FOR SELECT USING (
        school_id = current_setting('app.current_school_id')::UUID
        AND has_permission('governance.org.read')
    );

CREATE POLICY gov_positions_insert ON governance_positions
    FOR INSERT WITH CHECK (
        school_id = current_setting('app.current_school_id')::UUID
        AND has_permission('governance.org.write')
    );

CREATE POLICY gov_positions_update ON governance_positions
    FOR UPDATE USING (
        school_id = current_setting('app.current_school_id')::UUID
        AND has_permission('governance.org.write')
    );

-- ------------------------------------------------------------
-- 2. GOUVERNANCE — CUMUL DE FONCTIONS (GOV-ORG-02)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS governance_position_holders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES hr_employees(id) ON DELETE CASCADE,
    position_id UUID NOT NULL REFERENCES governance_positions(id) ON DELETE CASCADE,
    fte_ratio NUMERIC(3,2) DEFAULT 1.00 CHECK (fte_ratio > 0 AND fte_ratio <= 1),
    start_date DATE NOT NULL,
    end_date DATE,
    is_primary BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (employee_id, position_id, start_date)
);

CREATE INDEX idx_gov_holders_employee ON governance_position_holders(employee_id);
CREATE INDEX idx_gov_holders_position ON governance_position_holders(position_id);

-- RLS
ALTER TABLE governance_position_holders ENABLE ROW LEVEL SECURITY;

CREATE POLICY gov_holders_all ON governance_position_holders
    USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 3. GOUVERNANCE — AFFECTATIONS & RATTACHEMENTS (GOV-ORG-03)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS governance_reporting_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    subordinate_position_id UUID NOT NULL REFERENCES governance_positions(id) ON DELETE CASCADE,
    superior_position_id UUID NOT NULL REFERENCES governance_positions(id) ON DELETE CASCADE,
    reporting_type VARCHAR(50) DEFAULT 'hierarchical' CHECK (reporting_type IN ('hierarchical', 'functional', 'matrix')),
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    end_date DATE,
    created_at TIMESTAMPTZ DEFAULT now(),
    CHECK (subordinate_position_id != superior_position_id),
    UNIQUE (school_id, subordinate_position_id, superior_position_id, reporting_type)
);

-- RLS
ALTER TABLE governance_reporting_lines ENABLE ROW LEVEL SECURITY;

CREATE POLICY gov_reporting_all ON governance_reporting_lines
    USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 4. GOUVERNANCE — HISTORIQUE ORGANISATIONNEL / AUDIT (GOV-ORG-04)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS governance_audit_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID NOT NULL,
    actor_id UUID REFERENCES auth.users(id),
    actor_role VARCHAR(100),
    details JSONB,
    ip_address INET,
    status VARCHAR(20) DEFAULT 'success' CHECK (status IN ('success', 'failed', 'pending')),
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_gov_audit_school ON governance_audit_log(school_id);
CREATE INDEX idx_gov_audit_entity ON governance_audit_log(entity_type, entity_id);
CREATE INDEX idx_gov_audit_actor ON governance_audit_log(actor_id);
CREATE INDEX idx_gov_audit_created ON governance_audit_log(created_at DESC);

-- RLS
ALTER TABLE governance_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY gov_audit_select ON governance_audit_log
    FOR SELECT USING (
        school_id = current_setting('app.current_school_id')::UUID
        AND has_permission('governance.audit.read')
    );

CREATE POLICY gov_audit_insert ON governance_audit_log
    FOR INSERT WITH CHECK (true); -- System inserts

-- ------------------------------------------------------------
-- 5. GOUVERNANCE — VALIDATIONS / APPROBATIONS (GOV-APR)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS governance_approval_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    request_type VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    requester_id UUID NOT NULL REFERENCES auth.users(id),
    requester_role VARCHAR(100),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    due_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS governance_approval_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL REFERENCES governance_approval_requests(id) ON DELETE CASCADE,
    step_order INTEGER NOT NULL,
    step_type VARCHAR(20) CHECK (step_type IN ('approver', 'reviewer', 'notifier')),
    required_role VARCHAR(100),
    specific_user_id UUID REFERENCES auth.users(id),
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'skipped')),
    comment TEXT,
    acted_at TIMESTAMPTZ,
    acted_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (request_id, step_order)
);

-- RLS
ALTER TABLE governance_approval_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE governance_approval_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY gov_approvals_all ON governance_approval_requests
    USING (school_id = current_setting('app.current_school_id')::UUID);

CREATE POLICY gov_approval_steps_all ON governance_approval_steps
    USING (request_id IN (SELECT id FROM governance_approval_requests WHERE school_id = current_setting('app.current_school_id')::UUID));

-- ------------------------------------------------------------
-- 6. LOGISTIQUE — SITES & BÂTIMENTS (GOV-EST-02, LOG-FAC)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS logistics_sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('main', 'annex', 'sports', 'admin')),
    address TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS logistics_buildings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    site_id UUID NOT NULL REFERENCES logistics_sites(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) NOT NULL,
    floors INTEGER DEFAULT 1,
    rooms_count INTEGER DEFAULT 0,
    area_sqm NUMERIC(10,2),
    year_built INTEGER,
    condition VARCHAR(20) CHECK (condition IN ('excellent', 'good', 'fair', 'poor')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS logistics_rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    building_id UUID NOT NULL REFERENCES logistics_buildings(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(50) NOT NULL,
    type VARCHAR(50) CHECK (type IN ('classroom', 'lab', 'office', 'meeting', 'storage', 'sports', 'other')),
    capacity INTEGER DEFAULT 0,
    equipment TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, building_id, code)
);

-- RLS pour sites, bâtiments, salles
ALTER TABLE logistics_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE logistics_buildings ENABLE ROW LEVEL SECURITY;
ALTER TABLE logistics_rooms ENABLE ROW LEVEL SECURITY;

CREATE POLICY log_sites_all ON logistics_sites USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_buildings_all ON logistics_buildings USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_rooms_all ON logistics_rooms USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 7. LOGISTIQUE — INVENTAIRE & ÉQUIPEMENTS (LOG-AST)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS logistics_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    building_id UUID REFERENCES logistics_buildings(id) ON DELETE SET NULL,
    room_id UUID REFERENCES logistics_rooms(id) ON DELETE SET NULL,
    condition VARCHAR(20) CHECK (condition IN ('excellent', 'good', 'fair', 'poor')),
    assigned_to VARCHAR(255),
    purchase_date DATE,
    purchase_value NUMERIC(12,2),
    serial_number VARCHAR(100),
    warranty_expiry DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS logistics_maintenance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES logistics_assets(id) ON DELETE CASCADE,
    type VARCHAR(20) CHECK (type IN ('preventive', 'corrective', 'inspection')),
    description TEXT NOT NULL,
    scheduled_date DATE NOT NULL,
    completed_date DATE,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
    cost NUMERIC(12,2) DEFAULT 0,
    provider VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE logistics_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE logistics_maintenance ENABLE ROW LEVEL SECURITY;

CREATE POLICY log_assets_all ON logistics_assets USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_maintenance_all ON logistics_maintenance USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 8. PÉDAGOGIE — PROGRAMMES & PROGRESSIONS (PED-CUR-03/04)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS academics_subjects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    coefficient INTEGER DEFAULT 1,
    hours_per_week INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS academics_progressions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES academics_subjects(id) ON DELETE CASCADE,
    level VARCHAR(50) NOT NULL,
    term VARCHAR(20) NOT NULL,
    objectives TEXT[],
    completed_objectives INTEGER DEFAULT 0,
    total_objectives INTEGER DEFAULT 0,
    status VARCHAR(20) DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'completed')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, subject_id, level, term)
);

CREATE TABLE IF NOT EXISTS academics_learning_objectives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(100) NOT NULL,
    subject_id UUID NOT NULL REFERENCES academics_subjects(id) ON DELETE CASCADE,
    level VARCHAR(50) NOT NULL,
    domain VARCHAR(255),
    description TEXT NOT NULL,
    bloom_level VARCHAR(20) CHECK (bloom_level IN ('remember', 'understand', 'apply', 'analyze', 'evaluate', 'create')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

-- RLS
ALTER TABLE academics_subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE academics_progressions ENABLE ROW LEVEL SECURITY;
ALTER TABLE academics_learning_objectives ENABLE ROW LEVEL SECURITY;

CREATE POLICY acad_subjects_all ON academics_subjects USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY acad_progressions_all ON academics_progressions USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY acad_objectives_all ON academics_learning_objectives USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 9. PÉDAGOGIE — EXAMENS (PED-EXM)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS academics_exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('midterm', 'final', 'mock', 'standardized')),
    level VARCHAR(50) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    exam_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    duration_minutes INTEGER NOT NULL,
    rooms UUID[],
    status VARCHAR(20) DEFAULT 'planned' CHECK (status IN ('planned', 'ongoing', 'completed', 'cancelled')),
    supervising_staff UUID[],
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS academics_exam_summons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    exam_id UUID NOT NULL REFERENCES academics_exams(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    room_id UUID REFERENCES logistics_rooms(id) ON DELETE SET NULL,
    seat_number VARCHAR(20),
    sent_date TIMESTAMPTZ DEFAULT now(),
    status VARCHAR(20) DEFAULT 'sent' CHECK (status IN ('sent', 'delivered', 'failed')),
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS academics_exam_seating (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    exam_id UUID NOT NULL REFERENCES academics_exams(id) ON DELETE CASCADE,
    room_id UUID NOT NULL REFERENCES logistics_rooms(id) ON DELETE CASCADE,
    capacity INTEGER NOT NULL,
    assigned_count INTEGER DEFAULT 0,
    layout_type VARCHAR(50),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE academics_exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE academics_exam_summons ENABLE ROW LEVEL SECURITY;
ALTER TABLE academics_exam_seating ENABLE ROW LEVEL SECURITY;

CREATE POLICY acad_exams_all ON academics_exams USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY acad_summons_all ON academics_exam_summons USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY acad_seating_all ON academics_exam_seating USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 10. FINANCE — COMPTABILITÉ (FIN-ACC)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS finance_chart_of_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('asset', 'liability', 'equity', 'revenue', 'expense')),
    parent_code VARCHAR(50),
    balance NUMERIC(15,2) DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS finance_journal_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    entry_date DATE NOT NULL,
    reference VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    debit_account_code VARCHAR(50) NOT NULL REFERENCES finance_chart_of_accounts(code),
    credit_account_code VARCHAR(50) NOT NULL REFERENCES finance_chart_of_accounts(code),
    amount NUMERIC(15,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'posted', 'reversed')),
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    posted_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS finance_fiscal_years (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'closed', 'locked')),
    is_current BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, name)
);

-- RLS
ALTER TABLE finance_chart_of_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_fiscal_years ENABLE ROW LEVEL SECURITY;

CREATE POLICY fin_accounts_all ON finance_chart_of_accounts USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY fin_journals_all ON finance_journal_entries USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY fin_years_all ON finance_fiscal_years USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 11. FINANCE — BUDGETS & ACHATS (FIN-BUD)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS finance_budgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(100) NOT NULL,
    fiscal_year_id UUID REFERENCES finance_fiscal_years(id) ON DELETE SET NULL,
    category VARCHAR(100),
    allocated_amount NUMERIC(15,2) DEFAULT 0,
    committed_amount NUMERIC(15,2) DEFAULT 0,
    spent_amount NUMERIC(15,2) DEFAULT 0,
    remaining_amount NUMERIC(15,2) GENERATED ALWAYS AS (allocated_amount - spent_amount) STORED,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'closed', 'overrun')),
    manager_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS finance_purchase_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    reference VARCHAR(50) NOT NULL,
    requester_id UUID NOT NULL REFERENCES auth.users(id),
    department VARCHAR(100),
    items JSONB NOT NULL,
    total_amount NUMERIC(15,2) NOT NULL,
    budget_id UUID REFERENCES finance_budgets(id) ON DELETE SET NULL,
    urgency VARCHAR(20) DEFAULT 'normal' CHECK (urgency IN ('low', 'normal', 'high', 'urgent')),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected', 'ordered')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, reference)
);

CREATE TABLE IF NOT EXISTS finance_suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) NOT NULL,
    category VARCHAR(100),
    contact_name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    payment_terms VARCHAR(100),
    rating NUMERIC(2,1) CHECK (rating >= 0 AND rating <= 5),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS finance_purchase_orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    reference VARCHAR(50) NOT NULL,
    supplier_id UUID NOT NULL REFERENCES finance_suppliers(id) ON DELETE CASCADE,
    request_id UUID REFERENCES finance_purchase_requests(id) ON DELETE SET NULL,
    items JSONB NOT NULL,
    total_amount NUMERIC(15,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'confirmed', 'partial', 'received', 'cancelled')),
    expected_date DATE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, reference)
);

-- RLS
ALTER TABLE finance_budgets ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_purchase_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE finance_purchase_orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY fin_budgets_all ON finance_budgets USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY fin_requests_all ON finance_purchase_requests USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY fin_suppliers_all ON finance_suppliers USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY fin_orders_all ON finance_purchase_orders USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 12. RH — QUALIFICATIONS (HR-EMP-03)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS hr_qualifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) CHECK (category IN ('diploma', 'certification', 'license', 'training', 'competency')),
    level VARCHAR(100),
    issuing_body VARCHAR(255),
    validity_months INTEGER,
    required_for_roles TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS hr_employee_qualifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES hr_employees(id) ON DELETE CASCADE,
    qualification_id UUID NOT NULL REFERENCES hr_qualifications(id) ON DELETE CASCADE,
    obtained_date DATE NOT NULL,
    expiry_date DATE,
    status VARCHAR(20) DEFAULT 'valid' CHECK (status IN ('valid', 'expiring', 'expired', 'pending_verification')),
    document_url TEXT,
    verified_by UUID REFERENCES auth.users(id),
    verified_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (employee_id, qualification_id)
);

-- RLS
ALTER TABLE hr_qualifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE hr_employee_qualifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY hr_qual_all ON hr_qualifications USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY hr_emp_qual_all ON hr_employee_qualifications USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 13. RH — HISTORIQUE CARRIÈRE (HR-EMP-04)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS hr_career_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES hr_employees(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE,
    position VARCHAR(255) NOT NULL,
    department VARCHAR(255),
    establishment VARCHAR(255),
    contract_type VARCHAR(20) CHECK (contract_type IN ('CDI', 'CDD', 'Vacataire', 'Stage', 'Fonctionnaire')),
    grade VARCHAR(100),
    echelon INTEGER,
    salary_index INTEGER,
    reason TEXT,
    is_current BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE hr_career_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY hr_career_all ON hr_career_history USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 14. RH — PAIE (HR-PAYR)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS hr_payroll_elements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    code VARCHAR(50) NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) CHECK (category IN ('base', 'allowance', 'deduction', 'social', 'tax')),
    type VARCHAR(20) CHECK (type IN ('fixed', 'variable', 'percentage')),
    base_code VARCHAR(50),
    rate NUMERIC(10,4),
    amount NUMERIC(15,2),
    is_active BOOLEAN DEFAULT true,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, code)
);

CREATE TABLE IF NOT EXISTS hr_payslips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES hr_employees(id) ON DELETE CASCADE,
    period VARCHAR(7) NOT NULL, -- YYYY-MM
    base_salary NUMERIC(15,2) NOT NULL,
    gross_salary NUMERIC(15,2) NOT NULL,
    net_salary NUMERIC(15,2) NOT NULL,
    total_allowances NUMERIC(15,2) DEFAULT 0,
    total_deductions NUMERIC(15,2) DEFAULT 0,
    details JSONB,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'validated', 'paid', 'cancelled')),
    generated_at TIMESTAMPTZ DEFAULT now(),
    validated_at TIMESTAMPTZ,
    paid_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, employee_id, period)
);

CREATE TABLE IF NOT EXISTS hr_payroll_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    period VARCHAR(7) NOT NULL,
    status VARCHAR(20) DEFAULT 'preparation' CHECK (status IN ('preparation', 'calculation', 'validation', 'payment', 'closed')),
    total_employees INTEGER DEFAULT 0,
    total_gross NUMERIC(15,2) DEFAULT 0,
    total_net NUMERIC(15,2) DEFAULT 0,
    generated_at TIMESTAMPTZ DEFAULT now(),
    validated_by UUID REFERENCES auth.users(id),
    validated_at TIMESTAMPTZ,
    paid_at TIMESTAMPTZ,
    UNIQUE (school_id, period)
);

-- RLS
ALTER TABLE hr_payroll_elements ENABLE ROW LEVEL SECURITY;
ALTER TABLE hr_payslips ENABLE ROW LEVEL SECURITY;
ALTER TABLE hr_payroll_runs ENABLE ROW LEVEL SECURITY.

CREATE POLICY hr_pay_elements_all ON hr_payroll_elements USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY hr_payslips_all ON hr_payslips USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY hr_pay_runs_all ON hr_payroll_runs USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 15. RH — RECRUTEMENT (HR-HRD-01)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS hr_job_postings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    reference VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    department VARCHAR(100),
    contract_type VARCHAR(20) CHECK (contract_type IN ('CDI', 'CDD', 'Vacataire', 'Fonctionnaire', 'Stage')),
    grade VARCHAR(100),
    location VARCHAR(255),
    description TEXT,
    requirements TEXT[],
    salary_range VARCHAR(100),
    published_date DATE,
    closing_date DATE,
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'closed', 'filled', 'cancelled')),
    applications_count INTEGER DEFAULT 0,
    hiring_manager_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, reference)
);

CREATE TABLE IF NOT EXISTS hr_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    job_id UUID NOT NULL REFERENCES hr_job_postings(id) ON DELETE CASCADE,
    candidate_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    cv_url TEXT,
    cover_letter TEXT,
    applied_date TIMESTAMPTZ DEFAULT now(),
    status VARCHAR(20) DEFAULT 'received' CHECK (status IN ('received', 'screening', 'interview', 'assessment', 'offer', 'hired', 'rejected', 'withdrawn')),
    current_stage VARCHAR(100),
    next_action TEXT,
    next_action_date DATE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS hr_interviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    application_id UUID NOT NULL REFERENCES hr_applications(id) ON DELETE CASCADE,
    type VARCHAR(20) CHECK (type IN ('phone', 'video', 'in_person', 'panel', 'technical')),
    scheduled_date TIMESTAMPTZ NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    interviewers UUID[],
    location VARCHAR(255),
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'rescheduled')),
    feedback TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE hr_job_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE hr_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE hr_interviews ENABLE ROW LEVEL SECURITY.

CREATE POLICY hr_jobs_all ON hr_job_postings USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY hr_apps_all ON hr_applications USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY hr_interviews_all ON hr_interviews USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 16. LOGISTIQUE — INFIRMERIE (LOG-HLT)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS logistics_emergency_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    contact1_name VARCHAR(255) NOT NULL,
    contact1_phone VARCHAR(50) NOT NULL,
    contact1_relation VARCHAR(100),
    contact2_name VARCHAR(255),
    contact2_phone VARCHAR(50),
    contact2_relation VARCHAR(100),
    medical_alerts TEXT[],
    allergies TEXT[],
    chronic_conditions TEXT[],
    blood_type VARCHAR(10),
    insurance_info TEXT,
    last_updated TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, student_id)
);

CREATE TABLE IF NOT EXISTS logistics_infirmary_visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    visit_date DATE NOT NULL DEFAULT CURRENT_DATE,
    visit_time TIME NOT NULL DEFAULT CURRENT_TIME,
    reason VARCHAR(255) NOT NULL,
    symptoms TEXT[],
    treatment TEXT,
    medication_given VARCHAR(255),
    dosage VARCHAR(100),
    outcome VARCHAR(50) CHECK (outcome IN ('returned_to_class', 'sent_home', 'hospital_referred', 'parent_contacted', 'observation')),
    nurse_id UUID REFERENCES auth.users(id),
    follow_up_required BOOLEAN DEFAULT false,
    follow_up_date DATE,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS logistics_health_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    condition VARCHAR(255) NOT NULL,
    plan_type VARCHAR(20) CHECK (plan_type IN ('PAI', 'PAP', 'PPS', 'IEP', 'autre')),
    description TEXT,
    accommodations TEXT[],
    emergency_protocol TEXT,
    medications JSONB,
    valid_from DATE NOT NULL,
    valid_to DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'draft', 'review_needed')),
    doctor_name VARCHAR(255),
    doctor_contact VARCHAR(255),
    parent_signed BOOLEAN DEFAULT false,
    school_signed BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (school_id, student_id, plan_type)
);

CREATE TABLE IF NOT EXISTS logistics_medication_stock (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(20) CHECK (category IN ('analgesic', 'antiseptic', 'bandage', 'chronic', 'emergency', 'other')),
    current_stock INTEGER DEFAULT 0,
    min_stock INTEGER DEFAULT 0,
    max_stock INTEGER DEFAULT 0,
    unit VARCHAR(50),
    expiry_date DATE,
    batch_number VARCHAR(100),
    location VARCHAR(100),
    is_controlled BOOLEAN DEFAULT false,
    prescription_required BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE logistics_emergency_contacts ENABLE ROW LEVEL SECURITY.
ALTER TABLE logistics_infirmary_visits ENABLE ROW LEVEL SECURITY.
ALTER TABLE logistics_health_plans ENABLE ROW LEVEL SECURITY.
ALTER TABLE logistics_medication_stock ENABLE ROW LEVEL SECURITY.

CREATE POLICY log_emergency_all ON logistics_emergency_contacts USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_visits_all ON logistics_infirmary_visits USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_health_plans_all ON logistics_health_plans USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY log_med_stock_all ON logistics_medication_stock USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 17. GOUVERNANCE — SÉCURITÉ & ALERTES (SEC-AUD)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS security_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    severity VARCHAR(20) CHECK (severity IN ('critical', 'high', 'medium', 'low', 'info')),
    category VARCHAR(20) CHECK (category IN ('auth', 'access', 'data', 'system', 'network', 'compliance')),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    source_ip INET,
    user_id UUID REFERENCES auth.users(id),
    user_name VARCHAR(255),
    resource VARCHAR(255),
    action VARCHAR(100),
    status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'false_positive', 'acknowledged')),
    assigned_to UUID REFERENCES auth.users(id),
    resolved_at TIMESTAMPTZ,
    resolved_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE security_alerts ENABLE ROW LEVEL SECURITY.

CREATE POLICY sec_alerts_all ON security_alerts USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 18. GOUVERNANCE — CONFIDENTIALITÉ & RGPD (SEC-PRV)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS privacy_data_classifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    level VARCHAR(20) CHECK (level IN ('public', 'internal', 'confidential', 'restricted')),
    description TEXT,
    examples TEXT[],
    handling_requirements TEXT[],
    retention_ref VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS privacy_consents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    subject_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    subject_role VARCHAR(50),
    purpose TEXT NOT NULL,
    legal_basis VARCHAR(50) CHECK (legal_basis IN ('consent', 'contract', 'legal_obligation', 'vital_interests', 'public_task', 'legitimate_interests')),
    data_categories TEXT[],
    given_at TIMESTAMPTZ DEFAULT now(),
    given_by VARCHAR(20) CHECK (given_by IN ('self', 'parent', 'legal_representative')),
    withdrawal_date TIMESTAMPTZ,
    withdrawal_method TEXT,
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'withdrawn', 'expired')),
    version VARCHAR(20),
    UNIQUE (school_id, subject_id, purpose, legal_basis)
);

CREATE TABLE IF NOT EXISTS privacy_retention_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    record_type VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    trigger_event TEXT NOT NULL,
    retention_period TEXT NOT NULL,
    retention_months INTEGER,
    disposal_action VARCHAR(20) CHECK (disposal_action IN ('delete', 'anonymize', 'archive', 'review')),
    legal_basis TEXT,
    last_execution TIMESTAMPTZ,
    next_execution TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'overdue', 'skipped')),
    responsible_role VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS privacy_deletion_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    execution_date TIMESTAMPTZ NOT NULL DEFAULT now(),
    record_type VARCHAR(255) NOT NULL,
    records_affected INTEGER NOT NULL,
    trigger_event TEXT NOT NULL,
    disposal_method VARCHAR(20) CHECK (disposal_method IN ('secure_delete', 'anonymization', 'archival')),
    executed_by UUID REFERENCES auth.users(id),
    authorized_by UUID REFERENCES auth.users(id),
    verification_hash VARCHAR(255),
    status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('completed', 'failed', 'partial')),
    notes TEXT
);

CREATE TABLE IF NOT EXISTS privacy_data_subject_rights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    right_type VARCHAR(20) CHECK (right_type IN ('access', 'rectification', 'erasure', 'portability', 'restriction', 'objection', 'automated_decision')),
    description TEXT NOT NULL,
    legal_basis TEXT NOT NULL,
    applicable_to TEXT[],
    exceptions TEXT[],
    response_timeframe VARCHAR(100),
    is_implemented BOOLEAN DEFAULT false,
    implementation_notes TEXT,
    UNIQUE (school_id, right_type)
);

-- RLS
ALTER TABLE privacy_data_classifications ENABLE ROW LEVEL SECURITY.
ALTER TABLE privacy_consents ENABLE ROW LEVEL SECURITY.
ALTER TABLE privacy_retention_schedules ENABLE ROW LEVEL SECURITY.
ALTER TABLE privacy_deletion_logs ENABLE ROW LEVEL SECURITY.
ALTER TABLE privacy_data_subject_rights ENABLE ROW LEVEL SECURITY.

CREATE POLICY priv_class_all ON privacy_data_classifications USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY priv_consents_all ON privacy_consents USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY priv_retention_all ON privacy_retention_schedules USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY priv_deletion_all ON privacy_deletion_logs USING (school_id = current_setting('app.current_school_id')::UUID);
CREATE POLICY priv_rights_all ON privacy_data_subject_rights USING (school_id = current_setting('app.current_school_id')::UUID);

-- ------------------------------------------------------------
-- 19. GROUPE — POLITIQUES COMMUNES & AUTONOMIE (GOV-GRP)
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS group_policies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(100) NOT NULL,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    version VARCHAR(20),
    status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'deprecated')),
    applicable_schools UUID[],
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (code)
);

CREATE TABLE IF NOT EXISTS group_policy_overrides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    policy_id UUID NOT NULL REFERENCES group_policies(id) ON DELETE CASCADE,
    school_id UUID NOT NULL REFERENCES schools(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'inherited' CHECK (status IN ('inherited', 'overridden', 'exempted')),
    custom_content TEXT,
    effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE (policy_id, school_id)
);

-- RLS
ALTER TABLE group_policies ENABLE ROW LEVEL SECURITY.
ALTER TABLE group_policy_overrides ENABLE ROW LEVEL SECURITY.

CREATE POLICY grp_policies_all ON group_policies USING (true); -- Visible à tous (niveau groupe)
CREATE POLICY grp_overrides_all ON group_policy_overrides USING (true);

-- ------------------------------------------------------------
-- INDEX & PERFORMANCE
-- ------------------------------------------------------------

-- Index pour requêtes fréquentes
CREATE INDEX IF NOT EXISTS idx_hr_career_employee_current ON hr_career_history(employee_id, is_current);
CREATE INDEX IF NOT EXISTS idx_hr_payslips_period ON hr_payslips(period);
CREATE INDEX IF NOT EXISTS idx_hr_applications_job ON hr_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_log_visits_student_date ON logistics_infirmary_visits(student_id, visit_date DESC);
CREATE INDEX IF NOT EXISTS idx_sec_alerts_status ON security_alerts(status, severity);
CREATE INDEX IF NOT EXISTS idx_priv_retention_next ON privacy_retention_schedules(next_execution, status);
CREATE INDEX IF NOT EXISTS idx_fin_budgets_fy ON finance_budgets(fiscal_year_id);

-- ------------------------------------------------------------
-- FONCTIONS UTILITAIRES
-- ------------------------------------------------------------

-- Fonction pour calculer le taux d'exécution budgétaire
CREATE OR REPLACE FUNCTION finance_budget_execution_rate(p_budget_id UUID)
RETURNS NUMERIC AS $$
DECLARE
    v_rate NUMERIC;
BEGIN
    SELECT CASE WHEN allocated_amount > 0 THEN (spent_amount / allocated_amount) * 100 ELSE 0 END
    INTO v_rate
    FROM finance_budgets
    WHERE id = p_budget_id;
    RETURN COALESCE(v_rate, 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour vérifier les qualifications expirantes
CREATE OR REPLACE FUNCTION hr_get_expiring_qualifications(p_school_id UUID, p_months INTEGER DEFAULT 3)
RETURNS TABLE (
    employee_id UUID,
    employee_name VARCHAR,
    qualification_name VARCHAR,
    expiry_date DATE,
    days_remaining INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        he.employee_id,
        e.full_name AS employee_name,
        q.name AS qualification_name,
        he.expiry_date,
        (he.expiry_date - CURRENT_DATE) AS days_remaining
    FROM hr_employee_qualifications he
    JOIN hr_qualifications q ON q.id = he.qualification_id
    JOIN hr_employees e ON e.id = he.employee_id
    WHERE he.school_id = p_school_id
      AND he.status IN ('valid', 'expiring')
      AND he.expiry_date IS NOT NULL
      AND he.expiry_date <= CURRENT_DATE + (p_months || ' months')::INTERVAL
    ORDER BY he.expiry_date;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Fonction pour générer le hash de vérification des suppressions
CREATE OR REPLACE FUNCTION privacy_generate_deletion_hash(p_record_type TEXT, p_count INTEGER, p_date TIMESTAMPTZ)
RETURNS TEXT AS $$
BEGIN
    RETURN 'sha256:' || encode(digest(p_record_type || p_count::TEXT || p_date::TEXT, 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ------------------------------------------------------------
-- VUES UTILES
-- ------------------------------------------------------------

-- Vue : Budget avec taux d'exécution
CREATE OR REPLACE VIEW finance_budgets_with_rate AS
SELECT
    b.*,
    finance_budget_execution_rate(b.id) AS execution_rate
FROM finance_budgets b;

-- Vue : Qualifications expirantes (30 jours)
CREATE OR REPLACE VIEW hr_expiring_qualifications AS
SELECT
    he.*,
    q.name AS qualification_name,
    e.full_name AS employee_name,
    (he.expiry_date - CURRENT_DATE) AS days_remaining
FROM hr_employee_qualifications he
JOIN hr_qualifications q ON q.id = he.qualification_id
JOIN hr_employees e ON e.id = he.employee_id
WHERE he.status IN ('valid', 'expiring')
  AND he.expiry_date IS NOT NULL
  AND he.expiry_date <= CURRENT_DATE + INTERVAL '30 days';

-- Vue : Alertes sécurité non résolues
CREATE OR REPLACE VIEW security_open_alerts AS
SELECT *
FROM security_alerts
WHERE status IN ('open', 'investigating')
ORDER BY
    CASE severity
        WHEN 'critical' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
        ELSE 5
    END,
    created_at DESC;

-- Vue : Prochaines exécutions rétention
CREATE OR REPLACE VIEW privacy_upcoming_retention AS
SELECT *
FROM privacy_retention_schedules
WHERE status IN ('scheduled', 'overdue')
ORDER BY next_execution;

-- ------------------------------------------------------------
-- FIN DES SCRIPTS
-- ============================================================================