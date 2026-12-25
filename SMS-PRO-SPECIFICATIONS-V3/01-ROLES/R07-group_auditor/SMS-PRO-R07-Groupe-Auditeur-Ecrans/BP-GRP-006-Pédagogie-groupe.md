# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Les indicateurs publiés excluent-ils bien le non publié, avec des bases suffisantes ?

## Définition et objectif

Lecture des indicateurs publiés et de leurs bases pour contrôler l’exclusion des brouillons, le respect des seuils et la compatibilité des comparaisons.

## Parcours et présentation

Tableau école/cycle/matière en lecture avec bases et dates.

Recherche et ordre • Période, cycle.

Informations à afficher • École, cycle, matière, période, moyenne, base.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications datées | Non publié présent : anomalie |
| Seuil de base | Lu | Configuration du groupe | Moyenne sous le seuil publiée : anomalie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Indicateurs et bases | Lecture seule |
| Rapprocher du journal | Publications et exports | Aucun export pédagogie |
| Filtrer | Lectures restreintes | Aucune écriture |

## Règle de décision

Une moyenne incluant du non publié ou sous le seuil sans mention est une anomalie qualifiée.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export du domaine.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses publications. Grand groupe : sondage par cycle et période.

## Exemple de travail

Moyenne DEMO2 T1 recalculée sur publications seulement : conforme à la base affichée de 240 évaluations.

## Erreurs, notifications, historique et mobile

Comparaison de barèmes incompatibles publiée : anomalie. Mobile : cartes.

## Contrôles de recette

1. Brouillon compté dans une moyenne : anomalie avec preuve.
2. Export pédagogie par URL : refus.
3. Seuil non respecté signalé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

