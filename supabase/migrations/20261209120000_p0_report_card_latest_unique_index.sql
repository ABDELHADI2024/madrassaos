-- P0 (PED, bulletins): guarantee a single latest report-card snapshot
-- per (school, academic year, student, term) under concurrent generation.
-- Replay-safe: IF NOT EXISTS.
CREATE UNIQUE INDEX IF NOT EXISTS uq_report_card_snapshots_is_latest
  ON public.report_card_snapshots (school_id, academic_year_id, student_id, term)
  WHERE is_latest;
