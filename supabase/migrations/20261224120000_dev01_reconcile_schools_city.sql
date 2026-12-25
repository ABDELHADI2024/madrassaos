-- DEV01 (réconciliation DEV00) — schools.city
-- Constat DEV00 (01-Comparaison.csv) : apps/web/src/app/platform/schools/page.tsx
-- sélectionne schools.city, mais aucune migration locale de supabase/migrations
-- ne crée cette colonne (elle n'existe que dans le snapshot live-baseline).
-- Réconciliation statique DEV01 : 58/69 couples présents dans les migrations ;
-- schools.city est le seul couple absent à la fois des migrations et du stub
-- baseline 00_missing_tables_stub.sql (les autres colonnes de base de schools/
-- profiles y sont définies). Ajout additif et idempotent : sans effet sur le
-- snapshot restauré (colonne déjà présente), nécessaire au rejeu complet
-- stub + migrations. Aucune donnée, aucune politique modifiée.

ALTER TABLE public.schools
  ADD COLUMN IF NOT EXISTS city TEXT;

COMMENT ON COLUMN public.schools.city IS
  'Ville de l''établissement (plateforme) — sélectionnée par /platform/schools ; ajoutée en DEV01 (réconciliation DEV00).';
