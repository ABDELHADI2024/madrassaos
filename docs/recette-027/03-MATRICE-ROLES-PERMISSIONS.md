# 03 - Matrice des rôles et permissions

## Mission SMS-RECETTE-027 — MadrassaOS SMS PRO

### Architecture d'authentification (découverte code)

Le middleware `apps/web/src/middleware.ts` applique :
1. **Authentification globale** : `supabase.auth.getUser()` — redirection `/auth/login` si non connecté (toutes les routes sauf `/` et `/auth/*`)
2. **Platform Admin** (`/platform/*`) : vérifie `supabase.rpc('is_platform_admin')`. Si faux → redirection `/school/dashboard?error=platform_admin_required`
3. **Module guard** : `resolveModuleForPath(path)` + `isModuleSubscribed(school.enabled_modules, requiredModule)` — vérification des modules activés par école
4. **RLS** : "RLS policies will enforce authorization at the database level" — isolation entre établissements au niveau base de données

### Interfaces découvertes (dossier `apps/web/src/app/`)

| Interface | Route | Usage |
|-----------|-------|-------|
| Super Admin SaaS (Interface 1) | `/platform` | Gestion plateforme, écoles |
| Super Admin SaaS (Interface 2) | `/platform/schools` | Gestion des établissements |
| Groupe scolaire | `/group` | Groupes scolaires, politiques communes |
| Établissement | `/school` | Dashboard établissement, modules métier |
| Portail famille/élève | `/portal` | Accès parent et élève |
| Authentification | `/auth` | Connexion, inscription |

### Matrice des 27 rôles

#### Super Admin SaaS — 1 rôle

| Identifiant | Code rôle | Interface | Permissions effectives |
|-------------|-----------|-----------|----------------------|
| demo.superadmin@recette.local | super_admin | /platform, /platform/schools | is_platform_admin = true, gestion écoles, gestion groupes, création comptes, activation modules |

#### Groupe scolaire — 7 rôles

| Identifiant | Code rôle | Interface | Permissions effectives |
|-------------|-----------|-----------|----------------------|
| demo.group.owner@recette.local | group_owner | /group | Propriétaire groupe, gestion écoles du groupe, politiques communes |
| demo.group.director@recette.local | group_director | /group | Direction groupe, supervision établissements |
| demo.group.pedagogy@recette.local | group_pedagogy | /group | Pédagogie groupe, programmes, matières |
| demo.group.finance@recette.local | group_finance | /group | Finance groupe, facturation multi-établissements |
| demo.group.administration@recette.local | group_administration | /group | Administration groupe, RH groupe |
| demo.group.auditor@recette.local | group_auditor | /group | Audit groupe, lecture seule, rapports |
| demo.group.secretary@recette.local | group_secretary | /group | Secrétariat groupe, communications |

#### Établissement scolaire — 19 rôles

| Identifiant | Code rôle | Interface | Permissions effectives |
|-------------|-----------|-----------|----------------------|
| demo.owner@recette.local | owner | /school | Propriétaire établissement, gestion complète |
| demo.director@recette.local | director | /school | Direction générale établissement |
| demo.pedagogic@recette.local | pedagogic_director | /school | Direction pédagogique, classes, enseignants |
| demo.finance@recette.local | finance | /school | Finance établissement, factures, encaissements |
| demo.admin@recette.local | school_admin | /school | Administration établissement, utilisateurs |
| demo.secretary@recette.local | secretary | /school | Secrétariat, admissions, inscriptions |
| demo.admissions@recette.local | admissions | /school | Admissions, dossiers élèves |
| demo.hr@recette.local | hr | /school | Ressources humaines, personnel |
| demo.communication@recette.local | communication | /school | Communication, notifications |
| demo.surveillant.general@recette.local | surveillant_general | /school | Surveillance générale, discipline |
| demo.surveillant@recette.local | surveillant | /school | Surveillance, appels, absences |
| demo.teacher@recette.local | teacher | /school | Enseignant, classes, notes, devoirs |
| demo.staff@recette.local | staff | /school | Personnel administratif |
| demo.transport@recette.local | transport_manager | /school | Transport scolaire |
| demo.canteen@recette.local | canteen_manager | /school | Cantine, repas |
| demo.librarian@recette.local | librarian | /school | Bibliothèque, prêts |
| demo.nurse@recette.local | nurse | /school | Infirmerie, santé élève |
| demo.parent@recette.local | parent | /portal | Accès parent, suivi enfant |
| demo.student@recette.local | student | /portal | Accès élève, notes, emploi du temps |

### Règles d'isolation (RLS)

- Chaque compte est affecté à un groupe scolaire et/ou un établissement
- Les données d'un établissement ne sont pas visibles depuis un autre établissement (RLS)
- Les rôles de groupe scolaire ont une visibilité sur tous les établissements de leur groupe
- Le Super Admin SaaS a une visibilité sur tous les groupes et établissements

### Statut actuel : BLOQUÉ — Phase B

La vérification réelle des tables Supabase (`auth.users`, `profiles`, `school_roles`, `memberships`, `school_memberships`, `group_memberships`, `platform_admins`, `schools`, `role_permissions`) et l'affectation des rôles aux 27 comptes nécessitent l'accès authentifié au dashboard Supabase.

**Action requise** : connexion au dashboard Supabase `https://supabase.com/dashboard/project/jnqxiggbzpbrbuydvlwf`.
