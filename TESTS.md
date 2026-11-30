# Tests V2 — Post Kilo Integration (2026-11-29)

## Exécutés ✅

| Commande | Résultat | Détail |
|----------|----------|--------|
| `pnpm install` | ✅ PASS | 882 packages, lockfile à jour |
| `pnpm approve-builds esbuild` | ✅ PASS | Build script approuvé |
| `pnpm typecheck` | ✅ PASS | 6/6 projets, strict mode, 0 erreurs |
| `pnpm lint` | ✅ PASS | 0 erreurs, flat ESLint config |
| `pnpm test` | ✅ 15/15 | domain:11, types:2, i18n:2 |
| `pnpm build:web` | ✅ PASS | 18 routes, Next.js 15.5.29 |
| `node --test scripts/check-v2.mjs` | ✅ 3/3 | 244 IDs uniques, 9 pôles, 56 modules, migration 0010 existe |

## Couverture Tests Unitaires (Vitest)

### packages/domain (11 tests)
- ✅ Governance & RBAC: canPerformAction (cross-tenant, module deps, permissions, assignments)
- ✅ Governance & RBAC: validateDelegationBounds (privilege escalation prevention)
- ✅ Governance & RBAC: validateSeparationOfDuties (3-actor rule FIN-PAY-05)
- ✅ Governance & RBAC: renameRoleSafely (C01: id/origin/route preserved)
- ✅ Academics C05: roundQuarterPoint, computeSubjectAverage (0 vs absent/exempt/formative)
- ✅ Academics C05: computeGeneralAverage (weighted, quarter-point)
- ✅ Academics C05: computeClassRankings (competition 1224)
- ✅ Academics C06: prepareYearRollover (N+1 isolation, withdrawn→null class)
- ✅ Finance: validateSchoolPayment (cents, idempotency, overpayment, replay)
- ✅ Finance: validateSaasTrialZeroRule (no fictitious trial payment)
- ✅ Massar: neutralizeSpreadsheetCell, formatMinimizedStudentExport (7 cols), previewMassarImport (divergent parent)

### packages/types (2 tests)
- ✅ Catalogue: 244 IDs uniques, 9 pôles, 56 modules
- ✅ IDs historiques uniques

### packages/i18n (2 tests)
- ✅ Dictionnaire FR/AR/EN chargeable
- ✅ Direction RTL pour arabe

## Non Exécutés ⏸️ (Bloqués)

| Test | Blocker |
|------|---------|
| pgTAP / RLS SQL tests | Base DEV non connectée |
| Playwright E2E (9 parcours) | Base DEV + RLS fix + Server Actions |
| Expo mobile tests | Auth + Base DEV + Device |
| Tests de régression historiques (19 points) | Base DEV + RLS fix |
| Tests multi-rôles sécurité (11 points) | Base DEV + RLS fix |
| Tests d'isolation école A/B | Base DEV + RLS fix |

## Recette Prioritaire (Planifiée)

### Phase 1: Base DEV + RLS Fix
1. Appliquer 10 migrations sur Supabase DEV vide
2. Corriger migration 0010: restaurer 25+ policies avec membership checks
3. Exécuter `seed.dev.sql` (plans SaaS)
4. Créer comptes test: Super Admin, Owner A, Owner B, Teacher, Parent, Student, Anonyme

### Phase 2: Tests Négatifs RLS
- Insert école B depuis utilisateur A → REFUSÉ
- Classe A liée à année B → REFUSÉ
- Classe liée à année close → REFUSÉ
- Vérifier absence de mutation (rollback)

### Phase 3: Persistance & Isolation
- Créer année/classe/élève A
- Recharger page (F5) → données persistent
- Reconnexion → données accessibles
- Isolation école A vs B vérifiée
- Isolation année N vs N+1 vérifiée

### Phase 4: Routes Héritées
- Vérifier absence données fictives sur routes prototypes
- Tester permissions avant réactivation modules

### Phase 5: 9 Parcours Métier (E2E Playwright)
1. Plateforme SaaS (Super Admin → Owner)
2. Gouvernance (DG/DP → Staff → Permissions)
3. Organisation Scolaire (Années → Classes → Emplois du temps)
4. Admissions (Candidature → Inscription → Parent)
5. Finance Scolaire (Frais → Factures → Encaissements → Caisse)
6. Pédagogie (Enseignant → Appel → Notes → Bulletins)
7. Parent/Élève (Portails → Infos → Justificatifs)
8. Services (Transport → Cantine → Bibliothèque → RH)
9. Fin d'Année (Clôture → Rollover → Massar → Isolation)

## Critères de Succès

| Critère | Seuil |
|---------|-------|
| Tests unitaires | 100% pass (actuel: 15/15) |
| TypeScript | 0 erreurs (actuel: 0) |
| Lint | 0 erreurs (actuel: 0) |
| Build web | Succès (actuel: ✅) |
| RLS négatifs | 100% blocage attendu |
| 9 Parcours E2E | 100% pass |
| Régressions historiques | 0 régression |
| Mobile | Auth + 4 onglets fonctionnels |