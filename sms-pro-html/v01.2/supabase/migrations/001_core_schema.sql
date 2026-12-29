-- ========================================
-- SMS PRO V2 — Socle core migration 001
-- Objectif : Schéma réutilisable par les 27 rôles
-- Environnement : Supabase DEV uniquement
-- ========================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. ORGANIZATIONS (établissements/groupes scolaires)
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active', 'suspended', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

-- Policies organizations
CREATE POLICY "orga_read_authenticated" ON organizations
  FOR SELECT TO authenticated USING (true);

-- 3. SCHOOLS (établissements membres d'une organization)
CREATE TABLE schools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  city TEXT,
  status TEXT NOT NULL CHECK (status IN ('active', 'suspended', 'archived')),
  plan_code TEXT,
  active_modules JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE schools ENABLE ROW LEVEL SECURITY;

-- Policies schools
CREATE POLICY "school_read_authenticated" ON schools
  FOR SELECT TO authenticated USING (true);

-- 4. PROFILES (depuis auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policies profiles
CREATE POLICY "profile_read_own" ON profiles
  FOR SELECT USING (id = auth.uid());
-- Interdiction d'écrire via anon/profil inséré par l'API externe

-- 5. ROLES (catalogue canonical des 27 rôles)
CREATE TABLE roles (
  code TEXT PRIMARY KEY,
  scope TEXT NOT NULL CHECK (scope IN ('platform', 'group', 'school')),
  label TEXT NOT NULL
);

ALTER TABLE roles ENABLE ROW LEVEL SECURITY;

-- Policies roles (lecture publique pour utilisateurs authentifiés)
CREATE POLICY "roles_read_authenticated" ON roles
  FOR SELECT TO authenticated USING (true);

-- Insertion des 27 rôles canoniques
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'super_admin') THEN
    INSERT INTO roles (code, scope, label) VALUES ('super_admin', 'platform', 'Super Admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_owner') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_owner', 'group', 'Groupe Owner');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_director') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_director', 'group', 'Groupe Director');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_pedagogy') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_pedagogy', 'group', 'Groupe Pédagogie');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_finance') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_finance', 'group', 'Groupe Finance');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_administration') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_administration', 'group', 'Groupe Administration');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_auditor') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_auditor', 'group', 'Groupe Auditeur');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'group_secretary') THEN
    INSERT INTO roles (code, scope, label) VALUES ('group_secretary', 'group', 'Groupe Secrétaire');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'owner') THEN
    INSERT INTO roles (code, scope, label) VALUES ('owner', 'school', 'Propriétaire');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'director') THEN
    INSERT INTO roles (code, scope, label) VALUES ('director', 'school', 'Directeur');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'pedagogic_director') THEN
    INSERT INTO roles (code, scope, label) VALUES ('pedagogic_director', 'school', 'Directeur Pédagogique');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'finance') THEN
    INSERT INTO roles (code, scope, label) VALUES ('finance', 'school', 'Finance');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'school_admin') THEN
    INSERT INTO roles (code, scope, label) VALUES ('school_admin', 'school', 'Admin Scolaire');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'secretary') THEN
    INSERT INTO roles (code, scope, label) VALUES ('secretary', 'school', 'Secrétaire');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'admissions') THEN
    INSERT INTO roles (code, scope, label) VALUES ('admissions', 'school', 'Admissions');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'hr') THEN
    INSERT INTO roles (code, scope, label) VALUES ('hr', 'school', 'RH');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'communication') THEN
    INSERT INTO roles (code, scope, label) VALUES ('communication', 'school', 'Communication');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'surveillant_general') THEN
    INSERT INTO roles (code, scope, label) VALUES ('surveillant_general', 'school', 'Surveillant Général');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'surveillant') THEN
    INSERT INTO roles (code, scope, label) VALUES ('surveillant', 'school', 'Surveillant');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'teacher') THEN
    INSERT INTO roles (code, scope, label) VALUES ('teacher', 'school', 'Enseignant');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'staff') THEN
    INSERT INTO roles (code, scope, label) VALUES ('staff', 'school', 'Staff');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'transport_manager') THEN
    INSERT INTO roles (code, scope, label) VALUES ('transport_manager', 'school', 'Gestionnaire de Transport');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'canteen_manager') THEN
    INSERT INTO roles (code, scope, label) VALUES ('canteen_manager', 'school', 'Gestionnaire de Cantine');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'librarian') THEN
    INSERT INTO roles (code, scope, label) VALUES ('librarian', 'school', 'Bibliothécaire');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'nurse') THEN
    INSERT INTO roles (code, scope, label) VALUES ('nurse', 'school', 'Infirmier');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'parent') THEN
    INSERT INTO roles (code, scope, label) VALUES ('parent', 'school', 'Parent');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM roles WHERE code = 'student') THEN
    INSERT INTO roles (code, scope, label) VALUES ('student', 'school', 'Élève');
  END IF;
END$$;

-- 6. PLATFORM MEMBERSHIPS (appartenance plateforme - super_admin)
CREATE TABLE platform_memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role_code TEXT REFERENCES roles(code),
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE platform_memberships ENABLE ROW LEVEL SECURITY;

-- Policies platform_memberships
CREATE POLICY "platform_memb_read_authenticated" ON platform_memberships
  FOR SELECT TO authenticated USING (true);
-- Écriture protégée : uniquement par le super_admin via actions/securitaires

-- 7. GROUP MEMBERSHIPS (appartenance groupe)
CREATE TABLE group_memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role_code TEXT REFERENCES roles(code),
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE group_memberships ENABLE ROW LEVEL SECURITY;

-- Policies group_memberships
CREATE POLICY "group_memb_read_authenticated" ON group_memberships
  FOR SELECT TO authenticated USING (true);

-- 8. SCHOOL MEMBERSHIPS (appartenance école)
CREATE TABLE school_memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  role_code TEXT REFERENCES roles(code),
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE school_memberships ENABLE ROW LEVEL SECURITY;

-- Policies school_memberships
CREATE POLICY "school_memb_read_authenticated" ON school_memberships
  FOR SELECT TO authenticated USING (true);

-- 9. AUDIT LOGS (traçabilité complète)
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  scope TEXT NOT NULL CHECK (scope IN ('platform', 'group', 'school')),
  target_type TEXT,
  target_id TEXT,
  action TEXT NOT NULL,
  reason TEXT,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Policies audit_logs
CREATE POLICY "audit_read_authenticated" ON audit_logs
  FOR SELECT TO authenticated USING (true);

-- 10. VUEWS UTILES (optionnelles)
-- Rôle par utilisateur par organisation
CREATE OR REPLACE VIEW user_role_view AS
SELECT
  p.id AS user_id,
  p.full_name AS user_full_name,
  p.email AS user_email,
  r.code AS role_code,
  r.scope AS role_scope,
  r.label AS role_label,
  org.id AS organization_id,
  org.name AS organization_name
FROM profiles p
JOIN platform_memberships pm ON pm.user_id = p.id
JOIN roles r ON r.code = pm.role_code
JOIN organizations org ON org.id = TRUE  -- placeholder, à compléter selon contexte
WHERE p.id = auth.uid();  -- security: filtered at query level

-- Rôle par utilisateur par école
CREATE OR REPLACE VIEW user_school_role_view AS
SELECT
  p.id AS user_id,
  p.full_name AS user_full_name,
  p.email AS user_email,
  r.code AS role_code,
  r.scope AS role_scope,
  r.label AS role_label,
  s.id AS school_id,
  s.name AS school_name
FROM profiles p
JOIN school_memberships sm ON sm.user_id = p.id
JOIN roles r ON r.code = sm.role_code
JOIN schools s ON s.id = sm.school_id
WHERE p.id = auth.uid();

-- 11. COMMENTAIRES DE SÉCURITÉ
-- RAPPEL : Toutes les tables ci-dessus possèdent ENABLE ROW LEVEL SECURITY
-- Les politiques anon sont par défaut bloquées (Supabase par défaut)
-- Seules les policies 'authenticated' ci-dessus sont actives
-- Aucun service_role_key ne doit apparaître dans les fichiers client HTML