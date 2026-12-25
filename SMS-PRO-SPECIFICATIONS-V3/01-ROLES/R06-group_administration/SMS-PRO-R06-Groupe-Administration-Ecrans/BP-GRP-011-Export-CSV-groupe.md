# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état administratif télécharger — admissions ou RH — sur quel périmètre relu ?

## Définition et objectif

Exports des agrégats admissions et RH consentis, avec aperçus, volumes et en-têtes de périmètre. Aucun autre domaine, aucune donnée individuelle.

## Parcours et présentation

Choix du domaine (admissions ou RH), écoles, période, colonnes du domaine, aperçu, récapitulatif.

Recherche et ordre • Domaine, période / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions ou RH pour R06 | Autre domaine absent |
| Écoles | Oui | Consentement du domaine | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Colonnes | Oui | Celles du domaine | Individuelle refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes exactes | Droit de lecture du domaine |
| Exporter CSV | Périmètre recalculé puis téléchargement | Droit d’export du domaine |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; l’en-tête nomme inclusions et exclusions.

Habilitation • `group.admissions.export`, `group.hr.export` selon le domaine.

Destinataires • Aucun envoi ; exports journalisés.

## Permissions, cumul et délégations

Domaines admissions et RH seulement, dans les consentements.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Export admissions de rentrée : DEMO1 volumes par niveau, DEMO2 exclue (campagne non ouverte) nommée dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance par URL : refus.
2. Fichier témoin sans données individuelles.
3. Périmètre changé entre aperçu et export relu avant téléchargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe
