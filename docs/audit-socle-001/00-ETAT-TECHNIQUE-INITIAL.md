# 00 — État technique initial (SMS-SOCLE-AUDIT-001, 2026-12-16)

## Vérité Git / GitHub (HEAD de main)
- HEAD main : 'f082c02a500300cf77c27d8349dcb328d91c76cf' (« Merge pull request #27 », 2026-12-13) — branche 'docs/audit-socle-001' créée depuis ce HEAD, aucune modification de code pendant l'audit.
- PR ouvertes : **#2** (Ouverture autonome lot 1, ancienne), **#28** ('fix/mission-01-operational-stabilization', HEAD '83ef17f'), **#29** ('feat/arch-027-conformite', HEAD '0659c1e', MFA+rapports arch-027), **#30** ('feat/m01-super-admin-completion', HEAD distant 'c1be573' — **au-delà des commits de session M01/M01-BIS ('5fc3bd9', '2c747a5') : la branche a continué d'évoluer hors de cette session**).
- PR #11 fermée non mergée ; PRs #1, #3–#10, #12–#27 mergées (historique SF003/FONC/INT2).
- GitHub Actions : runs récents du workflow « Web + Mobile dependency validation » en **success** sur les PR (ex. feat/m01, 2026-12-16). CI verte ≠ validation fonctionnelle (voir 17-).

## Déploiement Vercel (séparé du code de branche)
- Production ('main') : 'dpl_3iS7diMYa5kTX5UE55sp44eHxLq1', SHA 'f082c02', READY — c'est le code audité en production.
- Previews READY par branche (arch-027, m01, recette-027) derrière **SSO Vercel** (302 en script) — recette preview bloquée, recette faite sur production (lecture seule) et en local DEV (sessions précédentes).
- Domaine production 'madrassaos.vercel.app' ; protection SSO 'all_except_custom_domains'.

## Supabase DEV (jnqxiggbzpbrbuydvlwf) — lecture seule
- 143 tables publiques, RLS activée sur 143/143, 475 policies, 358 index, 264 fonctions.
- Migrations : **140 entrées au registre** vs **164 fichiers** dans 'supabase/migrations/' sur main. Les 2 migrations M01-BIS appliquées via MCP le 2026-12-15 sont enregistrées (versions générées '20261215161400', '20261215181040') mais leurs fichiers vivent uniquement sur la branche 'feat/m01-super-admin-completion' → **dérive base/dépôt main** (reconstruction d'environnement incomplete depuis main seul).
- Comptes Auth : 38 (27 'demo.*@recette.local' + 4 '@recette.test' + 7 autres démos) ; facteurs MFA vérifiés : 2.
- Buckets : madrassaos-branding (public), logos (public), school-assets (public), massar-imports (privé), school-documents (privé).

## Versions
- Racine : 'sms-pro-v2@2.0.0' · Web : '@sms-pro/web@1.0.0' (Next.js, Node 26.x sur Vercel) · Mobile : '@sms-pro/mobile@1.0.0' (Expo, app monolithique 'App.tsx').
- 92 routes web ('page.tsx') sur main — ni '/auth/mfa' ni fiche école (branches uniquement).
- Référentiels présents : 'docs/arch-027/' (branche PR #29), 'docs/m01-super-admin/' (branche PR #30), 'docs/sms-fonctionnel-003/', 'docs/master-reference/', 'docs/guide-produit/', 'docs/autopsie-fonctionnelle/', 'FUNCTIONAL-COVERAGE-V4.csv', 'packages/types/src/catalog.ts'.
