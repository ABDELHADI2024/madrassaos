# Export CSV groupe


BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel fichier exact vais-je télécharger — quel domaine, quelles écoles, quelle période, combien de lignes — avec quel droit ?

## Définition et objectif

Point unique d’export des agrégats du groupe par domaine (admissions, finance, pédagogie, RH, audit) : sélection du domaine, des écoles couvertes, de la période et des colonnes, aperçu des lignes, confirmation du nombre de lignes, puis téléchargement. L’export de groupe ne contient jamais de donnée individuelle et ne contourne ni un consentement retiré ni un mandat restreint.

## Parcours et présentation

Formulaire en sections : domaine, écoles, période, colonnes proposées du domaine ; aperçu des premières lignes sous le formulaire ; récapitulatif de périmètre avant téléchargement. Chaque domaine possède ses propres colonnes et son propre droit.

Recherche et ordre • Domaine, écoles, période / aperçus prêts en tête.

Informations à afficher • Période, écoles, colonnes, format, total de lignes.

Téléphone • Sections empilées, aperçu en cartes, bouton de téléchargement toujours après le récapitulatif.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions, finance, pédagogie, RH, audit | Domaine sans droit pour la personne : absent des choix |
| Écoles | Oui | Rattachements actifs consentis au domaine, au moins une | École retirée entre l’aperçu et l’export : exclue du récapitulatif avec motif |
| Période | Oui | Du / au incluses | Fin avant début : refus |
| Colonnes | Oui | Colonnes du domaine, jamais de donnée individuelle | Colonne sensible proposée par erreur : refusée avant génération |
| Format | Oui | CSV, séparateur conforme à la locale choisie | Autre format : NON APPLICABLE — seul CSV est défini pour le groupe |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Affiche les premières lignes du périmètre exact | Exige le droit de lecture du domaine ; aucun fichier créé |
| Exporter CSV | Recalcule le périmètre, affiche le nombre de lignes, puis télécharge | Exige le droit d’export du domaine sélectionné ; refusé si le périmètre a changé sans relecture de l’aperçu |
| Réinitialiser | Revient aux valeurs par défaut du domaine | Aucun fichier créé |

## Règle de décision

Le périmètre est recalculé juste avant le téléchargement : une école retirée du mandat ou du consentement entre l’aperçu et le clic sort du fichier, et le récapitulatif relu le dit avant que le téléchargement ne parte. Le fichier porte en en-tête domaine, période, écoles incluses et exclues avec motifs, auteur et date. Un échec de génération ne livre aucun fichier partiel.

Habilitation • Par domaine : admissions `group.admissions.export`, finance `group.finance.export`, pédagogie `group.pedagogy.export`, RH `group.hr.export`, audit `group.audit.export`. Aucun droit unique ne couvre tous les domaines.

Destinataires • Aucun envoi automatique ; le téléchargement est local à la personne et journalisé (domaine, périmètre, lignes, résultat).

## Permissions, cumul et délégations

R02 détient les droits d’export de son mandat de propriétaire dans les limites des consentements. Un responsable de groupe ne reçoit que les domaines de son mandat. Un cumul de rôles n’additionne pas les exports au-delà de chaque contexte : l’export de groupe reste limité aux agrégats consentis, l’export d’école relève du contexte école.

## Validation directe et par email

NON APPLICABLE — l’export est confirmé dans la page par le récapitulatif et le nombre de lignes. Ce n’est pas une validation métier au sens des deux canaux ; la trace de l’export est créée au journal.

## Exemple de travail

Karim exporte les finances du trimestre clos le 31/12/2026 : aperçu sur DEMO1 seul (DEMO2 sans consentement financier, Atlas sans consentement financier), 3 lignes par école et par devise avec en-tête « 2 écoles exclues : DEMO2 (domaine non consenti), Atlas (domaine non consenti) ». Le fichier fait 1 ligne école en MAD pour DEMO1 plus l’en-tête de périmètre ; le journal note « Export finance, 1 école, 1 ligne de données ».

## Variantes selon la taille

Groupe d’une seule école : l’export porte l’en-tête de l’école unique et de son domaine. Grand groupe : l’en-tête nomme les écoles incluses et exclues avec motifs, et le périmètre est recalculé avant téléchargement.

## Erreurs, notifications, historique et mobile

Aucune donnée sur le périmètre : aperçu vide explicite et export refusé avec le motif, jamais de fichier vide déguisé. Échec de génération : message « Échec de l\'export », aucun téléchargement, trace de l’échec au journal. Notifications : aucune par défaut. Historique : chaque export réussi ou échoué est une entrée du journal d’audit. Mobile : formulaire empilé, aperçu en cartes, récapitulatif avant le bouton.

## Contrôles de recette

1. Retirer une école du consentement entre l’aperçu et le téléchargement : le récapitulatif la montre exclue et le fichier ne la contient pas.
2. Choisir le domaine finances sans le droit d’export correspondant : domaine absent des choix et refus direct par l’URL.
3. Vérifier sur un fichier témoin l’absence de noms d’élèves, de salaires et de secrets, et la présence de l’en-tête de périmètre.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe
- BP-GRP-001 · Tableau de bord groupe
