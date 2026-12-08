-- ============================================================================
-- 00_missing_tables_stub.sql — STUB DE BASELINE (PAS UNE MIGRATION)
-- ============================================================================
-- Ce fichier n'appartient PAS à l'historique des migrations. Il est appliqué
-- en préambule du `supabase db reset --local` par le job CI
-- `phase-1-validation.yml` (step `Apply baseline stub`) AVANT le replay des
-- migrations, puis ignoré ensuite.
--
-- Pourquoi : les migrations "extracted verbatim" (v1, pilier pédagogie)
-- référencent public.schools, public.profiles, public.classes, public.subjects
-- et public.students sans jamais les créer — ces tables existaient uniquement
-- dans le baseline du projet Supabase d'origine (cf. docs/LOT-A-BASELINE-
-- DEPENDENCY-MAP.md). Le replay échoue donc dès 20260831132818 (ALTER TABLE
-- classes).
--
-- Contenu volontairement MINIMAL : structure requise par les premières
-- migrations (clés primaires + colonnes référencées immédiatement :
-- school_id pour les index initiaux, matricule pour l'UPDATE de v3_02).
-- Aucune donnée, aucune RLS, aucune politique. Ne pas enrichir ici.
-- ============================================================================

create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key, -- aligné sur auth.users.id par les migrations ultérieures
  created_at timestamptz not null default now()
);

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id),
  matricule text,
  created_at timestamptz not null default now()
);
