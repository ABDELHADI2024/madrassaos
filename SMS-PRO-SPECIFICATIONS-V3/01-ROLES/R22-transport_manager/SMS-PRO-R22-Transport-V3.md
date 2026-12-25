# Responsable transport

R22 · transport_manager · Espace établissement · Version 3 pour examen

Le responsable transport organise les trajets de bout en bout : lignes et arrêts dans les deux sens, horaires, véhicules et chauffeurs avec capacités, affectation des élèves avec liste d’attente quand la capacité est atteinte, pointage des montées et descentes, incidents de trajet, communication aux familles et transmission du service facturable à la finance.

## Identité du rôle

| Élément | Définition pour R22 |
|---|---|
| Numéro et identifiant | R22 · `transport_manager` |
| Espace | Établissement (`/school/logistics/transport`) |
| Objectif principal | Chaque élève transporté est affecté à une place, pointé à la montée et à la descente, sans jamais dépasser la capacité d’un véhicule |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Chauffeurs, secrétaire, finance (tarification), familles |
| Relations externes | Familles pour horaires et incidents ; prestataires véhicules via la direction |

## Responsabilités

- **Principales** : gérer lignes, arrêts, sens aller/retour et horaires ; affecter les élèves dans les capacités disponibles ou en liste d’attente datée ; suivre chauffeurs et véhicules (disponibilités, capacités) ; assurer le pointage montée-descente et le rapprochement des absences d’embarquement ; enregistrer et transmettre les incidents ; communiquer horaires et changements aux familles ; transmettre les services facturables (tarifs configurés côté finance) sans émettre lui-même les factures familles hors son droit.
- **Interdits** : dépasser une capacité de véhicule, accéder aux finances complètes hors facturation transport, gérer notes et RH, publier un horaire sans le transmettre aux familles concernées.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des lignes et pointages du jour ; champs obligatoires (arrêt, sens, capacité) exigés à chaque affectation.

## Première connexion

Arrivée sur le transport : lignes du jour, élèves transportés, chauffeurs actifs, incidents, pointages en attente.

## Navigation complète

Tableau de bord, Transport scolaire (lignes, arrêts, affectations, chauffeurs, véhicules, pointages, incidents).

## Organisation selon la taille de l’école

- **Petite école** : une ou deux lignes gérées par l’Owner ou le secrétaire.
- **École moyenne** : R22 dédié, chauffeurs salariés ou prestataires suivis.
- **Grande école** : lignes par secteur, remplacements de chauffeurs préparés.

## Le cas filé DEMO1

Ligne « Nord — Gare » (aller le matin, retour le soir), véhicule 32 places : 30 élèves affectés, 2 places restantes. Une 33e demande est mise en liste d’attente datée au lieu d’être affectée en dépassement ; la famille est informée, la finance ne reçoit le service facturable qu’après affectation confirmée. À 7 h 41, le pointage de montée manque pour un élève : alerte au chauffeur puis à la famille selon la procédure de l’école, sans écriture rétroactive silencieuse.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Lignes, arrêts, horaires | AUTORISÉ | AUTORISÉ | CONDITIONNEL (version datée, familles notifiées) | Publier un horaire : AUTORISÉ | Archiver une ligne : CONDITIONNEL | AUTORISÉ |
| Affectations élèves | AUTORISÉ | AUTORISÉ | CONDITIONNEL (capacité revérifiée) | Confirmer : AUTORISÉ | Désaffecter avec motif : CONDITIONNEL | AUTORISÉ |
| Chauffeurs et véhicules | AUTORISÉ | AUTORISÉ | AUTORISÉ | Affecter un chauffeur à une ligne : AUTORISÉ | INTERDIT (retrait daté) | CONDITIONNEL |
| Pointages montée-descente | AUTORISÉ | Pointer : AUTORISÉ | CONDITIONNEL (correction tracée) | Rapprocher le jour : AUTORISÉ | INTERDIT | AUTORISÉ |
| Incidents de trajet | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (instruction) | Clore : CONDITIONNEL | INTERDIT | AUTORISÉ |
| Facturation transport | CONDITIONNEL (services transmis) | Transmettre : AUTORISÉ | INTERDIT | INTERDIT (finance émet) | INTERDIT | CONDITIONNEL |
| Notes, finances complètes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Changements d’horaires structurants et affectations en masse : confirmation directe avec récapitulatif des familles touchées ; visa seulement si la politique de l’école l’impose. Le pointage quotidien est direct et horodaté.

## Décision, exécution et notification

Affectation confirmée → famille informée des horaires → service transmis à la finance → pointages quotidiens → incidents instruits. Une capacité atteinte bascule en liste d’attente datée, jamais en dépassement.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R22

Aucun arbitrage nouveau ; les tarifs de transport vivent côté finance (grilles), R22 transmet les services.

## Origine et suivi

Blueprint §05-R22, §09 ; V2 fiche « Responsable transport » et parcours « Affecter un élève au transport ». Suivi V3 : R22 produit pour examen après R21.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé capacité |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages TR ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Pilotage transport |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’affectation |
| 19 Calculs | Capacités et places restantes |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Pointages et incidents |
| 28 Exports | Listes et incidents |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage transport

<!--ID:TR-01-->
<!--NAV:Pages transport-->

`/school/logistics/transport`

Quelles lignes tournent aujourd’hui, qui est pointé, et quel incident ou pointage manquant suivre ?

## Définition et objectif

Vue du jour : lignes et véhicules en service, élèves transportés, chauffeurs actifs, incidents, pointages en attente ou manquants.

## Parcours et présentation

Cartes par ligne avec capacité restante, file des pointages manquants, incidents ouverts.

Recherche et ordre • Horaire de départ croissant.

Informations à afficher • Lignes, élèves transportés, chauffeurs, incidents, pointages.

Téléphone • Cartes par ligne, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ligne / sens | Lecture | Aller et retour datés | Sens absent nommé |
| Véhicule | Lecture | Affecté du jour | Sans véhicule : alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une ligne | Arrêts, affectés, pointages | Capacité affichée |
| Traiter un pointage manquant | Relance chauffeur puis famille selon la procédure | Jamais d’écriture rétroactive silencieuse |
| Enregistrer un incident | Dossier daté transmis | Familles concernées informées |

## Règle de décision

Un pointage manquant est une alerte à traiter, pas une absence déduite : seul le chauffeur ou le responsable confirme la montée réelle.

Habilitation • Piloter le transport de l’école.

Destinataires • Chauffeurs et familles concernées selon les écrans.

## Permissions, cumul et délégations

Capacité des véhicules comme borne dure.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien horodaté.

## Variantes selon la taille

Petite école : une ligne suivie par l’Owner. Grande école : lignes par secteur.

## Exemple de travail

À 7 h 41, pointage manquant pour un élève de la ligne Nord : chauffeur joint, élève en fait absent ce jour-là, pointage corrigé avec motif et horodatage conservés.

## Erreurs, notifications, historique et mobile

Pointage manquant visible jusqu’à traitement. Notifications aux chauffeurs et familles. Historique des trajets. Mobile : pointage rapide.

## Contrôles de recette

1. Pointage manquant non transformé en absence automatique.
2. Capacité restante exacte après chaque affectation.
3. Incident transmis aux familles concernées seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- TR-02 · Lignes, affectations et pointages

---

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

# Annexe — Écran transport et points de vue R22

<!--ID:TR-ANNEXE-->
<!--NAV:Pages transport-->

| Code | Écran | Point de vue Transport |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page TR-01 ; vues transport seulement |
| BP-SCH-054 | Transport scolaire | Page TR-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
