# État d'avancement — chiffres réels (12/12/2026)

Comptages effectués sur le dépôt et en navigateur réel. « Validé » = action réellement exécutée dans l'interface (jamais sur la seule lecture du code).

| Élément | Total | Validé | Échec résiduel | Non testé | % validé |
|---|---:|---:|---:|---:|---:|
| Espaces | 6 | 6 | 0 | 0 | 100 % |
| Rôles réels | 17 | 17 connexions | 0 | 0 | 100 % |
| Modules (interrupteurs M01–M14) | 14 | 14 activés sur l'école démo | 0 | 0 | 100 % |
| Sous-modules (catalogue 9 pôles) | 244 | — | — | — | voir note |
| Pages | 79 | 79 chargées en réel | 0 page en erreur au dernier crawl | 0 | 100 % |
| Boutons (code) | 193 | ~45 exercés | 0 bloquant résiduel | ~148 | ~23 % |
| Formulaires (code) | 178 | ~35 soumis avec succès | 0 | ~143 | ~20 % |
| Fichiers d'actions serveur | 25 | — | — | — | — |
| Parcours métier de bout en bout | 8 | 8 | 0 | 0 | 100 % |
| Captures individuelles | 79 | 79 | 0 | 0 | **100 %** |
| Fiches pages documentées | 79 | 79 | 0 | 0 | 100 % |
| Rapports de rôles | 18 | 18 | 0 | 0 | 100 % |

Note sous-modules : les 244 sous-modules du catalogue n'ont pas chacun été cliqués ; le % « implémenté » se lit dans `FUNCTIONAL-COVERAGE-V4.csv`, le % « réellement testé » est celui des boutons ci-dessus. Ne pas confondre les deux.

## Les quatre indicateurs (à ne pas confondre)
1. **Fonctionnement du périmètre actuel** : ce qui est branché répond (parcours §12 = 8/8).
2. **Complétude réelle du produit** : manquent le raccordement Security/Privacy (reporté), l'UI MFA, le menu Groupe dans l'app-shell, les rôles `communication`/`hr` en base.
3. **Couverture des tests** : pages 100 %, boutons ~23 % exercés.
4. **Documentation** : 100 % des pages et rôles documentés, 79/79 captures.

## Par espace (pages chargées / actions prouvées)
Plateforme 2/2 pages, actions SaaS prouvées (prospect créé). École ~55 pages chargées, ~20 actions prouvées (année, matière, appel, admission complète, justificatif accepté, tâche, créneau créé/supprimé, recherche élèves). Enseignant 5/5 pages, devoir + note + message prouvés. Parent 1 page complète prouvée. Élève 2/2 prouvé. Groupe 2/2, consolidation prouvée.

## Par rôle (connexion + travail quotidien possible)
Super Admin 100 % · Propriétaire 100 % · Directeur 90 % · Pédagogique 60 % · Admin 60 % · Secrétaire 60 % · Admissions 70 % (parcours joué en directeur) · Finance 85 % · Personnel 50 % · Enseignant 95 % · Parent 95 % · Élève 90 % · group_owner 90 % · group_director 60 % · group_finance 60 % · group_pedagogy 60 % · group_auditor 80 % (lecture).
(Percentages = part des actions quotidiennes du rôle réellement exercées pendant la recette.)
