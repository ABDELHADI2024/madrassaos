# Surveillant général

R18 · surveillant_general · Espace établissement · Version 3 pour examen

Le surveillant général encadre la vie scolaire de toute l’école : il supervise les appels et les présences, instruit absences, retards et justificatifs, qualifie les incidents de discipline et statue dans son référentiel, encadre les surveillants (R19) et les espaces hors cours, puis escalade à la direction ce qui dépasse son périmètre, avec recours tracés.

## Identité du rôle

| Élément | Définition pour R18 |
|---|---|
| Numéro et identifiant | R18 · `surveillant_general` |
| Espace | Établissement (`/school/attendance`) |
| Objectif principal | Une présence fiable, des justificatifs statués dans les règles, une discipline instruite et proportionnée |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Surveillants (R19), enseignants (appels), secrétaire (transmissions familles), directeur pédagogique |
| Personnes supervisées | Surveillants R19 de l’école |
| Relations externes | Familles pour les justificatifs et incidents suivis |

## Responsabilités

- **Principales** : superviser les appels de présence et les retards de toutes les classes ; regrouper les signalements et vérifier les justificatifs reçus ; statuer sur la justification selon le règlement de vie scolaire ; enregistrer et instruire les incidents, décider les mesures de son référentiel ; encadrer les entrées/sorties, récréations et espaces ; organiser les secteurs des surveillants.
- **Secondaires** : synthèses d’assiduité pour la direction et le groupe, suivi des répétitions.
- **Cumulable** avec surveillant (R19) : le périmètre général prime dans son contexte ; la décision sur ses propres signalements comme R19 seul reste tracée par l’instruction générale.
- **Interdits** : accéder aux finances complètes, modifier les notes, gérer la RH, décider une sanction hors référentiel de l’école, effacer un signalement initial (une correction conserve les deux états).

## Cycle de vie du rôle

Nomination par le directeur/Owner ; activation ; suspension/révocation avec transmission des dossiers ouverts au surveillant suivant ou à la direction ; champs obligatoires (motifs, pièces, délais de recours) exigés à chaque décision.

## Première connexion

Arrivée sur les présences : présences du jour par classe, absences non justifiées, retards, incidents ouverts, justificatifs en attente de statut.

## Navigation complète

Tableau de bord, Présences et absences, Discipline et vie scolaire.

## Organisation selon la taille de l’école

- **Petite école** : le surveillant général est souvent le seul surveillant, cumulant terrain et instruction — signalements et décisions tracés en deux étapes.
- **École moyenne** : R18 instruit, R19 signale par secteur.
- **Grande école** : R18 par site ou par cycle, synthèses centralisées.

## Le cas filé DEMO1

Absences répétées d’un élève sur 3 semaines : R18 rassemble les signalements des enseignants et de la surveillante de secteur, vérifie les justificatifs reçus (2 valides, 3 absents), demande les compléments à la famille, statue « non justifié » sur les jours restants avec motif, saisit la direction pour la mesure suivante et informe la famille des prochaines étapes. Le signalement initial et la correction coexistent au dossier.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Présences et appels | AUTORISÉ (toutes classes) | Superviser : AUTORISÉ | CONDITIONNEL (corrections tracées) | Valider les présences du jour : AUTORISÉ | INTERDIT | AUTORISÉ (registres de vie scolaire) |
| Absences, retards, justificatifs | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL | Statuer justifié/non justifié : AUTORISÉ selon le règlement | INTERDIT (conserver initial + correction) | AUTORISÉ |
| Incidents et discipline | AUTORISÉ | Instruire : AUTORISÉ | CONDITIONNEL | Mesures du référentiel : AUTORISÉ ; au-delà : escalade directeur | INTERDIT | CONDITIONNEL |
| Réclamations et recours | AUTORISÉ | Recevoir : AUTORISÉ | Compléter l’instruction : AUTORISÉ | Réviser : CONDITIONNEL (nouvelle décision versionnée) | INTERDIT | CONDITIONNEL |
| Encadrement des surveillants | AUTORISÉ | Secteurs et plannings : AUTORISÉ | AUTORISÉ | Valider leurs signalements : AUTORISÉ | INTERDIT | NON APPLICABLE |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Les mesures hors référentiel et les sanctions structurantes sont transmises à la direction selon les canaux configurés ; les décisions courantes de justification sont directes et tracées. La notification à la famille suit son canal autorisé.

## Décision, exécution et notification

Signalement → instruction (pièces) → décision motivée → notification famille → suivi. Une absence contestée garde le signalement initial et la correction côte à côte.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R18

- Le référentiel de mesures de l’école est la source des sanctions possibles ; le produit n’en fige aucun contenu.
- Orientation (ARB-03) : R18 peut consigner les volets de suivi individualisé de son périmètre, en lecture croisée avec R11.

## Origine et suivi

Blueprint §05-R18, §09 ; V2 fiche « Surveillant général » et parcours « Traiter des absences répétées ». Suivi V3 : R18 produit pour examen après R17.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé absences répétées |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Synthèses d’assiduité seulement |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SG ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Vie scolaire du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de décision |
| 19 Calculs | Seuils de répétition |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Signalement initial + correction |
| 28 Exports | Registres de vie scolaire |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Vie scolaire du jour

<!--ID:SG-01-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Où en sont les appels, les absences non justifiées et les incidents ouverts aujourd’hui ?

## Définition et objectif

Pilotage quotidien de la présence : classes appelées ou non, absences et retards du jour, justificatifs en attente, incidents ouverts, secteurs des surveillants.

## Parcours et présentation

Cartes par classe et créneau, files par état (à appeler, à statuer, à instruire), secteurs affichés.

Recherche et ordre • Créneau croissant, gravité.

Informations à afficher • Présences du jour, absences non justifiées, retards, incidents, alertes.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Oui | Planning de l’école | Hors planning signalé |
| Secteur | Lecture | Affectations des R19 | Secteur sans surveillant nommé en alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Appel et signalements du jour | Selon les droits de présence |
| Statuer un justificatif | Décision motivée | Pièces consultées |
| Instruire un incident | Dossier complet | Mesure selon référentiel |
| Relancer un appel manquant | Au surveillant/enseignant du créneau | Jamais de correction silencieuse |

## Règle de décision

Un appel manquant reste manquant jusqu’à sa saisie par l’habilitation de terrain ; la supervision ne fabrique pas la présence.

Habilitation • Superviser toutes les présences de l’école.

Destinataires • Surveillants et enseignants des créneaux concernés ; familles sur les suites.

## Permissions, cumul et délégations

En cumul R19, les décisions restent tracées en contexte général.

## Validation directe et par email

NON APPLICABLE — pilotage ; les escalades à la direction suivent leurs canaux.

## Variantes selon la taille

Petite école : R18 seul sur le terrain. Grande école : secteurs délégués, synthèse du R18.

## Exemple de travail

À 10 h : 24 classes appelées sur 26, 2 appels manquants relancés, 5 absences du jour dont 2 justificatifs reçus à statuer, 1 incident ouvert dans la cour B.

## Erreurs, notifications, historique et mobile

Appel manquant visible jusqu’à saisie. Notifications aux classes concernées. Historique du jour conservé. Mobile : cartes par créneau.

## Contrôles de recette

1. Appel absent : jamais compté comme présence par la supervision.
2. Justificatif statué : motif et pièces au dossier.
3. Secteur sans surveillant nommé en alerte.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-02 · Absences, retards et justificatifs
- SG-03 · Discipline, sanctions et recours

---

# Absences, retards et justificatifs

<!--ID:SG-02-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Quels signalements regrouper, quelles pièces vérifier, et comment statuer sans effacer l’initial ?

## Définition et objectif

Instruction des absences et retards : regroupement des signalements (enseignants, surveillants), vérification des justificatifs familiaux, statut justifié ou non justifié selon le règlement, information de la famille et suivi des répétitions.

## Parcours et présentation

Dossiers par élève avec chronologie des signalements et des pièces, demandes de complément datées, décisions motivées.

Recherche et ordre • Répétition décroissante, date.

Informations à afficher • Élève (habilité), signalements, justificatifs, statut, décisions antérieures.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Signalement | Lecture | Source (enseignant/R19), créneau | Source manquante signalée |
| Justificatif | Si reçu | Pièce et date de réception | Illisible = complément demandé |
| Statut | Décision | Justifié, non justifié, complément demandé | Sans motif refusé |
| Seuil de répétition | Configurable | Événements sur la période | Alerte au seuil nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Regrouper les signalements | Chronologie unique de l’élève | Doublons rapprochés nommément |
| Demander un complément | À la famille avec échéance | Pièces nommées |
| Statuer | Justifié ou non justifié motivé | Initial et correction conservés |
| Saisir la direction | Escalade avec dossier complet | Au-delà du référentiel |

## Règle de décision

Statuer sur justification selon la règle de vie scolaire ; saisir la direction si nécessaire ; actualiser le suivi et informer la famille des prochaines étapes. Une absence contestée garde le signalement initial et la correction.

Habilitation • Instruire et statuer dans le référentiel de l’école.

Destinataires • Famille sur chaque statut ; enseignants et surveillants du dossier.

## Permissions, cumul et délégations

Le R19 signale ; le R18 statue. En cumul, les deux étapes restent tracées.

## Validation directe et par email

Décisions directes tracées ; notifications familiales par les canaux autorisés.

## Variantes selon la taille

Petite école : instruction directe par le R18 unique. Grande école : dossiers par cycle préparés par les R19.

## Exemple de travail

3 semaines d’absences répétées : signalements regroupés, 2 justificatifs valides, 3 jours non justifiés motivés, famille informée du seuil suivant et de l’escalade possible.

## Erreurs, notifications, historique et mobile

Justificatif vague : complément nommé au lieu d’un statut hâtif. Historique complet par élève. Mobile : cartes par dossier.

## Contrôles de recette

1. Statuer sans motif : impossible.
2. Correction d’un statut : initial et correction coexistent.
3. Doublon de signalement rapproché avec la source conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-03 · Discipline, sanctions et recours

---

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

# Annexe — Écrans de vie scolaire et points de vue R18

<!--ID:SG-ANNEXE-->
<!--NAV:Pages surveillant général-->

| Code | Écran | Point de vue Surveillant général |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SG-01 ; présences et incidents du jour |
| BP-SCH-012 | Présences et absences | Page SG-02 |
| BP-SCH-018 | Discipline et vie scolaire | Page SG-03 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
