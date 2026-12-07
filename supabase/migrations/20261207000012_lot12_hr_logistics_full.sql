-- =============================================================================
-- LOT-12 : Ressources humaines et logistique
-- Contrats, paie, qualifications, recrutement, inventaire, mouvements,
-- maintenance, achats, activités, infirmerie, installations.
-- Projet DEV officiel : jnqxiggbzpbrbuydvlwf
-- Migration additive, rétrocompatible.
-- =============================================================================

-- 1. Contrats du personnel
CREATE TABLE IF NOT EXISTS public.hr_contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.hr_employees(id) ON DELETE CASCADE,
  contract_type TEXT NOT NULL CHECK (contract_type IN ('CDI', 'CDD', 'Vacataire', 'Stage')),
  starts_on DATE NOT NULL,
  ends_on DATE,
  salary_cents INTEGER NOT NULL CHECK (salary_cents >= 0),
  currency TEXT NOT NULL DEFAULT 'MAD',
  signed_on DATE,
  document_path TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'terminated', 'expired')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (employee_id, starts_on)
);

CREATE INDEX IF NOT EXISTS idx_hr_contracts_school ON public.hr_contracts(school_id);
CREATE INDEX IF NOT EXISTS idx_hr_contracts_employee ON public.hr_contracts(employee_id);

-- 2. Paie (éléments et exports, pas de calcul légal inventé)
CREATE TABLE IF NOT EXISTS public.hr_payroll (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.hr_employees(id) ON DELETE CASCADE,
  period_month INTEGER NOT NULL CHECK (period_month BETWEEN 1 AND 12),
  period_year INTEGER NOT NULL CHECK (period_year >= 2000),
  base_salary_cents INTEGER NOT NULL CHECK (base_salary_cents >= 0),
  allowances_cents INTEGER NOT NULL DEFAULT 0 CHECK (allowances_cents >= 0),
  deductions_cents INTEGER NOT NULL DEFAULT 0 CHECK (deductions_cents >= 0),
  net_salary_cents INTEGER NOT NULL CHECK (net_salary_cents >= 0),
  paid_on DATE,
  payment_method TEXT,
  reference TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'validated', 'paid', 'cancelled')),
  validated_by UUID REFERENCES public.profiles(id),
  validated_at TIMESTAMPTZ,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (employee_id, period_month, period_year)
);

CREATE INDEX IF NOT EXISTS idx_hr_payroll_school ON public.hr_payroll(school_id);
CREATE INDEX IF NOT EXISTS idx_hr_payroll_employee ON public.hr_payroll(employee_id);
CREATE INDEX IF NOT EXISTS idx_hr_payroll_period ON public.hr_payroll(period_month, period_year);

-- 3. Qualifications du personnel
CREATE TABLE IF NOT EXISTS public.hr_qualifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  employee_id UUID NOT NULL REFERENCES public.hr_employees(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  obtained_on DATE,
  expiry_date DATE,
  document_path TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hr_qualifications_school ON public.hr_qualifications(school_id);
CREATE INDEX IF NOT EXISTS idx_hr_qualifications_employee ON public.hr_qualifications(employee_id);

-- 4. Recrutement
CREATE TABLE IF NOT EXISTS public.hr_recruitment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  position_title TEXT NOT NULL,
  contract_type TEXT NOT NULL CHECK (contract_type IN ('CDI', 'CDD', 'Vacataire', 'Stage')),
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'closed', 'filled', 'cancelled')),
  starts_on DATE,
  ends_on DATE,
  description TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_hr_recruitment_school ON public.hr_recruitment(school_id);

-- 5. Inventaire logistique
CREATE TABLE IF NOT EXISTS public.logistics_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  item_code TEXT NOT NULL,
  label TEXT NOT NULL,
  category TEXT NOT NULL,
  unit TEXT NOT NULL DEFAULT 'pièce',
  quantity_on_hand INTEGER NOT NULL DEFAULT 0 CHECK (quantity_on_hand >= 0),
  min_alert_threshold INTEGER NOT NULL DEFAULT 0 CHECK (min_alert_threshold >= 0),
  unit_price_cents INTEGER NOT NULL DEFAULT 0 CHECK (unit_price_cents >= 0),
  location TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (school_id, item_code)
);

CREATE INDEX IF NOT EXISTS idx_logistics_inventory_school ON public.logistics_inventory(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_inventory_category ON public.logistics_inventory(category);

-- 6. Mouvements de stock
CREATE TABLE IF NOT EXISTS public.logistics_movements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  inventory_id UUID NOT NULL REFERENCES public.logistics_inventory(id) ON DELETE CASCADE,
  movement_type TEXT NOT NULL CHECK (movement_type IN ('in', 'out', 'adjustment', 'transfer')),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  reference TEXT,
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_movements_school ON public.logistics_movements(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_movements_inventory ON public.logistics_movements(inventory_id);

-- 7. Maintenance
CREATE TABLE IF NOT EXISTS public.logistics_maintenance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  asset_name TEXT NOT NULL,
  asset_category TEXT NOT NULL,
  maintenance_type TEXT NOT NULL CHECK (maintenance_type IN ('preventive', 'corrective', 'inspection')),
  scheduled_on DATE,
  completed_on DATE,
  provider TEXT,
  cost_cents INTEGER NOT NULL DEFAULT 0 CHECK (cost_cents >= 0),
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_maintenance_school ON public.logistics_maintenance(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_maintenance_status ON public.logistics_maintenance(status);

-- 8. Achats
CREATE TABLE IF NOT EXISTS public.logistics_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  supplier TEXT NOT NULL,
  item_label TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  ordered_on DATE NOT NULL,
  received_on DATE,
  status TEXT NOT NULL DEFAULT 'ordered' CHECK (status IN ('ordered', 'received', 'cancelled')),
  invoice_path TEXT,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_purchases_school ON public.logistics_purchases(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_purchases_status ON public.logistics_purchases(status);

-- 9. Activités et garderie
CREATE TABLE IF NOT EXISTS public.logistics_activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  capacity INTEGER NOT NULL CHECK (capacity > 0),
  enrolled_count INTEGER NOT NULL DEFAULT 0 CHECK (enrolled_count >= 0),
  supervisor_id UUID REFERENCES public.profiles(id),
  status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'active', 'completed', 'cancelled')),
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_activities_school ON public.logistics_activities(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_activities_status ON public.logistics_activities(status);

-- 10. Installations / infrastructures
CREATE TABLE IF NOT EXISTS public.logistics_facilities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  capacity INTEGER,
  condition_status TEXT NOT NULL DEFAULT 'good' CHECK (condition_status IN ('excellent', 'good', 'fair', 'poor', 'out_of_service')),
  location TEXT,
  responsible_id UUID REFERENCES public.profiles(id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_facilities_school ON public.logistics_facilities(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_facilities_type ON public.logistics_facilities(type);

-- 11. Infirmerie / santé
CREATE TABLE IF NOT EXISTS public.logistics_infirmary (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  school_id UUID NOT NULL REFERENCES public.schools(id) ON DELETE CASCADE,
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
  employee_id UUID REFERENCES public.hr_employees(id) ON DELETE CASCADE,
  visit_date DATE NOT NULL,
  reason TEXT NOT NULL,
  treatment TEXT,
  nurse_id UUID REFERENCES public.profiles(id),
  status TEXT NOT NULL DEFAULT 'resolved' CHECK (status IN ('resolved', 'referred', 'pending')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_logistics_infirmary_school ON public.logistics_infirmary(school_id);
CREATE INDEX IF NOT EXISTS idx_logistics_infirmary_date ON public.logistics_infirmary(visit_date);

-- 12. RLS sur toutes les nouvelles tables
ALTER TABLE public.hr_contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hr_payroll ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hr_qualifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hr_recruitment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_maintenance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_purchases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.logistics_infirmary ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_contracts' AND policyname = 'School members can read hr_contracts') THEN
    CREATE POLICY "School members can read hr_contracts" ON public.hr_contracts
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_contracts' AND policyname = 'School staff can manage hr_contracts') THEN
    CREATE POLICY "School staff can manage hr_contracts" ON public.hr_contracts
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_payroll' AND policyname = 'School members can read hr_payroll') THEN
    CREATE POLICY "School members can read hr_payroll" ON public.hr_payroll
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_payroll' AND policyname = 'School staff can manage hr_payroll') THEN
    CREATE POLICY "School staff can manage hr_payroll" ON public.hr_payroll
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'finance', 'hr']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'finance', 'hr']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_qualifications' AND policyname = 'School members can read hr_qualifications') THEN
    CREATE POLICY "School members can read hr_qualifications" ON public.hr_qualifications
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_qualifications' AND policyname = 'School staff can manage hr_qualifications') THEN
    CREATE POLICY "School staff can manage hr_qualifications" ON public.hr_qualifications
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_recruitment' AND policyname = 'School members can read hr_recruitment') THEN
    CREATE POLICY "School members can read hr_recruitment" ON public.hr_recruitment
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'hr_recruitment' AND policyname = 'School staff can manage hr_recruitment') THEN
    CREATE POLICY "School staff can manage hr_recruitment" ON public.hr_recruitment
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'hr']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_inventory' AND policyname = 'School members can read logistics_inventory') THEN
    CREATE POLICY "School members can read logistics_inventory" ON public.logistics_inventory
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_inventory' AND policyname = 'School staff can manage logistics_inventory') THEN
    CREATE POLICY "School staff can manage logistics_inventory" ON public.logistics_inventory
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_movements' AND policyname = 'School members can read logistics_movements') THEN
    CREATE POLICY "School members can read logistics_movements" ON public.logistics_movements
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_movements' AND policyname = 'School staff can manage logistics_movements') THEN
    CREATE POLICY "School staff can manage logistics_movements" ON public.logistics_movements
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_maintenance' AND policyname = 'School members can read logistics_maintenance') THEN
    CREATE POLICY "School members can read logistics_maintenance" ON public.logistics_maintenance
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_maintenance' AND policyname = 'School staff can manage logistics_maintenance') THEN
    CREATE POLICY "School staff can manage logistics_maintenance" ON public.logistics_maintenance
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_purchases' AND policyname = 'School members can read logistics_purchases') THEN
    CREATE POLICY "School members can read logistics_purchases" ON public.logistics_purchases
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_purchases' AND policyname = 'School staff can manage logistics_purchases') THEN
    CREATE POLICY "School staff can manage logistics_purchases" ON public.logistics_purchases
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'finance', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'finance', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_activities' AND policyname = 'School members can read logistics_activities') THEN
    CREATE POLICY "School members can read logistics_activities" ON public.logistics_activities
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_activities' AND policyname = 'School staff can manage logistics_activities') THEN
    CREATE POLICY "School staff can manage logistics_activities" ON public.logistics_activities
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_facilities' AND policyname = 'School members can read logistics_facilities') THEN
    CREATE POLICY "School members can read logistics_facilities" ON public.logistics_facilities
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_facilities' AND policyname = 'School staff can manage logistics_facilities') THEN
    CREATE POLICY "School staff can manage logistics_facilities" ON public.logistics_facilities
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_infirmary' AND policyname = 'School members can read logistics_infirmary') THEN
    CREATE POLICY "School members can read logistics_infirmary" ON public.logistics_infirmary
      FOR SELECT TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_membership(school_id));
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'logistics_infirmary' AND policyname = 'School staff can manage logistics_infirmary') THEN
    CREATE POLICY "School staff can manage logistics_infirmary" ON public.logistics_infirmary
      FOR ALL TO authenticated
      USING (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']))
      WITH CHECK (public.is_platform_admin() OR public.is_strict_school_owner(school_id) OR public.has_school_role(school_id, ARRAY['director', 'pedagogic_director', 'school_admin', 'secretary', 'staff']));
  END IF;
END $$;