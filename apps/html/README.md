# Socle HTML SMS PRO (`apps/html`)

Surface HTML séparée de `apps/web` (Next.js) et de `sms-pro-html/` (prototype existant). Ces deux dossiers sont conservés.

État réel de ce lot : connexion locale, atterrissage par rôles seedés, cumul de deux rôles, refus sans appartenance, liste `students` isolée par école, création d’un élève, espace enseignant (classes affectées et élèves), espace parent (enfants liés), espace élève (fiche personnelle), liste et création de classes pour la direction. Ce n’est pas le produit entier. Les 27 rôles, 244 sous-modules et 20 circuits ne sont pas livrés ici.

## Lancement local

Prérequis : Node 22, pnpm, stack **Supabase locale** sur `http://127.0.0.1:54321`. Aucun projet distant.

Le schéma Next.js local se charge hors `supabase start` naïf : Postgres 17, restore `supabase/live-baseline/restore-dev-v2.sql`, rejeu `verified-post-checkpoint.txt` (52) puis les migrations jusqu’à `20261229160000`. Preuve attendue : `memberships`, `school_roles`, `schools.enabled_modules`. La migration `20261229160000` qualifie `public.user_profiles` dans `is_school_member`, pour qu’un refus d’écriture `classes` remonte en RLS et non en `42P01`.

```bash
# à la racine du dépôt
pnpm install
cp apps/html/config.example.js apps/html/config.local.js
# renseigner uniquement la clé anon locale (`supabase status`), jamais une clé distante
pnpm --filter @sms-pro/html seed:demo
pnpm --filter @sms-pro/html dev
```

Ouvrir `http://127.0.0.1:4173/login.html`.

`config.local.js`, `demo-passwords.local.env` et `demo-test-notes.local.md` ne sont pas versionnés. Sans config, sans stack locale, ou avec des identifiants invalides, l’écran affiche l’erreur réelle. Aucun succès n’est simulé.

## Seed démo local

Le seed est local, fictif, hors production. E-mails : [DEMO-COMPTES.md](./DEMO-COMPTES.md). Les mots de passe restent uniquement dans les fichiers locaux ignorés par Git.

Le seed crée deux écoles isolées (`DEMO-HTML-A`, `DEMO-HTML-B`), un groupe (`DEMO-HTML-GRP`), un compte plateforme, des comptes école, un cumul enseignant+parent, un parent, un élève, un enseignant, et un compte sans appartenance.

Il pose aussi, pour chaque école, une année `2026-2027`, des classes, des inscriptions, les affectations `memberships.assigned_class_ids` / `classes.homeroom_teacher_id`, les liens parent (`students.parent_user_id` et `guardian_relationships` pour le cumul) et la fiche élève (`students.user_id`).

Les écoles sont créées `draft` puis passées en `trial` après plan d’essai, abonnement, facture à 0 et ouverture approuvée, pour respecter les gardes d’activation et d’ouverture.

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
| Élèves | table `students` (lecture + création sous RLS) |
| Classes | table `classes` + `academic_years` (liste + création direction sous RLS) |
| Affectations enseignant | `memberships.assigned_class_ids`, `classes.homeroom_teacher_id`, `enrollments` |
| Liens parent | `students.parent_user_id`, `guardian_relationships`, `student_guardians` |
| Fiche élève | `students.user_id` |
| Catalogue | `packages/types/src/catalog.ts` (9 pôles, 56 modules, 244 sous-modules, M01–M14) |
| 27 rôles | liste documentaire `docs/arch-027/02-MATRICE-27-ROLES.md` |

Le trigger actuel `tg_seed_default_school_roles` pose 8 codes. Le seed local ajoute `secretary`, `admissions` et `staff` pour atteindre les 11 codes documentés. Les 27 rôles ne sont pas seedés.

Tables à ne pas utiliser : `organizations`, `school_memberships`, `active_modules`, `gov_delegations`, `is_super_admin`.

Sans session : retour `login.html`. Session sans appartenance : `denied.html`.

Le cumul enseignant + parent atterrit sur `family.html` et ouvre `teacher.html` et `parent.html` avec le même compte.

La création d’élève et de classe passe par l’insert authentifié. Un refus RLS est affiché tel quel. Aucun filtre JavaScript ne remplace la RLS.

## Écart avec le HTML existant

| Surface | État |
|---|---|
| `sms-pro-html/` sur `main` | Prototype. `login.html` n’authentifie pas. `config.js` pointe un projet distant. Pages de rôles surtout maquettes. |
| `sms-pro-html/v01.2` (hors `main`) | Auth réelle, autre schéma (`organizations`, `school_memberships`, catalogue 29 codes). Non copié ici. |
| `apps/html` | Socle local, schéma Next.js, seed démo local, config et mots de passe non versionnés. |

## Tests

```bash
pnpm --filter @sms-pro/html test
```

Les tests unitaires couvrent le cumul de rôles, la garde d’URL locale, les droits students/classes et le contrat de fichiers.

Les tests d’intégration interrogent `http://127.0.0.1:54321`. Si la stack manque, ils sont **skipped** (non exécutés), pas verts. Si la stack est joignable, config, seed et mots de passe locaux sont exigés. Un CRUD n’est déclaré réussi qu’après insert et relecture réels.
