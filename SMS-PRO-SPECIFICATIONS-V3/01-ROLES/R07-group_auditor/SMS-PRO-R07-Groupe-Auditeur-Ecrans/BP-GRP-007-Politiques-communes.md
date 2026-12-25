# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Les versions appliquées et dérogations respectent-elles dates d’effet, portées et bornes ?

## Définition et objectif

Lecture des politiques, versions, dérogations et accords journalisés pour vérifier dates d’effet, écoles de portée, bornes déléguées et expirations appliquées.

## Parcours et présentation

Liste des politiques et demandes en lecture, historique daté.

Recherche et ordre • Effet, école.

Informations à afficher • Politique, version, portée, exceptions, dates.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de contrôle | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Périmètre d’audit | Hors portée lue comme anomalie potentielle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte, versions, dérogations | Lecture seule |
| Rapprocher du journal | Accords et publications | Aucune décision possible |
| Filtrer | Restreint la lecture | Aucune écriture |

## Règle de décision

Une dérogation accordée hors borne déléguée ou appliquée après son échéance est une anomalie ; R07 la transmet à R02 sans la corriger.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies de gouvernance.

## Permissions, cumul et délégations

Aucun droit de publication ni de dérogation.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : sondage des accords par délégataire.

## Exemple de travail

Dérogation DEMO1 du 01/10 au 15/10/2026, retour à la règle le 16/10 : conforme au journal.

## Erreurs, notifications, historique et mobile

Version future appliquée par anticipation : anomalie. Mobile : cartes.

## Contrôles de recette

1. Accord hors borne retrouvé : anomalie qualifiée.
2. Publication par un non-titulaire : anomalie.
3. Aucune écriture possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

