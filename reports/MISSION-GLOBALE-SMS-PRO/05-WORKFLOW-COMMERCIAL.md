# Lot D — Workflow commercial complet

## Chaîne couverte
Prospect → Offre → Convention → Établissement → Abonnement → Facture SaaS → Paiement → Activation → Invitation propriétaire → Acceptation → Onboarding

## RPCs commerciales (6)
Toutes présentes dans `20261201074050_chantier01_commercial_workflow.sql` :
1. `saas_transition_school_status(UUID, school_status, TEXT)` — activation/essai/suspension
2. `saas_record_payment(UUID, INTEGER, CHAR(3), payment_method, TEXT, TEXT)` — enregistrement paiement
3. `saas_create_subscription_with_invoice(UUID, UUID, DATE, DATE, UUID, CHAR(3))` — abonnement + facture
4. `saas_convert_prospect_to_school(UUID, TEXT, TEXT, TEXT, UUID)` — conversion prospect
5. `saas_manage_owner_invitation(TEXT, UUID, TEXT, TEXT, TEXT, UUID)` — cycle invitation
6. `saas_update_school_modules(uuid, text[])` — changement de modules

## Règles métier appliquées
- **14 modules commerciaux** M01-M14, avec M01 et M02 obligatoires sur toute activation
- **Périodes d'essai** : `is_trial_plan` cohérent avec le statut `trial`
- **Abonnements payants** : exigent une convention validée (`agreement_id`), montant > 0
- **Paiements partiels et complets** : idempotence via empreinte + clé d'idempotence
- **Dates de validité** : `starts_on <= CURRENT_DATE <= ends_on`, `ends_on > starts_on`
- **Suspension** : statut école passé à inactif si abonnement expiré ou impayé
- **Réactivation** : via `saas_transition_school_status` avec abonnement valide
- **Changements de modules** : via `saas_update_school_modules`, modules limités à ceux de la convention
- **États terminaux** : invitation `accepted`/`revoked` immuables, pas de retour `pending` depuis `sent`
- **Opérations concurrentes** : `FOR UPDATE` sur invitations et écoles, verrou consultatif transactionnel sur envois (CTO04)
- **Transactions atomiques** : chaque RPC est une transaction unique avec audit log
- **Journalisation** : `audit_logs` (domain `saas`) sur chaque action RPC

## Triggers anti-bypass
- `tg_block_commercial_history_mutation` : immutabilité de l'historique commercial
- `tg_guard_owner_invitation_transition` : machine d'état des invitations
- `tg_guard_school_activation` : activation école uniquement via RPC avec abonnement valide
- `tg_guard_school_commercial_fields` : champs commerciaux protégés (SECURITY INVOKER)

## Statut
Workflow commercial complet et cohérent. Validation SQL bloquée (pas d'instance DEV).
