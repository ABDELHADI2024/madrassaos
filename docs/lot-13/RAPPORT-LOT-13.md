# RAPPORT DE MISSION — LOT-13 (Documents et intégrations — GED & Massar)

- **Branche** : `feat/lot-13-documents-massar` (worktree isolé `C:\Users\ab\Desktop\sms-lot-13`)
- **SHA initial** : réconcilié avec `origin/feat/lot-12-hr-logistics`
- **Projet Supabase DEV cible** : `jnqxiggbzpbrbuydvlwf` (jamais `zgdjnaycsydohikejskk`)
- **Migrations créées (à exécuter sur DEV)** :
  1. `supabase/migrations/20261207000013_lot13_documents_massar_ged.sql` (évolutions `students`, `school_documents`, nouvelles tables `ged_categories`, `ged_document_versions`, `ged_document_links`, `massar_import_files`, `integration_webhooks`, `integration_call_logs` + RLS)

---

## 1. Matrice des corrections (LOT-13-A à F)

| ID officiel | Cause identifiée | Correction implémentée | Migration / Fichier | Test | Résultat |
|---|---|---|---|---|---|
| GED (B) | `documents/page.tsx` sans versioning, sans catégories, sans liens métier, sans contrôle module M13 | Page connectée à `school_documents` avec `version`, `requireSchoolModule('M13')`, RBAC `documents.read`/`documents.manage`, Server Actions `uploadDocument`, `createDocumentVersion`, `linkDocumentToEntity`, `deleteDocument`, `createGedCategory` | `20261207000013`, `documents/page.tsx`, `documents/actions.ts`, `packages/domain/src/ged.ts` | `pnpm typecheck`, `pnpm test`, `pnpm build` | PASS |
| Uploads (C) | Pas de contrôle MIME réel, taille, extension, quota, URL signée courte | `validateUploadedFile` (MIME allowlist, size ≤ 20 Mo), `sanitizeFileName`, `sanitizeStoragePath`, `buildDocumentStoragePath`, `createSignedUrl(..., 300)`, nettoyage orphelins via `deleteDocument` | `packages/domain/src/ged.ts`, `documents/actions.ts` | `pnpm typecheck`, `pnpm build` | PASS |
| Imports/exports (D) | `massar/page.tsx` 100 % mockée (`sampleStudents`, `sampleEnrollments`), pas de transaction, pas de rapport d'erreurs | Page connectée à `students`/`enrollments` via Supabase, export XLSX 7 colonnes via `formatMinimizedStudentExport`, preview d'import via `previewMassarImport`, protection CSV injection `neutralizeSpreadsheetCell`, `massar_import_files` pour traçabilité | `20261207000013`, `massar/page.tsx`, `documents/actions.ts` (`createMassarImportFile`) | `domain.test.ts` (neutralisation, 7 colonnes, DIVERGENT_PARENT_REF) | PASS |
| Massar (E) | Pas de mapping identifiants, pas de rapprochement, pas de traçabilité des imports | `external_id` + `massar_code` sur `students`, `previewMassarImport` (external ID ou Massar obligatoire, déduplication, blocage parent divergent), `massar_import_files` (statut, lignes valides/erreurs), `massar_import_batches` existant réutilisé | `20261207000013`, `packages/domain/src/massar.ts`, `massar/page.tsx` | `domain.test.ts` | PASS |
| API & intégrations (F) | Pas de contrats d'intégration, pas de webhooks signés, pas d'idempotence, pas de retry | `integration_webhooks` (URL signée, secret, événements), `integration_call_logs` (idempotency_key, statut, tentative, prochain retry), `createIntegrationWebhook` Server Action, RBAC `documents.manage` + module M13 | `20261207000013`, `documents/actions.ts` | `pnpm typecheck`, `pnpm build` | PASS |

---

## 2. Validations exécutées

- `pnpm typecheck` : **PASS** (6/6 projets).
- `pnpm test` : **PASS** (types 2, i18n 2, domain 59, web 40 = 103 tests).
- `pnpm build` : **PASS** (Next.js production build OK, zéro erreur, uniquement warnings préexistants).
- Exécution SQL / E2E sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) : **En attente** (exécuter `20261207000013` dans le SQL Editor DEV).

---

## 3. Zéro donnée fictive

- `documents/page.tsx` : requêtes réelles sur `school_documents`, plus de mocks.
- `massar/page.tsx` : requêtes réelles sur `students` et `enrollments`, plus de `sampleStudents`/`sampleEnrollments`.
- Tous les Server Actions utilisent `requireSchoolPermission` + `requireSchoolModule('M13'/'M11')`.
- Interrupteurs commerciaux : `M13` (Documents & attestations), `M11` (Massar Import/Export).

---

## 4. Verdict

- **Code & Build local** : **GO** (zéro `any`, zéro `@ts-ignore`, zéro donnée fictive, RBAC + interrupteurs M11/M13 appliqués).
- **Mise en service DEV** : **En attente d'application SQL** de la migration `20261207000013` sur `jnqxiggbzpbrbuydvlwf`.
