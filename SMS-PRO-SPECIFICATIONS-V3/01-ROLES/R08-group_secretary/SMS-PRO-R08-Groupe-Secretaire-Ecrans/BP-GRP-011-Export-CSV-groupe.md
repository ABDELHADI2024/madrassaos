# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état de coordination télécharger, en agrégats sans aucun nominatif ?

## Définition et objectif

Export des volumes de coordination et d’admissions agrégées consenties pour les listes de suivi (échéances, écoles, états). Aucun document nominatif, aucun autre domaine.

## Parcours et présentation

Domaine admissions agrégées, écoles, période, état des dossiers coordonnés, aperçu, récapitulatif.

Recherche et ordre • Échéance, état / aperçus prêts.

Informations à afficher • Période, écoles, états, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions agrégées pour R08 | Autre domaine absent |
| Écoles | Oui | Rattachements actifs | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Contenu | Contrôlé | Volumes et références de coordination | Nom ou pièce nominative impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre | Droit de lecture |
| Exporter CSV | Périmètre relu puis téléchargement | CONDITIONNEL (voir arbitrages) ; lignes confirmées |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; les correspondances nominatives restent dans les dossiers, jamais dans l’export de groupe.

Habilitation • Export conditionnel des agrégats consentis, sans nominatif.

Destinataires • Aucun envoi automatique ; export journalisé.

## Permissions, cumul et délégations

Agrégats seulement ; les dossiers locaux restent en contexte école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : sa liste de suivi. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Liste des dossiers en attente au 15/01/2027 : références de coordination et échéances par école, aucun nom de famille.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Fichier témoin : aucune donnée nominative.
2. Domaine finance par URL : refus.
3. Références de coordination égales à l’aperçu relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
