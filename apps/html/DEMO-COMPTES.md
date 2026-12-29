# Comptes de démonstration locale

Ces comptes servent uniquement à la recette **locale** du socle HTML. Ils sont fictifs, hors production, et ne doivent jamais être créés sur un projet distant.

Les mots de passe ne sont **pas** dans Git. Ils existent seulement :
- dans `apps/html/demo-passwords.local.env` (ignoré par Git) ;
- dans `apps/html/demo-test-notes.local.md` (ignoré par Git).

Création : stack Supabase locale, puis `pnpm --filter @sms-pro/html seed:demo`.

| Usage | E-mail | Atterrissage attendu |
|---|---|---|
| Plateforme | `demo.platform@sms-html.local` | `platform.html` |
| Groupe | `demo.group.owner@sms-html.local` | `group.html` |
| Direction école A | `demo.ecole-a.direction@sms-html.local` | `school.html` |
| Cumul enseignant + parent, école A | `demo.ecole-a.cumul@sms-html.local` | `family.html`, rôles `parent` et `teacher` |
| Parent école A | `demo.ecole-a.parent@sms-html.local` | `family.html` |
| Élève école A | `demo.ecole-a.eleve@sms-html.local` | `family.html` |
| Enseignant école A | `demo.ecole-a.enseignant@sms-html.local` | `family.html` |
| Direction école B | `demo.ecole-b.direction@sms-html.local` | `school.html` |
| Compte sans appartenance | `demo.sans-appartenance@sms-html.local` | `denied.html` |

Écoles de démo : `DEMO-HTML-A`, `DEMO-HTML-B`. Groupe : `DEMO-HTML-GRP`.
