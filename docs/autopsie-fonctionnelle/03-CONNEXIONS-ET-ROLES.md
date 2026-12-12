# Lot 2 — Connexions réelles des 11 comptes + rôles absents éventuels

Source : exécutions navigateur réelles sur `https://madrassaos.vercel.app` le 2026-12-12,
contextes de session successifs (déconnexion/reconnexion par rôle). Aucun mot de passe publié.
Captures : `captures/LOT2-<role>-landing.png`, `captures/LOT2-student-portal-empty.png`.

## 1. Résultats de connexion (9/11 ✅, 2 échecs)

| Compte (`demo.<role>@recette.local`) | Résultat réel | Atterrissage | Menu observé |
|---|---|---|---|
| owner | ✅ | `/school/dashboard` | Complet type directeur (42 liens direction, voir §02) |
| director | ✅ | `/school/dashboard` | 42 liens, 11 sections |
| pedagogic_director | ✅ (email réel `demo.pedagogic@recette.local`) | `/school/dashboard` « Horizon · Directeur Pédagogique » | Menu complet non filtré |
| finance | ✅ | `/school/dashboard` | 10 liens nav + raccourci école (Général 3 + Finance 6 + Branding) |
| admissions | ✅ | `/school/dashboard` | Menu complet non filtré (aucune clé dans `roleBasedSections`) |
| school_admin | ✅ (email réel `demo.admin@recette.local`) | `/school/dashboard` « Horizon · Administration » | Menu complet non filtré |
| secretary | ✅ | `/school/dashboard` | Menu complet non filtré |
| staff | ✅ | `/school/dashboard` | Menu complet non filtré |
| teacher | ✅ | `/portal/teacher` | 2 liens app-shell (Portails→Enseignant, Paramètres→Branding) ; page riche divergent (§portails) |
| parent | ✅ | `/portal/parent` | 2 liens app-shell ; page : « Aucun enfant rattaché » (état vide faute de lien guardian) |
| student | ✅ | `/portal/student` | 2 liens app-shell ; page : « Aucun dossier élève lié à ce compte utilisateur. » |

**CONN-001 résolue** : les emails réels sont `demo.pedagogic@` (rôle `pedagogic_director`) et
`demo.admin@` (rôle `school_admin`) — vérifié en base (`memberships`/`profiles`) puis en login réel.
Les échecs initiaux venaient d'emails devinés (`demo.pedagogic_director@`, `demo.school_admin@`).
**11/11 connexions réussies.** La session Super Admin du Lot 1 est absente de ce profil navigateur ;
INT2 (`/platform`) reste non testée dans cette session (identifiants SA non fournis).

## 2. Rôles existants vs rôles seedés

Codes canoniques `school_roles` (11) — `supabase/migrations/20261207000001_lot03_rbac_roles_delegations.sql:16-29` :
`owner, director, pedagogic_director, school_admin, secretary, finance, admissions, staff, teacher, parent, student`.
Les 11 comptes démo correspondent à ces 11 codes. **Aucun rôle école manquant.**

Rôles présents dans le code mais **absents du seed DB** (artefacts d'app-shell) :
- `communication`, `hr` : clés de filtrage menu (`app-shell.tsx:86-95`) sans ligne `school_roles` → aucun compte ne peut les porter via membership.
- `platform` : code synthétique de session (`session-view.ts:57`), pas un rôle école.
- `unknown` : session sans affectation.

## 3. Rôles du Groupe scolaire (espace `/group`)

Tables `group_memberships.role_code` ∈ {`group_owner, group_director, group_finance, group_pedagogy, group_auditor`}
(migration LOT05). **Aucun compte démo ne porte un rôle groupe** : les 11 comptes sont des memberships école.
L'espace groupe n'est pas dans l'app-shell (item `/group` filtré systématiquement, `app-shell.tsx:223`) :
accès uniquement par URL directe. Pages : `/group` (Gouvernance de Groupe Scolaire), `/group/policies`.
`canManageGroup` = platform admin ou `school_groups.owner_user_id` — les `group_memberships` ne sont pas
consultés pour les droits d'écriture groupe malgré leur existence (écart fonctionnel GRP-001).

→ **Comptes à créer si l'on veut tester l'espace Groupe** : au minimum un `group_owner`/`group_director`
rattaché à un `school_groups` contenant l'École Démonstration. Non fait (pas d'accès SA/service).

## 4. Atterrissages réels vs routes DB seedées

`auth/continue/page.tsx` : seuls `platform`→`/platform` et `teacher/parent/student`→`/portal/<code>`
sont honorés ; **tous les autres rôles école atterrissent sur `/school/dashboard`** alors que le seed
DB prévoit `/school/academics` (pedagogic_director), `/school/workspace` (school_admin, staff),
`/school/admissions` (secretary, admissions), `/school/finance` (finance). Écart confirmé en réel
pour finance (dashboard au lieu de finance). → Anomalie LAND-001 (route DB ignorée).

## 5. Menus par rôle (réel + code)

Filtrage `app-shell.tsx:55-97,222-230` :
- `platform` : Général restreint (`/platform`, `/platform/schools`) — non testé faute de session SA.
- `director`, rôles sans clé (`owner, pedagogic_director, school_admin, secretary, admissions, staff`) :
  **les 11 sections complètes** (42 liens direction observés en réel) — y compris finance, RH, governance :
  sur-exposition fonctionnelle (le menu n'est pas une barrière RLS, mais trompeur).
- `finance` : Général + Finance Scolaire + Paramètres (10 liens réels observés). ✅ conforme.
- `teacher/parent/student` : Portails (leur seul portail) + Paramètres/Branding (2 liens réels).
- `communication`/`hr` : inatteignables (pas de rôle DB).

Permissions DB (`role_permissions`, LOT03) détaillées au §RBAC de l'inventaire code ; l'app les applique
via `lib/rbac.ts` (`getEffectivePermissionsForUser`, délégation incluse) et RLS.
