# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état financier télécharger, confirmé ou provisoire, sur quel périmètre relu ?

## Définition et objectif

Export des consolidations financières par école et devise, avec statuts confirmé/provisoire et en-tête de périmètre. Domaine finance uniquement pour R05.

## Parcours et présentation

Domaine finance, écoles consenties, période, colonnes facturé/encaissé/impayé/écart/statut, aperçu, récapitulatif.

Recherche et ordre • Période, devise / aperçus prêts.

Informations à afficher • Période, écoles, devise, colonnes, lignes, statuts.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Finance pour R05 | Autre domaine absent des choix |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par fichier de totaux | Mixte sans règle refusé |
| Écoles | Oui | Consentement finance | Retirée : exclue au récapitulatif |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Lignes du périmètre exact avec statuts | Droit de lecture finance |
| Exporter CSV | Périmètre recalculé, lignes confirmées, téléchargement | Droit d’export finance |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; chaque ligne porte son statut confirmé ou provisoire ; l’en-tête nomme les exclusions.

Habilitation • `group.finance.export` seulement.

Destinataires • Aucun envoi ; export journalisé.

## Permissions, cumul et délégations

Aucun autre domaine. Le cumul R12 relève du contexte école pour les exports d’école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions par école et par devise nommées.

## Exemple de travail

Export T1 MAD : DEMO1 confirmé 1 240 000 / 1 050 000 / 190 000 ; DEMO2 exclue (non consenti) dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Statut provisoire présent sur les lignes non clôturées du fichier.
2. Retrait de consentement entre aperçu et export : exclusion récitée avant téléchargement.
3. Autre domaine par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe
