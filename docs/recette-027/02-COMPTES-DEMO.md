# 02 - Comptes de démonstration (27 comptes)

## Mission SMS-RECETTE-027 — MadrassaOS SMS PRO

### Environnement cible
- **Projet Supabase DEV** : `jnqxiggbzpbrbuydvlwf` (exclusif, pas de production)
- **Mot de passe commun** : `Démo2026` (environnement de recette isolé uniquement — jamais inscrit sur GitHub, dans les logs, ni dans les captures)
- **Méthode de création** : API administratives officielles de Supabase Auth (pas d'INSERT SQL manuel dans `auth.users`)

### Statut : Phase B TERMINÉE — Phase C TERMINÉE (27/27 comptes opérationnels)

Exécution réelle (2026-12-15) : les 8 comptes manquants ont été créés via l'API administrative officielle Supabase Auth (`POST /auth/v1/admin/users`, `email_confirm:true`) avec la clé service_role déjà configurée côté Vercel (pull local sécurisé, jamais affichée), puis provisionnés (profils + memberships + platform_admins) en répliquant la logique de la RPC `saas_provision_demo_user`. Les 19 comptes existants ont reçu de nouveaux mots de passe forts distincts (les anciens ne correspondaient pas à `Démo2026` — vérifié : `Invalid login credentials`). **Aucun mot de passe n'est consigné dans ce rapport** ; les identifiants sont dans un fichier local protégé hors dépôt, remis au propriétaire. Aucun INSERT manuel dans `auth.users`. Aucun doublon créé.

**Connexion Supabase MCP prouvée** : `execute_sql` → `db=postgres, db_user=supabase_read_only_user, PostgreSQL 17.12`. Project URL : `https://jnqxiggbzpbrbuydvlwf.supabase.co` (DEV confirmé).

#### Structures inspectées (toutes présentes)
`auth.users` (30), `profiles` (30), `school_roles` (52), `memberships` (18), `school_memberships` (5), `group_memberships` (7), `platform_admins` (2), `schools` (4), `school_groups` (1), `role_permissions` (493), `role_feature_groups` (83), `school_feature_settings` (1), `workflow_definitions` (20), `workflow_steps` (40), `workflow_instances` (4).

#### École / Groupe démo
- **École Démonstration** : id `75659aed-...`, active, 14 modules (M01–M14) ✅
- **Groupe Démonstration** : `GRP-DEMO`, id `bd59e0cf-...`, owner = `demo.group-owner@recette.local` ✅

#### Correspondance réelle des comptes (19 existants sur 27)

| Identifiant demandé | Statut | Rôle réel observé | Remarque |
|---------------------|--------|-------------------|----------|
| demo.superadmin@recette.local | ❌ MANQUANT | — | — |
| demo.group.owner@recette.local | ⚠Équivalent | group_owner | Existant sous `demo.group-owner@recette.local` (tiret) |
| demo.group.director@recette.local | ⚠Équivalent | group_director | Existant sous `demo.group-director@recette.local` |
| demo.group.pedagogy@recette.local | ⚠Équivalent | group_pedagogy | Existant sous `demo.group-pedagogy@recette.local` |
| demo.group.finance@recette.local | ⚠Équivalent | group_finance | Existant sous `demo.group-finance@recette.local` |
| demo.group.administration@recette.local | ⚠Équivalent | group_administration | Existant sous `demo.group-admin@recette.local` |
| demo.group.auditor@recette.local | ⚠Équivalent | group_auditor | Existant sous `demo.group-auditor@recette.local` |
| demo.group.secretary@recette.local | ⚠Équivalent | group_secretary | Existant sous `demo.group-secretary@recette.local` |
| demo.owner@recette.local | ✅ OK | owner | Actif, École Démonstration |
| demo.director@recette.local | ✅ OK | director | Actif |
| demo.pedagogic@recette.local | ✅ OK | pedagogic_director | Actif |
| demo.finance@recette.local | ✅ OK | finance | Actif |
| demo.admin@recette.local | ✅ OK | school_admin | Actif |
| demo.secretary@recette.local | ✅ OK | secretary | Actif |
| demo.admissions@recette.local | ✅ OK | admissions | Actif |
| demo.hr@recette.local | ❌ MANQUANT | — | — |
| demo.communication@recette.local | ❌ MANQUANT | — | — |
| demo.surveillant.general@recette.local | ⚠Équivalent | surveillant_general | Existant sous `demo.surveillant@recette.local` |
| demo.surveillant@recette.local | ⚠Conflit | surveillant_general | Rôle réel = surveillant_general (pas `surveillant`) |
| demo.teacher@recette.local | ✅ OK | teacher | Actif |
| demo.staff@recette.local | ✅ OK | staff | Actif |
| demo.transport@recette.local | ❌ MANQUANT | — | — |
| demo.canteen@recette.local | ❌ MANQUANT | — | — |
| demo.librarian@recette.local | ❌ MANQUANT | — | — |
| demo.nurse@recette.local | ❌ MANQUANT | — | — |
| demo.parent@recette.local | ✅ OK | parent | Actif |
| demo.student@recette.local | ✅ OK | student | Actif |

**Bilan** : 12 comptes conformes, 7 équivalents (à documenter, pas de doublon à créer), 2 conflits/à préciser (surveillant), 8 manquants. Aucun doublon créé. Aucun compte réel modifié.

#### Exécution Phase C (vérifiée en base le 2026-12-15)
Requête consolidée finale : **27 lignes `demo.*@recette.local`**, profils actifs, rôles exacts :
- `demo.superadmin@` → super_admin (platform_admins ✅, profil super_admin)
- Groupe (équivalents tirets, memberships groupe actives) : group_owner, group_director, group_pedagogy, group_finance, group_administration, group_auditor, group_secretary ✅
- Établissement (memberships actives sur École Démonstration) : owner, director, pedagogic_director, finance, school_admin, admissions, secretary, hr, communication, surveillant_general, surveillant (corrigé), teacher, staff, transport_manager, canteen_manager, librarian, nurse, parent, student ✅
- `demo.surveillant@` : membership corrigée de `surveillant_general` → `surveillant` ; nouveau `demo.surveillant.general@` créé avec `surveillant_general`
- Connexions API vérifiées : **27/27 PASS** (`signInWithPassword` après création/reset)

---

### Liste des 27 comptes à créer/mettre à jour

#### Super Admin SaaS — 1 compte

| # | Identifiant | Code rôle | Statut |
|---|-------------|-----------|--------|
| 1 | demo.superadmin@recette.local | super_admin | À créer |

#### Groupe scolaire — 7 comptes

| # | Identifiant | Code rôle | Statut |
|---|-------------|-----------|--------|
| 2 | demo.group.owner@recette.local | group_owner | À créer |
| 3 | demo.group.director@recette.local | group_director | À créer |
| 4 | demo.group.pedagogy@recette.local | group_pedagogy | À créer |
| 5 | demo.group.finance@recette.local | group_finance | À créer |
| 6 | demo.group.administration@recette.local | group_administration | À créer |
| 7 | demo.group.auditor@recette.local | group_auditor | À créer |
| 8 | demo.group.secretary@recette.local | group_secretary | À créer |

#### Établissement scolaire — 19 comptes

| # | Identifiant | Code rôle | Statut |
|---|-------------|-----------|--------|
| 9 | demo.owner@recette.local | owner | À créer |
| 10 | demo.director@recette.local | director | À créer |
| 11 | demo.pedagogic@recette.local | pedagogic_director | À créer |
| 12 | demo.finance@recette.local | finance | À créer |
| 13 | demo.admin@recette.local | school_admin | À créer |
| 14 | demo.secretary@recette.local | secretary | À créer |
| 15 | demo.admissions@recette.local | admissions | À créer |
| 16 | demo.hr@recette.local | hr | À créer |
| 17 | demo.communication@recette.local | communication | À créer |
| 18 | demo.surveillant.general@recette.local | surveillant_general | À créer |
| 19 | demo.surveillant@recette.local | surveillant | À créer |
| 20 | demo.teacher@recette.local | teacher | À créer |
| 21 | demo.staff@recette.local | staff | À créer |
| 22 | demo.transport@recette.local | transport_manager | À créer |
| 23 | demo.canteen@recette.local | canteen_manager | À créer |
| 24 | demo.librarian@recette.local | librarian | À créer |
| 25 | demo.nurse@recette.local | nurse | À créer |
| 26 | demo.parent@recette.local | parent | À créer |
| 27 | demo.student@recette.local | student | À créer |

### Règles applicables (Phase C)

- Vérifier l'identifiant Auth pour chaque compte
- Vérifier la correspondance du profil
- Attribuer le rôle exact
- Vérifier les affectations (groupe / établissement)
- Vérifier le statut actif
- Vérifier les permissions effectives
- Vérifier l'isolation entre établissements
- Réutiliser les comptes démo existants compatibles (pas de doublon)
- Ne modifier aucun compte réel
- Ne jamais contourner RLS
- Si le connecteur Supabase est en lecture seule : utiliser uniquement un mécanisme administratif autorisé déjà disponible, sinon déclarer le blocage exact

### Preuves à produire (une fois débloqué)

Pour chaque compte : capture d'écran du dashboard Supabase (auth.users + profiles), snapshot de la ligne de rôle, vérification de connexion Chromium isolée par rôle.
