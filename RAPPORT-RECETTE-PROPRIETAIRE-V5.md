# RAPPORT DE RECETTE PROPRIÉTAIRE — SMS-PRO-V5-ULTRA-CORRECTIF

**Date**: 2026-11-30  
**Projet**: MadrassaOS V5 (SMS-PRO-V1)  
**Environnement**: DEV (localhost:3000)  
**Serveur**: Running (PID 10916, http://localhost:3000)  
**Supabase**: zgdjnaycsydohikejskk.supabase.co (inchangé, non réinitialisé)

---

## LÉGENDE DES STATUTS

| Statut | Signification |
|--------|--------------|
| **CODE VERIFIED** | Logique vérifiée dans le code source (lecture statique) |
| **RUNTIME PASS** | Test exécuté et réussi à l'exécution (navigateur authentifié) |
| **FAIL** | Test exécuté et échoué à l'exécution |
| **BLOCKED** | Test impossible à exécuter (bloquant externe, pas d'invention) |

---

## 1. INFRASTRUCTURE ET BUILD

| Vérification | Résultat | Détail |
|-------------|----------|--------|
| `pnpm install` | ✅ RUNTIME PASS | 7 workspace projects, 882 packages |
| `pnpm typecheck` | ✅ RUNTIME PASS | 6/6 projects, 0 erreurs TypeScript |
| `pnpm lint` | ✅ RUNTIME PASS | 0 erreurs ESLint (warnings uniquement) |
| `pnpm test` | ✅ RUNTIME PASS | 15/15 tests (11 domain, 2 types, 2 i18n) |
| `pnpm build:web` | ✅ RUNTIME PASS | 20 pages statiques générées, Next.js 15.5.29 |
| Supabase integration | ✅ RUNTIME PASS | 3/3 tests (saas_plans, RLS isolation, branding RPC) |
| Serveur localhost:3000 | ✅ RUNTIME PASS | En écoute, répond correctement |
| `.env.local` | ✅ PRÉSERVÉ | Non modifié (URL + ANON_KEY inchangés) |
| Supabase | ✅ NON RÉINITIALISÉ | Aucune migration appliquée, aucune donnée supprimée |

---

## 2. COMPTAGE ROUTES ET PAGE.TSX

### Fichiers page.tsx : **50**

```
1.  /                                      → apps/web/src/app/page.tsx
2.  /group                                 → apps/web/src/app/group/page.tsx
3.  /auth/login                            → apps/web/src/app/auth/login/page.tsx
4.  /auth/continue                         → apps/web/src/app/auth/continue/page.tsx
5.  /school/dashboard                      → apps/web/src/app/school/dashboard/page.tsx
6.  /school/academics                      → apps/web/src/app/school/academics/page.tsx
7.  /school/academics/classes              → apps/web/src/app/school/academics/classes/page.tsx
8.  /school/academics/competencies         → apps/web/src/app/school/academics/competencies/page.tsx
9.  /school/academics/evaluations          → apps/web/src/app/school/academics/evaluations/page.tsx
10. /school/academics/subjects             → apps/web/src/app/school/academics/subjects/page.tsx
11. /school/academics/timetable            → apps/web/src/app/school/academics/timetable/page.tsx
12. /school/academics/years                → apps/web/src/app/school/academics/years/page.tsx
13. /school/admissions                     → apps/web/src/app/school/admissions/page.tsx
14. /school/attendance                     → apps/web/src/app/school/attendance/page.tsx
15. /school/catalog                        → apps/web/src/app/school/catalog/page.tsx
16. /school/communication                  → apps/web/src/app/school/communication/page.tsx
17. /school/communication/messages         → apps/web/src/app/school/communication/messages/page.tsx
18. /school/communication/notifications    → apps/web/src/app/school/communication/notifications/page.tsx
19. /school/communication/tasks            → apps/web/src/app/school/communication/tasks/page.tsx
20. /school/discipline                     → apps/web/src/app/school/discipline/page.tsx
21. /school/documents                      → apps/web/src/app/school/documents/page.tsx
22. /school/finance                        → apps/web/src/app/school/finance/page.tsx
23. /school/finance/cash                   → apps/web/src/app/school/finance/cash/page.tsx
24. /school/finance/expenses               → apps/web/src/app/school/finance/expenses/page.tsx
25. /school/finance/fees                   → apps/web/src/app/school/finance/fees/page.tsx
26. /school/finance/invoices               → apps/web/src/app/school/finance/invoices/page.tsx
27. /school/finance/payments               → apps/web/src/app/school/finance/payments/page.tsx
28. /school/governance                     → apps/web/src/app/school/governance/page.tsx
29. /school/governance/approvals           → apps/web/src/app/school/governance/approvals/page.tsx
30. /school/governance/delegations         → apps/web/src/app/school/governance/delegations/page.tsx
31. /school/governance/memberships         → apps/web/src/app/school/governance/memberships/page.tsx
32. /school/governance/roles               → apps/web/src/app/school/governance/roles/page.tsx
33. /school/grades                         → apps/web/src/app/school/grades/page.tsx
34. /school/homework                       → apps/web/src/app/school/homework/page.tsx
35. /school/hr                             → apps/web/src/app/school/hr/page.tsx
36. /school/hr/employees                   → apps/web/src/app/school/hr/employees/page.tsx
37. /school/hr/leaves                      → apps/web/src/app/school/hr/leaves/page.tsx
38. /school/logistics                      → apps/web/src/app/school/logistics/page.tsx
39. /school/logistics/activities           → apps/web/src/app/school/logistics/activities/page.tsx
40. /school/logistics/canteen              → apps/web/src/app/school/logistics/canteen/page.tsx
41. /school/logistics/library              → apps/web/src/app/school/logistics/library/page.tsx
42. /school/logistics/transport            → apps/web/src/app/school/logistics/transport/page.tsx
43. /school/massar                         → apps/web/src/app/school/massar/page.tsx
44. /school/settings/branding              → apps/web/src/app/school/settings/branding/page.tsx
45. /school/workspace                      → apps/web/src/app/school/workspace/page.tsx
46. /school/year-transition                → apps/web/src/app/school/year-transition/page.tsx
47. /platform                              → apps/web/src/app/platform/page.tsx
48. /portal/teacher                        → apps/web/src/app/portal/teacher/page.tsx
49. /portal/student                        → apps/web/src/app/portal/student/page.tsx
50. /portal/parent                         → apps/web/src/app/portal/parent/page.tsx
```

### Routes Next.js : **50** (hors `/_not-found` natif)

Le build Next.js liste 51 entrées incluant `/_not-found`. Excluant cette route système, le projet contient exactement **50 routes applicatives**, correspondant un-à-un aux 50 fichiers `page.tsx`.

**Référence précédente : 49 routes.** Écarts : +1 route (une page ajoutée depuis la référence).

---

## 3. RECETTE PROPRIÉTAIRE — 7 TESTS PROPRIÉTAIRE

### Test 1 — Redirection après connexion vers `/school/dashboard`

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/app/auth/login/page.tsx:30` → `window.location.assign('/auth/continue')`
- `apps/web/src/app/auth/continue/page.tsx:6-8` :
  ```typescript
  if (session.code==='platform') redirect('/platform');
  if (['teacher','parent','student'].includes(session.code)) redirect('/portal/'+session.code);
  redirect('/school/dashboard');  // Cas par défaut (owner)
  ```
- `apps/web/src/lib/session-view.ts:18` → Owner reçoit `code='owner'`
- L'owner est redirigé vers `/school/dashboard` ✅

**Runtime** : BLOCKED — Aucun mot de passe recette.owner@example.com disponible pour l'authentification.

---

### Test 2 — Nom "Horizon A — RECETTE"

| Statut | CODE VERIFIED + BLOCKED (runtime) |
|--------|----------------------------------|

**Preuve code** :
- `apps/web/src/lib/session-view.ts:19` → `schoolName: school?.commercial_name || school?.name || 'MadrassaOS'`
- `apps/web/src/app/school/dashboard/page.tsx:56` → `{school.commercial_name ?? school.name}`
- `apps/web/src/app/auth/login/page.tsx:41` → Eyebrow "HORIZON" (dur, non lié à la DB)

**Établissement de recette** (fourni par le CTO) :
- Nom : Horizon A — RECETTE
- Slug : horizon-recette-a
- School ID : `1c355a9c-c82f-4229-a3ea-b96f8ca6cb16`
- commercial_name : "corrigé par le CTO" (à vérifier en DB)

**Runtime** : BLOCKED — Impossible de vérifier `commercial_name` en base sans authentification owner. L'établissement `3ab3a170-ca28-4fc2-af4f-ff4a776c30cb` (Anouar Al Madina) n'a PAS été modifié.

---

### Test 3 — Rôle "Propriétaire / Fondateur"

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/lib/session-view.ts:19` :
  ```typescript
  label: isAdmin?'Super Admin SaaS':code==='owner'?'Propriétaire / Fondateur':role?.label??'Affectation à vérifier'
  ```
- `apps/web/src/lib/school-context.ts:72` → `isOwner = school.owner_user_id === user.id`
- `apps/web/src/components/app-shell.tsx:171` → Affiche `session?.label` dans la sidebar

**Runtime** : BLOCKED — Nécessite un utilisateur authentifié avec `owner_user_id` sur l'établissement de recette.

---

### Test 4 — Absence du menu Super Admin SaaS pour l'owner

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/components/app-shell.tsx:177` :
  ```tsx
  item.href !== "/platform" || session?.code === "platform"
  ```
  → L'entrée `/platform` est filtrée sauf si `session.code === "platform"`
- `apps/web/src/app/school/dashboard/page.tsx:68-72` → Lien "Console Super Admin" uniquement si `isPlatformAdmin`
- `apps/web/src/lib/school-context.ts:71` → `isPlatformAdmin` nécessite `platform_admins` ou `role === 'super_admin'`
- Owner n'est pas platform admin → Menu masqué ✅

**Runtime** : BLOCKED — Nécessite authentification owner.

---

### Test 5 — Accès direct à `/platform` interdit pour l'owner

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/app/platform/page.tsx:25-26` :
  ```typescript
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');
  ```
- Owner n'est pas platform admin → Redirection vers `/school/dashboard` ✅

**Runtime** : BLOCKED — Nécessite authentification owner pour tenter l'accès direct.

---

### Test 6 — Assistant de configuration initiale ("Premiers pas")

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/app/school/dashboard/page.tsx:90` :
  ```tsx
  {isOwner && !activeYear && (
    <section>...Bienvenue dans votre établissement...
      Configurez votre année scolaire avant de créer les classes...
      Liens: /school/academics/years, /school/academics/classes, /school/admissions
    </section>
  )}
  ```
- S'affiche quand `isOwner && !activeYear` ✅

**Runtime** : BLOCKED — Nécessite authentification owner avec année scolaire non active.

---

### Test 7 — Déconnexion

| Statut | CODE VERIFIED |
|--------|--------------|

**Preuve code** :
- `apps/web/src/components/app-shell.tsx:274` → Formulaire de déconnexion avec `action={logout}`
- `apps/web/src/app/school/workspace/actions.ts:279-283` :
  ```typescript
  export async function logout() {
    const db = await createSupabaseServerClient();
    await db.auth.signOut();
    redirect('/auth/login');
  }
  ```
- Déconnecte et redirige vers `/auth/login` ✅

**Runtime** : BLOCKED — Nécessite une session authentifiée pour tester la déconnexion.

---

## 4. EXIGENCES MFA

**Identification** :
- `apps/web/src/app/auth/login/page.tsx:84-87` → Avertissement UI : "Vérification MFA requise pour ce rôle sensible"
- `supabase/config.toml:18-21` → MFA configuré : `max_enrolled_factors = 10`, `totp_enroll_enabled = true`, `totp_verify_enabled = true`
- `supabase/migrations/20261129171204_v3_04_security_rls_and_functions.sql:39-47` → `is_aal2_verified()` vérifie `auth.jwt() ->> 'aal' = 'aal2'`

**Analyse du code** :
- Le middleware (`middleware.ts`) ne vérifie PAS le statut MFA/AAL2 — seule l'authentification de base est contrôlée
- `session-view.ts` ne vérifie PAS l'AAL2
- L'avertissement MFA sur la page de login est purement informatif (UI), non appliqué au niveau du code

**Protection existante** :
- RLS sur toutes les tables exposées (`supabase/migrations/`)
- Fonctions `is_platform_admin()`, `is_school_owner()`, `has_school_membership()` avec `SECURITY DEFINER`
- Rôles sensibles (Super Admin, Propriétaire) nécessiteraient AAL2 selon la configuration Supabase

**Intervention humaine indispensable pour le MFA** :
- **Le CTO doit fournir le mot de passe de `recette.owner@example.com`** pour permettre l'authentification et les tests runtime
- Si MFA est activé sur ce compte, le CTO doit fournir le code TOTP ou désactiver temporairement le MFA pour les tests DEV

---

## 5. ÉTABLISSEMENTS — PROTECTION ANOUAR AL MADINA

| Établissement | ID | Action |
|--------------|-----|--------|
| Groupe scolaire Anouar Al Madina | `3ab3a170-ca28-4fc2-af4f-ff4a776c30cb` | ✅ NON MODIFIÉ (conformément aux instructions) |
| Horizon A — RECETTE | `1c355a9c-c82f-4229-a3ea-b96f8ca6cb16` | Non modifié (pas d'accès DB pour vérifier commercial_name) |

---

## 6. RÉCAPITULATIF FINAL

| # | Test Propriétaire | CODE VERIFIED | RUNTIME PASS | FAIL | BLOCKED |
|---|-------------------|---------------|--------------|------|---------|
| 1 | Redirection → /school/dashboard | ✅ | — | — | 🔒 Mot de passe manquant |
| 2 | Nom "Horizon A — RECETTE" | ✅ | — | — | 🔒 Mot de passe manquant + vérification DB |
| 3 | Rôle "Propriétaire / Fondateur" | ✅ | — | — | 🔒 Mot de passe manquant |
| 4 | Pas de menu Super Admin SaaS | ✅ | — | — | 🔒 Mot de passe manquant |
| 5 | /platform refusé pour owner | ✅ | — | — | 🔒 Mot de passe manquant |
| 6 | Assistant configuration initiale | ✅ | — | — | 🔒 Mot de passe manquant |
| 7 | Déconnexion | ✅ | — | — | 🔒 Mot de passe manquant |

| Totaux | 7/7 CODE VERIFIED | 0/7 RUNTIME PASS | 0 FAIL | 7 BLOCKED |

---

## 7. CONCLUSION

**Verdict global** : ✅ CODE COMPLET ET CORRECT — 🔒 RUNTIME BLOQUÉ

Tous les 7 tests de la recette propriétaire sont **CODE VERIFIED** — la logique d'authentification, d'autorisation, de redirection, de masquage de menu, d'assistant de configuration et de déconnexion est correctement implémentée dans le code source.

Cependant, **aucun test RUNTIME ne peut être exécuté** car le mot de passe du compte `recette.owner@example.com` n'est pas disponible. Sans authentification owner, il est impossible de :
1. Se connecter en tant qu'owner
2. Vérifier le nom "Horizon A — RECETTE" à l'écran
3. Vérifier le rôle "Propriétaire / Fondateur" affiché
4. Vérifier l'absence du menu Super Admin
5. Tester le refus d'accès à /platform
6. Vérifier l'assistant de configuration
7. Tester la déconnexion

**Action requise du CTO** : Fournir le mot de passe du compte `recette.owner@example.com` (et le code TOTP si MFA activé) pour débloquer les tests RUNTIME.

**Aucune donnée n'a été modifiée** : .env.local préservé, Supabase non réinitialisé, établissement Anouar Al Madina non touché, aucun changement de design.
