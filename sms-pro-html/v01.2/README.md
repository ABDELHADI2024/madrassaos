# SMS PRO V01.2 — base HTML de recette

Source : pull request #51, branche `release/sms-pro-v01.2`, dossier `sms-pro-html/v01.2/ui`.
Les pages métier sont laissées telles quelles. Cette étape prépare seulement l’entrée de test : connexion, garde par rôle, et les 27 pages de rôles.

## Ouvrir la connexion en local

Depuis la racine du dépôt :

```bash
node sms-pro-html/v01.2/serve.cjs
```

Puis ouvrir :

- http://127.0.0.1:8765/login.html
- ou le fichier `sms-pro-html/v01.2/ui/login.html` dans un navigateur, avec accès Internet pour le CDN Supabase

La connexion appelle `signInWithPassword` sur le projet HTML. Après authentification, `routes.js` envoie le compte vers l’espace de son rôle actif. Chaque page de rôle charge `auth-guard.js` : sans session, retour à la connexion ; sans l’affectation du rôle, accès refusé.

Ne pas utiliser `sms-pro-html/login.html` pour cette recette. Cette page racine reste la maquette de `main`.

## Projet Supabase

L’application HTML reste liée à `https://kvncfhvalheiyahyrlzd.supabase.co` (`ui/config.js`).

Ne pas la pointer vers le projet Next.js `jnqxiggbzpbrbuydvlwf`.
Ne pas appliquer les migrations Next.js à cette base.
Ne pas appliquer les migrations historiques HTML `001_core_schema.sql` et `002_super_admin.sql` : ces objets existent déjà, et ces fichiers ne sont pas repris dans cette base de recette.

Les mots de passe des comptes de recette ne sont pas dans le dépôt.

## Ce qui est testable ici

- La page de connexion V01.2.
- La redirection vers l’un des 27 rôles après une connexion réelle.
- Le refus d’une page de rôle sans session, ou avec un autre rôle.
- La console Super Admin, qui lit et appelle déjà des objets du projet HTML. Ses actions écrivent dans la base : ne les lancer que sur un compte de recette, et seulement si le propriétaire le demande.
- La page Owner : lecture de l’école, des membres et des modules, plus l’enregistrement de délégations dans `gov_delegations`. Les listes équipe, validations et tâches restent illustratives. Les délégations ne donnent pas encore de droits métier.

## Ce qui reste une maquette

Après la garde, les pages suivantes affichent encore des menus et des chiffres d’exemple. Elles n’interrogent pas les tables scolaires, absentes du projet HTML :

`group_owner`, `group_director`, `group_pedagogy`, `group_finance`, `group_administration`, `group_auditor`, `group_secretary`, `director`, `pedagogic_director`, `finance`, `school_admin`, `secretary`, `admissions`, `hr`, `communication`, `surveillant_general`, `surveillant`, `teacher`, `staff`, `transport_manager`, `canteen_manager`, `librarian`, `nurse`, `parent`, `student`.

Les pages annexes `documents.html`, `logistics.html`, `pilotage.html` et `platform.html` sont aussi des maquettes, gardées pour un membre actif ou pour le Super Admin.

`owner.html` mélange des lectures réelles et des listes illustratives.
`super_admin.html` contient à la fois des lectures réelles et des blocs marqués « données de démonstration ».

Les 20 circuits scolaires (admission, notes, factures, présences, etc.) ne sont pas exécutables dans cette base.
