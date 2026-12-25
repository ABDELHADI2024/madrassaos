# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles financières communes lire, et quelles dérogations bornées traiter ?

## Définition et objectif

Lecture des politiques communes (dont financières) et gestion des dérogations financières locales dans les bornes déléguées par R02. R05 ne publie aucune politique.

## Parcours et présentation

Politiques en vigueur et versions, demandes de dérogation financière par école avec montants bornés.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Politique, version, portée, dates, demandes.

Téléphone • Cartes politique/demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Oui (dérogation) | Portée de la politique | Hors portée refusé |
| Montant concerné | Oui si financier | Décimal dans la devise de l’école, ≤ borne déléguée | Au-delà : transmission à R02 |
| Dates | Oui | Incluses | Incohérentes refusées |
| Motif | Oui | 10 à 1 000 caractères | Motif requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions | Lecture seule |
| Préparer / accorder une dérogation | Décision dans la borne déléguée | Hors borne : transmission à R02 |
| Refuser | Refus motivé | Notification à l’école |
| Transmettre un projet financier | Projet à R02 | Aucun effet avant publication |

## Règle de décision

La dérogation ne vaut que pour l’école, le montant maximal et les dates nommés ; au-delà du montant ou de la date, la règle commune reprend.

Habilitation • Lire ; dérogations financières bornées ; publier : INTERDIT.

Destinataires • École concernée ; R02 sur les transmissions.

## Permissions, cumul et délégations

Borne (montant, devise, durée) affichée avant chaque accord ; le cumul local ne modifie pas la borne de groupe.

## Validation directe et par email

Accord de borne : directe confirmée. Hors borne : visa R02 selon le canal configuré.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : bornes par devise et file de transmissions.

## Exemple de travail

Borne : 50 000 MAD maximum, 30 jours. Une dérogation de 45 000 MAD sur 20 jours est accordée ; une de 80 000 MAD part à Karim.

## Erreurs, notifications, historique et mobile

Montant hors borne nommé au refus de l’accord local. Expiration automatique. Notifications aux écoles et à R02. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Dérogation égale à la borne : accordée ; au-dessus : transmission.
2. Dépassement de montant en cours de dérogation : retour à la règle commune signalé, jamais d’extension silencieuse.
3. Publication tentée par R05 : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe

---

