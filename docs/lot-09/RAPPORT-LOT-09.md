# RAPPORT DE MISSION — LOT-09 (Portail Parent)

- **Branche** : `feat/lot-09-parent-portal` (worktree isolé `C:\Users\A\Desktop\sms-lot-09`)
- **SHA initial** : `87b5ad5` (`origin/feat/lot-13-documents-massar`)
- **Projet Supabase DEV cible** : `sms-pro-dev` (`jnqxiggbzpbrbuydvlwf`)
- **Migration créée (à exécuter sur DEV)** : `supabase/migrations/20261207000009_lot09_parent_portal.sql`

---

## 1. Matrice des corrections (LOT-09-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| COM-PRT-01 / COM1-01 (P0) | `portal/parent/page.tsx` affichait deux enfants fictifs en dur (`Youssef Alami`, `Sara Alami`) sans authentification ni requête Supabase | Remplacement complet par Server Component sur données réelles Supabase via `guardians` + `student_guardians`, sélecteur multi-enfants/multi-écoles trié alphabétiquement et protection IDOR (`selectAuthorizedChild`) | `portal/parent/lib.ts`, `portal/parent/page.tsx`, `domain/parent-portal.ts` | `parent-portal.test.ts` (`selectAuthorizedChild`) | PASS |
| COM-PRT-02 (P0) | Aucun suivi pédagogique parent (notes publiées, devoirs, emploi du temps, assiduité) | Consultation réelle des notes publiées (`published`/`locked` uniquement), devoirs publiés de la classe active, emploi du temps et assiduité | `portal/parent/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS |
| COM1-02 (P0) | `submitAbsenceJustification` utilisait `attendance_id`/`review_status` inexistants, `guardians.single()` sans `school_id`, et aucun upload sécurisé | Alignement sur `attendance_record_id`/`status`, vérification multi-école `verifyParentOfStudent`, upload contrôlé (`validateJustificationAttachment`, PDF/JPG/PNG/WEBP ≤ 5 Mo) dans bucket privé `school-documents` + URLs signées | `portal/parent/actions.ts`, `portal/parent/page.tsx`, `domain/parent-portal.ts` | `parent-portal.test.ts` (`validateJustificationAttachment`) | PASS |
| COM-PRT-03 (P0) | Aucune vue finance parent | Vue finance lecture seule en MAD (`computeParentFinanceSummary`, factures, échéances, paiements/reçus) sans écriture financière directe | `portal/parent/page.tsx`, `domain/parent-portal.ts` | `parent-portal.test.ts` (`computeParentFinanceSummary`) | PASS |
| COM-PRT-04 (P1) | `submitAuthorizationRequest` insérait un message avec `recipient_user_id: ''` (invalide) sans table dédiée | Table `parent_authorizations` avec RLS `is_parent_of_student`, formulaire autorisations et messagerie parent-établissement cloisonnée (`sendParentMessage`) | `20261207000009_lot09_parent_portal.sql`, `portal/parent/actions.ts`, `portal/parent/page.tsx` | `pnpm typecheck`, `pnpm build` | PASS (build) / SQL DEV NOT RUN |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets).
- `pnpm test` : **PASS** (tests unitaires monorepo + nouveaux tests `packages/domain/src/parent-portal.test.ts`).
- `pnpm build` : exécuté avant clôture.
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **NOT RUN** (exécuter `20261207000009_lot09_parent_portal.sql` dans le SQL Editor DEV).

---

## 3. Verdict

- **Code & Build local** : **PASS** (zéro donnée fictive, isolation familiale stricte, upload sécurisé, finance MAD lecture seule).
- **Mise en service DEV** : **En attente d'application SQL** de `supabase/migrations/20261207000009_lot09_parent_portal.sql` sur `jnqxiggbzpbrbuydvlwf`.
