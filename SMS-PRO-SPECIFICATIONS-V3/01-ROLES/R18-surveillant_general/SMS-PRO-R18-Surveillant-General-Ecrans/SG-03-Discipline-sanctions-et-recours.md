# Discipline, sanctions et recours

<!--ID:SG-03-->
<!--NAV:Pages surveillant général-->

`/school/discipline`

Quels incidents sont instruits, quelle mesure du référentiel appliquer, et quel recours est ouvert ?

## Définition et objectif

Incidents de discipline : signalements instruits (faits, pièces, auditions consignées), mesures du référentiel de l’école décidées avec motivation, escalade à la direction au-delà, réclamations et recours réexaminés avec dossiers versionnés.

## Parcours et présentation

Dossiers d’incident par état (signalé, en instruction, décidé, en recours, clos), historique de l’élève selon habilitation, mesures antérieures.

Recherche et ordre • Gravité, date.

Informations à afficher • Incident, faits instruits, pièces, mesure, motivation, recours, délais.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Faits instruits | Oui | Rapport et pièces jointes | Décision sans instruction refusée |
| Mesure | Oui | Référentiel de l’école | Hors référentiel : escalade direction |
| Motivation | Oui | Texte daté | Non motivée impossible |
| Recours | Si reçu | Dans le délai configuré | Hors délai : irrecevabilité nommée selon la règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire | Complète faits et pièces | Auditions consignées nommément |
| Décider | Mesure du référentiel motivée | Notification famille et élève |
| Escalader | À la direction avec dossier complet | Au-delà du référentiel |
| Réexaminer un recours | Nouvelle décision versionnée | L’ancienne reste au dossier |

## Règle de décision

Aucune mesure ne se décide sur un signalement brut : l’instruction précède toujours. Un recours rouvre l’instruction ; la révision produit une nouvelle décision, jamais une réécriture.

Habilitation • Instruire et décider dans le référentiel ; le reste à la direction.

Destinataires • Famille et élève concernés, direction sur les escalades, R19 émetteur sur la suite.

## Permissions, cumul et délégations

Le surveillant général ne statue pas seul sur un incident qu’il a personnellement constaté sans que l’instruction soit consignée avec ses pièces.

## Validation directe et par email

Décisions directes tracées ; escalades structurantes selon les canaux de l’école.

## Variantes selon la taille

Petite école : instruction et décision du R18 unique avec la direction en recours. Grande école : R18 par cycle, direction pour les mesures structurantes.

## Exemple de travail

Incident de cour instruit (rapport, 2 témoignages consignés) : mesure du référentiel motivée, famille notifiée, recours reçu dans le délai, réexamen concluant à une mesure révisée versionnée.

## Erreurs, notifications, historique et mobile

Décision sans pièces : refus. Recours hors délai traité selon la règle affichée. Historique complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Décider sans instruction : refus.
2. Mesure hors référentiel : escalade obligatoire.
3. Recours : nouvelle version, ancienne conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-01 · Vie scolaire du jour

---

