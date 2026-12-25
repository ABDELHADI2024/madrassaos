# SMS-PRO-R02 — Audit qualité du dossier Propriétaire du groupe

## Périmètre contrôlé

Fiches : rôle R02 (guide) + 11 écrans BP-GRP-001 à 011 = 12 fiches
de la matrice des 7 860 contrôles. Contrôle : présence et contenu des
rubriques exigées par écran (définition, parcours, champs, boutons, règle,
exemple, recette, permissions, cumul, validation, erreurs, historique,
mobile), cohérence avec le V2 et le Blueprint §05/§09, et corrections des
trois tensions relevées dans les sources (voir ci-dessous).

## Corrections apportées par rapport aux fiches V2 sources

1. **BP-GRP-011** portait un droit unique `group.audit.export` pour tous
   les domaines : V3 exige le droit d’export du domaine sélectionné.
2. **BP-GRP-003 / BP-GRP-010** actions génériques (`grp.delete`,
   `grp.read`) sans métier : remplacées par des droits nommés (archiver
   ses annonces ; export d’audit distinct) avec conditions.
3. **« Ouvrir école » (BP-GRP-001)** : précisé comme vue consolidée dans le
   mandat ; l’espace école exige l’affectation locale.
4. **Validation finance** : `group.finance.validate` limité aux écritures
   de consolidation du groupe, hors demande propre de l’auteur.

## Matrice des 30 critères (résumé)

Statuts détaillés par fiche et par critère dans
`00-PILOTAGE/03-MATRICE-30-CRITERES.csv` (saisie structurelle du générateur,
à confirmer par relecture métier du contre-auditeur).

| Critère | Rôle R02 | Écrans (11) | Commentaire |
|---|---|---|---|
| 01–05 Définition, utilité, acteurs, prérequis, exemple | PASS_DOC | PASS_DOC | Question d’écran, exemple fictif borné par fiche |
| 06–08 Tailles et groupe | PASS_DOC | PASS_DOC | Variantes petite/grande/groupe décrites par écran |
| 09–14 Menu, pages, présentation, indicateurs, colonnes, recherche | PASS_DOC | PASS_DOC | Indicateurs chiffrés et formules en BP-GRP-001 |
| 15–18 Formulaires, obligations, boutons, panneaux | PASS_DOC | PASS_DOC | Vues de consultation signalées sans formulaire d’écriture |
| 19 Calculs | PASS_DOC | PASS_DOC | Règles monétaires et de consolidation explicites |
| 20 Permissions | PASS_DOC | PASS_DOC | Matrice AUTORISÉ/INTERDIT/CONDITIONNEL + conditions |
| 21 Cumul/délégations | PASS_DOC | PASS_DOC | Séparation demandeur/consentant même personne physique |
| 22 Validation email/directe | PASS_DOC | PASS_DOC ou NON_APPLICABLE motivé | Consultation simple explicitement hors validation |
| 23 Circuits | PASS_DOC | PASS_DOC | CIRC-20 détaillé + schéma ; renvois |
| 24–28 Relations, notifications, erreurs, historique, exports | PASS_DOC | PASS_DOC | Destinataires nommés ; journal en lecture seule |
| 29 Mobile | PASS_DOC | PASS_DOC | Comportement téléphone par écran |
| 30 Recette | PASS_DOC | PASS_DOC | 3 contrôles propres + 5 essais communs par écran |

## Limites de cet audit

- Audit documentaire : les scénarios d’acceptation sont rédigés, pas exécutés
  sur le produit.
- Les arbitrages C-03 (bootstrap du premier titulaire) et les seuils
  configurables restent des propositions en attente du propriétaire.
- La fiche canonique des écrans partagés sera produite en phase 4 ; les
  différences par rôle sont déjà décrites dans ce dossier.
