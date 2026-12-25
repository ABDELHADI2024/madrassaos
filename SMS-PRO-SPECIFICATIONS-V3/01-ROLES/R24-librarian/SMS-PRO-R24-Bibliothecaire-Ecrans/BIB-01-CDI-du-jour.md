# CDI du jour

<!--ID:BIB-01-->
<!--NAV:Pages bibliothèque-->

`/school/logistics/library`

Quels exemplaires sont disponibles, quels prêts sont en retard et quelles réservations servir aujourd’hui ?

## Définition et objectif

Pilotage du CDI : disponibles par code unique, prêts en cours avec échéances, retards à relancer, réservations à servir dans l’ordre, documents endommagés signalés.

## Parcours et présentation

Cartes disponibles/prêts/retards/réservations, file des retards par ancienneté.

Recherche et ordre • Retard décroissant, échéance.

Informations à afficher • Exemplaires disponibles, prêts en cours, retours en retard, réservations, relances.

Téléphone • Cartes par état, scan en une touche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code exemplaire | Oui pour prêter | Code-barres unique du catalogue | Code inconnu refusé |
| Lecteur | Oui pour prêter | Élève ou personnel identifié | Lecteur inconnu refusé |
| Échéance | Calculée | Règle de prêt de l’école | Dépassée = retard nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prêter | Enregistre prêt et échéance | Exemplaire disponible seulement |
| Retourner | Repasse l’exemplaire disponible | Prêt ouvert correspondant exigé |
| Relancer | Message au lecteur en retard | Une relance par échéance échue selon la règle |
| Servir une réservation | Prêt au premier réservataire | Ordre FIFO revérifié |

## Règle de décision

Identifier le lecteur et scanner un exemplaire disponible ; enregistrer le prêt, l’échéance et, si nécessaire, une relance ; pointer le retour et avertir le prochain réservataire. Un exemplaire déjà prêté ne peut pas être attribué une deuxième fois.

Habilitation • Gérer le CDI de l’école.

Destinataires • Lecteurs concernés ; finance seulement sur les pertes transmises selon la règle.

## Permissions, cumul et délégations

L’historique de lecture d’un élève n’est visible qu’au besoin du service (prêts en cours et retards).

## Validation directe et par email

NON APPLICABLE — circulation directe horodatée.

## Variantes selon la taille

Petite école : CDI unique. Grande école : satellites avec inventaires séparés par site.

## Exemple de travail

EX-000412 prêté jusqu’au 26/01/2027 ; tentative de prêt au second lecteur refusée avec cet état ; retour le 25/01 et premier réservataire averti le jour même.

## Erreurs, notifications, historique et mobile

Retard visible jusqu’à retour ou perte consignée. Relances tracées. Historique des prêts. Mobile : scan et cartes.

## Contrôles de recette

1. Prêter un exemplaire déjà prêté : refus avec l’échéance en cours.
2. Retour : exemplaire disponible et réservataire averti.
3. Retard relancé une fois par échéance selon la règle.
4. Rejouer les cinq essais communs.

## Continuer vers

- BIB-02 · Catalogue, prêts et inventaire

---

