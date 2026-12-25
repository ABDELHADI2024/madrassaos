# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel export pédagogique téléchargé, avec quelles bases et quelles écoles exclues ?

## Définition et objectif

Export des indicateurs pédagogiques publiés du domaine pédagogie, avec aperçu, bases et en-tête de périmètre. Aucun autre domaine n’est exportable par R04 depuis cet écran.

## Parcours et présentation

Domaine pédagogie pré-sélectionné et verrouillé aux droits de R04, écoles consenties, période, colonnes avec bases, aperçu puis récapitulatif.

Recherche et ordre • Période, cycle / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, bases, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Pédagogie pour R04 | Autre domaine : absent des choix |
| Écoles | Oui | Consentement pédagogie | Retirée : exclue au récapitulatif |
| Période | Oui | Publications incluses | Bornes incohérentes refusées |
| Colonnes | Oui | Indicateurs + bases | Colonne individuelle refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre | Droit de lecture pédagogie |
| Exporter CSV | Périmètre recalculé puis téléchargement | Droit d’export pédagogie ; lignes confirmées |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu, bases comprises ; les écoles exclues sont nommées dans l’en-tête.

Habilitation • `group.pedagogy.export` seulement.

Destinataires • Aucun envoi ; export journalisé.

## Permissions, cumul et délégations

Domaine unique. Le cumul local n’élargit pas l’export de groupe.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son fichier. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Export T1 collège : DEMO1 et DEMO2 avec bases 312 et 240 ; école sans pédagogie consentie nommée exclue.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance choisi par URL : absent et refusé.
2. Bases présentes sur chaque ligne exportée.
3. Périmètre changé entre aperçu et export : fichier corrigé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
