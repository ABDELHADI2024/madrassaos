# RAPPORT DE MISSION — LOT-12 (Ressources humaines et logistique)

- **Branche** : `feat/lot-12-hr-logistics` (worktree isolé `C:\Users\A\Desktop\sms-lot-12`)
- **SHA initial** : `ae97109` (réconcilié avec `bf08669` sur `origin/feat/lot-12-hr-logistics`)
- **Projet Supabase DEV cible** : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- **Migrations créées (à exécuter sur DEV)** :
  1. `supabase/migrations/20261207000012_lot12_hr_logistics_full.sql` (11 tables RH & Logistique)
  2. `supabase/migrations/20261207000013_lot12_hr_logistics_rls_and_rpc.sql` (durcissement RLS `hr_contracts`, `hr_payroll`, `logistics_infirmary` + RPC atomiques `sms_borrow_library_book`, `sms_return_library_book`)

---

## 1. Matrice des corrections (LOT-12-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| Personnel (B) | `hr/actions.ts` utilisait `employee_number`/`hire_date` au lieu de `employee_code`/`hired_on` ; sous-pages `career`, `qualifications`, `recruitment` contenaient des mocks | Alignement schéma `hr_employees`, Server Components réels sur `hr_contracts`, `hr_qualifications`, `hr_recruitment`, RLS restreinte sur `hr_contracts` | `20261207000012`, `20261207000013`, `hr/actions.ts`, `hr/page.tsx`, `hr/career/page.tsx`, `hr/qualifications/page.tsx`, `hr/recruitment/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS (local) / SQL DEV NOT RUN |
| Temps & Congés (C) | `createLeave` sans contrôle de chevauchement ni dates ; `approveLeave` sans filtre `pending` | Validation `validateLeaveDates` & `hasLeaveOverlap`, filtre `.eq('status', 'pending')`, module `M12` obligatoire | `hr/actions.ts`, `domain/hr-logistics.ts` | `hr-logistics.test.ts` | PASS |
| Paie (D) | `hr/payroll/page.tsx` 100 % mockée ; `hr_payroll` lisible par tout membre | Page `hr/payroll/page.tsx` connectée à `hr_payroll`, séparation saisie/validation (`created_by !== user.id`), RLS restreinte RH/Finance/Direction | `20261207000013`, `hr/payroll/page.tsx`, `hr/actions.ts`, `domain/hr-logistics.ts` | `hr-logistics.test.ts` (`computeNetSalaryCents`) | PASS (local) / SQL DEV NOT RUN |
| Transport & Cantine (E) | `transport/page.tsx` et `canteen/page.tsx` étaient des alias sans formulaires ; incompatibilités colonnes (`label`, `service_date`, `items`) | Pages dédiées `transport/page.tsx` (`M07`) et `canteen/page.tsx` (`M08`), contrôle capacité `hasTransportCapacity`, alignement colonnes réelles | `logistics/transport/page.tsx`, `logistics/canteen/page.tsx`, `logistics/actions.ts`, `domain/hr-logistics.ts` | `hr-logistics.test.ts` (`hasTransportCapacity`) | PASS |
| Logistique, Bibliothèque & Infirmerie (F) | `library/page.tsx` alias ; `facilities/page.tsx` et `infirmary/page.tsx` 100 % mockées ; prêt/retour livre non atomique ; RLS infirmerie large | Pages réelles `library/page.tsx` (`M09`), `facilities/page.tsx`, `infirmary/page.tsx`, RPC atomiques `sms_borrow_library_book` / `sms_return_library_book`, `computeStockAfterMovement`, RLS infirmerie restreinte | `20261207000013`, `logistics/library/page.tsx`, `logistics/facilities/page.tsx`, `logistics/infirmary/page.tsx`, `logistics/actions.ts` | `hr-logistics.test.ts` (`computeStockAfterMovement`, `canBorrowLibraryBook`) | PASS (local) / SQL DEV NOT RUN |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets).
- `pnpm test` : **PASS** (103 tests : `types` 2, `i18n` 2, `domain` 59 dont 3 nouveaux tests `src/hr-logistics.test.ts`, `web` 40).
- `pnpm build` : exécuté avant clôture.
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **NOT RUN** (exécuter `20261207000012` puis `20261207000013` dans le SQL Editor DEV).

---

## 3. Verdict

- **Code & Build local** : **PASS** (zéro donnée fictive, interrupteurs `M07`–`M12` et RBAC appliqués).
- **Mise en service DEV** : **En attente d'application SQL** des migrations `20261207000012` et `20261207000013` sur `jnqxiggbzpbrbuydvlwf`.
