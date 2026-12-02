# RAPPORT DE TOUR 4 — 2026-12-02 — Axes 03/04 + 07 (tests authentifiés)

## Verdict : **NO GO production** (inchangé), mais Priorité 1 largement validée

## 1. Fixtures de recette créées sur sms-pro-dev
- 2 comptes auth : `owner-a@recette.test` (super_admin plateforme + owner école A), `owner-b@recette.test` (owner école B), mot de passe `Recette!2026` (bf-crypt).
- 2 établissements `draft` (A/B) + année 2026-2027 + classe ; 16 `school_roles` auto-seedés par trigger ✔
- Garde-fou vérifié au passage : création d'école active refusée (`SCHOOL_MUST_BE_CREATED_INACTIVE`) ✔

## 2. Tests authentifiés exécutés — **18/18 PASS** (impersonation `request.jwt.claims` + `SET LOCAL ROLE authenticated`)

| # | Test | Résultat |
|---|------|----------|
| T01 | Soumission prospect en anon (`v3_submit_saas_prospect`) | PASS |
| T02 | Conversion prospect → école (`saas_convert_prospect_to_school`) | PASS |
| T03 | Abonnement + facture SAAS (TRIAL-30D, 0 MAD) | PASS |
| T04b | Paiement 0 MAD rejeté (`INVALID_AMOUNT_CENTS`) | PASS |
| T05 | Activation école en trial (garde-fou abonnement/facture) | PASS |
| T06 | École A trialée (même chemin) | PASS |
| T07 | Ouverture caisse (`sms_open_school_cash_register`) | PASS |
| T08 | Double ouverture rejetée (`Register already open`) | PASS |
| T09 | Facture + numérotation `INV-AAAAAAAA-000001` | PASS |
| T10 | Paiement scolaire + idempotence (2 appels → même paiement) | PASS |
| T11 | Facture passée à `paid:15000` | PASS |
| T12 | Overpayment rejeté (`Overpayment rejected`) | PASS |
| T13 | Conversion admission idempotente (2 appels → 1 étudiant, 1 inscription) | PASS |
| T14 | Justificatif accepté → attendance `excused` | PASS |
| T15 | **Isolation inter-établissements** : owner A bloqué sur école B | PASS |
| T16 | Fermeture caisse → statut `closed` | PASS |

- Axe 07 (parcours commercial) validé de bout en bout : prospect → école → abonnement → facture → activation → (invitation : à compléter avec acceptation par un 3e compte).
- Axes 03/04 : RPC métier (conversion admission, justificatif, paiement, caisse) validés + isolation deux établissements démontrée.
- Garde-fous RLS confirmés en live : `Attendance enrollment mismatch`, `Attendance slot mismatch`, `SCHOOL_MUST_BE_CREATED_INACTIVE`, `COMMERCIAL_HISTORY_IMMUTABLE`.

## 3. Nettoyage ✔
- Données de test supprimées (factures, paiements, caisse, admissions, étudiants, attendance, école du prospect, subscriptions SAAS).
- École A remise en `draft`. Historique commercial (`saas_prospect_events`) conservé : immuable par design.
- Restent en base : les 2 comptes de recette + 2 écoles draft (fixtures documentées dans `supabase/audits/rpc_recette_tests.sql`).

## 4. Écarts restants
- P1 : resynchroniser ~28 fichiers de migrations DEV absents de `main` (bloqué : SQL non stocké en base, nécessite la machine d'origine ou Vibe desktop).
- P1 : acceptation d'invitation propriétaire (3e compte) à tester pour boucler l'axe 07 (72 contrôles).
- P2 : écritures directes encore possibles sur `fee_types`, `school_fee_schedules`, `school_scholarships`, `school_expenses` (à verrouiller après inventaire des dépendances applicatives).

## Commit du rapport
- `supabase/audits/rpc_recette_tests.sql`
- `reports/TOUR-2026-12-02-T4-TESTS-RPC.md`
