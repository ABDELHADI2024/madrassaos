# 06 — Audit statique SQL (`20261201074050_chantier01_commercial_workflow.sql`)

> **Avertissement** : Ce contrôle est exclusivement statique. Aucune migration n'a été exécutée sur PostgreSQL/Supabase. Un contrôle statique ne remplace pas un test transactionnel PostgreSQL réel.

## 1. Variables SQL, colonnes et types

- **Variables non déclarées** : Aucune détectée dans `tg_block_commercial_history_mutation`, `tg_guard_owner_invitation_transition`, `tg_guard_school_activation`, `saas_transition_school_status`, `saas_record_payment`, `saas_create_subscription_with_invoice`, `saas_convert_prospect_to_school`, `saas_manage_owner_invitation`.
- **Colonnes inexistantes** : Aucune détectée par rapport aux migrations antérieures (`20261129171010_v3_01_enums_and_schema_compat.sql`, `20261129171034_v3_02_governance_academics_admissions.sql`).
- **Types** : Cohérents (`public.school_status`, `public.subscription_status`, `public.invoice_status`, `public.payment_method`, `CHAR(3)`, `TEXT[]`, `UUID`).

## 2. Contrôle des corrections CTO-09 à CTO-16 et points de vigilance

### A. Invitations propriétaires (`saas_manage_owner_invitation`, lignes 753-891)
- ✅ **Points corrigés** :
  - L'action `accept` vérifie `auth.uid()`, `p_accepted_user_id = auth.uid()`, la correspondance email et `u.email_confirmed_at IS NOT NULL` (lignes 784-789).
  - Exige `v_inv.status = 'sent'` et `v_inv.sent_at IS NOT NULL` (ligne 855).
  - Persiste le statut `'expired'` et retourne un JSONB structuré `{'status': 'expired', 'error': 'INVITATION_EXPIRED'}` sans rollback (lignes 858-861).
  - Vérifie `OWNER_ROLE_NOT_CONFIGURED` si `v_owner_role_id IS NULL` (lignes 870-873) et `OWNER_MEMBERSHIP_NOT_ACTIVE` après `ON CONFLICT DO NOTHING` (lignes 874-879), empêchant qu'un membership suspendu/révoqué soit considéré actif.
- ❌ **Anomalies détectées** :
  1. **[P1] Absence de rôle `owner` dans `public.school_roles` pour tout nouvel établissement** : `saas_convert_prospect_to_school` (lignes 669-750) et `createPlatformSchool` (`apps/web/src/app/platform/actions.ts:83-99`) n'insèrent aucune ligne dans `public.school_roles`, et aucun trigger sur `public.schools` ne crée les rôles système (`20261129171034_v3_02` n'a peuplé que les écoles existantes à la migration). Résultat : `saas_manage_owner_invitation('accept', ...)` échoue systématiquement avec `OWNER_ROLE_NOT_CONFIGURED` sur toute nouvelle école.
  2. **[P1] Flux `accept` absent côté serveur/web** : `apps/web/src/app/platform/actions.ts` n'appelle `saas_manage_owner_invitation` que pour `prepare` (L602), `mark_sent`/`resend` (L645) et `revoke` (L664). Aucune action serveur ni route n'appelle `p_action: 'accept'` ni ne traite le retour `expired`.
  3. **[P2] Écrasement potentiel d'un propriétaire existant** : ligne 868, `UPDATE public.schools SET owner_user_id = p_accepted_user_id` ne vérifie pas si `v_school.owner_user_id` est déjà attribué à un autre utilisateur.
  4. **[P2] Envoi d'email avant validation RPC dans `sendOwnerInvitation`** (`apps/web/src/app/platform/actions.ts:638-653`) : `inviteUserByEmail` est exécuté *avant* `saas_manage_owner_invitation('mark_sent'|'resend')` ; si la RPC rejette l'opération (essai expiré, état terminal), l'email a déjà été envoyé.

### B. Activation des établissements (`tg_guard_school_activation` L202-277 & `saas_transition_school_status` L291-398)
- ✅ **Points corrigés** :
  - `INSERT` sur `public.schools` bloque toute création directe en statut `'active'`, `'trial'` ou `is_active = TRUE` (`SCHOOL_MUST_BE_CREATED_INACTIVE`, L214-220).
  - `UPDATE` sur `status`, `is_active` ou `enabled_modules` vérifie l'existence d'un abonnement non annulé aux dates valides (`starts_on <= CURRENT_DATE <= ends_on`), la validation de l'accord commercial (`status = 'validated'`), l'accord obligatoire pour tout plan non-essai (`PAID_ACTIVATION_REQUIRES_AGREEMENT`, L243-245), la cohérence `trial` vs `is_trial_plan` (`SCHOOL_STATUS_PLAN_MISMATCH`, L246-248), la facture payée ou essai à `0` centime (L252-266).
- ❌ **Anomalies détectées** :
  1. **[P2] Contournement possible par le propriétaire via RLS `v3_schools_owner_update`** (`20261129171223_v3_05_storage_and_seed_plans.sql:49-53`) : la politique autorise `owner_user_id = auth.uid()` à faire un `UPDATE` direct sur `public.schools`, ce qui permet à un propriétaire d'école de passer son école en `suspended`/`archived` ou de modifier `enabled_modules` (dans le périmètre de l'accord) sans passer par `saas_transition_school_status` ni `audit_logs`.
  2. **[P2] Incohérence `M01`/`M02` entre création et garde d'activation** : `saas_create_subscription_with_invoice` (L603) et `saas_convert_prospect_to_school` (L709) forcent l'ajout de `'M01','M02'` dans `schools.enabled_modules`, alors que `tg_guard_school_activation` (L249) et `saas_transition_school_status` (L341) vérifient `(v_agr.included_modules || v_agr.optional_modules) @> NEW.enabled_modules` sans inclure `'M01','M02'`.
  3. **[P2] Statut initial `active` d'un abonnement payant avant paiement** : `saas_create_subscription_with_invoice` (L620) insère `saas_subscriptions.status = 'active'` alors que la facture initiale est `issued` (`paid_cents = 0`).

### C. Accords commerciaux & Conversion prospect (`saas_convert_prospect_to_school` L669-750)
- ✅ **Points corrigés** :
  - `saas_convert_prospect_to_school` verrouille le prospect (`FOR UPDATE`), refuse un prospect déjà converti (`PROSPECT_ALREADY_CONVERTED`), exige un accord `validated` appartenant exactement à `p_prospect_id` et avec `school_id IS NULL` (`AGREEMENT_PROSPECT_OR_SCHOOL_MISMATCH`, L706-708).
  - La politique RLS `saas_agreements_update` (L146-149) restreint les `UPDATE` directs à `status = 'draft'`.

### D. Permissions RLS & Privilèges `SECURITY DEFINER`
- ✅ **Points positifs** :
  - Toutes les nouvelles tables (`saas_prospect_events`, `saas_commercial_agreements`, `saas_owner_invitations`) ont le RLS activé avec des politiques granulaires (`SELECT`, `INSERT`, `UPDATE`) limitées à `public.is_platform_admin()`.
  - `saas_prospect_events` est protégé contre `UPDATE`/`DELETE` par le trigger `trg_saas_prospect_events_immutable`.
  - Toutes les fonctions `SECURITY DEFINER` fixent `SET search_path = public`, ont `REVOKE ALL ... FROM PUBLIC`, et les 5 RPC publiques ont `GRANT EXECUTE ... TO authenticated` avec contrôle d'autorisation interne.
- ❌ **Anomalie détectée** :
  - **[P2] Politiques `FOR ALL` conservées sur les tables SaaS historiques** (`v3_saas_subscriptions_access`, `v3_saas_invoices_access`, `v3_saas_payments_admin`, `v3_saas_prospects_admin` dans `20261129171204_v3_04_security_rls_and_functions.sql:231-253`) permettant à un `platform_admin` d'écrire directement hors RPC.
