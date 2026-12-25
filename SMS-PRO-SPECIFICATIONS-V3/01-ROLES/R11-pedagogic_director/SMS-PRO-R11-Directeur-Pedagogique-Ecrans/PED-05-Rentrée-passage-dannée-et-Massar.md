# Rentrée, passage d’année et Massar

<!--ID:PED-05-->
<!--NAV:Pages pédagogiques-->

`/school/academics/years` · Import/Export Massar

La rentrée et le passage d’année sont-ils préparés sans perdre les affectations, et les échanges Massar sont-ils rapprochés avant écriture ?

## Définition et objectif

Ouverture de la nouvelle année (copie contrôlée de la structure), décisions de passage et redoublement préparées avec les conseils de classe, et échanges Massar : import des élèves, export des notes, contrôle et rapprochement avant toute écriture.

## Parcours et présentation

Assistant de rentrée et de passage avec listes récapitulatives ; imports avec aperçu, rejets nommés et historique ; exports avec périmètre confirmé.

Recherche et ordre • Étapes de rentrée / rejets en tête.

Informations à afficher • Année cible, décisions de passage, lignes importées/rejetées, exports émis.

Téléphone • Étapes empilées, rejets en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision de passage | Oui par élève concerné | Passage, redoublement, orientation selon les conseils | Décision sans conseil tracé refusée hors règle |
| Fichier d’import | Oui | Format du modèle de l’école | Format invalide refusé avant aperçu |
| Ligne rejetée | À corriger | Motif ligne par ligne | Import partiel sans relecture refusé |
| Export de notes | Oui | Période publiée seulement | Brouillons exclus par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer le passage | Propose les décisions des conseils | Validation du directeur selon la règle |
| Importer (aperçu) | Montre lignes valides et rejetées | Aucune écriture avant confirmation |
| Confirmer l’import | Écrit les seules lignes valides relues | Rapprochement des doublons proposé |
| Exporter vers Massar | Fichier des notes publiées du périmètre | Aperçu et totaux confirmés |

## Règle de décision

Aucune ligne d’import ne s’écrit sans aperçu relu ; un doublon est rapproché, jamais fusionné en silence. Le passage d’année ne réécrit jamais l’année close.

Habilitation • Préparer et importer : R11 ; valider le passage : direction selon la règle ; exporter : droit Massar de l’école.

Destinataires • Conseils de classe et direction sur les listes ; familles concernées par les décisions effectives.

## Permissions, cumul et délégations

Imports délégables en préparation ; la confirmation d’écriture reste au R11 ou à son délégué borné.

## Validation directe et par email

Confirmation directe après aperçu ; les décisions individuelles de passage suivent les canaux de l’école.

## Variantes selon la taille

Petite école : rentrée manuelle courte. Grande école : passages par cycle avec listes récapitulées.

## Exemple de travail

Import Massar de 120 élèves : 116 lignes valides, 4 rejetées (dates invalides nommées) ; confirmation des 116 après relecture, rejets corrigés en second import rapproché.

## Erreurs, notifications, historique et mobile

Rejets ligne par ligne conservés. Notifications aux conseils concernés. Historique des imports/exports. Mobile : étapes et rejets en cartes.

## Contrôles de recette

1. Importer sans aperçu : impossible par construction.
2. Doublon d’élève : rapprochement proposé, aucune fusion silencieuse.
3. Export incluant un brouillon : refus, publications seules.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-01 · Organisation pédagogique

---

