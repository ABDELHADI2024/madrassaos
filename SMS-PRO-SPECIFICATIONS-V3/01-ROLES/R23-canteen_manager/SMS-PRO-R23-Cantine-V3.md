# Responsable cantine

R23 · canteen_manager · Espace établissement · Version 3 pour examen

Le responsable cantine sert des repas réservés aux bonnes personnes avec les bonnes consignes : menus et régimes affichés, réservations et annulations datées, restrictions alimentaires connues du service, pointage de consommation sans doublon, décompte transmis à la finance pour facturation, relations avec les familles sur les menus et les absences.

## Identité du rôle

| Élément | Définition pour R23 |
|---|---|
| Numéro et identifiant | R23 · `canteen_manager` |
| Espace | Établissement (`/school/logistics/canteen`) |
| Objectif principal | Chaque repas réservé est servi une fois, avec le régime déclaré — et facturé une seule fois |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Personnel de cuisine, secrétaire, finance (R12), infirmier pour les régimes à implicature santé déclarés par les familles |
| Relations externes | Familles pour réservations, menus et annulations |

## Responsabilités

- **Principales** : établir et publier les menus avec régimes proposés ; gérer réservations, annulations et capacités par service ; porter à la connaissance du service les restrictions alimentaires déclarées (sans contenu médical au-delà du déclaré) ; pointer les consommations ; transmettre les décompte à la finance pour facturation cantine selon les tarifs configurés ; produire les rapports de service.
- **Interdits** : facturer un repas non consommé, pointer deux fois le même passage, accéder aux finances complètes hors décompte cantine, gérer notes et RH, divulguer une restriction de santé au-delà du besoin du service.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des services en cours ; champs obligatoires (dates de menu, régimes, motifs d’annulation) exigés.

## Première connexion

Arrivée sur la cantine : repas du jour, réservations du service, régimes spéciaux du jour, facturation en attente de décompte.

## Navigation complète

Tableau de bord, Cantine scolaire (menus, réservations, consommation, facturation cantine).

## Organisation selon la taille de l’école

- **Petite école** : cantine simple gérée par le secrétaire ou l’Owner.
- **École moyenne** : R23 dédié, cuisine interne ou prestataire suivi.
- **Grande école** : services échelonnés, régimes nombreux, décomptes par cycle.

## Le cas filé DEMO1

Service du 12/01/2027 : 210 réservations confirmées, 3 régimes sans viande et 1 régime sans gluten déclarés affichés au service avec les prénoms des élèves concernés (besoin du service seulement). Le pointage d’un élève tenté une seconde fois est bloqué : un seul repas, un seul frais. Le décompte de 208 repas servis est transmis à la finance le soir même ; le parent retrouve le service consommé dans son portail.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Menus et régimes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant publication du jour) | Publier un menu : AUTORISÉ | Archiver un menu passé : AUTORISÉ | AUTORISÉ |
| Réservations et annulations | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (avant le service) | Confirmer : AUTORISÉ | Annuler avec motif : CONDITIONNEL | AUTORISÉ |
| Pointage de consommation | AUTORISÉ | Pointer : AUTORISÉ | CONDITIONNEL (corrections tracées le jour même) | Rapprocher le service : AUTORISÉ | INTERDIT (contrepointage motivé) | AUTORISÉ |
| Facturation cantine | CONDITIONNEL (décomptes) | Transmettre le décompte : AUTORISÉ | INTERDIT | INTERDIT (finance émet) | INTERDIT | CONDITIONNEL |
| Stocks de service | AUTORISÉ | Signaler : AUTORISÉ | CONDITIONNEL | INTERDIT | INTERDIT | CONDITIONNEL |
| Finances complètes, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Publications de menus et changements de service structurants : confirmation directe avec récapitulatif des familles touchées ; visa seulement si la politique de l’école l’impose. Le pointage quotidien est direct et horodaté.

## Décision, exécution et notification

Menu publié → réservations confirmées → pointages → décompte transmis → factures par la finance → historique visible aux familles concernées. Un second pointage ne crée ni repas ni frais supplémentaires.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R23

Aucun protocole médical n’est défini ici : seules les restrictions déclarées par les familles (et les PAI transmis par l’infirmier dans le besoin du service) sont affichées au service.

## Origine et suivi

Blueprint §05-R23, §09 ; V2 fiche « Responsable cantine » et parcours « Servir un repas réservé ». Suivi V3 : R23 produit pour examen après R22.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé service |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages CAN ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Service du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de service |
| 19 Calculs | Décomptes de repas |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Décomptes transmis |
| 28 Exports | Décomptes et rapports |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Service du jour

<!--ID:CAN-01-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Combien de repas réservés et de régimes déclarés pour ce service — et le décompte est-il transmis ?

## Définition et objectif

Pilotage du service : réservations attendues, régimes déclarés à préparer, pointages en cours, décompte du jour à transmettre à la finance.

## Parcours et présentation

Cartes repas réservés/servis, file des régimes du jour, état du décompte.

Recherche et ordre • Horaire de service croissant.

Informations à afficher • Repas du jour, réservations, consommations, régimes, facturation en attente.

Téléphone • Cartes par service, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Date de service | Oui | Jour concerné | Passé : consultation seulement |
| Régime déclaré | Lecture | Déclaré par la famille ou PAI transmis | Jamais inventé par le service |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le service | Réservations et pointages du jour | Régimes du besoin du service |
| Transmettre le décompte | Envoie les repas servis à la finance | Après rapprochement du jour |
| Signaler un stock faible | Alerte datée | Service suivant nommé |

## Règle de décision

Le décompte transmis égale les pointages confirmés du jour ; aucun repas réservé non consommé n’est facturé par ce canal.

Habilitation • Piloter le service cantine de l’école.

Destinataires • Cuisine et finance sur le décompte ; familles sur leurs menus.

## Permissions, cumul et délégations

Restrictions affichées au seul besoin du service.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien.

## Variantes selon la taille

Petite école : service unique. Grande école : services échelonnés par cycle.

## Exemple de travail

12/01/2027 : 210 réservations, 208 pointages, 1 annulation le matin, 1 absence non annoncée — décompte de 208 transmis le soir.

## Erreurs, notifications, historique et mobile

Stock faible signalé avant le service suivant. Historique des décomptes. Mobile : pointage tactile.

## Contrôles de recette

1. Décompte égal aux pointages confirmés, jamais aux réservations seules.
2. Régime déclaré visible au service, contenu médical absent.
3. Annulation du matin exclue du décompte avec motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-02 · Menus, réservations et pointage

---

# Menus, réservations et pointage

<!--ID:CAN-02-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Le repas réservé correspond-il au menu et au régime déclarés, et le passage est-il pointé une seule fois ?

## Définition et objectif

Exploitation complète : menus publiés avec régimes proposés, réservations et annulations datées, capacités par service, pointage des consommations, décompte transmis à la finance.

## Parcours et présentation

Menus par semaine, réservations par date et régime, pointage par élève au service, décomptes par jour.

Recherche et ordre • Date croissante, service.

Informations à afficher • Menu, régimes, réservations, capacités, pointages, décompte.

Téléphone • Pointage par liste d’élèves, menu en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Menu du jour | Oui | Plats et régimes proposés | Date incohérente refusée |
| Réservation | Oui par repas | Élève inscrit, date, régime déclaré | Élève non inscrit refusé |
| Annulation | Si applicable | Motif et date avant le service | Après service : consommation à justifier |
| Pointage | Au passage | Horodaté, un par élève et par service | Second pointage bloqué |
| Capacité | Configurée | Places par service | Dépassement en attente nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Publier un menu | Visible des familles concernées | Régimes affichés sans contenu médical |
| Confirmer une réservation | Réserve la place du service | Capacité revérifiée |
| Annuler | Libère la place avec motif | Avant le service sinon justification |
| Pointer un passage | Enregistre la consommation horodatée | Doublon bloqué |
| Transmettre le décompte | Repas servis à la finance | Journée rapprochée exigée |

## Règle de décision

Vérifier la réservation, la date et les consignes alimentaires utiles ; pointer le passage et transmettre le nombre de repas servis. Le parent retrouve le service consommé et la finance reçoit le décompte. Un second pointage ne crée ni repas ni frais supplémentaires.

Habilitation • Gérer menus, réservations et pointages ; facturer : la finance sur le décompte.

Destinataires • Familles pour menus et réservations ; finance sur les décomptes.

## Permissions, cumul et délégations

Les restrictions sont affichées au besoin du service seulement.

## Validation directe et par email

Pointage direct tracé ; publication de menu après récapitulatif des régimes proposés.

## Variantes selon la taille

Petite école : menu simple, réservations par la secrétaire. Grande école : services échelonnés et régimes multiples.

## Exemple de travail

Élève avec régime sans gluten déclaré : réservation confirmée, pointage unique à 12 h 05, décompte du soir incluant ce repas une seule fois.

## Erreurs, notifications, historique et mobile

Double pointage bloqué avec le premier horodatage affiché. Annulation tardive motivée. Historique des décomptes. Mobile : pointage tactile rapide.

## Contrôles de recette

1. Pointer deux fois le même passage : un seul repas compté.
2. Réservation au-delà de la capacité : attente nommée, jamais de dépassement silencieux.
3. Décompte transmis égal aux pointages confirmés.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-01 · Service du jour

---

# Annexe — Écran cantine et points de vue R23

<!--ID:CAN-ANNEXE-->
<!--NAV:Pages cantine-->

| Code | Écran | Point de vue Cantine |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page CAN-01 ; vues cantine seulement |
| BP-SCH-050 | Cantine scolaire | Page CAN-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
