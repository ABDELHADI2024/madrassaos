# CHANGELOG — MadrassaOS / SMS-PRO

## V4 - 2026-11-29

- Ajout du filtrage métier des classes par établissement et année scolaire active.
- Ajout d'une garde explicite lorsqu'une année scolaire active est absente.
- Ajout des exclusions pour sauvegardes historiques, `.temp`, dumps et archives distribué.
- Ajout d'une migration V4 consolidée pour les rôles, délégations, modules commerciaux M01-M14, périmètre enseignant et responsabilités configurables.
- Ajout d'un script de contrôle des 49 pages Next.js.
- Ajout d'une matrice exhaustive des 244 sous-modules.
- Ajout des rapports, passation, installation et sécurité V4. — MadrassaOS / SMS-PRO

## [3.0.0] - 2026-11-29 (V3)
### Base de données & Sécurité Supabase (`schools` / `zgdjnaycsydohikejskk`)
- Sauvegarde préalable complète dans `supabase/backups/pre_v3_backup_20261129.json`.
- 8 migrations V3 non destructives appliquées (`v3_01` à `v3_08`) préservant les 42 tables et données historiques.
- Ajout des 15 enums métier, évolution des tables partagées (`profiles`, `schools`, `academic_years`, `classes`, `subjects`, `students`, `timetable_slots`, `evaluations`), et création des tables V2/V3 manquantes (`platform_admins`, `saas_*`, `school_roles`, `memberships`, `delegations`, `approval_requests`, `audit_logs`, `grade_entries`, `report_card_snapshots`, `attendance_records`, `attendance_justifications`, `school_*`, `hr_*`, `library_*`, `transport_*`, `canteen_*`, `messages`, `school_documents`, `massar_import_batches`).
- Verrouillage `search_path = public` sur les 9 fonctions historiques.
- Politiques RLS ajoutées sur les 6 tables sans politique et garde `RESTRICTIVE` sur `attendance`.
- Révocation des privilèges `anon` sur les tables sensibles et helpers `SECURITY DEFINER`.
- Buckets Storage privés `school-documents` et `massar-imports` + garde `RESTRICTIVE` sur `logos` et `school-assets`.

### Application Web (`apps/web`) & Mobile (`apps/mobile`)
- Site commercial public `/` connecté à `saas_plans` et formulaire de prospection `v3_submit_saas_prospect`.
- Console Super Admin SaaS `/platform` connectée à Supabase (`schools`, `saas_subscriptions`, `saas_invoices`, `saas_payments`, `saas_prospects`, interrupteurs M01–M14).
- Tableau de bord `/school/dashboard` connecté aux KPIs temps réel Supabase.
- Création des pages manquantes : `/school/governance/delegations`, `/school/governance/approvals`, `/school/academics/classes`, `/school/academics/subjects`, `/school/academics/timetable`, `/school/academics/evaluations`, `/school/academics/competencies`, `/school/grades`, `/school/homework`, `/school/discipline`, `/school/communication`, `/school/hr`, `/school/documents`, `/school/year-transition`, `/portal/student` + sous-routes finance/logistique/RH/communication (49 routes compilées).
- Correction des bugs TypeScript stricts (`roles/page.tsx`, `memberships/page.tsx`, `attendance/page.tsx`, `avatar.tsx`, `modal.tsx`, `select.tsx`, `toast.tsx` SSR portal) et ajout de `zod`.
- Connexion réelle de `apps/mobile/App.tsx` à Supabase Auth (`supabaseMobile`) avec basculement FR/AR RTL/EN et thème MadrassaOS Horizon.

## [2.0.0] - 2026-11-29 (Kilo Integration)
- Audit initial, réconciliation catalogue 9 pôles / 56 modules / 244 sous-modules, tests unitaires Vitest.
