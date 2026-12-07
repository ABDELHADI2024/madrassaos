# Mission 2 — Consolidation des véritables correctifs SQL

## Référentiel distant récupéré
- Branche : `origin/dev/supabase-live-baseline` (commit `43bf5b19a7a52d7f14004a87bbab6e6cb143a5a5`)
- 15 fichiers SQL dans `supabase/live-baseline/patches/`
- Fichiers de schéma de base : `01-enums.sql` à `11-storage.sql`
- Rapports DEV-07 : DEV-07C, DEV-07D, DEV-07E-PAID, DEV-07E-TRIAL
- DEV-SETUP.md, RESTORE-AUDIT.md

## Les 15 patches dans leur ordre historique

| # | Fichier | Rôle |
|---|---------|------|
| 1 | `cto04-invitation-policy-fix.sql` | Remplace la migration CTO04 défectueuse — table `saas_invitation_send_reservations`, RLS, 3 fonctions SECURITY DEFINER |
| 2 | `cto04-invitation-acl-hardening.sql` | Renforce les ACL — REVOKE sur `authenticated`, GRANT sélectif |
| 3 | `cto04-invitation-rpc-auth.sql` | Ajoute `auth.uid() IS NULL OR NOT COALESCE(public.is_platform_admin(), false)` sur les 3 fonctions |
| 4 | `activation-trial-unassigned-record.sql` | Trigger `tg_guard_school_activation` avec vérification paiement/facture |
| 5 | `activation-suspension-guard.sql` | Duplicat de #4 (même contenu) |
| 6 | `payment-subscription-missing-column.sql` | RPC `saas_record_payment` avec idempotence, empreinte, anti-surpaiement |
| 7 | `invitation-terminal-state-audit.sql` | États terminaux invitation + audit avec `_saas_actor_profile_id()` |
| 8 | `invitation-reservation-mode-and-reconciliation.sql` | Colonne `is_resend`, vérification mode, vérification état école |
| 9 | `role-permissions-strict-owner.sql` | Fonction `is_strict_school_owner`, politiques `role_permissions` strictes |
| 10 | `school-roles-restrict-system-mutations.sql` | Politiques restrictives sur `school_roles` (owner/super_admin/director/school_admin protégés) |
| 11 | `memberships-sensitive-role-guard.sql` | Politiques restrictives sur `memberships` (rôles sensibles protégés) |
| 12 | `delegation-effective-role-guard.sql` | Fonction `v4_user_roles` — délégations actives, non expirées, pas de rôle owner/super_admin |
| 13 | `delegation-write-guards.sql` | Politiques restrictives sur `delegations` (pas de suppression, pas de délégation owner/super_admin) |
| 14 | `delegation-lifecycle.sql` | Trigger `guard_delegation_lifecycle` — immutabilité, états terminaux |
| 15 | `platform-admins-write-lock.sql` | `platform_admins` en lecture seule pour authenticated, écriture service_role uniquement |

## Consolidation
- Branche d'intégration : `dev/supabase-live-baseline-integration` (depuis `origin/dev/supabase-live-baseline`)
- Modifications applicatives du commit `9783810` intégrées (callback, owner-invitation, accept-invitation, platform actions)
- Les 15 patches sont conservés en tant que fichiers de référence dans `supabase/live-baseline/patches/`
- La migration CTO04 `20261201180000_cto04_invitation_send_concurrency.sql` est remplacée par `cto04-invitation-policy-fix.sql` + `cto04-invitation-rpc-auth.sql` + `cto04-invitation-acl-hardening.sql`
- Les correctifs sont appliqués sur DEV par le CTO (pas d'application distante par cet agent)

## Anomalie
- Les patches #4 et #5 sont des doublons (même contenu `tg_guard_school_activation`). Un seul doit être appliqué.
