# Comptes de démonstration locale

Ces comptes servent uniquement à la recette **locale** du socle HTML. Ils sont fictifs, hors production, et ne doivent jamais être créés sur un projet distant.

Les mots de passe ne sont **pas** dans Git. Ils existent seulement :
- dans `apps/html/demo-passwords.local.env` (ignoré par Git) ;
- dans `apps/html/demo-test-notes.local.md` (ignoré par Git).

Création : stack Supabase locale, puis `pnpm --filter @sms-pro/html seed:demo`.

## Codes `school_roles` seedés (11 documentés)

| Code | E-mail | Atterrissage attendu |
|---|---|---|
| `owner` | `demo.ecole-a.owner@sms-html.local` | `school.html` ; membership `owner` lu |
| `director` | `demo.ecole-a.direction@sms-html.local` | `school.html` ; notes `school-grades.html` ; délégations `school-delegations.html` |
| `pedagogic_director` | `demo.ecole-a.pedago@sms-html.local` | `school.html` ; membership `pedagogic_director` lu |
| `school_admin` | `demo.ecole-a.admin@sms-html.local` | `school.html` ; membership `school_admin` lu |
| `secretary` | `demo.ecole-a.secretaire@sms-html.local` | `school.html` ; écriture notes refusée par RLS |
| `finance` | `demo.ecole-a.finance@sms-html.local` | `school.html` ; membership `finance` lu |
| `admissions` | `demo.ecole-a.admissions@sms-html.local` | `school.html` ; membership `admissions` lu |
| `staff` | `demo.ecole-a.staff@sms-html.local` | `school.html` ; membership `staff` lu |
| `teacher` | `demo.ecole-a.enseignant@sms-html.local` | `family.html` puis `teacher.html` ; saisie d’évaluation et de note |
| `parent` | `demo.ecole-a.parent@sms-html.local` | `family.html` puis `parent.html` |
| `student` | `demo.ecole-a.eleve@sms-html.local` | `family.html` puis `student.html` |

## Autres comptes déjà livrés

| Usage | E-mail | Atterrissage attendu |
|---|---|---|
| Plateforme | `demo.platform@sms-html.local` | `platform.html` ; écoles et groupe lus en base |
| Groupe | `demo.group.owner@sms-html.local` | `group.html` ; écoles de `DEMO-HTML-GRP` seulement |
| Cumul enseignant + parent, école A | `demo.ecole-a.cumul@sms-html.local` | `family.html`, rôles `parent` et `teacher` |
| Direction école B | `demo.ecole-b.direction@sms-html.local` | `school.html` |
| Parent école B | `demo.ecole-b.parent@sms-html.local` | `family.html` puis `parent.html` |
| Élève école B | `demo.ecole-b.eleve@sms-html.local` | `family.html` puis `student.html` |
| Enseignant école B | `demo.ecole-b.enseignant@sms-html.local` | `family.html` puis `teacher.html` |
| Compte sans appartenance | `demo.sans-appartenance@sms-html.local` | `denied.html` |

## Codes encore sans compte local

Les 27 rôles ne sont pas livrés. Codes documentaires encore absents du seed HTML local :

- établissement : `hr`, `communication`, `surveillant_general`, `surveillant`, `transport_manager`, `canteen_manager`, `librarian`, `nurse` (ces codes ne sont pas posés par le trigger actuel ni par le seed des 11)
- groupe : `group_director`, `group_pedagogy`, `group_finance`, `group_administration`, `group_auditor`, `group_secretary`

Écoles de démo : `DEMO-HTML-A` et `DEMO-HTML-B` dans le groupe `DEMO-HTML-GRP` ; `DEMO-HTML-C` hors groupe.

Jeu local seedé (hors Git pour les secrets) :
- École A : classes `DEMO-A-6A` (enseignant A et cumul) et `DEMO-A-6B` (non affectée à ces enseignants) ; élèves `DEMO-A-001` Amina (6A, fiche `demo.ecole-a.eleve`, parent A, lien cumul) et `DEMO-A-002` Yanis (6B, parent A) ; évaluations `DEMO-EVAL-SEED-A`, `DEMO-EVAL-SEED-A-ABS`, `DEMO-EVAL-SEED-A-6B`.
- École B : classe `DEMO-B-6A` ; élève `DEMO-B-001` Lina (fiche `demo.ecole-b.eleve`, parent B).
- École C : hors groupe, sans classe seedée ; sert à prouver qu’un compte groupe ne la voit pas.
