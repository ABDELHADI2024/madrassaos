# MADRASSAOS — Architecture technique (REF-002)

Date : 2026-12-06. Baseline immuable : 5d7b64ca2335783ccb6a86538803104a47a1b38b. Arbre : d745b6a3d86e57bee584e417c12af440a0a72279.
Statut : inventaire exhaustif des chemins, analyse statique partielle. Ce document ne certifie pas le fonctionnement de chaque fichier.

## 1. Architecture et outillage

Monorepo pnpm 11.2.2, Node >=22, TypeScript ^5.7.3, Vitest ^3.0.5 (package.json racine). Deux applications : Next.js Web et React Native Expo SDK 52 Mobile. Quatre packages partagés : domain (academics, finance, governance, massar, saas), types (models, catalogue), i18n (FR/AR/EN), ui (tokens, avatar, modal, select, skeleton, table, toast). Les migrations et la baseline SQL résident dans supabase/. Les scripts et rapports servent à la validation, pas à la preuve automatique de fonctionnement.

## 2. Flux de données observés

- Web : navigateur → route App Router → composant serveur ou Server Action → client @supabase/ssr → PostgreSQL via API Supabase → RLS. Le client serveur utilise NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY, transmet les cookies via getAll/setAll ; l'écriture de cookies peut être ignorée dans un Server Component. Aucun secret service_role ne doit être exposé.
- Contexte : requireSchoolContext appelle auth.getUser, redirige vers /auth/login si absent, lit schools, platform_admins et profiles en parallèle. Sélectionne l'école demandée si visible, sinon la première ; charge academic_years filtrées par school_id, choisit année demandée, active ou première. isPlatformAdmin dérive de platform_admins actif ou profile.role super_admin ; isOwner compare owner_user_id ou admin plateforme. Vérifier la cohérence avec RLS et la sécurité du fallback, notamment lors d'une mutation.
- Abonnement : requireSchoolModule appelle requireSchoolContext, exempte admin plateforme, sinon vérifie isModuleSubscribed sur enabled_modules et redirige vers dashboard si refus. Ce contrôle applicatif ne remplace ni RLS ni autorisation des écritures.
- Mobile : App.tsx → supabaseMobile → Auth et API directe. SecureStore pour persistance de session, autoRefreshToken, detectSessionInUrl false. Variables EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY ; placeholders si absentes. Login email/mot de passe, getSession et onAuthStateChange. Lecture des écoles visibles, sélection active, comptage students, attendance_records et school_invoices par school_id. Pas de preuve de souscription Realtime dans le flux lu.
- Cible : validation des entrées, contexte explicite école/année, contrôle des droits et modules à chaque mutation, RPC atomiques pour opérations critiques, RLS en dernier rempart, erreurs structurées, audit et tests négatifs. Ce flux cible n'est pas une affirmation d'implémentation uniforme.

## 3. Cartographie des routes et modules

Correspondances observées dans module-guard.ts : M03 academics/homework/year-transition/grades ; M02 admissions ; M04 attendance/discipline ; M05 finance ; M06 communication ; M07 transport et fallback logistics ; M08 canteen ; M09 library ; M10 activities ; M11 massar ; M12 hr ; M13 documents. M01 et M14 ne figurent pas dans cette table de préfixes ; cela ne prouve pas leur absence de contrôle ailleurs. Les routes spécifiques logistiques précèdent le fallback. Vérifier chaque appel effectif et les Server Actions.

### Routes Web (76 fichiers)

| Route | Source | Type |
|---|---|---|
| /auth/accept-invitation | `apps/web/src/app/auth/accept-invitation/page.tsx` | Page |
| /auth/callback | `apps/web/src/app/auth/callback/route.ts` | Handler |
| /auth/continue | `apps/web/src/app/auth/continue/page.tsx` | Page |
| /auth/login | `apps/web/src/app/auth/login/page.tsx` | Page |
| /auth/owner-invitation | `apps/web/src/app/auth/owner-invitation/page.tsx` | Page |
| /auth/set-password | `apps/web/src/app/auth/set-password/page.tsx` | Page |
| /group | `apps/web/src/app/group/page.tsx` | Page |
| /group/policies | `apps/web/src/app/group/policies/page.tsx` | Page |
| / | `apps/web/src/app/page.tsx` | Page |
| /platform | `apps/web/src/app/platform/page.tsx` | Page |
| /portal/parent | `apps/web/src/app/portal/parent/page.tsx` | Page |
| /portal/student | `apps/web/src/app/portal/student/page.tsx` | Page |
| /portal/student/timetable | `apps/web/src/app/portal/student/timetable/page.tsx` | Page |
| /portal/teacher/attendance | `apps/web/src/app/portal/teacher/attendance/page.tsx` | Page |
| /portal/teacher/homework | `apps/web/src/app/portal/teacher/homework/page.tsx` | Page |
| /portal/teacher | `apps/web/src/app/portal/teacher/page.tsx` | Page |
| /school/academics/classes | `apps/web/src/app/school/academics/classes/page.tsx` | Page |
| /school/academics/competencies | `apps/web/src/app/school/academics/competencies/page.tsx` | Page |
| /school/academics/evaluations | `apps/web/src/app/school/academics/evaluations/page.tsx` | Page |
| /school/academics/exams | `apps/web/src/app/school/academics/exams/page.tsx` | Page |
| /school/academics | `apps/web/src/app/school/academics/page.tsx` | Page |
| /school/academics/programs | `apps/web/src/app/school/academics/programs/page.tsx` | Page |
| /school/academics/subjects | `apps/web/src/app/school/academics/subjects/page.tsx` | Page |
| /school/academics/timetable | `apps/web/src/app/school/academics/timetable/page.tsx` | Page |
| /school/academics/years | `apps/web/src/app/school/academics/years/page.tsx` | Page |
| /school/admissions/enrollments | `apps/web/src/app/school/admissions/enrollments/page.tsx` | Page |
| /school/admissions | `apps/web/src/app/school/admissions/page.tsx` | Page |
| /school/attendance | `apps/web/src/app/school/attendance/page.tsx` | Page |
| /school/catalog | `apps/web/src/app/school/catalog/page.tsx` | Page |
| /school/communication/messages | `apps/web/src/app/school/communication/messages/page.tsx` | Page |
| /school/communication/notifications | `apps/web/src/app/school/communication/notifications/page.tsx` | Page |
| /school/communication | `apps/web/src/app/school/communication/page.tsx` | Page |
| /school/communication/tasks | `apps/web/src/app/school/communication/tasks/page.tsx` | Page |
| /school/dashboard | `apps/web/src/app/school/dashboard/page.tsx` | Page |
| /school/discipline | `apps/web/src/app/school/discipline/page.tsx` | Page |
| /school/documents | `apps/web/src/app/school/documents/page.tsx` | Page |
| /school/finance/accounting | `apps/web/src/app/school/finance/accounting/page.tsx` | Page |
| /school/finance/budgets | `apps/web/src/app/school/finance/budgets/page.tsx` | Page |
| /school/finance/cash | `apps/web/src/app/school/finance/cash/page.tsx` | Page |
| /school/finance/expenses | `apps/web/src/app/school/finance/expenses/page.tsx` | Page |
| /school/finance/fees | `apps/web/src/app/school/finance/fees/page.tsx` | Page |
| /school/finance/invoices | `apps/web/src/app/school/finance/invoices/page.tsx` | Page |
| /school/finance | `apps/web/src/app/school/finance/page.tsx` | Page |
| /school/finance/payments | `apps/web/src/app/school/finance/payments/page.tsx` | Page |
| /school/governance/approvals | `apps/web/src/app/school/governance/approvals/page.tsx` | Page |
| /school/governance/audit | `apps/web/src/app/school/governance/audit/page.tsx` | Page |
| /school/governance/delegations | `apps/web/src/app/school/governance/delegations/page.tsx` | Page |
| /school/governance/memberships | `apps/web/src/app/school/governance/memberships/page.tsx` | Page |
| /school/governance/org | `apps/web/src/app/school/governance/org/page.tsx` | Page |
| /school/governance | `apps/web/src/app/school/governance/page.tsx` | Page |
| /school/governance/permissions | `apps/web/src/app/school/governance/permissions/page.tsx` | Page |
| /school/governance/privacy | `apps/web/src/app/school/governance/privacy/page.tsx` | Page |
| /school/governance/roles | `apps/web/src/app/school/governance/roles/page.tsx` | Page |
| /school/governance/security | `apps/web/src/app/school/governance/security/page.tsx` | Page |
| /school/grades | `apps/web/src/app/school/grades/page.tsx` | Page |
| /school/homework | `apps/web/src/app/school/homework/page.tsx` | Page |
| /school/hr/career | `apps/web/src/app/school/hr/career/page.tsx` | Page |
| /school/hr/employees | `apps/web/src/app/school/hr/employees/page.tsx` | Page |
| /school/hr/leaves | `apps/web/src/app/school/hr/leaves/page.tsx` | Page |
| /school/hr | `apps/web/src/app/school/hr/page.tsx` | Page |
| /school/hr/payroll | `apps/web/src/app/school/hr/payroll/page.tsx` | Page |
| /school/hr/qualifications | `apps/web/src/app/school/hr/qualifications/page.tsx` | Page |
| /school/hr/recruitment | `apps/web/src/app/school/hr/recruitment/page.tsx` | Page |
| /school/logistics/activities | `apps/web/src/app/school/logistics/activities/page.tsx` | Page |
| /school/logistics/canteen | `apps/web/src/app/school/logistics/canteen/page.tsx` | Page |
| /school/logistics/facilities | `apps/web/src/app/school/logistics/facilities/page.tsx` | Page |
| /school/logistics/infirmary | `apps/web/src/app/school/logistics/infirmary/page.tsx` | Page |
| /school/logistics/library | `apps/web/src/app/school/logistics/library/page.tsx` | Page |
| /school/logistics | `apps/web/src/app/school/logistics/page.tsx` | Page |
| /school/logistics/transport | `apps/web/src/app/school/logistics/transport/page.tsx` | Page |
| /school/massar | `apps/web/src/app/school/massar/page.tsx` | Page |
| /school/settings/branding | `apps/web/src/app/school/settings/branding/page.tsx` | Page |
| /school/students | `apps/web/src/app/school/students/page.tsx` | Page |
| /school/tasks | `apps/web/src/app/school/tasks/page.tsx` | Page |
| /school/workspace | `apps/web/src/app/school/workspace/page.tsx` | Page |
| /school/year-transition | `apps/web/src/app/school/year-transition/page.tsx` | Page |

### Server Actions (19 fichiers)

- `apps/web/src/app/actions.ts`
- `apps/web/src/app/auth/accept-invitation/actions.ts`
- `apps/web/src/app/auth/set-password/actions.ts`
- `apps/web/src/app/platform/actions.ts`
- `apps/web/src/app/portal/parent/actions.ts`
- `apps/web/src/app/portal/student/actions.ts`
- `apps/web/src/app/portal/teacher/actions.ts`
- `apps/web/src/app/school/academics/actions.ts`
- `apps/web/src/app/school/admissions/actions.ts`
- `apps/web/src/app/school/attendance/actions.ts`
- `apps/web/src/app/school/communication/actions.ts`
- `apps/web/src/app/school/finance/actions.ts`
- `apps/web/src/app/school/governance/actions.ts`
- `apps/web/src/app/school/grades/actions.ts`
- `apps/web/src/app/school/hr/actions.ts`
- `apps/web/src/app/school/logistics/actions.ts`
- `apps/web/src/app/school/students/actions.ts`
- `apps/web/src/app/school/tasks/actions.ts`
- `apps/web/src/app/school/workspace/actions.ts`

## 4. Mobile : écrans et limites

App.tsx utilise un état local TabKey : home, grades, payments, context. Ce sont des onglets, pas des routes Expo Router. Login et état non configuré sont conditionnels. Home affiche des compteurs réels accessibles via RLS ; grades indique que le détail n'est pas disponible ; payments affiche un compteur de factures, pas un parcours de paiement ; context permet le contexte établissement (à vérifier intégralement). Branding via commercial_name/name et primary_color ; sélecteur FR/AR/EN et direction RTL partielle. Aucun parcours multi-rôles complet démontré. Risques : erreurs des trois requêtes de comptage non traitées explicitement, valeurs zéro masquant un échec, état de compteurs à réinitialiser lors du changement de session/école, absence de preuve de recette Android/iOS. Cible : navigation par rôle, contexte enfant/école/année, cache isolé, gestion hors ligne et erreurs, notifications et pièces jointes sécurisées.

- `apps/mobile/App.tsx`
- `apps/mobile/app.json`
- `apps/mobile/eas.json`
- `apps/mobile/index.ts`
- `apps/mobile/metro.config.js`
- `apps/mobile/package.json`
- `apps/mobile/src/lib/supabase.ts`
- `apps/mobile/tsconfig.json`

## 5. Écarts issus de l'autopsie précédente (à revalider)

- Groupe et parent : données fictives dans les pages d'accueil.
- Enseignant : planning réel, actions affichées sans parcours complet ; étudiant : devoirs/notes/présences réels mais filtrage et pièces jointes à vérifier.
- Caisse : montants saisis en centimes alors que l'affichage est en MAD ; rapprochement et contexte année à contrôler.
- Messages école : réexport de la page parent du dossier communication ; vérifier la fonctionnalité réellement exposée.
- Les pages présentes et les statuts du catalogue ne prouvent pas l'exécution métier.
- Aucun test ni build exécuté dans cette mission ; aucune interrogation SQL.

## 6. Validation et exploitation

Scripts racine : dev:web, dev:mobile, build, build:web, typecheck, lint, test, test:routes, test:v4, test:domain, test:i18n, test:types, test:auth-http. test:v4 enchaîne typecheck, lint, test, build:web et test-supabase-integration.mjs. Les workflows, scripts et tests présents sont listés ci-dessous. Exiger CI verte sur le commit cible, tests authentifiés multi-écoles et multi-rôles, contrôle des modules désactivés, tests d'erreurs et de concurrence, recette mobile sur appareils réels. Les contrôles SQL détaillés relèvent de REF-003/004.

## 7. Inventaire intégral des fichiers

Total : 401 blobs, arbre récursif non tronqué. Les SHA sont ceux des blobs Git ; les tailles sont en octets. Inventaire de présence uniquement, pas une lecture intégrale des contenus.

- .gitattributes : 1
- .github : 2
- .gitignore : 1
- .npmrc : 1
- AGENTS.md : 1
- CHANGELOG.md : 1
- FUNCTIONAL-COVERAGE-V4.csv : 1
- INSTALLATION-V4.md : 1
- INTEGRATION_REPORT.md : 1
- PASSATION-V4.md : 1
- PASSATION.md : 1
- PROJECT-STATUS.md : 1
- RAPPORT-FINAL-CORRECTIONS-RECETTE-V5.md : 1
- RAPPORT-RECETTE-PROPRIETAIRE-V5-FINAL.md : 1
- RAPPORT-RECETTE-PROPRIETAIRE-V5.md : 1
- RAPPORT-V4.md : 1
- RAPPORT-V5-CORRECTIF.md : 1
- RAPPORT-V5-ULTRA.md : 1
- RAPPORT-V5.md : 1
- RAPPORT.md : 1
- README.md : 1
- SUPABASE-V4.md : 1
- TESTS.md : 1
- apps : 143
- catalogue : 1
- check-migrations.js : 1
- check-schema.js : 1
- docs : 9
- package.json : 1
- packages : 31
- pnpm-lock.yaml : 1
- pnpm-workspace.yaml : 1
- reports : 50
- scripts : 20
- supabase : 117
- tsconfig.base.json : 1

| # | Chemin | Octets | SHA blob |
|---:|---|---:|---|
| 1 | `.gitattributes` | 66 | `dfe0770424b2a19faf507a501ebfc23be8f54e7b` |
| 2 | `.github/workflows/mobile-eas-build.yml` | 2085 | `d9f58898f79c820db9fd4356971d78d66898acb4` |
| 3 | `.github/workflows/supabase-integration.yml` | 2869 | `99b4d2787c9cf07cad57c20d38651664cbb92bd1` |
| 4 | `.gitignore` | 777 | `a6bf8bfa639ed81bdcb648426f28ebdce227f14b` |
| 5 | `.npmrc` | 58 | `5e3b938636ec17ed48594dc903539e98fde66d27` |
| 6 | `AGENTS.md` | 4309 | `33c4d84c09c7a1c8c210d16ab3467e40ade969db` |
| 7 | `CHANGELOG.md` | 3313 | `412c296d0d3cb182bede88fdc6b057dc1493bf5d` |
| 8 | `FUNCTIONAL-COVERAGE-V4.csv` | 56892 | `956544ac108c3931a361e7136d2f48eadf64c26c` |
| 9 | `INSTALLATION-V4.md` | 399 | `0d0bc49bd0ec719127c1521338eec29876092bcc` |
| 10 | `INTEGRATION_REPORT.md` | 7253 | `4f69efd7d3880f965f67275a0384729a9873b62d` |
| 11 | `PASSATION-V4.md` | 437 | `db6eed82d865c46b7cfb206bd3a546549d236314` |
| 12 | `PASSATION.md` | 3175 | `384e356caa07fe08e6444fbf94340b1813124986` |
| 13 | `PROJECT-STATUS.md` | 4924 | `6e8fe30e34fdfa905778a26950ed704dba0e76be` |
| 14 | `RAPPORT-FINAL-CORRECTIONS-RECETTE-V5.md` | 10798 | `f40404e05b56d2cb30325daec6da49f1e638adc4` |
| 15 | `RAPPORT-RECETTE-PROPRIETAIRE-V5-FINAL.md` | 7882 | `502fe988dd8698c39f741b472b69a3f1202eccd8` |
| 16 | `RAPPORT-RECETTE-PROPRIETAIRE-V5.md` | 15160 | `48bf4d9322dfe516287e8abdd3facdece04bfa81` |
| 17 | `RAPPORT-V4.md` | 1085 | `be47985f36cf61f97e309c668d5279f118039257` |
| 18 | `RAPPORT-V5-CORRECTIF.md` | 680 | `97726ef2799358cb8c505166e45176d11906c623` |
| 19 | `RAPPORT-V5-ULTRA.md` | 1918 | `29ba1da2f38567cd79e50da79fcca646f1963f39` |
| 20 | `RAPPORT-V5.md` | 2059 | `56aabd4f50dafafd688dcb40b6889bb14fec4fc1` |
| 21 | `RAPPORT.md` | 3414 | `d85c0130e375640badb7ea90f9a0dc81f0118c44` |
| 22 | `README.md` | 2983 | `207c95218bf02b1f90f4000cc6c8e2d9aca7f6f7` |
| 23 | `SUPABASE-V4.md` | 753 | `a22f12e4c716517caafa33800d10859fbc5d431f` |
| 24 | `TESTS.md` | 4131 | `f0b779511d49834b9436f10bd34f11e36366b358` |
| 25 | `apps/mobile/App.tsx` | 12986 | `932bff646de8a41f60a13c341466af898b29efa1` |
| 26 | `apps/mobile/app.json` | 440 | `65c096dceff4830c5f20059f77201483209e43e7` |
| 27 | `apps/mobile/eas.json` | 602 | `ba3e4c15c1653c4c425db952a6050ef1d4855789` |
| 28 | `apps/mobile/index.ts` | 100 | `5fd059fd067464cb23bb01b09db1891b15520310` |
| 29 | `apps/mobile/metro.config.js` | 336 | `475e11d61a5a532983d6df3c19dd16f63f47f49d` |
| 30 | `apps/mobile/package.json` | 714 | `064be83bf93c5081732e49cb1a6a6cdfd8132664` |
| 31 | `apps/mobile/src/lib/supabase.ts` | 744 | `f61038642099e821696e6150c922d04c793809ff` |
| 32 | `apps/mobile/tsconfig.json` | 211 | `43787c123b80cd4179905e654d8cce264e39fe09` |
| 33 | `apps/web/eslint.config.mjs` | 536 | `46ba9ae5632a4be34240970b80e16f319b036fb6` |
| 34 | `apps/web/next-env.d.ts` | 262 | `830fb594ca2970a827555c28a253b097367e08d8` |
| 35 | `apps/web/next.config.ts` | 197 | `833b4a4b187ae4b0af068f5119198823c79b37eb` |
| 36 | `apps/web/package.json` | 1179 | `be9584942415437094558a8dcb88a7d1dd796418` |
| 37 | `apps/web/playwright.config.ts` | 1592 | `a7c143b803fd5d4e778fbb3257391aeffba32de1` |
| 38 | `apps/web/postcss.config.mjs` | 81 | `2aa7205d4b402a1bdfbe07110c61df920b370066` |
| 39 | `apps/web/src/app/actions.ts` | 1036 | `c479824826fea90ee471157928971cb066b43210` |
| 40 | `apps/web/src/app/auth/accept-invitation/actions.ts` | 1073 | `c09af47d69adc07be66ebe945a6d8044e7e2572d` |
| 41 | `apps/web/src/app/auth/accept-invitation/page.tsx` | 4024 | `8150674198bf329ad214374b44d6b63efc3a6b2a` |
| 42 | `apps/web/src/app/auth/callback/route.test.ts` | 7370 | `9cc2fe45371293eded8f7d166abe7418246755d3` |
| 43 | `apps/web/src/app/auth/callback/route.ts` | 4459 | `801f78a98731564617417c4f71da42f0d9d9b2b3` |
| 44 | `apps/web/src/app/auth/continue/page.tsx` | 944 | `cff6ed71b47b90b990bc13360434ed448b080d4f` |
| 45 | `apps/web/src/app/auth/login/page.tsx` | 4754 | `7f9d1944f15dfc7921170b765839ef9332ee537f` |
| 46 | `apps/web/src/app/auth/owner-invitation/page.tsx` | 706 | `6630d8e215fe8147b9df124327305b19ae9414d0` |
| 47 | `apps/web/src/app/auth/set-password/actions.test.ts` | 3350 | `64c6665edb7432d46714d90bd689b6a74aa422bc` |
| 48 | `apps/web/src/app/auth/set-password/actions.ts` | 2807 | `6612c2adb624ffea5e77b6f8a8dbb9a9755f581a` |
| 49 | `apps/web/src/app/auth/set-password/page.tsx` | 7385 | `bf24332df71538b0069307156b0d9d8bb9a6d1e3` |
| 50 | `apps/web/src/app/globals.css` | 6216 | `912bb7c8e4157fc331cfbdb8ae91749b42b03545` |
| 51 | `apps/web/src/app/group/page.tsx` | 1679 | `8d2a2d19a0969b2ff6babb4f0e6571b77805454b` |
| 52 | `apps/web/src/app/group/policies/page.tsx` | 17982 | `e6ce88d991b84f6bdf3b17d02ffac8b43194100b` |
| 53 | `apps/web/src/app/layout.tsx` | 697 | `34a19083787be622e7909b6519c262f982334835` |
| 54 | `apps/web/src/app/page.tsx` | 12942 | `14ad0e52ee30aa23074a8ef93142e4f211868a69` |
| 55 | `apps/web/src/app/platform/actions.ts` | 22258 | `dc0fd89c7d47224b26ea9e7afc7dd31bddd88c6e` |
| 56 | `apps/web/src/app/platform/page.tsx` | 30325 | `8232af1d141857249b8c43f865dde5f61258cdcc` |
| 57 | `apps/web/src/app/portal/parent/actions.ts` | 3343 | `047a7f1799bfc493c11e68ea804a0f180ae51fa2` |
| 58 | `apps/web/src/app/portal/parent/page.tsx` | 1724 | `5e4326c3b220a23e1f6f7cfe65cf7515da523d9e` |
| 59 | `apps/web/src/app/portal/student/actions.ts` | 1639 | `2d3b1a664ef72e224b8070390d5e62f9731da550` |
| 60 | `apps/web/src/app/portal/student/page.tsx` | 4349 | `e317af47b4fba9246feb8d98f9cab43b30059fbb` |
| 61 | `apps/web/src/app/portal/student/timetable/page.tsx` | 1962 | `d8f441781b37057c3f70de586487c338918ed486` |
| 62 | `apps/web/src/app/portal/teacher/actions.ts` | 8102 | `0302e733b1f259816cd7734ff138fd2ab714f979` |
| 63 | `apps/web/src/app/portal/teacher/attendance/page.tsx` | 1290 | `52dce3b2bfac2ec5f3bd6bd2114ecf8ff1ced2e5` |
| 64 | `apps/web/src/app/portal/teacher/homework/page.tsx` | 1295 | `2160f4b4ce5a9177ac869181ebd1cf9ad5260435` |
| 65 | `apps/web/src/app/portal/teacher/page.tsx` | 1743 | `072e80d99ee14eac280259c9d4da4aef9125bd2e` |
| 66 | `apps/web/src/app/school/academics/actions.ts` | 10982 | `d436c564d4c2d0357ff268df5111e2ad0960d30d` |
| 67 | `apps/web/src/app/school/academics/classes/page.tsx` | 4712 | `090f9b251a71b448df4c45fd02d8fb6bc26e2009` |
| 68 | `apps/web/src/app/school/academics/competencies/page.tsx` | 4577 | `2874a45772eb9820b8965cfa01d08565ac2615d8` |
| 69 | `apps/web/src/app/school/academics/evaluations/page.tsx` | 4551 | `249abf85c00c25695941c5953f6ed8380d0650ec` |
| 70 | `apps/web/src/app/school/academics/exams/page.tsx` | 24392 | `2220df2bfe1b36c7ca815508ab27faf54689874c` |
| 71 | `apps/web/src/app/school/academics/page.tsx` | 3750 | `f6ab0964192ab6d59ad4cef137b0434e2bcf4052` |
| 72 | `apps/web/src/app/school/academics/programs/page.tsx` | 16659 | `0b70386cfe306b0b2ee34f5a169163efaf279572` |
| 73 | `apps/web/src/app/school/academics/subjects/page.tsx` | 4379 | `1ca469845df077861b8e2057cfe9e9d72d1f03f6` |
| 74 | `apps/web/src/app/school/academics/timetable/page.tsx` | 4837 | `f576c9ca4532728cb4e88de649522b47584d7dc9` |
| 75 | `apps/web/src/app/school/academics/years/page.tsx` | 6731 | `b90e4c15209a68704d74506cdd413c7829dca311` |
| 76 | `apps/web/src/app/school/admissions/actions.ts` | 8794 | `50d0d3996d396647da89f6a547803c115dd81803` |
| 77 | `apps/web/src/app/school/admissions/enrollments/page.tsx` | 4183 | `4d1f677085d903f946eecc26dd40056a45f0d915` |
| 78 | `apps/web/src/app/school/admissions/page.tsx` | 11044 | `4937613453c715a305438cbf6e321890b2ba9493` |
| 79 | `apps/web/src/app/school/attendance/actions.ts` | 7732 | `4186612b6c1517468f2f46b856a698d69fb2a98f` |
| 80 | `apps/web/src/app/school/attendance/page.tsx` | 20115 | `e2c8be9da7a464bfd8f3f526fac9138633b2df6d` |
| 81 | `apps/web/src/app/school/catalog/page.tsx` | 406 | `550e85ea9c378e8b68845d21ba2e2e76c4de5b19` |
| 82 | `apps/web/src/app/school/communication/actions.ts` | 5307 | `c3d10f23d4c8cff6d4272d3aa2c0bdf1112cfbe8` |
| 83 | `apps/web/src/app/school/communication/messages/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 84 | `apps/web/src/app/school/communication/notifications/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 85 | `apps/web/src/app/school/communication/page.tsx` | 4780 | `e4f582946a8b81c9b05bc44505c42cba5a5b6e86` |
| 86 | `apps/web/src/app/school/communication/tasks/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 87 | `apps/web/src/app/school/dashboard/page.tsx` | 8241 | `f6e831ac1e348705e0a0724bbdf7078a9e4da2ea` |
| 88 | `apps/web/src/app/school/discipline/page.tsx` | 4373 | `fa83f410396dcadbb0757c081a74a0f0847416fa` |
| 89 | `apps/web/src/app/school/documents/page.tsx` | 4604 | `066c9c1714ea304cfc7a695a8f36a996079508c4` |
| 90 | `apps/web/src/app/school/finance/accounting/page.tsx` | 27934 | `f77d7dd96683a72daa646d0828e4228f93da0d80` |
| 91 | `apps/web/src/app/school/finance/actions.ts` | 11885 | `3d68f68f0929b34eb8bdcf1b9f59ff5676ce1c77` |
| 92 | `apps/web/src/app/school/finance/budgets/page.tsx` | 29819 | `32c2e8f7a29b878a355c7e900478dd7be5f4afef` |
| 93 | `apps/web/src/app/school/finance/cash/page.tsx` | 5987 | `f6687433b9c49786961f9f70dbf59ac45c77dced` |
| 94 | `apps/web/src/app/school/finance/expenses/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 95 | `apps/web/src/app/school/finance/fees/page.tsx` | 8779 | `7e9033ca03af9f407aa7462d75eb41f23a39494b` |
| 96 | `apps/web/src/app/school/finance/invoices/page.tsx` | 7980 | `f586955e713230e160b8f9e5d15390a25a86ef99` |
| 97 | `apps/web/src/app/school/finance/page.tsx` | 4451 | `2a295f7a3cd6baf157b8b77e7342c4722e19adce` |
| 98 | `apps/web/src/app/school/finance/payments/page.tsx` | 7061 | `ecd0d447ee98860577f3c7fe5debb320986d6abb` |
| 99 | `apps/web/src/app/school/governance/actions.ts` | 10458 | `616682ba50390b1a0e3753fc52cea14971c3759a` |
| 100 | `apps/web/src/app/school/governance/approvals/page.tsx` | 3508 | `37968d1f2a6d0d1459ee26feb74b13a2b7f1f465` |
| 101 | `apps/web/src/app/school/governance/audit/page.tsx` | 11097 | `ab41f9f6016941105a1fdd5481795b74f21f4b6c` |
| 102 | `apps/web/src/app/school/governance/delegations/page.tsx` | 4563 | `254f27832236340f7703ecdfae073cb9ee72d804` |
| 103 | `apps/web/src/app/school/governance/memberships/page.tsx` | 8497 | `8b289706c5ae4a99ff0289c5b8e91a1a12020a03` |
| 104 | `apps/web/src/app/school/governance/org/page.tsx` | 11527 | `4afc88e80ad0d24753375237498a5759a4899758` |
| 105 | `apps/web/src/app/school/governance/page.tsx` | 4723 | `73dbf67f58481561f775d3cb66b08d4044d89201` |
| 106 | `apps/web/src/app/school/governance/permissions/page.tsx` | 11789 | `41105af742b6e093640c76df2d18bd217ee79554` |
| 107 | `apps/web/src/app/school/governance/privacy/page.tsx` | 31890 | `a460a0ccb43f50d1a9d66e496a6724b8ca7ae679` |
| 108 | `apps/web/src/app/school/governance/roles/page.tsx` | 7493 | `21c8c65b93b8aec28b71f2c7536b76c326ecb5b5` |
| 109 | `apps/web/src/app/school/governance/security/page.tsx` | 29931 | `94337e3c4661942c6401c7bfe4cda1835d43f271` |
| 110 | `apps/web/src/app/school/grades/actions.ts` | 8851 | `ffaba6f66d759bba974332f4015dc29d3a1655a0` |
| 111 | `apps/web/src/app/school/grades/page.tsx` | 6389 | `ca5516e34f692bdda347d8e02963785ff68fae01` |
| 112 | `apps/web/src/app/school/homework/page.tsx` | 4327 | `b4a9d5538dee2dc615f6798625543b4848724ba8` |
| 113 | `apps/web/src/app/school/hr/actions.ts` | 4439 | `6a8bea58a0f5be0d6442409c186bbb11e8fad8b6` |
| 114 | `apps/web/src/app/school/hr/career/page.tsx` | 16441 | `9ca72870ce37d5e81c1c5df549fffa1e8d93bf60` |
| 115 | `apps/web/src/app/school/hr/employees/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 116 | `apps/web/src/app/school/hr/leaves/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 117 | `apps/web/src/app/school/hr/page.tsx` | 5768 | `3ba5f1f3ce35eb4749486862d9c2250d59c5ffb5` |
| 118 | `apps/web/src/app/school/hr/payroll/page.tsx` | 27065 | `c350b56405226d815012d3e9063b46e5daded5cb` |
| 119 | `apps/web/src/app/school/hr/qualifications/page.tsx` | 16828 | `310511a200d25817852a15721910eaf7215e6f54` |
| 120 | `apps/web/src/app/school/hr/recruitment/page.tsx` | 25873 | `e9c5c4b498fab5ac9f7777fe28fa3ab764537b22` |
| 121 | `apps/web/src/app/school/logistics/actions.ts` | 10641 | `86a33260dd9fa0cd66a68d1a0074e2e01b3736c9` |
| 122 | `apps/web/src/app/school/logistics/activities/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 123 | `apps/web/src/app/school/logistics/canteen/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 124 | `apps/web/src/app/school/logistics/facilities/page.tsx` | 18984 | `48b927ab33aaafc57c5335867fda38bcd9e9908e` |
| 125 | `apps/web/src/app/school/logistics/infirmary/page.tsx` | 34615 | `a12c72e799b0eab7fdda3203a103fd2bca014517` |
| 126 | `apps/web/src/app/school/logistics/library/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 127 | `apps/web/src/app/school/logistics/page.tsx` | 1739 | `27007c93d2fb5f2825cc37a6d2f945ed21e4a1b6` |
| 128 | `apps/web/src/app/school/logistics/transport/page.tsx` | 75 | `f0c71367a36251445a242e13eab2e57497854670` |
| 129 | `apps/web/src/app/school/massar/page.tsx` | 4749 | `36d7d6610dec1d91a18bd950577c602ac24a0eeb` |
| 130 | `apps/web/src/app/school/settings/branding/page.tsx` | 4961 | `a3889738cef3e2e69c676fc9851bfd6c50fa4a1c` |
| 131 | `apps/web/src/app/school/students/actions.ts` | 1939 | `9b7ceaf1f6cd15d14b3cf18ce50433ba1f099ed6` |
| 132 | `apps/web/src/app/school/students/page.tsx` | 7856 | `d56b914aca26954a57547d948bb1fcad56299903` |
| 133 | `apps/web/src/app/school/tasks/actions.ts` | 3158 | `77cf6d063602121959ab955b7bc3041d93fce8ea` |
| 134 | `apps/web/src/app/school/tasks/page.tsx` | 7689 | `2687f0b02cc85fadd738a261af18aab06a8ca748` |
| 135 | `apps/web/src/app/school/workspace/actions.ts` | 8941 | `864d576a8555cfeee6e753505f28bc2dc7f36371` |
| 136 | `apps/web/src/app/school/workspace/page.tsx` | 4403 | `66a8373414047c5f683b97a61ce251227879fa05` |
| 137 | `apps/web/src/app/school/year-transition/page.tsx` | 4434 | `79a8f5dacdf1c4b04cd63c2539ab04fe95052bc9` |
| 138 | `apps/web/src/components/app-provider.tsx` | 1929 | `f628ca55a52e4cd9db4a11b6dde98b2f63088dc2` |
| 139 | `apps/web/src/components/app-shell.tsx` | 12650 | `5b5b223b88a9c7f99a7eb71d025cbd028ffd3989` |
| 140 | `apps/web/src/components/ui/avatar.tsx` | 2991 | `bd97b032f27a3bb4309d2b40e02fc1da2b42d89c` |
| 141 | `apps/web/src/components/ui/badge.tsx` | 1005 | `93dc243fa99a7d6193ea57a35533565987193788` |
| 142 | `apps/web/src/components/ui/button.tsx` | 1480 | `597247b75913b8394f75d31ef153e6b685738301` |
| 143 | `apps/web/src/components/ui/card.tsx` | 1056 | `3a51e1c060315ff5e08db81e545c8c48cd6b050c` |
| 144 | `apps/web/src/components/ui/input.tsx` | 610 | `c45b69e0a2d080dc13c228cecf6729f3e3495680` |
| 145 | `apps/web/src/components/ui/modal.tsx` | 7867 | `893ca510eb648df5eaa8d1e8d762553bae87d711` |
| 146 | `apps/web/src/components/ui/select.tsx` | 16079 | `628396aaa7ddc296b9cfaba2c0c083c9c603a465` |
| 147 | `apps/web/src/components/ui/skeleton.tsx` | 3296 | `4b83f6104eaac4d65214b73137f3015f7db9eefa` |
| 148 | `apps/web/src/components/ui/table.tsx` | 8131 | `6de5e2291e2f59dd2787b2aa42fa0fd4ab81d76d` |
| 149 | `apps/web/src/components/ui/tabs.tsx` | 2637 | `e6b062e1c464c64822f1bfbe086ef415ebf2d3de` |
| 150 | `apps/web/src/components/ui/toast.tsx` | 5315 | `1e2fc88c46fcd60fa5d6cf22b23c24009accc895` |
| 151 | `apps/web/src/lib/module-guard.ts` | 1843 | `5461d6af4411072cf8010b441cf4d2069a63a0d6` |
| 152 | `apps/web/src/lib/owner-invitation.test.ts` | 4601 | `49344021d567215d379ad13d273164cffec6383e` |
| 153 | `apps/web/src/lib/owner-invitation.ts` | 2539 | `cf4f03a408e38a0eaea7cfd69acd785170e251c6` |
| 154 | `apps/web/src/lib/school-context.ts` | 2466 | `2bf47f687c3bd7ea1426e3515d0bf4e96cffb1b7` |
| 155 | `apps/web/src/lib/session-view.ts` | 1489 | `4f2c7578e48e83cf75d8ebf7dbd8a5f92f6f6218` |
| 156 | `apps/web/src/lib/supabase/client.ts` | 273 | `40da62803bbdef44e94fc467129d1d4745bca7b7` |
| 157 | `apps/web/src/lib/supabase/server.ts` | 774 | `5f0adbfd374d944bed576f6d713d14bbdab7bac9` |
| 158 | `apps/web/src/middleware.ts` | 2329 | `33d7d025d92cac3a985dcf3432f4e93901dd6ed2` |
| 159 | `apps/web/tailwind.config.ts` | 400 | `440082e5fd8cd296a9be5cb754a8215b2d51c023` |
| 160 | `apps/web/tests/e2e-owner-authenticated.spec.ts` | 3153 | `8472abe7b42dfcbf5e01d7f55560280c6b2df3c2` |
| 161 | `apps/web/tests/global-setup.ts` | 3414 | `b2156ea70deacab6c1a28e999de2c052dc9f647a` |
| 162 | `apps/web/tests/owner-logout.spec.ts` | 3598 | `1bbe842754faf68545524721f307c571ad0d6647` |
| 163 | `apps/web/tests/owner-recette.spec.ts` | 13083 | `c5fd283272d704bc93ae7955a936fdd8de3b295c` |
| 164 | `apps/web/tests/phase-b-metier.spec.ts` | 6193 | `397e34d25d0f6881b69f1489062365598c0bbe7f` |
| 165 | `apps/web/tests/phase-c-functional.spec.ts` | 39451 | `d3c71f70bfc6f23c9d4ff34c75ce7ab1f2ee621f` |
| 166 | `apps/web/tests/visual-screenshots.spec.ts` | 7067 | `3668929662e322293ba5a489e9a367b9485080fb` |
| 167 | `apps/web/tsconfig.json` | 513 | `75e329127927ebad3b1287bd5f4dbce9209975ea` |
| 168 | `catalogue/historique.json` | 103326 | `90a9d1d170a4b40dbe4f89e0fe8950af11c23f2c` |
| 169 | `check-migrations.js` | 1461 | `6bbea9f7c5e6b21dbcb429fa967f2abfa75aae0d` |
| 170 | `check-schema.js` | 3054 | `6edadd7ff0ea134310cb976ece3ac2ba21dfebbe` |
| 171 | `docs/CATALOGUE_FONCTIONNEL.md` | 1728 | `fa3d85c6655a3df8b95ee1414aabcf6fc28a65f5` |
| 172 | `docs/INSTALLATION-V3.md` | 841 | `7c9b360eee1b3423a959140b19c72cc3cd14413f` |
| 173 | `docs/SUPABASE-V3.md` | 2322 | `258e85b68da6d2465979f2d7ca4f73203881adb1` |
| 174 | `docs/decisions/ARBITRAGE-CAISSE-2026-12-03.md` | 2429 | `2602a119a38ddf4418a09f9f67a1fc2af392c4d1` |
| 175 | `docs/v1-reports/CHANGELOG.md` | 1902 | `fc7697966c7cda182a3a593b2d8fb97ea0db7c63` |
| 176 | `docs/v1-reports/PASSATION.md` | 1591 | `4d426f0deca3a3aa8482b0d855738acc1f2e83a1` |
| 177 | `docs/v1-reports/RAPPORT.md` | 3686 | `426032b20c8d32223161930847005efc3facb69b` |
| 178 | `docs/v1-reports/README.md` | 1679 | `d75dcb9f8f2b4045a660e74e0820199eb70877ad` |
| 179 | `docs/v1-reports/TESTS.md` | 2277 | `9187b05e5bad2743ad4413b085c86fe7e551f027` |
| 180 | `package.json` | 1127 | `a02856fbe852f3db89042330bc9b41f8c90a33cd` |
| 181 | `packages/domain/package.json` | 530 | `159142336a541cb81def7a2e646b1bb95acb18b6` |
| 182 | `packages/domain/src/academics.ts` | 4868 | `17b3f65cce8d55986b5a926dd9de9f7608928698` |
| 183 | `packages/domain/src/domain.test.ts` | 9027 | `12fe714a8e47a297323c9a2d602e84d36ebff01e` |
| 184 | `packages/domain/src/finance.ts` | 2434 | `ac871eb6861747f72f2630d425922c3b5cba8f9f` |
| 185 | `packages/domain/src/governance.ts` | 5758 | `a521ee00b0c5a58e3be9bbbeea3ddb5b85f5e458` |
| 186 | `packages/domain/src/index.ts` | 136 | `db43554a0fa0bb148b0638ac3a6ed5f5d56a3949` |
| 187 | `packages/domain/src/massar.ts` | 4028 | `43f9b8e4861cd3bb1402573a667e92e1f675bc5a` |
| 188 | `packages/domain/src/saas.test.ts` | 11168 | `98499280be35553dc96ce13f850bb59239492f38` |
| 189 | `packages/domain/src/saas.ts` | 11449 | `012acd198c5930d3569b7b6f744c164168f58b5d` |
| 190 | `packages/domain/tsconfig.json` | 149 | `98f36d91201c7f3ac720c7f31ad5010c560252d2` |
| 191 | `packages/i18n/package.json` | 528 | `90fdf004b18641bd5596e7b826481cee1d2bdf76` |
| 192 | `packages/i18n/src/i18n.test.ts` | 878 | `bdfe69563b14226f152e11958db9445d72572b3c` |
| 193 | `packages/i18n/src/index.ts` | 13427 | `4a8227b47f5d7737019eb0220c3a1c1b0cdabef1` |
| 194 | `packages/i18n/tsconfig.json` | 149 | `98f36d91201c7f3ac720c7f31ad5010c560252d2` |
| 195 | `packages/types/package.json` | 514 | `66b4bd2934580720d975d5a94c0f4375381805af` |
| 196 | `packages/types/src/catalog.test.ts` | 808 | `736b6a26835d5be5ba8578e1f48b936b66458b24` |
| 197 | `packages/types/src/catalog.ts` | 68396 | `fe5a5392d06a1724fb10740c9181ed0d00ac268d` |
| 198 | `packages/types/src/index.ts` | 53 | `66b9feb699c46c3c9da1a43cffc7eba983930e24` |
| 199 | `packages/types/src/models.ts` | 6096 | `d458d5b8caf5bef5d64389818031f80cfdf35418` |
| 200 | `packages/types/tsconfig.json` | 149 | `98f36d91201c7f3ac720c7f31ad5010c560252d2` |
| 201 | `packages/ui/package.json` | 680 | `9e24fd38311d7d72277f9462ed42772abec731b2` |
| 202 | `packages/ui/src/avatar.tsx` | 3062 | `d71adcc61222b34261730ced9612a6b54848196f` |
| 203 | `packages/ui/src/index.ts` | 205 | `a8fc28fe1852f022d4d756e8080b503a9b545a6c` |
| 204 | `packages/ui/src/modal.tsx` | 7926 | `7f3ce03d8c582e79df287e66c141046dbae60ebf` |
| 205 | `packages/ui/src/select.tsx` | 13701 | `f7a6edc475b53389c1fec82189cb4d43fe1e9121` |
| 206 | `packages/ui/src/skeleton.tsx` | 3296 | `4b83f6104eaac4d65214b73137f3015f7db9eefa` |
| 207 | `packages/ui/src/table.tsx` | 6670 | `7e533a67b55e1d1417fe936d17470e9d01132248` |
| 208 | `packages/ui/src/toast.tsx` | 5315 | `1e2fc88c46fcd60fa5d6cf22b23c24009accc895` |
| 209 | `packages/ui/src/tokens.ts` | 724 | `a5e2c6291022b8296421dcfad8efe111bd033cd4` |
| 210 | `packages/ui/src/utils.ts` | 506 | `f855633cb8ea48a5ace94da5d937e9b6b924f4e4` |
| 211 | `packages/ui/tsconfig.json` | 234 | `c35ac0280365a72745bd460d21746de04112d8d3` |
| 212 | `pnpm-lock.yaml` | 396581 | `589531e613b2b3132811778e43fecf6175affb21` |
| 213 | `pnpm-workspace.yaml` | 134 | `6c90041742b20d76ed7a10985a788bf949972730` |
| 214 | `reports/BASELINE-DEV-INTEGRATION-20261203.md` | 5344 | `b80d86ff345f769ae1561d79c2fd8a00d48ab6c0` |
| 215 | `reports/CHANTIER-01-CORRECTIF-CTO-02/01-VALIDATION.md` | 1404 | `4563050696b5b36c397f8e4af2b1d4d8e598778c` |
| 216 | `reports/CHANTIER-01-CORRECTIF-CTO-03/01-STATUS.md` | 769 | `dc45b34f6a9193e5eebfd62b1a80e4b2fdaf4136` |
| 217 | `reports/CHANTIER-01-CORRECTIF-CTO-03/02-VALIDATION-PLAN.md` | 1509 | `904408372849ac0de933335ad7f8112632da0997` |
| 218 | `reports/CHANTIER-01-CTO-04/00-SYNTHESE.md` | 2126 | `bae5cf6a055bffebcbea8d688bdfb649907c0903` |
| 219 | `reports/CHANTIER-01-CTO-04/01-CORRECTIONS-AUTH.md` | 4207 | `99f10356a4bc3342767419a72e0bcdc1492bca5e` |
| 220 | `reports/CHANTIER-01-CTO-04/02-SECURITE-CALLBACK.md` | 1590 | `4a4cc8c88211efa03bfbbc1082c3ede5849db796` |
| 221 | `reports/CHANTIER-01-CTO-04/03-CONCURRENCE-INVITATIONS.md` | 1963 | `242a1d3b983e31f76bdcb2a02613bb9d5e8158d6` |
| 222 | `reports/CHANTIER-01-CTO-04/04-AUDIT-RLS.md` | 4556 | `166c4e3abf6597c729f146c4f6f6003b03c8eb29` |
| 223 | `reports/CHANTIER-01-CTO-04/05-VALIDATION-TECHNIQUE.md` | 1649 | `3396526f9d1705f217c7c48c4747b43972762f78` |
| 224 | `reports/CHANTIER-01-CTO-04/06-REGISTRE-ANOMALIES.md` | 2191 | `6498563a3f4961964ebace4cefdd8e2254dd7f4c` |
| 225 | `reports/CHANTIER-01-CTO-04/07-RAPPORT-FINAL.md` | 2955 | `7bf0b648727d187e84890f9e5449c138e6a0afd3` |
| 226 | `reports/CHANTIER-01-CTO-04/08-RESULTATS.json` | 1495 | `822a30b45ec40a6d102094961a1a6f5bcf3c2a6a` |
| 227 | `reports/CHANTIER-01-CTO-04/09-HANDOVER-CTO.md` | 1960 | `23f930936e7b8cd50c54530486829c7ae64a13e0` |
| 228 | `reports/CHANTIER-01-CTO-04/preuves/01-domain-test.log` | 13148 | `3f2b7599720b4d0078ed64a507e64a4e19b92306` |
| 229 | `reports/CHANTIER-01-CTO-04/preuves/02-web-test.log` | 8248 | `d1a71b24e20296e492a161672ad8c71c6deb21c1` |
| 230 | `reports/CHANTIER-01-CTO-04/preuves/04-inventaire-rls.tsv` | 7917 | `95956e0ad425157338733da01f7f65c8799e6ddd` |
| 231 | `reports/CHANTIER-01-CTO-04/preuves/registre-controles-e2e.json` | 13394 | `a7f25ec19adf3d1ac6e90e38cd563cab0fdb810c` |
| 232 | `reports/DEV-04/01-INVENTAIRE.md` | 2444 | `006ab15951eb8a264086d88d5efab2e1976e3911` |
| 233 | `reports/DEV-04/02-EXPORT-SCHEMA.md` | 2068 | `750c60ffa468fa473d356bbda8e94f995b2d2ef3` |
| 234 | `reports/DEV-04/03-AUDIT-SECURITE.md` | 1726 | `6916c9060ff88af9da2bfde40198b52446a098a5` |
| 235 | `reports/DEV-04/04-PLAN-RESTAURATION.md` | 1427 | `620e0427692af2f8be58aa953b30d3f76102c748` |
| 236 | `reports/DEV-04/05-RAPPORT-FINAL.md` | 3043 | `88a439b03aa4c140e4d3698436288c03c70b1a4f` |
| 237 | `reports/FINALISATION-SMS-PRO-V1/00-SYNTHESE-EXECUTIVE.md` | 1596 | `01872b7e0f33fe6362a0a6a6b021cf2de28d24e2` |
| 238 | `reports/MISSION-GLOBALE-SMS-PRO/00-SYNTHESE.md` | 2537 | `06c609777fd214ec6c3b6243d7487c5ef02cb8af` |
| 239 | `reports/MISSION-GLOBALE-SMS-PRO/01-INVENTAIRE-INITIAL.md` | 1697 | `9adf7fb51734e4746eb196b298adba4916f2a8e3` |
| 240 | `reports/MISSION-GLOBALE-SMS-PRO/02-CONSOLIDATION-SQL.md` | 3226 | `fa42bd1d3cfa3cea3eccc2cc9465412f6d49c41c` |
| 241 | `reports/MISSION-GLOBALE-SMS-PRO/03-AUDIT-SECURITE.md` | 2805 | `496ffe31175c102935bda402be3258160fef2937` |
| 242 | `reports/MISSION-GLOBALE-SMS-PRO/04-AUTH-INVITATIONS.md` | 2524 | `cbe33e0c6a5aaca6fc30890fee9262fbfb2e11fb` |
| 243 | `reports/MISSION-GLOBALE-SMS-PRO/05-WORKFLOW-COMMERCIAL.md` | 2524 | `38c1bbef040b52ef862c194aa84186e1457aacee` |
| 244 | `reports/MISSION-GLOBALE-SMS-PRO/06-INTEGRATION-APPLICATIVE.md` | 1924 | `88312ca9f0022fa72b659a0354804b98cfffb1d7` |
| 245 | `reports/MISSION-GLOBALE-SMS-PRO/07-TESTS-TECHNIQUES.md` | 1807 | `4522bb183a8a9005ec12fb2b3b391b0c8cef491a` |
| 246 | `reports/MISSION-GLOBALE-SMS-PRO/08-RECETTE-E2E.md` | 1865 | `d63cea324b0f6bd085be098f72566044adca867d` |
| 247 | `reports/MISSION-GLOBALE-SMS-PRO/09-COUVERTURE-FONCTIONNELLE.md` | 4634 | `fddf05564be773435017239ba5461e01d166db49` |
| 248 | `reports/MISSION-GLOBALE-SMS-PRO/10-REGISTRE-ANOMALIES.md` | 1114 | `c77c94eeb5d65890b07b22092d3f2a7af54b5603` |
| 249 | `reports/MISSION-GLOBALE-SMS-PRO/11-CHECKPOINT.md` | 1412 | `d7bc385e77d3419e555fdee57597db5afb8201ef` |
| 250 | `reports/MISSION-GLOBALE-SMS-PRO/12-RAPPORT-FINAL.md` | 1687 | `74325bf2efcbafbf3ac57b0d995ed59c4a20f2fc` |
| 251 | `reports/MISSION-GLOBALE-SMS-PRO/13-RESULTATS.json` | 3145 | `123704d16345b8de3eec1ea0c8e1bb68dd037907` |
| 252 | `reports/MISSION-GLOBALE-SMS-PRO/14-MATRICE-244-SOUSMODULES.md` | 30544 | `f83bbf258b88c7ac7a866cd7113c4e66f139f11d` |
| 253 | `reports/MISSION-GLOBALE-SMS-PRO/15-PHASE1-SECURITY-CHECKLIST.md` | 2276 | `b111c01f6c9508f894740ff9f1050702462e3f82` |
| 254 | `reports/MISSION-GLOBALE-SMS-PRO/16-ATTENDANCE-SLOT-ENHANCEMENT.md` | 1812 | `086f409ff0b9ee95b94de49c698709bbe47b519b` |
| 255 | `reports/MISSION-GLOBALE-SMS-PRO/17-PROGRESS-2026-12-02.md` | 1278 | `93d61dd0a1a035eee20faad731d41ad6c85c0cd9` |
| 256 | `reports/MISSION-GLOBALE-SMS-PRO/18-RAPPORT-LIVRAISON-AGENT-2026-12-02.md` | 6003 | `b140c7f8a4694f0f5b0f8cfefa5e21274009b1b8` |
| 257 | `reports/MISSION-GLOBALE-SMS-PRO/19-AUTOPSIE-COMPLETE-2026-12-03.md` | 27495 | `b70e52dd2c2e7170d19d5505e381786608e04f99` |
| 258 | `reports/P0-CORRECTIONS-20261203.md` | 2475 | `ba20449d2300ab62e5403c311cb48b6cb1c23a88` |
| 259 | `reports/P1-CONSOLIDATION-RECETTE-20261203.md` | 3253 | `b46f94fc28cd912a668867d9f4e006a53eecd432` |
| 260 | `reports/PHASE0-CTO-CORRECTIFS-20261202.md` | 2492 | `d0cde9ed082e38275c47170de8c0131899be9f77` |
| 261 | `reports/SUPABASE-DEV-DRIFT-AUDIT-20261202-SUITE.md` | 8879 | `36a4905ffbc26f4619baa30bd3bf84c92ca183e8` |
| 262 | `reports/SUPABASE-DEV-DRIFT-AUDIT-20261202.md` | 8104 | `e0208223c171a643cce9f6896f3eb9405bf02db9` |
| 263 | `reports/VALIDATION-NO-GO-20261202.md` | 6402 | `74835edb6ff0fcd62395b4c07fabf7809223e1c5` |
| 264 | `scripts/check-v2.mjs` | 874 | `683e2dcbb72082a00e886578933b1285d1f3d58f` |
| 265 | `scripts/check-v4-routes.mjs` | 1501 | `e7d693c9a31552fc7cb86b3df0b37ba3dc3a99b0` |
| 266 | `scripts/cleanup-local.ps1` | 5632 | `f2af94dc398841d6eb83f1a3132130efdd06a841` |
| 267 | `scripts/dump-to-text.mjs` | 675 | `cdd79f2c96aa1bd2d11c57802992642dc195de86` |
| 268 | `scripts/e2e-v3.mjs` | 3155 | `e58bfd7cfcbc5d8c2835f4b9e6ba7abf36fd083a` |
| 269 | `scripts/extract-remote-migrations.mjs` | 1129 | `fcf3b43390fe3a475931cc96b9f5c024320649e6` |
| 270 | `scripts/finalize-mission.ps1` | 3531 | `754f19be8a1979457ee2aee8fe8d335305591c27` |
| 271 | `scripts/generate-v4-coverage.mjs` | 2369 | `04901dba2cfb6985058eb58f96babeaed2cd7a1a` |
| 272 | `scripts/git-auto-publish.ps1` | 3947 | `906e076b07f6641f8e35680eb36b195b3bae5636` |
| 273 | `scripts/run-responsive-validation.mjs` | 6497 | `411f8b267e09f00dd4e8fe2e6431ebfdd418ebb2` |
| 274 | `scripts/sql-cto/01-create-tables-phase-c.sql` | 48247 | `48630ce193c74a5235134dde0f9af8af0c56d802` |
| 275 | `scripts/sql-cto/02-seed-data-phase-c.sql` | 23488 | `4fee5d9938a01c82dbee3c4e8d612fb1df72c9cf` |
| 276 | `scripts/sql-cto/03-audit-anon-security-definer.sql` | 2745 | `f2711fdba7bf25b49f60fba82119c2d6432cce8e` |
| 277 | `scripts/sql-cto/04-validation-rls-and-isolation.sql` | 1118 | `e4641714954070e3141ca94a122e93b67f97f21d` |
| 278 | `scripts/sql-cto/README.md` | 4830 | `5fba4f11b84d52f8b0d14ffcad2372138d792fac` |
| 279 | `scripts/test-chantier01-cto.mjs` | 1137 | `d5c61f424b302806d2fce805e865225faeda829f` |
| 280 | `scripts/test-supabase-authenticated-http.mjs` | 3952 | `e02d59f515d48eb1a3d814df9cfe0c2495cac0a6` |
| 281 | `scripts/test-supabase-integration.mjs` | 1982 | `e78d3d840b78211fb9685b3b91a7a9be9bfe5252` |
| 282 | `scripts/validate-cto04-isolated.mjs` | 2901 | `3b48c5ede9e334de7a5d088a47ed499989ebe539` |
| 283 | `scripts/validate-cto04-local.mjs` | 1102 | `a26717ac0115ec88d0093419c2fa6d51157fef82` |
| 284 | `supabase/baseline/README.md` | 1861 | `225ec159a86fe1caaf8dc513e45539d674c66c07` |
| 285 | `supabase/baseline/migration-manifest.json` | 74862 | `b83bec7d01d9ea23a4526e33f545fcfa98bd743d` |
| 286 | `supabase/baseline/schema.sql` | 277393 | `5b031eb1e75e3e2e4f260a3044f51861f07f9427` |
| 287 | `supabase/baseline/storage.sql` | 5077 | `50f622b5653bd048efddacfd3edd574a07fd7372` |
| 288 | `supabase/config.toml` | 322 | `8ffa876b379dc0232b64c0c95de2f96f7fa5d73b` |
| 289 | `supabase/live-baseline/01-enums.sql` | 1577 | `4103cf48480c120a8297b51314b06e0bd31b36bd` |
| 290 | `supabase/live-baseline/02-extensions.sql` | 317 | `ba15309f36ac887ddb13b8761ab5b51c4b184702` |
| 291 | `supabase/live-baseline/03-sequences.sql` | 360 | `bbe6449eb38ebe2a1887146bd051d04f835b10af` |
| 292 | `supabase/live-baseline/04-tables.sql` | 32396 | `f863d976ede37ff0453243265208e17867aef657` |
| 293 | `supabase/live-baseline/05-functions.sql` | 57201 | `dc07aaf5f5548dd3b07b348a32ee99e1e5408a74` |
| 294 | `supabase/live-baseline/06-constraints.sql` | 59749 | `8beca8b1785f651c9ca70dcdd11dca271219df6a` |
| 295 | `supabase/live-baseline/07-indexes.sql` | 6121 | `7857bba4ea8c469e0abafae5ee09d9fbab5d00b9` |
| 296 | `supabase/live-baseline/08-triggers.sql` | 783 | `1ee621a07295a4244f935f54eb76d9d64ec7f283` |
| 297 | `supabase/live-baseline/09-rls.sql` | 78624 | `ef743717c891dc2b917cfa37fb7ad03704e0443c` |
| 298 | `supabase/live-baseline/10-permissions.sql` | 109058 | `6e3d175a7ee7cb623419d6701a138ae85f3c6e7a` |
| 299 | `supabase/live-baseline/11-storage.sql` | 4533 | `0547d6c0f65e6a21a3ba492f8f2f3b46dcc3c24f` |
| 300 | `supabase/live-baseline/DEV-07C-RESULTS.md` | 602 | `4f4152b82abef76f6cf1afb322fe2eb8f03e6f4b` |
| 301 | `supabase/live-baseline/DEV-07D-RESULTS.md` | 563 | `5ad6581bd7dbf3755b8ec063b070a5517ba4cba7` |
| 302 | `supabase/live-baseline/DEV-07E-PAID-RESULTS.md` | 592 | `0d9b669f2f541a3a216d83d9bbb8f505a53836c4` |
| 303 | `supabase/live-baseline/DEV-07E-TRIAL-RESULTS.md` | 691 | `4aacc1f9d62206266b8e21d4a0dc6703b8558b03` |
| 304 | `supabase/live-baseline/DEV-SETUP.md` | 983 | `85a1aefbe1ea74d97e39d8411826f756b823cab5` |
| 305 | `supabase/live-baseline/RESTORE-AUDIT.md` | 1527 | `48c3307f10968974f64e4207594ad8e88a8e9d88` |
| 306 | `supabase/live-baseline/patches/00-RECONCILIATION-DEV.sql` | 615 | `0ec3d0794cbc20d23b75177318f933f63d3ea9f2` |
| 307 | `supabase/live-baseline/patches/activation-suspension-guard.sql` | 2683 | `e3a9f3ed7b4f0f0bbd529c78e24b530911b3402d` |
| 308 | `supabase/live-baseline/patches/activation-trial-unassigned-record.sql` | 2709 | `6c5cdff3112d0e29017a9528fd034ef4e9ce1693` |
| 309 | `supabase/live-baseline/patches/cto04-invitation-acl-hardening.sql` | 958 | `204c1fd1bb968710af9cb46d7f486463c871ff9a` |
| 310 | `supabase/live-baseline/patches/cto04-invitation-policy-fix.sql` | 6717 | `c1091d6422e6bf1b5fb1cb950c5192d7cd72b2df` |
| 311 | `supabase/live-baseline/patches/cto04-invitation-rpc-auth.sql` | 5280 | `1dcb355adecd6f2b1dc7a140b1400a3af39e9892` |
| 312 | `supabase/live-baseline/patches/delegation-effective-role-guard.sql` | 1079 | `f2af2fd27f1846f787fbe34f278b9d6c1d118b18` |
| 313 | `supabase/live-baseline/patches/delegation-lifecycle.sql` | 1212 | `e94eb6fd03d26731ea59076d7a2136c92c269b13` |
| 314 | `supabase/live-baseline/patches/delegation-write-guards.sql` | 1501 | `5d43fb3a12292850c00dca6132af13f53caf4b7e` |
| 315 | `supabase/live-baseline/patches/invitation-reservation-mode-and-reconciliation.sql` | 4643 | `dbc4bb8db31b5cbd12536e2244ae8ed0ae7dd6bb` |
| 316 | `supabase/live-baseline/patches/invitation-terminal-state-audit.sql` | 3141 | `d8e78b86ba57746c7c93fd9897ebf346824f9758` |
| 317 | `supabase/live-baseline/patches/memberships-sensitive-role-guard.sql` | 1916 | `f064c986134a1e90a4f1385c21c38fa195bb7a8e` |
| 318 | `supabase/live-baseline/patches/payment-subscription-missing-column.sql` | 4225 | `5732ddabb63a0e22778378b57f9d28f2ab1cf598` |
| 319 | `supabase/live-baseline/patches/platform-admins-write-lock.sql` | 311 | `59424cf813653fbae32951f12c8dd3a3cea3c28e` |
| 320 | `supabase/live-baseline/patches/role-permissions-strict-owner.sql` | 1225 | `d9f30d98126c3c609f2a9f1a96f5bcae81af87bd` |
| 321 | `supabase/live-baseline/patches/school-roles-restrict-system-mutations.sql` | 1242 | `6eafbac92928aeb0bc95ccad8b88a00dce428ec5` |
| 322 | `supabase/live-baseline/restore-dev-v2.sql` | 350256 | `978913b4681f71006b4e7d27f8ee1d42d8777f63` |
| 323 | `supabase/live-baseline/restore-dev.sql` | 350205 | `88ae18707f25c9b7eae71669a45494b024ae5247` |
| 324 | `supabase/migrations/20260831132818_pedagogy_pillar_1_schema.sql` | 4076 | `f497a0356e1a8e0d38a3b2fdab9f8cecec78cbff` |
| 325 | `supabase/migrations/20260831134851_student_profile_fields.sql` | 711 | `850f34c6d288c9aa292b7ba94deca3d25b6ff1c2` |
| 326 | `supabase/migrations/20260831142450_finance_pillar2_schema.sql` | 3282 | `e01a9e5d887ee0ce7f95ef7094310268a9207c71` |
| 327 | `supabase/migrations/20260831142815_finance_record_payment_rpc.sql` | 2824 | `3f51a05b92bfa3bf088b56aee2aaa9897b43346c` |
| 328 | `supabase/migrations/20260831152845_evaluations_add_type.sql` | 363 | `e8831aebc7ba8dbab3817cfc9513660a19d62ec3` |
| 329 | `supabase/migrations/20260831153911_grading_school_scoped_rls.sql` | 2596 | `0254840190b5cedf180de6d8156803f6ed969eeb` |
| 330 | `supabase/migrations/20260831161051_services_communication_schema.sql` | 4632 | `051e2761ff494334f8c91f6b6614c68f1615af1d` |
| 331 | `supabase/migrations/20260831161318_fix_announcement_targets_rls.sql` | 810 | `b9b58f774f27555e575f554a1b92237660378304` |
| 332 | `supabase/migrations/20260831161504_services_communication_rls_full.sql` | 6296 | `7b86e923f938ece959401f5fefeb312cccf6d9ce` |
| 333 | `supabase/migrations/20261021122357_v1_memberships_and_remove_unconditional_school_access.sql` | 3382 | `d56192c5c89cc9b874d02920b8ad216517e4216b` |
| 334 | `supabase/migrations/20261021122549_v1_tenant_rls_boundary_and_client_write_guards.sql` | 2276 | `78501cffbbd96a26b7c4720542e0032da5d4aed3` |
| 335 | `supabase/migrations/20261021122603_v1_tenant_policy_explicit_outer_school_reference.sql` | 1568 | `97e2b83317f5e82b7787be82dfc53ca210bd5727` |
| 336 | `supabase/migrations/20261021122811_v1_guarded_idempotent_school_payment_rpc.sql` | 2802 | `cc19102a7bf8ac4b8ac58330fbc802c07a05a93f` |
| 337 | `supabase/migrations/20261021122940_v1_academic_year_enrollment_guardian_foundations.sql` | 3466 | `193dbd90d7f1759cab28245ce32b239fa5021627` |
| 338 | `supabase/migrations/20261021123005_v1_cross_school_foreign_key_integrity.sql` | 885 | `afe6ed03e06183993d55c9b97a20181f18835c66` |
| 339 | `supabase/migrations/20261021123559_v1_audited_membership_management_rpc.sql` | 4394 | `68cef356678cf1a6547d80aa4d1903ea775db0d7` |
| 340 | `supabase/migrations/20261021123654_v1_academic_year_and_enrollment_rpcs.sql` | 4052 | `95caa2bc7f55672331213f5feb17d385ec517be7` |
| 341 | `supabase/migrations/20261021123752_v1_finance_role_isolation_and_ledger_write_lock.sql` | 2057 | `2c58d3e7a07aefae7ed9ea2d46b17a2c77a474b1` |
| 342 | `supabase/migrations/20261021123835_v1_authorized_idempotent_invoice_creation.sql` | 3074 | `0c7df82b2fd6484d37815069c205807a0bdcd0d2` |
| 343 | `supabase/migrations/20261021123920_v1_remove_anonymous_security_definer_function_access.sql` | 830 | `eac6fc4db86fdeeaa1ce2ff17216516ab4952f46` |
| 344 | `supabase/migrations/20261021145659_v1_tenant_integrity_students_grades_finance.sql` | 2726 | `da61ae1c931f3d293598fe4ba802006304580e70` |
| 345 | `supabase/migrations/20261021145753_v1_school_class_student_guardian_rpcs.sql` | 5894 | `f8c44ecd66016501fb4791a16209db87b2199bd0` |
| 346 | `supabase/migrations/20261021145912_v1_platform_saas_subscriptions_separate_from_school_finance.sql` | 2831 | `c7f1b80736bb42e4d692cd644a69d68ded137c06` |
| 347 | `supabase/migrations/20261021150605_v1_teacher_assignments_evaluations_audited_grades.sql` | 9373 | `1e42f8e1fb89ec893efb7a5384fae0df38000e2d` |
| 348 | `supabase/migrations/20261021150703_v1_subject_and_teacher_onboarding_rpcs.sql` | 3726 | `e8989de84246ab1b5f2768949f1f98c9a34921a1` |
| 349 | `supabase/migrations/20261022111324_v1_superadmin_global_read_scope.sql` | 1606 | `1cde54f02459f86473e75a5110e4453d4396dcb9` |
| 350 | `supabase/migrations/20261022151241_v1_platform_school_crud_audited.sql` | 3786 | `bba6a2e0a0c43943a542252149a1221836b28fda` |
| 351 | `supabase/migrations/20261022172853_v2_platform_superadmin_management.sql` | 9700 | `b7fac1012ca5a0a885976650450e98e04a037ffe` |
| 352 | `supabase/migrations/20261022181249_v3_school_branding_foundation.sql` | 728 | `fb72903e5b23fcc05b6b21e44b9972edb7f76ce5` |
| 353 | `supabase/migrations/20261022181256_v3_branding_manage_permission.sql` | 1085 | `0e39dc75821650c172cda0a53070fe51e25a2d0a` |
| 354 | `supabase/migrations/20261022181311_v3_branding_draft_publish_rpc.sql` | 3719 | `e9d09c703c673b2b3e339ffde3e38b21a0684391` |
| 355 | `supabase/migrations/20261022181319_v3_public_school_brand_resolver.sql` | 1463 | `e89b7b9a0c16dc42308374064dd1142aca0e0469` |
| 356 | `supabase/migrations/20261022181326_v3_branding_logo_storage_bucket.sql` | 551 | `c343e8b7fb0c168ebcc4a02e5b218467096a58f1` |
| 357 | `supabase/migrations/20261022181333_v3_branding_logo_upload_policy.sql` | 494 | `7937fa7ef2fa88716953fb9641c8dda769e13038` |
| 358 | `supabase/migrations/20261022181646_v3_branding_prevent_revoked_membership_fallback.sql` | 1080 | `cb9e2cd969993553c7eb0c8d5b45f18c907aa275` |
| 359 | `supabase/migrations/20261022181748_v3_branding_verify_logo_object_exists.sql` | 1081 | `1ca8da3b50e5a64a4d4b0e2d77fec12311a33c0d` |
| 360 | `supabase/migrations/20261129171010_v3_01_enums_and_schema_compat.sql` | 11794 | `7eba9f3bf1e07d66547cf1d8134728f4fdf7f350` |
| 361 | `supabase/migrations/20261129171034_v3_02_governance_academics_admissions.sql` | 13742 | `7a7b6ce615e135df56d99d6345832399721632ff` |
| 362 | `supabase/migrations/20261129171117_v3_03_attendance_finance_logistics_docs.sql` | 14472 | `45c74550bd93ea9483126168626b2d839a70115c` |
| 363 | `supabase/migrations/20261129171204_v3_04_security_rls_and_functions.sql` | 32984 | `997a2b97b2ce48dcf86374ad3e059765d5d27eb0` |
| 364 | `supabase/migrations/20261129171223_v3_05_storage_and_seed_plans.sql` | 5651 | `c0f31c78e92b544169413bfb951b8320e75d231a` |
| 365 | `supabase/migrations/20261129171244_v3_06_harden_anon_privileges.sql` | 1088 | `5a13280eeb696bcc8d130a93c90c23f4ac5332ef` |
| 366 | `supabase/migrations/20261129171601_v3_07_public_prospect_rpc.sql` | 1170 | `512c4094a2e34bbbabf755c38183f2c40bc866c7` |
| 367 | `supabase/migrations/20261129172506_v3_08_saas_plans_public_read.sql` | 509 | `2b75bddead0a760bf94b2f0b9c47487d485df4b2` |
| 368 | `supabase/migrations/20261129180000_v4_01_security_core.sql` | 33014 | `fb52d748d11c8cc48ddec67d25956f1996f4f2e9` |
| 369 | `supabase/migrations/20261201074050_chantier01_commercial_workflow.sql` | 45271 | `4a6fc2ec1af3389a632984b32f2eae3ecc159f5b` |
| 370 | `supabase/migrations/20261201180000_cto04_invitation_send_concurrency.sql` | 6846 | `e50a4597f24233d6e61d2905d2aeeef5fca44480` |
| 371 | `supabase/migrations/20261201180001_cto04_invitation_acl_hardening.sql` | 1225 | `d92ae22829e05fe157ec52d1a597255b0756cb58` |
| 372 | `supabase/migrations/20261201180002_cto04_invitation_rpc_auth.sql` | 5465 | `8a52b98bb17a23c56698ed62e3d4eea32ff989f6` |
| 373 | `supabase/migrations/20261201180003_cto04_activation_guard.sql` | 2943 | `5acaeb707b8d52847185a50b20c37a5b25872fcc` |
| 374 | `supabase/migrations/20261201180004_cto04_activation_suspension_guard.sql` | 2940 | `e972fe2b3dceecef5bec89837861321f75f26445` |
| 375 | `supabase/migrations/20261201180005_cto04_payment_subscription.sql` | 4341 | `0374b2cddd2a86225275ac2667b122d402197808` |
| 376 | `supabase/migrations/20261201180006_cto04_invitation_terminal_audit.sql` | 3306 | `3041d53685ac0d5a9958898a69138533ca55e6d7` |
| 377 | `supabase/migrations/20261201180007_cto04_invitation_reservation_mode.sql` | 4853 | `b1e5613ce62a6c96c20825061688b51e5f0c2643` |
| 378 | `supabase/migrations/20261201180008_cto04_role_permissions_owner.sql` | 1407 | `243de6406a0b42eae0adce58aed7358fccdea86d` |
| 379 | `supabase/migrations/20261201180009_cto04_school_roles_restrict.sql` | 1414 | `58ce9d77a6224e006afd239c0a7acf7ee83daee0` |
| 380 | `supabase/migrations/20261201180010_cto04_memberships_role_guard.sql` | 2082 | `c26c0649a3c5e28e23a12783e610800277f15e11` |
| 381 | `supabase/migrations/20261201180011_cto04_delegation_effective_role.sql` | 1107 | `1777a18f7565e915a24d45bbc03e424ae6450ca6` |
| 382 | `supabase/migrations/20261201180012_cto04_delegation_write_guards.sql` | 1688 | `a8b40af91ca20448f058a20d76b971e6bda11e29` |
| 383 | `supabase/migrations/20261201180013_cto04_delegation_lifecycle.sql` | 1382 | `5df49993ed6f81e65c97fc71e6a301299f7256e2` |
| 384 | `supabase/migrations/20261201180014_cto04_platform_admins_write_lock.sql` | 498 | `59ed194263f29ae08364d5aca760f24d0e4b5486` |
| 385 | `supabase/migrations/20261202090000_attendance_slot_support.sql` | 2276 | `40d3f2dd70bb444eb52ad550cb9a7f14b912e29e` |
| 386 | `supabase/migrations/20261202093000_school_tasks_workflows.sql` | 1364 | `720aeb19a9b13f1732665647dfb07a18bacc70e6` |
| 387 | `supabase/migrations/20261202100000_school_payment_atomic.sql` | 2628 | `82a93c79831160715b5d87bc02f1880aff2e7abe` |
| 388 | `supabase/migrations/20261202103000_admission_conversion_atomic.sql` | 2626 | `dd550fc99d3718b832c34e844d33cfd269463f96` |
| 389 | `supabase/migrations/20261202110000_enrollment_scope_guard.sql` | 1140 | `b5391bf256fd3bf9f0033b49dda0b84399a45b9b` |
| 390 | `supabase/migrations/20261202113000_attendance_review_atomic.sql` | 1788 | `08a61ee7cb28158437517bf6cb131b49c1cf4f7c` |
| 391 | `supabase/migrations/20261202114500_attendance_scope_guard.sql` | 1762 | `281f6d61f90514a5d3b8d76c08eca1d9f47800d8` |
| 392 | `supabase/migrations/20261202130000_attendance_late_notifications.sql` | 1224 | `3dfcc4a2a9e5e0417165a9e8f962e5b5b4f602a0` |
| 393 | `supabase/migrations/20261202131000_cash_register_concurrency.sql` | 136 | `9c9544d9bbca992b53a516a25590e94d6d7b7d55` |
| 394 | `supabase/migrations/20261202150000_v1_final_harden_anon_security_definer.sql` | 122 | `74e02ec9a1287abf0b40a7d46918681d32deb265` |
| 395 | `supabase/migrations/20261202160000_v1_final_harden_anon_security_definer.sql` | 1122 | `b310b619cad7c67fa404b28383332113008e5425` |
| 396 | `supabase/migrations/20261202170000_sms_finance_atomic_security.sql` | 13280 | `0c0b48993289f04ab8b3b7248fa62bc41452729c` |
| 397 | `supabase/migrations/20261202181413_harden_admission_attendance_rpcs.sql` | 6960 | `1c8f837737c11172c2ebedaca930a5f96dc6629a` |
| 398 | `supabase/migrations/20261203000000_p1_cash_reconciliation.sql` | 8185 | `98d5c1565dbcc54085fc49ecf1aeb1aee6bbc3d8` |
| 399 | `supabase/migrations/20261203040000_harden_remaining_secdef_functions.sql` | 3661 | `e2668bee534b9df7fb2115c37226afce7180fcf4` |
| 400 | `supabase/seed.dev.sql` | 860 | `8e28df10204b2c3318c926dd76af5d2dbe125c9a` |
| 401 | `tsconfig.base.json` | 440 | `662a361b2f56683b66b4de6bd4ba5e7c6a88349c` |

## 8. Traçabilité et clôture

Sources directement relues : package.json, apps/web/src/lib/school-context.ts, module-guard.ts, supabase/server.ts, apps/mobile/App.tsx (extrait), apps/mobile/src/lib/supabase.ts. Les constats historiques sont distingués des observations de cette mission. Restent à lire individuellement les autres fichiers, tracer chaque action vers ses tables/RPC, vérifier les appels des guards et les flux de chaque écran. REF-002 : inventaire complet, spécification technique initiale publiée ; analyse exhaustive non certifiée. Aucun code applicatif ni Supabase modifié.
