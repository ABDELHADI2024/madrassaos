# RAPPORT DE CLÔTURE — LOT-15 (Applications Mobiles Android & iOS — Expo / React Native)

## 1. Synthèse & Identification
- **MISSION** : LOT-15 — Applications Mobiles Android & iOS (Expo SDK 52 / React Native 0.76)
- **STATUT** : EXÉCUTÉ (Axes A–F implémentés, tests unitaires & typecheck verts ; migration SQL prête à appliquer sur DEV)
- **VERDICT** : **GO DEV (sous réserve d'application de la migration `20261207000015_lot15_mobile_push_devices.sql` sur `jnqxiggbzpbrbuydvlwf` et de tests EAS / appareils physiques)** — **NO GO PRODUCTION** (hors périmètre LOT-15)
- **BRANCHE** : `feat/lot-15-mobile-apps` (créée depuis `origin/feat/lot-14-design-ui-ux`)
- **SHA INITIAL** : `e405bb5` (`feat(lot-14): Design System Horizon Premium — tokens, composants signatures, RTL/Responsive`)
- **PROJET SUPABASE DEV** : `jnqxiggbzpbrbuydvlwf` (vérifié dans `apps/mobile/.env.local` et `apps/web/.env.local` ; ancien projet `zgdjnaycsydohikejskk` jamais touché)

---

## 2. Baseline & Anomalies Identifiées (Micro-mission A & B)
Lors de l'inspection initiale de `apps/mobile` sur le SHA `e405bb5` :
1. `App.tsx` (292 lignes) était un prototype minimaliste affichant uniquement 3 compteurs (`students`, `attendance_records`, `school_invoices`) et un placeholder explicite : *« Le détail des notes n’est pas encore disponible »*.
2. Aucune gestion multi-rôles (`parent`, `teacher`, `student`, `staff`), aucun sélecteur multi-enfants, aucun suivi pédagogique réel (notes publiées, devoirs, emploi du temps, assiduité + justificatifs), aucune messagerie, aucune consultation financière détaillée en MAD.
3. Aucun cache isolé par utilisateur/établissement pour la résilience réseau faible, ni nettoyage garanti au changement de compte.
4. Aucun gestionnaire de liens profonds (`smspro://`) avec contrôle d'accès par rôle.
5. Aucune table SQL dédiée aux tokens push par appareil/utilisateur (`mobile_push_tokens`) ni aux préférences de notifications (`mobile_notification_preferences`).
6. Aucun script `test` dans `apps/mobile/package.json`.

---

## 3. Matrice Exigences → Corrections → Tests → Résultats

| ID officiel | Cause / État initial | Correction implémentée | Migration / Fichiers | Test exécuté | Résultat |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LOT-15-A** (Baseline) | Worktree & env mobile non configurés | Worktree isolé `sms-lot-15`, `apps/mobile/.env.local` configuré sur `jnqxiggbzpbrbuydvlwf` | `apps/mobile/.env.local` (non commité) | Vérification ref DEV | **PASS** |
| **LOT-15-B** (Baseline Expo) | Pas de script de test mobile ; vérif SDK 52 / Metro | Préservation `metro.config.js` (`unstable_enablePackageExports`), ajout `"test": "vitest run"` | `apps/mobile/package.json` | `pnpm typecheck`, `pnpm test`, `expo export --platform android` | **PASS** |
| **LOT-15-C** (Auth & Contexte) | Auth basique sans gestion multi-rôles, ni deep links, ni purge cache | SecureStore durci (`src/lib/supabase.ts`), aucune `service_role`, `fetchUserContext` (multi-écoles, multi-rôles, multi-enfants), branding dynamique, `parseMobileDeepLink` + `isDeepLinkAllowedForRole`, `MobileIsolatedCache` purgé à la déconnexion / changement de compte | `apps/mobile/src/lib/supabase.ts`, `src/lib/deepLinks.ts`, `src/lib/cache.ts`, `src/services/mobileData.ts` | `apps/mobile/src/lib/mobile.test.ts` (4 tests) | **PASS** |
| **LOT-15-D** (Parcours mobiles) | Placeholders sur notes/finance ; pas de devoirs, emploi du temps, justificatifs ni messagerie | Parcours réels Supabase RLS : Notes publiées (`canStudentViewGrade`), Devoirs + remises, Emploi du temps, Assiduité + formulaire justificatif (`attendance_justifications`), Messagerie & annonces (`messages`), Finance scolaire MAD strictement isolée (`school_invoices`, zéro `saas_*`), vue Enseignant, bilingue FR/AR (RTL) / EN, états chargement/erreur/hors-ligne/vide | `apps/mobile/App.tsx`, `src/services/mobileData.ts`, `src/lib/i18n-mobile.ts`, `src/components/ScreenStates.tsx` | `apps/mobile/src/lib/mobile.test.ts` (2 tests) + `pnpm typecheck` | **PASS** |
| **LOT-15-E** (Push & Permissions) | Aucune table push ni préférences par utilisateur/école | Migration SQL versionnée avec RLS strict (`auth.uid() = user_id` + contrôle d'appartenance école), UI préférences + révocation tokens appareil, zéro donnée sensible dans payload | `supabase/migrations/20261207000015_lot15_mobile_push_devices.sql`, `apps/mobile/App.tsx` | Validation syntaxe SQL + `pnpm typecheck` (application DEV requise) | **PASS (code) / PENDING DEV SQL** |
| **LOT-15-F** (Build & Distribution) | Profils EAS existants (`development`, `preview` APK, `production` AAB) | Profils EAS préservés dans `apps/mobile/eas.json` (`com.madrassaos.smspro`), aucun build payant ni publication store déclenché | `apps/mobile/eas.json`, `apps/mobile/app.json` | Export bundle Android local (`expo export`) | **PASS (local) / NOT RUN (EAS cloud)** |

---

## 4. Migration SQL à appliquer sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`)
Fichier créé : `supabase/migrations/20261207000015_lot15_mobile_push_devices.sql`
- Tables : `public.mobile_push_tokens`, `public.mobile_notification_preferences`
- RLS activé sur les deux tables (`SELECT`, `INSERT`, `UPDATE`, `DELETE` strictement limités à `auth.uid() = user_id`, avec vérification d'appartenance active à l'établissement via `memberships`, `guardians` ou `students`).

---

## 5. Résultats de Validation (Exécution Réelle)
- **`pnpm typecheck`** : **PASS** (6/6 projets workspace dont `@sms-pro/mobile` — zéro `any`, zéro `@ts-ignore`, 0 erreur).
- **`pnpm test`** : **PASS** (109/109 tests verts) :
  - `@sms-pro/types` : 2/2 PASS
  - `@sms-pro/i18n` : 2/2 PASS
  - `@sms-pro/domain` : 59/59 PASS
  - `@sms-pro/mobile` : 6/6 PASS (`mobile.test.ts` : deep links, isolation cache, formatage MAD, i18n FR/AR/EN)
  - `@sms-pro/web` : 40/40 PASS
- **Export Expo Android (`expo export --platform android`)** : vérifié localement sur `@sms-pro/mobile`.

---

## 6. Risques & Points en suspens
1. **Migration DEV** : La migration `20261207000015_lot15_mobile_push_devices.sql` doit être exécutée sur Supabase DEV (`jnqxiggbzpbrbuydvlwf`) avant de tester la persistance des préférences push et la révocation des tokens en base.
2. **EAS Build & Appareils physiques** : Aucun build EAS cloud payant ni publication store n'a été lancé (conformément aux règles). Un test sur émulateur/appareil réel Android & iOS est recommandé après application de la migration DEV.
3. **Notification push native (`expo-notifications`)** : L'enregistrement du token matériel Expo nécessitera l'installation du module natif `expo-notifications` lors de la phase de build EAS Development Client.
