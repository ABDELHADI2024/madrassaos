# Bibliothécaire

R24 · librarian · Espace établissement · Version 3 pour examen

Le bibliothécaire tient le catalogue et les exemplaires, prête et récupère les ouvrages par codes-barres, gère réservations et relances, suit pertes et retards, et fait l’inventaire du CDI. Un exemplaire déjà prêté ne peut pas être attribué une deuxième fois.

## Identité du rôle

| Élément | Définition pour R24 |
|---|---|
| Numéro et identifiant | R24 · `librarian` |
| Espace | Établissement (`/school/logistics/library`) |
| Objectif principal | Chaque exemplaire a un état unique ; chaque prêt et chaque retour est horodaté et relançable |
| Supérieur éventuel | Directeur pédagogique (R11) pour le CDI |
| Collaborateurs | Enseignants, élèves lecteurs, secrétaire pour les relances |
| Relations externes | Aucune hors l’école |

## Responsabilités

- **Principales** : cataloguer ouvrages et exemplaires avec codes-barres uniques ; enregistrer prêts et retours (lecteur identifié, échéance datée) ; gérer réservations FIFO datées et relances de retard ; consigner pertes et dommages avec procédure de l’école ; conduire les inventaires et rapports.
- **Interdits** : prêter un exemplaire déjà prêté, accéder aux finances complètes hors frais de perte éventuels transmis à la finance, gérer notes et RH, divulguer l’historique de lecture d’un élève au-delà du besoin du service.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des prêts en cours ; champs obligatoires (code unique, échéance) exigés.

## Première connexion

Arrivée sur la bibliothèque : exemplaires disponibles, prêts en cours, retards, réservations, relances à envoyer.

## Navigation complète

Tableau de bord, Bibliothèque et CDI (catalogue, exemplaires, prêts, retours, réservations, inventaire).

## Organisation selon la taille de l’école

- **Petite école** : CDI simple tenu par un enseignant-bibliothécaire.
- **École moyenne** : R24 dédié.
- **Grande école** : CDI central et satellites par site, inventaires tournants.

## Le cas filé DEMO1

Prêt d’un exemplaire du « Petit Prince » (code EX-000412) à un élève de 6e : scan du code, prêt enregistré avec échéance au 26/01/2027 ; le même exemplaire tenté pour un second lecteur est refusé avec l’état « prêté jusqu’au 26/01 ». Retour le 25/01 : l’exemplaire repasse disponible et le premier réservataire est averti le jour même.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Catalogue et exemplaires | AUTORISÉ | AUTORISÉ | AUTORISÉ | Publier au catalogue : AUTORISÉ | Retirer du catalogue : CONDITIONNEL (inventaire) | AUTORISÉ |
| Prêts et retours | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (corrections tracées) | Valider un prêt sensible : selon la règle | INTERDIT (retour ou perte) | AUTORISÉ |
| Réservations | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (annulations datées) | Servir dans l’ordre : AUTORISÉ | Expirer avec motif : CONDITIONNEL | AUTORISÉ |
| Relances et retards | AUTORISÉ | Relancer : AUTORISÉ | CONDITIONNEL | INTERDIT (sanction hors bibliothèque) | INTERDIT | CONDITIONNEL |
| Pertes et inventaire | AUTORISÉ | Consigner : AUTORISÉ | CONDITIONNEL | Valider l’inventaire : CONDITIONNEL | INTERDIT | AUTORISÉ |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE — circulation quotidienne directe et horodatée. Les frais de perte éventuels sont transmis à la finance, jamais facturés ici hors droit.

## Décision, exécution et notification

Prêt/scanner → échéance → relance si retard → retour ou perte consignée → réservataire suivant averti. Un exemplaire n’a qu’un état à la fois.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R24

Aucun arbitrage nouveau ; les durées de prêt et relances sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R24, §09 ; V2 fiche « Bibliothécaire » et parcours « Prêter puis récupérer un ouvrage ». Suivi V3 : R24 produit pour examen après R23.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé prêt |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages BIB ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page CDI du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de prêt/retour |
| 19 Calculs | Échéances et retards |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Prêts et retours horodatés |
| 28 Exports | Listes de prêts et catalogue |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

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

# Catalogue, prêts et inventaire

<!--ID:BIB-02-->
<!--NAV:Pages bibliothèque-->

`/school/logistics/library`

Chaque exemplaire est-il au catalogue avec son code unique, et l’inventaire confirme-t-il les états ?

## Définition et objectif

Catalogue et exemplaires (codes uniques), prêts/retours complets, réservations ordonnées, pertes et dommages consignés, inventaire périodique rapprochant rayonnage et système.

## Parcours et présentation

Catalogue par titre avec exemplaires et états, registre des prêts, file des réservations, écarts d’inventaire.

Recherche et ordre • Titre, code ; date pour les prêts.

Informations à afficher • Titre, exemplaire, code, état, lecteur (besoin du service), échéance, réservation.

Téléphone • Cartes par titre et exemplaire.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / auteur | Oui | Notice du catalogue | Notice incomplète signalée |
| Code exemplaire | Oui | Unique dans l’école | Doublon de code refusé |
| État | Calculé | Disponible, prêté, réservé, perdu, endommagé | Transition illégale refusée |
| Réservation | Si demandée | Lecteur, date, rang | Rang recalculé affiché |
| Écart d’inventaire | Si constaté | Code, état système, constat | Écart sans constat refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ajouter un exemplaire | Code unique et état disponible | Doublon bloqué |
| Enregistrer un prêt | Lecteur et échéance horodatés | Disponible seulement |
| Enregistrer un retour | Clôt le prêt, avertit le réservataire | Prêt ouvert exigé |
| Consigner une perte | État perdu daté, frais éventuels transmis | Jamais de suppression du prêt |
| Lancer l’inventaire | Rapproche rayonnage et système | Écarts nommés avant validation |

## Règle de décision

Le code-barres fait foi pour l’exemplaire : deux exemplaires du même titre portent deux codes et deux états indépendants.

Habilitation • Tenir catalogue, prêts et inventaire du CDI.

Destinataires • Lecteurs pour prêts, retours et réservations disponibles ; finance sur les seuls frais de perte configurés.

## Permissions, cumul et délégations

Aucune décision hors bibliothèque ; les sanctions de retard relèvent des règles de l’école hors produit fonctionnel ici.

## Validation directe et par email

NON APPLICABLE — opérations directes horodatées.

## Variantes selon la taille

Petite école : catalogue court, inventaire annuel. Grande école : inventaires tournants par site.

## Exemple de travail

Inventaire de juin : 1 240 exemplaires attendus, 1 237 retrouvés, 2 perdus consignés, 1 endommagé retiré du prêt — écarts validés avec motifs avant clôture.

## Erreurs, notifications, historique et mobile

Code en double bloqué à la création. Historique complet des prêts et pertes. Mobile : scan par code.

## Contrôles de recette

1. Créer deux exemplaires avec le même code : refus du second.
2. Perte consignée : prêt clos sans suppression, frais transmis si configurés.
3. Inventaire : aucun écart validé sans constat ligne par ligne.
4. Rejouer les cinq essais communs.

## Continuer vers

- BIB-01 · CDI du jour

---

# Annexe — Écran bibliothèque et points de vue R24

<!--ID:BIB-ANNEXE-->
<!--NAV:Pages bibliothèque-->

| Code | Écran | Point de vue Bibliothécaire |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page BIB-01 ; vues CDI seulement |
| BP-SCH-053 | Bibliothèque et CDI | Page BIB-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
