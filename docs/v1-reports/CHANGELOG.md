# Changelog — SMS-PRO-V1

## [1.0.0] — 2026-11-29

### Ajouté
- **Monorepo pnpm & Git** : séparation claire `apps/web`, `apps/mobile`, `packages/types`, `packages/domain`, `packages/i18n`, `packages/ui`, `supabase/`.
- **Schéma PostgreSQL & RLS Supabase (`supabase/migrations/0001` à `0009`)** :
  - 54 tables métier multi-tenant isolées par `school_id`, montants en centimes entiers, séparation stricte `saas_*` vs `school_*`.
  - Politiques RLS sur toutes les tables exposées + helpers `is_platform_admin()`, `is_aal2_verified()`, `has_school_membership()`, `is_school_owner()`, `is_parent_of_student()`.
  - Buckets Storage `school-branding`, `school-documents`, `massar-imports` cloisonnés par `school_id`.
- **Moteur métier pur (`@sms-pro/domain`)** :
  - Gouvernance & RBAC : contrôle des dépendances M01–M14, délégations bornées anti-escalade, séparation des tâches à 3 acteurs (`FIN-PAY-05`), renommage stable des fonctions (`C01`).
  - Pédagogie (`C05` & `C06`) : arrondi au quart de point `/20`, distinction `0` réel vs `absent`/`exempt`/`not_entered`, formatifs exclus, classement compétition `1224`, préparation rentrée `N+1` isolée.
  - Finance : centimes entiers, idempotence, anti-sur-encaissement, garde-fou Essai à zéro (`C04`).
  - Massar / Excel (`C06-2B/2C`) : neutralisation de formules `=+-@`, export minimisé strict 7 colonnes, aperçu import Strict/Partiel.
- **Application Web Next.js 15 (`@sms-pro/web`)** : Design System Tailwind/shadcn, branding dynamique par établissement, FR / AR (RTL) / EN, 14 routes applicatives couvrant Plateforme, Groupe, Direction, Gouvernance, Pédagogie, Admissions, Paiement, Massar, Logistique, Catalogue 244, Branding et Portails.
- **Application Mobile Expo (`@sms-pro/mobile`)** : application unique multi-établissements Android/iOS avec `expo-secure-store`, changement de contexte école et FR/AR RTL/EN.
