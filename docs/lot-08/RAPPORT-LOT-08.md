# RAPPORT DE MISSION — LOT-08 (Finance scolaire et caisse)

- **Branche** : `feat/lot-08-finance` (worktree isolé `C:\Users\A\Desktop\sms-lot-08`)
- **SHA initial** : `3e8b473` (`origin/feat/lot-06-school-admin`)
- **Projet Supabase DEV cible** : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- **Migration créée (à exécuter sur DEV)** : `supabase/migrations/20261207000008_lot08_finance_cash_reconciliation.sql`

---

## 1. Matrice des corrections (LOT-08-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| FIN1-01 (P0) | `fees/page.tsx` sélectionnait `name` inexistant, omettait `level_name` NOT NULL, saisissait des centimes sous libellé MAD et contenait `onChange` client en Server Component | Lecture/écriture `label` + `level_name`, saisie décimale MAD convertie via `parseMadToCents`, navigation par `<Link>` | `actions.ts`, `fees/page.tsx`, `domain/finance.ts` | `finance.test.ts` (`parseMadToCents`), `pnpm typecheck`, `pnpm build` | PASS (local) |
| FIN1-02 (P0) | Génération d'échéancier sans `student_id` dans l'unicité et sans remise | Index unique `(school_id, fee_schedule_id, student_id, installment_no)`, RPC `sms_generate_schedule_invoices` avec division entière exacte et remise bourse | `20261207000008_lot08_finance_cash_reconciliation.sql`, `invoices/page.tsx` | `finance.test.ts` (`splitInstallmentsCents`, `applyScholarshipDiscount`) | PASS (local) / SQL DEV NOT RUN |
| FIN1-03 (P0) | `sms_record_school_payment` rejetait les factures `overdue` | Extension `invoice_status` (`overdue`), `sms_mark_overdue_school_invoices`, acceptation `('issued','partial','overdue')` dans `sms_record_school_payment` | `20261207000008_lot08_finance_cash_reconciliation.sql`, `domain/finance.ts`, `models.ts` | `finance.test.ts` (`overdue` payment & status) | PASS (local) / SQL DEV NOT RUN |
| FIN1-04 (P0) | Collision potentielle `credit_note_number` inter-écoles, pas de compteur par école ni d'UI avoir/annulation | Table `school_credit_counters` isolée (RLS/REVOKE), index `(school_id, credit_note_number)`, RPC `sms_create_school_credit_note` & `sms_cancel_school_invoice`, UI `invoices/page.tsx` | `20261207000008_lot08_finance_cash_reconciliation.sql`, `invoices/page.tsx`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| FIN1-05 (P0) | Surcharges ambiguës `sms_create_school_invoice` et `label` non transmis | Suppression des anciennes surcharges, signature canonique unique avec `p_label` & `p_idempotency_key`, `REVOKE ALL FROM public, anon` | `20261207000008_lot08_finance_cash_reconciliation.sql`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| FIN1-06 (P0) | `finance/page.tsx` simulait un encaissement fictif en `useState` ; `validateSchoolPayment` ne comparait pas le payload lors d'un replay | Remplacement par Server Component sur données réelles Supabase ; comparaison stricte du payload dans `validateSchoolPayment` et `sms_record_school_payment` | `finance/page.tsx`, `domain/finance.ts` | `finance.test.ts` (replay vs conflit) | PASS |
| FIN1-08 (P0) | Contrepassation paiement sans UI ni tolérance contrôlée sur caisse close | `sms_reverse_school_payment` (audit + vérification `paid_cents >= 0`), trigger autorisant uniquement `recorded -> reversed` sans altérer montant/caisse, UI `payments/page.tsx` | `20261207000008_lot08_finance_cash_reconciliation.sql`, `payments/page.tsx`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| FIN1-09 (P1) | `createScholarship` redirigeait vers `/school/finance/scholarships` (404) sans formulaire | Formulaire bourse raccordé sur `fees/page.tsx` avec RBAC `finance.approve` et redirection `/school/finance/fees` | `fees/page.tsx`, `actions.ts` | `pnpm typecheck`, `pnpm build` | PASS |
| FIN2-01 (P0) | `cash/page.tsx` sélectionnait `created_at` absent du snapshot | Ajout `created_at` en migration + tri `opened_at` et affichage `theoretical/declared/discrepancy` | `cash/page.tsx`, `20261207000008_lot08_finance_cash_reconciliation.sql` | `pnpm typecheck`, `pnpm build` | PASS |
| FIN2-02 / FIN2-03 (P0) | Surcharge 7 args résiduelle de `sms_record_school_payment`, pas de verrou `FOR UPDATE` sur `school_cash_registers` | `DROP FUNCTION` surcharge 7 args, verrouillage `school_cash_registers FOR UPDATE` avant calcul/paiement, passage `p_cash_register_id` depuis `recordPayment` | `20261207000008_lot08_finance_cash_reconciliation.sql`, `actions.ts`, `payments/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |
| FIN2-04 (P0) | `v_cash_out := 0` à la clôture de caisse | Calcul réel des sorties caisse depuis `school_expenses` (`status = 'paid'`), log audit | `20261207000008_lot08_finance_cash_reconciliation.sql`, `domain/finance.ts` | `finance.test.ts` (`computeCashReconciliation`) | PASS (local) / SQL DEV NOT RUN |
| FIN2-05 (P0) | `expenses/page.tsx` réexportait le faux dashboard ; dépenses en écriture directe sans séparation d'acteurs | Page dédiée `expenses/page.tsx`, RPC `sms_create/approve/reject/pay_school_expense` avec interdiction d'auto-approbation | `expenses/page.tsx`, `actions.ts`, `20261207000008_lot08_finance_cash_reconciliation.sql` | `finance.test.ts` (`validateExpenseTransition`) | PASS (local) / SQL DEV NOT RUN |
| FIN2-06 (P0) | `accounting/page.tsx` et `budgets/page.tsx` contenaient des données fictives (`mockAccounts`, `mockBudgets`, faux badge Conforme) | Suppression totale des mocks ; Server Components sur données réelles + export CSV neutralisé (`neutralizeSpreadsheetCell`) | `accounting/page.tsx`, `accounting-export-button.tsx`, `budgets/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS |
| Sécurité (F) | Actions financières sans contrôle `requireSchoolPermission` ni vérification `M05` | `requireSchoolPermission(school_id, 'finance.write' | 'finance.approve')` + `assertModuleM05` sur toutes les actions ; `finance.read` sur toutes les pages ; RLS durci | `actions.ts`, toutes pages `finance/*`, migration SQL | `pnpm typecheck`, `pnpm test` | PASS |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets : `types`, `i18n`, `domain`, `ui`, `web`, `mobile`).
- `pnpm test` : **PASS** (97 tests au total : `types` 2, `i18n` 2, `domain` 53 dont 7 nouveaux tests `src/finance.test.ts`, `web` 40).
- `pnpm build` : **PASS** (build complet `packages/*` + Next.js 15.5.29 production build avec toutes les routes `/school/finance/*`).
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **NOT RUN** (migration créée dans `supabase/migrations/20261207000008_lot08_finance_cash_reconciliation.sql`, en attente d'exécution manuelle sur DEV).

---

## 3. Verdict

- **Code & Build local** : **PASS** (tous les P0/P1 du périmètre LOT-08-A à F implémentés, zéro donnée fictive, devise MAD exacte en centimes).
- **Mise en service DEV** : **En attente d'application SQL** de `supabase/migrations/20261207000008_lot08_finance_cash_reconciliation.sql` sur `jnqxiggbzpbrbuydvlwf`, puis recette fonctionnelle E2E.
