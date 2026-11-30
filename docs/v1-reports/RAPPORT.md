# RAPPORT TECHNIQUE ET FONCTIONNEL — SMS-PRO-V1 (MadrassaOS)

Date : **29 novembre 2026**
Statut : **Code source monorepo construit, typé, testé unitairement et compilé (Next.js build OK). Prototype original intact.**

---

## 1. Synthèse de la transformation

Le prototype local `SMS-Antigravity-V3.2.0-WORK` (HTML/CSS/JS + `localStorage`) a été transformé en une architecture SaaS professionnelle multi-établissements **SMS-PRO-V1** :
- **Monorepo `pnpm` + Git** (`apps/web`, `apps/mobile`, `packages/types`, `packages/domain`, `packages/i18n`, `packages/ui`, `supabase/`).
- **Web** : Next.js 15 (App Router) + TypeScript + Tailwind CSS + Design System shadcn/ui + `@supabase/ssr` + `xlsx`.
- **Mobile** : React Native + Expo SDK 52 + `expo-secure-store` (application unique Android & iOS multi-établissements avec branding dynamique).
- **Base de données & Sécurité** : 9 migrations PostgreSQL Supabase + RLS activée sur 100 % des 54 tables exposées + Storage cloisonné par `school_id`.
- **Langues** : Français, Arabe (**RTL** natif) et Anglais.

## 2. État honnête par domaine (Fonctionnel / Partiel / Non branché)

| Domaine | État dans SMS-PRO-V1 | Détail |
|---|---|---|
| Catalogue 9 pôles / 56 modules / 244 sous-modules | **Fonctionnel & vérifié** | Encodé dans `packages/types/src/catalog.ts`, explorateur interactif `/school/catalog`, vérifié par test unitaire. |
| Moteur métier (`@sms-pro/domain`) | **Fonctionnel & vérifié** | Règles `C01`, `C04`, `C05`, `C06`, `FIN-PAY-05`, `M01`–`M14`, `X1`–`X8` implémentées et couvertes par 11 tests Vitest. |
| Schéma PostgreSQL & RLS (`supabase/migrations/`) | **Écrit, non appliqué à distance** | 9 fichiers SQL complets prêts pour `supabase db push` sur DEV. |
| IHM Web Next.js (14 routes) | **Compilé & interactif** | Design System SaaS responsive, branding dynamique (`/school/settings/branding`), export XLSX réel (`/school/massar`), calculateurs live (`/school/academics`, `/school/finance`, `/school/governance`, `/platform`). Les vues de démonstration restent à connecter aux Server Actions Supabase DEV. |
| Application Mobile Expo (`apps/mobile`) | **Typée & structurée** | Écrans Dashboard, Notes, Paiements, Sélecteur d'école/branding et FR/AR RTL/EN. Non lancée sur émulateur Android/iOS. |
| Connecteurs externes (Paiement en ligne, SMS/Email, Paie légale) | **Planifié** | Conservé dans le catalogue 244 avec statut `planned` pour la phase suivante. |

## 3. Améliorations majeures par rapport au prototype

1. **Sécurité serveur réelle** : suppression de la confiance `localStorage` au profit de Supabase Auth, RLS multi-tenant (`school_id`), helpers `is_aal2_verified()` pour MFA sur rôles sensibles, et Storage privé.
2. **Séparation stricte Finance SaaS vs Finance Scolaire** : tables distinctes (`saas_invoices`/`saas_payments` vs `school_invoices`/`school_payments`), centimes entiers obligatoires, clés d'idempotence uniques.
3. **Architecture modulaire partagée** : les mêmes règles métier (`@sms-pro/domain`) et traductions (`@sms-pro/i18n`) pilotent à la fois le Web Next.js et le Mobile Expo.
4. **Export Excel natif réel** : génération de vrais fichiers `.xlsx` via `xlsx` avec neutralisation des formules (`=+-@`) et minimisation stricte à 7 colonnes.

## 4. Instructions pour poursuivre

1. Créer un projet **Supabase Cloud DEV** et appliquer `supabase/migrations/0001` à `0009` puis `supabase/seed.dev.sql`.
2. Copier `.env.example` vers `apps/web/.env.local` et `apps/mobile/.env` avec les clés DEV.
3. Connecter les pages Next.js aux Server Actions Supabase et exécuter une recette Playwright + test émulateur Expo.
