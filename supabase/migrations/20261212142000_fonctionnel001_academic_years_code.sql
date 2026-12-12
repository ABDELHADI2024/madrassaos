-- SMS-FONCTIONNEL-001 (2026-12-12) : dérive de schéma vérifiée en navigateur.
-- La page Années scolaires et les actions workspace sélectionnent/insèrent
-- academic_years.code et year_control_enabled, absents de la base DEV
-- (aucune migration locale ne les ajoute) → erreur serveur sur la page et
-- échec d'insertion. Alignement additif sans suppression :
--   academic_years.code (backfill = name/label existants)
--   academic_years.year_control_enabled (défaut false)
-- Idempotent (IF NOT EXISTS / WHERE null), applicable à toute école.

ALTER TABLE public.academic_years
  ADD COLUMN IF NOT EXISTS code text,
  ADD COLUMN IF NOT EXISTS year_control_enabled boolean NOT NULL DEFAULT false;

UPDATE public.academic_years
   SET code = COALESCE(NULLIF(code, ''), NULLIF(label, ''), NULLIF(name, ''), 'ANNEE-' || left(id::text, 8))
 WHERE code IS NULL OR code = '';
