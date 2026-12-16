# 11 — Audit Supabase (LOT 08, lecture seule)

Projet DEV exclusif `jnqxiggbzpbrbuydvlwf` (confirmé par project URL + requêtes). Aucune écriture pendant l'audit.

## Schéma (comptages réels)
- Tables publiques : **143**, RLS activée : **143/143**, policies RLS : **475**, index : **358**, fonctions publiques : **264**.
- Buckets : `madrassaos-branding` (public), `logos` (public), `school-assets` (public), `massar-imports` (privé), `school-documents` (privé) — le caractère public des buckets branding/assets est cohérent avec des logos/visuels ; contenu non inventorié en lecture seule (à justifier en M15).
- Migrations : registre `supabase_migrations` = **140 entrées** ; fichiers sur main = **164**. Deux migrations M01-BIS appliquées via MCP le 2026-12-15 (extension `saas_create_school` — signature 8 paramètres vérifiée en base ; grant `v4_direct_roles`) dont les fichiers vivent uniquement sur la branche PR #30 → **dérive base ↔ dépôt main** (P2, voir 14-).
- Comptes Auth : 38 (27 démo recette + 4 `@recette.test` + 7 autres démos) ; facteurs MFA : 2 vérifiés.

## Isolation et contrôles
- Structure : memberships par école (`school_id` + `role_id` → `school_roles`), groupes séparés (`group_memberships`, `group_school_links`), rattachements parent→enfant (`student_guardians`/`guardian_relationships`), enseignants par classes/matières affectées (`memberships.assigned_class_ids/subject_ids`).
- Policies adossées aux helpers `v4_*` (rôles directs, appartenance, permissions effectives, périmètre enseignant) : 475 policies publiques.
- Contrôles serveur indépendants de l'UI : middleware (auth, platform_admin, modules), RPC SECURITY DEFINER avec gardes (`is_platform_admin`, AAL2 sur `school_opening_*`), validations Zod dans les Server Actions.
- Tests d'interdiction runtime (sessions précédentes, mêmes gardes sur main) : owner→/platform refusé, director→/platform/schools refusé (M01-BIS), MFA d'ouverture refusée proprement. Tests croisés inter-écoles runtime : **NOT TESTED** en lecture seule.

## Points de vigilance
- Grant `v4_direct_roles` manquant corrigé en DEV (migration sur branche PR #30 uniquement — à merger).
- Aucun secret lu ni affiché pendant l'audit (clés Vercel sensibles non extractibles, valeurs jamais imprimées).
- Le connecteur MCP de cette session est passé en écriture `postgres` pour la création des comptes M01-BIS (hors audit) ; l'audit lui-même n'a émis que des SELECT.
