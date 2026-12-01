# Mission 4 — Workflow commercial complet

## Chaîne couverte
Prospect → Offre → Convention → Établissement → Abonnement → Facture SaaS → Paiement → Activation → Invitation propriétaire → Acceptation → Onboarding

## 6 RPC commerciales
Toutes présentes dans `20261201074050_chantier01_commercial_workflow.sql` :
1. `saas_transition_school_status` — activation/essai/suspension
2. `saas_record_payment` — enregistrement paiement (idempotence, empreinte, anti-surpaiement, patch DEV #6)
3. `saas_create_subscription_with_invoice` — abonnement + facture
4. `saas_convert_prospect_to_school` — conversion prospect
5. `saas_manage_owner_invitation` — cycle invitation
6. `saas_update_school_modules` — changement de modules

## Règles métier (patches DEV intégrés)
- **14 modules commerciaux** M01-M14, M01 et M02 obligatoires
- **Périodes d'essai** : `is_trial_plan` cohérent avec le statut
- **Abonnements payants** : exigent convention validée
- **Paiements partiels et complets** : idempotence via empreinte + clé d'idempotence, anti-surpaiement
- **Dates de validité** : `starts_on <= CURRENT_DATE <= ends_on`, `ends_on > starts_on`
- **Suspension** : école inactivée si abonnement expiré
- **Réactivation** : via `saas_transition_school_status` avec abonnement valide
- **Changements de modules** : limités à ceux de la convention
- **États terminaux** : invitation `accepted`/`revoked` immuables
- **Opérations concurrentes** : `FOR UPDATE`, verrou consultatif transactionnel
- **Transactions atomiques** : chaque RPC est une transaction unique avec audit log
- **Journalisation** : `audit_logs` (domain `saas`) sur chaque action

## Triggers anti-bypass
- `tg_block_commercial_history_mutation` — immutabilité
- `tg_guard_owner_invitation_transition` — machine d'état
- `tg_guard_school_activation` — activation uniquement via RPC avec abonnement valide + facture payée (patch DEV #4/#5)
- `tg_guard_school_commercial_fields` — champs commerciaux protégés

## Cohérence application ↔ patches DEV
`apps/web/src/app/platform/actions.ts` :
- `sendOwnerInvitation` : appelle `saas_reserve_invitation_send` (avec `p_is_resend`), puis `inviteUserByEmail`, puis `saas_complete_invitation_send` (avec `p_is_resend`), puis `saas_release_invitation_send` en cas d'échec ✅
- `revokeOwnerInvitation` : appelle `saas_manage_owner_invitation` avec `p_action: 'revoke'` ✅

## Verdict
✅ PASS — Workflow commercial complet et cohérent avec les patches DEV.
