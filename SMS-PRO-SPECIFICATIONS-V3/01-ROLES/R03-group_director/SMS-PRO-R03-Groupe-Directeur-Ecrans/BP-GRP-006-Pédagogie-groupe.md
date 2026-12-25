# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Quels indicateurs publiés comparer entre écoles, sur quelles bases, pour décider un plan d’amélioration ?

## Définition et objectif

Lecture des indicateurs pédagogiques publiés des écoles consenties, avec bases de calcul, pour traiter les écarts avec R04 et les directions locales. Aucune évaluation ne se crée ni ne se valide ici.

## Parcours et présentation

Filtres école, cycle, matière, période ; tableau moyennes et bases, comparaison à référentiel comparable.

Recherche et ordre • Baisse en tête.

Informations à afficher • École, cycle, matière, période, moyenne, base.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement pédagogie | Hors domaine : absente |
| Cycle/matière | Non | Référentiels écoles | Non comparable : comparaison refusée |
| Période | Oui | Publications incluses | Non publié exclu par construction |
| Seuil de base | Configurable | Minimum d’évaluations publiées | Sous le seuil : « Base insuffisante » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Indicateurs et bases filtrés | Droit d’export pédagogie |
| Comparer | Écoles à cycle/matière comparables | Refus hors comparabilité |
| Filtrer | Recalcule sans la publication en cours | Dates des lectures affichées |

## Règle de décision

Moyennes calculées sur publications seulement, pondérées par les bases. Le directeur du groupe prépare les projets de politiques pédagogiques (`group.pedagogy.policies` en préparation) transmis à R02 pour publication.

Habilitation • Lire, exporter, préparer ; publier une politique : R02.

Destinataires • R04 et direction concernée sur les plans convenus.

## Permissions, cumul et délégations

Préparation sans publication. La publication pédagogique commune suit BP-GRP-007 côté R02.

## Validation directe et par email

NON APPLICABLE — consultation d’indicateurs publiés.

## Variantes selon la taille

École unique : évolution par période. Grand groupe : pondération par bases et cycles comparables uniquement.

## Exemple de travail

Mathématiques collège T1 : DEMO1 12,4/20 sur 312 évaluations, DEMO2 11,8/20 sur 240. Moyenne pondérée sur 552, lignes conservées.

## Erreurs, notifications, historique et mobile

Aucune publication : ligne exclue et nommée. Base insuffisante : moyenne masquée. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Brouillon d’école exclu des moyennes.
2. Seuil de base : moyenne masquée avec motif.
3. Comparaison non comparable refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

