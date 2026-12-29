# Comptes de démonstration locale

Ces comptes servent uniquement à la recette **locale** du socle HTML. Ils sont fictifs, hors production, et ne doivent jamais être créés sur un projet distant.

Les mots de passe ne sont **pas** dans Git. Ils existent seulement :
- dans `apps/html/demo-passwords.local.env` (ignoré par Git) ;
- dans `apps/html/demo-test-notes.local.md` (ignoré par Git).

Création : stack Supabase locale, puis `pnpm --filter @sms-pro/html seed:demo`.

| Usage | E-mail | Atterrissage attendu |
|---|---|---|
| Plateforme | `demo.platform@sms-html.local` | `platform.html` ; écoles et groupe lus en base |
| Groupe | `demo.group.owner@sms-html.local` | `group.html` ; écoles de `DEMO-HTML-GRP` seulement |
| Direction école A | `demo.ecole-a.direction@sms-html.local` | `school.html` ; classes `school-classes.html` ; évaluations `school-life.html` |
| Secrétariat école A | `demo.ecole-a.secretaire@sms-html.local` | `school.html` ; lecture classes, écriture classes et évaluations refusée par RLS |
| Cumul enseignant + parent, école A | `demo.ecole-a.cumul@sms-html.local` | `family.html`, rôles `parent` et `teacher` ; accès `teacher.html` et `parent.html` |
| Parent école A | `demo.ecole-a.parent@sms-html.local` | `family.html` puis `parent.html` |
| Élève école A | `demo.ecole-a.eleve@sms-html.local` | `family.html` puis `student.html` |
| Enseignant école A | `demo.ecole-a.enseignant@sms-html.local` | `family.html` puis `teacher.html` ; saisie d’évaluation sur classe affectée |
| Direction école B | `demo.ecole-b.direction@sms-html.local` | `school.html` |
| Parent école B | `demo.ecole-b.parent@sms-html.local` | `family.html` puis `parent.html` |
| Élève école B | `demo.ecole-b.eleve@sms-html.local` | `family.html` puis `student.html` |
| Enseignant école B | `demo.ecole-b.enseignant@sms-html.local` | `family.html` puis `teacher.html` |
| Compte sans appartenance | `demo.sans-appartenance@sms-html.local` | `denied.html` |

Écoles de démo : `DEMO-HTML-A` et `DEMO-HTML-B` dans le groupe `DEMO-HTML-GRP` ; `DEMO-HTML-C` hors groupe.

Jeu local seedé (hors Git pour les secrets) :
- École A : classes `DEMO-A-6A` (enseignant A et cumul) et `DEMO-A-6B` (non affectée à ces enseignants) ; élèves `DEMO-A-001` Amina (6A, fiche `demo.ecole-a.eleve`, parent A, lien cumul) et `DEMO-A-002` Yanis (6B, parent A).
- École B : classe `DEMO-B-6A` ; élève `DEMO-B-001` Lina (fiche `demo.ecole-b.eleve`, parent B).
- École C : hors groupe, sans classe seedée ; sert à prouver qu’un compte groupe ne la voit pas.
