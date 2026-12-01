# 07 — Registre des anomalies (CTO-02-VALIDATION-01)

| ID | Sévérité | Domaine | Fichier / Ligne | Description |
|---|---|---|---|---|
| ANO-01 | **P1** | SQL / Onboarding | `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql:669-750,870-873` | Aucun rôle `owner` n'est créé dans `public.school_roles` lors de la conversion prospect ou création d'école ; `saas_manage_owner_invitation('accept')` échoue systématiquement avec `OWNER_ROLE_NOT_CONFIGURED`. |
| ANO-02 | **P1** | Serveur / App | `apps/web/src/app/platform/actions.ts:602-668` | Aucune action serveur ni route applicative n'implémente l'acceptation d'invitation propriétaire (`p_action: 'accept'`) ni la gestion du retour `INVITATION_EXPIRED`. |
| ANO-03 | **P1** | Validation DB | `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql` | Tests transactionnels PostgreSQL et recette authentifiée non exécutés (contrôle statique uniquement, conformément aux restrictions). |
| ANO-04 | **P2** | RLS / Sécurité | `supabase/migrations/20261129171223_v3_05_storage_and_seed_plans.sql:49-53` | La politique `v3_schools_owner_update` autorise un propriétaire (`owner_user_id = auth.uid()`) à exécuter `UPDATE` directement sur `public.schools`, contournant `saas_transition_school_status` et `audit_logs` (hors activation bloquée par trigger). |
| ANO-05 | **P2** | RLS / Sécurité | `supabase/migrations/20261129171204_v3_04_security_rls_and_functions.sql:231-253` | Les politiques `FOR ALL` sur `saas_prospects`, `saas_subscriptions`, `saas_invoices` et `saas_payments` n'ont pas été remplacées par des politiques granulaires / RPC-only. |
| ANO-06 | **P2** | Serveur / Auth | `apps/web/src/app/platform/actions.ts:638-653` | `sendOwnerInvitation` envoie l'email Supabase Auth Admin *avant* l'appel à la RPC `saas_manage_owner_invitation`, risquant l'envoi d'un email alors que la RPC rejette la transition. |
| ANO-07 | **P2** | SQL / Cohérence | `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql:249,341,603,620,709,868` | Incohérences mineures : `M01`/`M02` ajoutés d'office à `enabled_modules` sans être ajoutés au contrôle `@>` de l'accord ; abonnement payant créé `active` avant paiement de la facture `issued` ; `owner_user_id` écrasé sans contrôle d'un propriétaire déjà en place. |
| ANO-08 | **P3** | Lint / Config | `apps/web/src/**` | `54` avertissements ESLint (`no-explicit-any`, `no-unused-vars`, `no-img-element`), lockfile parent `C:\Users\A\package-lock.json` détecté par Next.js, dépréciation de `next lint`. |
| ANO-09 | **P3** | Workspace | `git` (racine dépôt) | Fichier non suivi `git` de `0` octet présent à la racine (préservé sans suppression). |

## Récapitulatif par sévérité

- **P0** : `0`
- **P1** : `3`
- **P2** : `4`
- **P3** : `2`
