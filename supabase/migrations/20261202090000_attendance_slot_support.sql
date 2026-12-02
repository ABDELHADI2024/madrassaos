-- =============================================================================
-- SMS PRO — Support des présences / retards par créneau horaire
-- Migration additive, rétrocompatible (attendance_date reste supporté)
-- À examiner par le CTO avant application sur DEV
-- Ne pas appliquer sur SOURCE sans décision explicite
-- =============================================================================

-- 1. Colonne optionnelle de lien vers le créneau
ALTER TABLE public.attendance_records
  ADD COLUMN IF NOT EXISTS timetable_slot_id uuid REFERENCES public.timetable_slots(id) ON DELETE SET NULL;

COMMENT ON COLUMN public.attendance_records.timetable_slot_id IS
  'Créneau horaire concerné (optionnel). Si NULL, l’enregistrement reste journalier.';

-- 2. Index pour les appels par créneau
CREATE INDEX IF NOT EXISTS idx_attendance_records_slot
  ON public.attendance_records (school_id, timetable_slot_id)
  WHERE timetable_slot_id IS NOT NULL;

-- 3. Contrainte d’unicité élargie (élève + date + créneau)
-- On conserve l’unicité journalière existante pour les lignes sans créneau.
-- Pour les lignes avec créneau : un seul statut par élève / créneau.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'attendance_records_student_slot_unique'
  ) THEN
    ALTER TABLE public.attendance_records
      ADD CONSTRAINT attendance_records_student_slot_unique
      UNIQUE NULLS NOT DISTINCT (student_id, attendance_date, timetable_slot_id);
  END IF;
EXCEPTION
  WHEN duplicate_object THEN NULL;
  WHEN others THEN
    RAISE NOTICE 'Contrainte slot non appliquée automatiquement : %', SQLERRM;
END $$;

-- 4. Justification liée au créneau (via attendance_id déjà présent)
-- Aucune modification de schéma supplémentaire nécessaire si attendance_id pointe déjà vers attendance_records.

-- 5. Helper de lecture (SECURITY INVOKER)
CREATE OR REPLACE FUNCTION public.v4_attendance_for_slot(
  p_school_id uuid,
  p_slot_id uuid
)
RETURNS SETOF public.attendance_records
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT *
  FROM public.attendance_records
  WHERE school_id = p_school_id
    AND timetable_slot_id = p_slot_id;
$$;

COMMENT ON FUNCTION public.v4_attendance_for_slot IS
  'Lecture des présences d’un créneau donné (appelé par l’UI enseignant).';
