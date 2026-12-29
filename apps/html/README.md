# Socle HTML SMS PRO (`apps/html`)

Surface HTML séparée de `apps/web` (Next.js) et de `sms-pro-html/` (prototype existant). Ces deux dossiers sont conservés.

Ce lot livre le socle : pages, session, client données, permissions, styles, connexion locale, quatre espaces squelettes, première liste `students`. Ce n’est pas le produit entier.

## Lancement local

Prérequis : Node 22, pnpm, stack **Supabase locale** sur `http://127.0.0.1:54321`. Aucun projet distant.

Le schéma Next.js local se charge hors `supabase start` naïf : Postgres 17, restore `supabase/live-baseline/restore-dev-v2.sql`, rejeu `verified-post-checkpoint.txt` (52) puis les 28 migrations jusqu’à `20261216135500`. Preuve attendue : `memberships`, `school_roles`, `schools.enabled_modules`. Aucun seed métier n’est requis pour ce socle.

```bash
# à la racine du dépôt
pnpm install
cp apps/html/config.example.js apps/html/config.local.js
# renseigner uniquement la clé anon locale (`supabase status`), jamais une clé distante
pnpm --filter @sms-pro/html dev
```

Ouvrir `http://127.0.0.1:4173/login.html`.

`config.local.js` n’est pas versionné. Sans ce fichier, sans stack locale, ou avec des identifiants invalides, l’écran affiche l’erreur réelle. Aucun succès n’est simulé.

## Contrat de données

Schéma cible : migrations Next.js sous `supabase/migrations/`.

| Besoin | Source |
|---|---|
| Session | Supabase Auth local |
| Super Admin | RPC `is_platform_admin` |
| Rôles école cumulés | `memberships` + `school_roles` (`code`, `origin`, `route`) |
| Rôles groupe | `group_memberships`, `school_groups` |
| Modules école | `schools.enabled_modules` (M01–M14) |
| Délégations | table `delegations` (contrat, pas encore d’écran) |
| Élèves | table `students` |
| Catalogue | `packages/types/src/catalog.ts` (9 pôles, 56 modules, 244 sous-modules, M01–M14) |
| 27 rôles | liste documentaire `docs/arch-027/02-MATRICE-27-ROLES.md` |

Le seed SQL école actuel pose 11 codes (`owner`, `director`, `pedagogic_director`, `school_admin`, `secretary`, `finance`, `admissions`, `staff`, `teacher`, `parent`, `student`). Le socle cumule les memberships lus ; il n’affirme pas que les 27 rôles sont seedés.

Tables à ne pas utiliser : `organizations`, `school_memberships`, `active_modules`, `gov_delegations`, `is_super_admin`.

Sans session : retour `login.html`. Session sans appartenance : `denied.html`.

## Écart avec le HTML existant

| Surface | État |
|---|---|
| `sms-pro-html/` sur `main` | Prototype. `login.html` n’authentifie pas. `config.js` pointe un projet distant. Pages de rôles surtout maquettes. |
| `sms-pro-html/v01.2` (hors `main`) | Auth réelle, autre schéma (`organizations`, `school_memberships`, catalogue 29 codes). Non copié ici. |
| `apps/html` | Nouveau socle, schéma Next.js, config locale non versionnée. |

## Tests

```bash
pnpm --filter @sms-pro/html test
```

Les tests unitaires couvrent le cumul de rôles, la garde d’URL locale et le contrat de fichiers.

Les tests d’intégration interrogent `http://127.0.0.1:54321`. Si la stack ou `config.local.js` manque, ils sont **skipped** (non exécutés), pas verts. Un CRUD n’est jamais déclaré réussi sans lecture réelle.
