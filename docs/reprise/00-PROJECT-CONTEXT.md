# 00 — Contexte projet (Mission 00, 2026-12-13)

- **Produit** : MadrassaOS / SMS PRO — SaaS multi-établissements de gestion scolaire (Maroc, devise MAD, Massar).
- **Dépôt officiel** : https://github.com/ABDELHADI2024/madrassaos (public), branche `main`.
- **HEAD validé** : `f082c02a500300cf77c27d8349dcb328d91c76cf` (merge PR #27, `feat/sf003-circuits-restants`).
- **Web** : Next.js 15.5.29 / React 19 / TypeScript — https://madrassaos.vercel.app/ (déploiement non vérifié en Mission 00).
- **Mobile** : Expo SDK 52 / React Native 0.76.9 (`apps/mobile`).
- **Backend** : Supabase (PostgreSQL, Auth, RLS). Projet DEV historique : `jnqxiggbzpbrbuydvlwf` (référencé dans `.github/workflows/phase-1-validation.yml`). Ancien projet à ne pas utiliser : `zgdjnaycsydohikejskk`. Aucune connexion distante effectuée en Mission 00.
- **Monorepo** : pnpm 11.2.2 (`packageManager`), Node ≥22, workspaces `apps/*`, `packages/*`.
- **4 espaces** : Plateforme SaaS (`/platform`), Groupe scolaire (`/group`), Établissement (`/school`), Portails Parent/Élève/Enseignant (`/portal/*`).
- **Catalogue canonique (AGENTS.md)** : 9 pôles / 56 modules / 244 sous-modules, interrupteurs M01-M14 dans `@sms-pro/types`. Chiffres historiques (95 tables, 359→425 politiques RLS…) : états passés, ne pas additionner.
- **Référentiel documentaire historique** : branche `docs/madrassaos-master-reference` (non mergée sur main).
