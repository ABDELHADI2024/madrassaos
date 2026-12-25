# Vie scolaire et discipline

<!--ID:DIR-05-->
<!--NAV:Pages du propriétaire-->

`/school/attendance` (escalades)

Quelles absences répétées et quels incidents demandent une décision de direction ?

## Définition et objectif

Escalades de vie scolaire : absences répétées, retards chroniques, incidents et sanctions relevant de la direction après instruction par le surveillant général (R18). Le directeur décide dans le circuit prévu, avec recours tracé.

## Parcours et présentation

File des escalades avec historique de l’élève selon habilitation, rapports des surveillants, décisions antérieures et recours en cours.

Recherche et ordre • Gravité, date / escalades ouvertes en tête.

Informations à afficher • Élève concerné (habilité), faits instruits, pièces, décisions antérieures, délais de recours.

Téléphone • Cartes par escalade.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision | Oui | Mesure prévue au règlement de l’école | Mesure hors référentiel refusée |
| Motif | Oui | Faits et pièces cités | Décision non motivée impossible |
| Notification famille | Oui si sanction | Via les canaux autorisés de l’école | Famille non jointe : relance tracée, jamais de décision fictive |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire l’escalade | Complète le dossier avec les services | Pièces manquantes nommées |
| Décider | Rend la mesure datée et motivée | Recours ouvert selon le délai configuré |
| Recevoir un recours | Réexamine avec le dossier complet | Décision révisée versionnée, jamais réécrite |
| Transmettre à l’Owner | Escalade structurante hors compétence | Historique joint |

## Règle de décision

Le directeur décide sur dossier instruit ; les signalements de terrain (R19/R18) ne sont jamais des décisions. Un recours rouvre l’instruction, pas la sanction en silence.

Habilitation • Décider les escalades dans son périmètre ; sanctionner selon le référentiel de l’école.

Destinataires • Famille et élève concernés, surveillant général, Owner sur les cas structurants.

## Permissions, cumul et délégations

Le directeur ne statue pas sur un incident qu’il a lui-même signalé comme témoin sans l’avis du surveillant général joint au dossier.

## Validation directe et par email

Décision directe dans l’écran avec notification ; recours selon les canaux de l’école.

## Variantes selon la taille

Petite école : le directeur instruit souvent seul avec le surveillant. Grande école : file instruite par R18, décisions du directeur.

## Exemple de travail

Absences répétées d’un élève sur 3 semaines : justificatifs incomplets, entretien famille tracé, mesure décidée avec suivi daté ; recours reçu et instruction révisée versionnée.

## Erreurs, notifications, historique et mobile

Dossier sans pièces d’instruction : décision impossible. Recours dans le délai : réexamen obligatoire tracé. Mobile : cartes par escalade.

## Contrôles de recette

1. Décider sans instruction jointe : refus.
2. Recours dans le délai : dossier rouvert, sanction antérieure conservée au journal.
3. Mesure hors référentiel refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-08 · Familles et communication

---

