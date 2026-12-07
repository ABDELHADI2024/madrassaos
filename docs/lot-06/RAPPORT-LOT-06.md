# LOT-06 — Administration scolaire & Secrétariat — Rapport de clôture locale
Date : 2026-12-07.  
Branche : `feat/lot-06-school-admin` (créée depuis `feat/lot-05-school-group` @ `70088fb`).  
Projet Supabase DEV officiel : `jnqxiggbzpbrbuydvlwf` (aucune écriture sur `zgdjnaycsydohikejskk`).

---

## 1. Baseline & Prérequis
- **Prérequis LOT-02, LOT-03, LOT-05** : **GO** vérifiés (`e175ca9`, `5f5e521`, `70088fb`).
- **Schéma SQL** : aucune nouvelle migration requise (`academic_years`, `classes`, `admissions`, `students`, `enrollments`, `guardians`, `student_guardians`, `school_documents` et `sms_convert_admission` déjà présents dans `jnqxiggbzpbrbuydvlwf`).

---

## 2. Matrice Exigence → État → Correction → Test → Résultat

| ID officiel | Cause / Écart constaté | Correction appliquée | Fichiers | Test | Résultat |
|---|---|---|---|---|---|
| LOT-06-B (Organisation scolaire) | `years/page.tsx` avec `<form>` imbriqués invalides et sans RBAC ; `classes/page.tsx` sans `requireSchoolPermission('academics.manage')` ni suivi effectif/capacité. | Suppression des `<form>` imbriqués, garde RBAC `academics.manage` / `settings.write`, validation capacité (`1..500`), affichage effectif/capacité et ajustement contrôlé. | `apps/web/src/app/school/academics/years/page.tsx`, `apps/web/src/app/school/academics/classes/page.tsx`, `packages/domain/src/school-admin.ts` | `packages/domain/src/school-admin.test.ts` (4/4) | **PASS** |
| LOT-06-C (Admissions) | `admissions/actions.ts` sans `requireSchoolPermission('admissions.manage')`, sans contrôle de transition (`canTransitionAdmissionStage`) ni de capacité avant conversion. | Garde `requireSchoolPermission`, validation UUID, contrôle des transitions (réouverture `rejected -> reviewing` autorisée, `converted` terminal), contrôle `hasClassCapacity` avant `sms_convert_admission`, filtres recherche/statut. | `apps/web/src/app/school/admissions/actions.ts`, `apps/web/src/app/school/admissions/page.tsx`, `packages/domain/src/school-admin.ts` | `school-admin.test.ts` | **PASS** |
| LOT-06-D (Élèves & inscriptions) | `createStudent` sans `requireSchoolPermission('students.write')` ; `createEnrollment` / `bulkEnrollStudents` sans contrôle de capacité. | Garde `requireSchoolPermission('students.write')` et `requireSchoolPermission('admissions.manage')`, contrôle `hasClassCapacity`, pagination 25/page sur `/school/students`. | `apps/web/src/app/school/students/actions.ts`, `apps/web/src/app/school/students/page.tsx`, `apps/web/src/app/school/admissions/actions.ts` | Compilation & build | **PASS** |
| LOT-06-E (Familles & responsables) | Aucune UI/action pour associer ou retirer un responsable légal sur `/school/students`. | Ajout de `linkGuardianToStudent` (réutilisation par téléphone ou création `guardians` + `student_guardians`) et `unlinkGuardianFromStudent` (scoped `school_id`). | `apps/web/src/app/school/students/actions.ts`, `apps/web/src/app/school/students/page.tsx` | Compilation & build | **PASS** |
| LOT-06-F (Secrétariat & documents) | `documents/page.tsx` sans `requireSchoolPermission('documents.manage')`, sans filtre ni téléchargement signé ; pas d'export CSV élèves. | Garde `documents.manage`, filtre catégorie/recherche, URLs signées (`createSignedUrl`), limite 10 Mo, export CSV élèves avec neutralisation `=+-@`. | `apps/web/src/app/school/documents/page.tsx`, `apps/web/src/app/school/students/students-export-button.tsx`, `packages/domain/src/school-admin.ts` | `school-admin.test.ts` | **PASS** |

---

## 3. Vérifications exécutées localement (2026-12-07)

| Commande | Résultat réel | Détails |
|---|---|---|
| `pnpm typecheck` | **PASS** (exit `0`) | 6/6 workspaces (`packages/types`, `packages/i18n`, `packages/domain`, `packages/ui`, `apps/mobile`, `apps/web`). |
| `pnpm test` | **PASS** (exit `0`) | 13 fichiers / 90 tests réussis (`types` 2/2, `i18n` 2/2, `domain` 46/46, `web` 40/40). |
| `pnpm build` | **PASS** (exit `0`) | Builds TypeScript des 4 packages + `next build` Next.js 15.5.29. |
| Tests E2E / JWT distants DEV | **NOT RUN** | Hors exécution locale sans navigateur/JWT E2E. |

**Verdict : PASS technique local (typecheck 6/6, tests 90/90, build OK) — Prêt pour contre-vérification CTO sur `feat/lot-06-school-admin`.**
