# Lignes, affectations et pointages

<!--ID:TR-02-->
<!--NAV:Pages transport-->

`/school/logistics/transport`

L’élève a-t-il une place confirmée sur la bonne ligne, et ses montées/descentes sont-elles pointées ?

## Définition et objectif

Organisation complète : création des lignes et arrêts avec horaires aller/retour, affectation des élèves dans les capacités, suivi chauffeurs/véhicules, pointage montée-descente, incidents, communication des horaires aux familles et transmission des services facturables à la finance.

## Parcours et présentation

Lignes avec arrêts ordonnés et capacités, registre des affectés et de la liste d’attente, pointages par trajet, incidents datés.

Recherche et ordre • Ligne, arrêt ; date pour les pointages.

Informations à afficher • Ligne, arrêts, horaires, véhicule, chauffeur, élèves affectés, places, pointages, incidents.

Téléphone • Cartes par ligne ; pointage par élève en liste tactile.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ligne et sens | Oui | Aller et retour datés | Sens manquant refusé à la publication |
| Arrêt | Oui | Ordre sur la ligne | Doublon d’ordre refusé |
| Élève affecté | Oui | Inscrit de l’école | Capacité pleine : liste d’attente datée |
| Véhicule / chauffeur | Oui par trajet | Capacité et disponibilité du jour | Indisponible nommé avant départ |
| Pointage | Par montée/descente | Horodaté par le chauffeur ou le responsable | Manquant = alerte, jamais deviné |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une ligne | Arrêts et horaires en brouillon | Publication après vérification des capacités |
| Affecter un élève | Place confirmée ou attente datée | Dépassement interdit |
| Pointer montée/descente | Enregistre l’événement horodaté | Double pointage du même événement rapproché |
| Enregistrer un incident | Dossier transmis aux familles concernées | Instruction datée |
| Transmettre à la finance | Services confirmés de la période | Aucune facture créée ici |

## Règle de décision

Vérifier l’arrêt demandé, les trajets et les places disponibles ; affecter à la ligne et au véhicule puis vérifier les horaires ; communiquer les horaires à la famille et transmettre le service facturable à la finance. Si la capacité est atteinte, proposer une liste d’attente.

Habilitation • Organiser et affecter dans les capacités ; la facturation reste à la finance.

Destinataires • Familles affectées ou en attente ; finance sur les services confirmés ; chauffeurs sur leurs trajets.

## Permissions, cumul et délégations

Le pointage peut être saisi par le chauffeur habilité sous la responsabilité de R22 ; les corrections restent tracées.

## Validation directe et par email

Affectations directes confirmées avec récapitulatif des familles ; changements d’horaires structurants notifiés avant effet.

## Variantes selon la taille

Petite école : lignes manuelles simples. Grande école : remplacements de chauffeurs et de véhicules préparés.

## Exemple de travail

Ligne Nord 32 places, 30 affectés : la 31e demande est affectée, la 33e part en liste d’attente datée avec information à la famille ; la finance ne reçoit que les 31 services confirmés.

## Erreurs, notifications, historique et mobile

Capacité atteinte = attente nommée, jamais dépassement. Pointage en double rapproché. Historique des trajets et incidents. Mobile : pointage tactile par élève.

## Contrôles de recette

1. Affecter au-delà de la capacité : refus avec la liste d’attente proposée.
2. Double pointage du même événement : un seul événement conservé, sources rapprochées.
3. Service transmis à la finance égal aux affectations confirmées.
4. Rejouer les cinq essais communs.

## Continuer vers

- TR-01 · Pilotage transport

---

