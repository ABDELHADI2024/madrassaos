-- ========================================
-- SMS PRO V2 — Migration 002 : Super Admin & Cycle de vie école
-- Décisions métier figées : S1=C, S3=B, S6=B
-- Environnement : Supabase DEV uniquement
-- ========================================

-- 1. Mise à jour de la contrainte schools.status
-- On élargit les valeurs acceptées pour y inclure 'grace'
DO $$
BEGIN
  -- Vérifie si la contrainte existe avant de la modifier
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'schools_status_check') THEN
    ALTER TABLE schools DROP CONSTRAINT schools_status_check;
  END IF;
END$$;

-- Recréation de la contrainte avec les 4 états : active, grace, suspended, archived
ALTER TABLE schools ADD CONSTRAINT schools_status_check
  CHECK (status IN ('active', 'grace', 'suspended', 'archived'));

-- 2. Ajout des colonnes grace_until et suspension_reason à schools
ALTER TABLE schools ADD COLUMN IF NOT EXISTS grace_until TIMESTAMPTZ;
ALTER TABLE schools ADD COLUMN IF NOT EXISTS suspension_reason TEXT;

-- 3. Création de la table support_sessions
CREATE TABLE support_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  super_admin_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  school_id UUID REFERENCES schools(id) ON DELETE CASCADE,
  ticket_ref TEXT NOT NULL,
  reason TEXT NOT NULL,
  read_only BOOLEAN NOT NULL DEFAULT true,
  masked_modules JSONB NOT NULL DEFAULT '["LOG-HLT","HR-PAYR"]',
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ
);

ALTER TABLE support_sessions ENABLE ROW LEVEL SECURITY;

-- 4. Fonction helper is_super_admin() — SECURITY DEFINER
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOSECURITY DEFINER
LANGUAGE plpgsql
STABLE
SET search_path = public
AS $$
DECLARE
  result BOOLEAN;
BEGIN
  SELECT INTO result EXISTS (
    SELECT 1 FROM platform_memberships
    WHERE user_id = auth.uid()
      AND role_code = 'super_admin'
      AND status = 'active'
  );
  RETURN result;
END$$;

-- 5. Politiques RLS — accès complet aux tables clés réservé au super_admin

-- Organizations : lecture/écriture par super_admin uniquement
CREATE POLICY "orga_full_super_admin" ON organizations
  FOR ALL TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- Schools : lecture/écriture par super_admin uniquement
CREATE POLICY "school_full_super_admin" ON schools
  FOR ALL TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- Platform memberships : lecture/écriture par super_admin uniquement
CREATE POLICY "platform_memb_full_super_admin" ON platform_memberships
  FOR ALL TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- Audit logs : lecture/écriture par super_admin uniquement
CREATE POLICY "audit_full_super_admin" ON audit_logs
  FOR ALL TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- Support sessions : accès complet par super_admin uniquement
CREATE POLICY "support_sessions_full_super_admin" ON support_sessions
  FOR ALL TO authenticated
  USING (public.is_super_admin())
  WITH CHECK (public.is_super_admin());

-- 6. Politique de lecture pour les owners d'école sur support_sessions
-- L'owner de l'école peut lire les sessions visant son school_id (transparence)
CREATE POLICY "support_sessions_owner_read" ON support_sessions
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM school_memberships
      WHERE school_id = support_sessions.school_id
        AND user_id = auth.uid()
        AND role_code = 'owner'
        AND status = 'active'
    )
  );

-- 7. Fonctions RPC sécurisées — toutes vérifient public.is_super_admin() et insèrent dans audit_logs

-- a) sa_set_school_status : changement d'état d'une école avec traçabilité
CREATE OR REPLACE FUNCTION public.sa_set_school_status(
  p_school_id UUID,
  p_status TEXT,
  p_reason TEXT,
  p_grace_days INT DEFAULT 14
)
RETURNS VOID
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
AS $$
DECLARE
  v_grace_until TIMESTAMPTZ;
  v_actor_id UUID;
BEGIN
  -- Vérification que l'utilisateur est super_admin
  IF NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Accès non autorisé : uniquement le super_admin peut modifier le statut d\'école.';
  END IF;

  -- Calcul de la date de fin de grace si passage en statut 'grace'
  IF p_status = 'grace' THEN
    v_grace_until := now() + (p_grace_days || ' days')::interval;
  ELSE
    v_grace_until := NULL;
  END IF;

  -- Mise à jour de l'école
  UPDATE schools SET
    status = p_status,
    suspension_reason = p_reason,
    grace_until = v_grace_until
  WHERE id = p_school_id;

  -- Insertion dans audit_logs
  INSERT INTO audit_logs (actor_id, scope, target_type, target_id, action, reason, metadata)
  VALUES (
    auth.uid(),
    'school',
    'school',
    p_school_id,
    'set_status',
    p_reason,
    jsonb_build_object('new_status', p_status, 'grace_days', p_grace_days)
  );
END$$;

-- b) sa_toggle_school_module : activer/désactiver un module pour une école (S1=C)
CREATE OR REPLACE FUNCTION public.sa_toggle_school_module(
  p_school_id UUID,
  p_module_code TEXT,
  p_enabled BOOLEAN
)
RETURNS VOID
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
AS $$
DECLARE
  v_actor_id UUID;
BEGIN
  -- Vérification que l'utilisateur est super_admin
  IF NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Accès non autorisé : uniquement le super_admin peut gérer les modules d\'école.';
  END IF;

  -- Mise à jour des modules actives sur l'école (JSONB)
  -- On conserve les modules existants et on ajoute/modifie le togglé
  UPDATE schools SET
    active_modules = CASE
      WHEN active_modules IS NULL THEN '["' || p_module_code || '"]'::JSONB
      WHEN NOT p_enabled THEN
        (SELECT JSONB_AGG(value) FROM JSONB_EACH(active_modules) WHERE value != p_module_code)
      ELSE
        (SELECT JSONB_AGG(DISTINCT value) FROM JSONB_EACH(active_modules) WHERE value != p_module_code || ', ' || p_module_code)
    END
  WHERE id = p_school_id;

  -- Insertion dans audit_logs
  INSERT INTO audit_logs (actor_id, scope, target_type, target_id, action, reason, metadata)
  VALUES (
    auth.uid(),
    'school',
    'school',
    p_school_id,
    'toggle_module',
    CASE WHEN p_enabled THEN 'enabled ' || p_module_code ELSE 'disabled ' || p_module_code END,
    jsonb_build_object('module', p_module_code, 'enabled', p_enabled)
  );
END$$;

-- c) sa_start_support_session : ouverture session support 30 min max tracée (S6=B)
CREATE OR REPLACE FUNCTION public.sa_start_support_session(
  p_school_id UUID,
  p_ticket_ref TEXT,
  p_reason TEXT,
  p_duration_minutes INT DEFAULT 30
)
RETURNS VOID
LANGUAGE plpgsql
STABLE
SECURITY INVOKER
AS $$
DECLARE
  v_expires_at TIMESTAMPTZ;
  v_actor_id UUID;
BEGIN
  -- Vérification que l'utilisateur est super_admin
  IF NOT public.is_super_admin() THEN
    RAISE EXCEPTION 'Accès non autorisé : uniquement le super_admin peut ouvrir une session support.';
  END IF;

  -- Limite stricte : 30 minutes maximum
  IF p_duration_minutes > 30 THEN
    p_duration_minutes := 30;
  END IF;

  v_expires_at := now() + (p_duration_minutes || ' minutes')::interval;

  -- Insertion dans support_sessions
  INSERT INTO support_sessions (super_admin_id, school_id, ticket_ref, reason, read_only, started_at, expires_at)
  VALUES (
    auth.uid(),
    p_school_id,
    p_ticket_ref,
    p_reason,
    true,
    now(),
    v_expires_at
  );

  -- Insertion dans audit_logs
  INSERT INTO audit_logs (actor_id, scope, target_type, target_id, action, reason, metadata)
  VALUES (
    auth.uid(),
    'school',
    'support_session',
    p_sessions.id,
    'start_support_session',
    p_reason,
    jsonb_build_object('ticket_ref', p_ticket_ref, 'duration_minutes', p_duration_minutes, 'expires_at', v_expires_at)
  );
END$$;