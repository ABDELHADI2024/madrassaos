# Rapport Tour 14 — Consolidation des permissions, phase 3 (fonctions)

**Date :** 2026-12-02 · **Environnement :** sms-pro-dev (Supabase `jnqxiggbzpbrbuydvlwf`) · **Verdict global : NO GO production**

## Verdict du tour : ✅ Livré et prouvé

## Contexte
Le tour 13 avait migré les policies. Ce tour 14 traite les **fonctions** : inventaire des usages restants de `school_memberships` en direct.

## Inventaire (17 fonctions)
- `has_school_membership` : déjà déléguée à `v4_is_member` — les ~22 usages policies de ce helper sont donc déjà sur le moteur v4 (constat, rien à faire).
- **14 fonctions migrées** (voir ci-dessous).
- **3 conservées volontairement** : `v1_manage_school_membership` (gère la table elle-même), `v2_platform_snapshot` (lecture d'affichage), `v4_direct_roles` (le moteur v4 lui-même).

## Migration appliquée
`sms_v1_functions_v4_engine_tour14` (**DEV 20261202221309**, fichier `supabase/migrations/20261202221309_sms_v1_functions_v4_engine_tour14.sql`) :

| Fonction | Avant | Après |
|---|---|---|
| v1_create_invoice | check inline school_memberships (finance, school_admin, director) | v4_has_role |
| v1_record_payment | idem | v4_has_role |
| v1_assign_teacher | check acteur (director, school_admin) + check rôle teacher du prof | v4_has_role + v4_direct_roles |
| v1_create_class | (school_admin, director) | v4_has_role |
| v1_create_evaluation | (director, school_admin) ou teacher assigné | v4_has_role + v4_direct_roles |
| v1_create_student | (school_admin, director, staff) | v4_has_role |
| v1_create_subject | (school_admin, director) | v4_has_role |
| v1_enroll_student | (school_admin, director, staff) | v4_has_role |
| v1_link_guardian | (school_admin, director, staff) + parent du tuteur | v4_has_role + v4_direct_roles |
| v1_manage_academic_year | (school_admin, director) | v4_has_role |
| v1_register_teacher | (school_admin, director) + membership teacher | v4_has_role + v4_direct_roles |
| v1_save_grade | (director, school_admin) ou teacher assigné | v4_has_role + v4_direct_roles |
| is_school_owner | 3 sous-requêtes (schools.owner_user_id + memberships + school_memberships) | v4_has_role(owner, director, school_admin) |
| v3_branding_can_manage | school_memberships + fallback user_profiles | v4_has_role(school_admin) + maintien de la contrainte is_active école |

Jeux de rôles inchangés ; `v4_direct_roles` couvre exactement les trois sources précédentes (owner via `schools.owner_user_id`, `memberships` actifs, `school_memberships` actifs).

## Preuve d'exécution (recette T14, transaction rollback, 0 résidu)

**11/11 PASS** :
- T1 is_school_owner(owner)=true — PASS
- T2 is_school_owner(finance)=false — PASS
- T3 finance passe l'autorisation de v1_create_invoice (échoue ensuite sur validation de données, attendu) — PASS (22023)
- T4 staff refusé sur v1_create_invoice — PASS (42501)
- T5 staff crée un élève via v1_create_student — PASS
- T6 staff lie un tuteur parent via v1_link_guardian — PASS
- T7 tuteur sans rôle parent refusé — PASS (22023)
- T8 admin enregistre un prof via v1_register_teacher — PASS
- T9 utilisateur sans rôle teacher refusé — PASS (22023)
- T10 v3_branding_can_manage(admin)=true — PASS
- T11 v3_branding_can_manage(finance)=false — PASS

## Propreté de l'environnement
Recette exclusivement en transaction avec `ROLLBACK` final : aucune fixture résiduelle dans DEV. Aucune donnée réelle manipulée. SOURCE non touchée.

## Reste à faire (phase 3 suite)
- Décision à trancher : inclure ou non le rôle `owner` dans les v1_* en écriture (aujourd'hui le propriétaire ne peut pas créer de facture via RPC, comme avant la migration — la lecture a été ouverte au tour 13).
- `v1_manage_school_membership` / `v2_platform_snapshot` : accès directs assumés, à documenter pour le gel futur des écritures.
- **BLOQUÉ (Vibe desktop app requis)** : ~29 migrations absentes de main avant le tour 10 (récupérables désormais une à une sur demande) ; BUG-011/012 (frontend), BUG-014 (traductions FR/AR/EN), BUG-015 (régression TypeScript) — nécessitent `pnpm` en local ; PDF factures/reçus ; mobile ; UX/UI.
- Verdict global inchangé : **NO GO production**.
