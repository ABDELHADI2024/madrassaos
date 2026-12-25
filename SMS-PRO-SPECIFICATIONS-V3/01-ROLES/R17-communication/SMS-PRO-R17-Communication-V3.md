# Responsable communication

R17 · communication · Espace établissement · Version 3 pour examen

Le responsable communication prépare et diffuse les messages de l’école : annonces et messages aux familles et au personnel, notifications multicanales avec consentements vérifiés, agenda et événements, campagnes programmées, suivi des livraisons et relance des seuls échecs. Il ne décide d’aucun contenu métier (note, sanction, solde) : il le diffuse après visa du rôle compétent.

## Identité du rôle

| Élément | Définition pour R17 |
|---|---|
| Numéro et identifiant | R17 · `communication` |
| Espace | Établissement (`/school/communication`) |
| Objectif principal | Une information juste, au bon destinataire, par le bon canal — avec preuve d’envoi par destinataire |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Secrétaire (R14), enseignants, direction, surveillant général |
| Relations externes | Familles et personnel destinataires |

## Responsabilités

- **Principales** : préparer annonces, messages et notifications ; sélectionner les destinataires (classes, groupes, personnes nommées) et vérifier les comptages ; obtenir le visa requis du rôle compétent sur le contenu métier ; programmer et envoyer par les canaux configurés (portail, email, SMS) dans le respect des consentements ; tenir l’agenda et les événements avec inscriptions ; suivre livraisons et relancer les seuls échecs ; modérer les échanges et archiver.
- **Secondaires** : enquêtes et sondages selon la configuration (anonymisation ARB-06), campagnes de communication.
- **Cumulable** avec le secrétariat : composition et envoi restent tracés sans décision métier ajoutée.
- **Interdits** : accéder aux finances complètes, gérer notes et RH, envoyer une donnée individuelle à une liste collective, contourner un consentement de canal absent, publier un contenu métier sans le visa du rôle compétent quand il est requis.

## Cycle de vie du rôle

Nomination par le directeur/Owner ; activation ; suspension/révocation avec transmission des campagnes en cours (programmées révoquées avant envoi, jamais publiées au nom du révoqué) ; champs obligatoires (destinataires comptés, visa cité) exigés.

## Première connexion

Arrivée sur la communication : messages non lus urgents, notifications en échec, annonces récentes, événements à venir, campagnes programmées.

## Navigation complète

Tableau de bord, Communication et annonces, Messagerie interne, Centre de notifications, Tâches de communication, Agenda et événements (dans Communication), Enquêtes (si module actif).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner/secrétaire communique seul avec les mêmes contrôles de destinataires.
- **École moyenne** : R17 prépare, la direction vise les contenus sensibles.
- **Grande école** : campagnes par cycle, modération et suivi d’échecs par canal.

## Le cas filé DEMO1

Changement d’horaire du mercredi : R17 sélectionne les classes concernées, vérifie 96 destinataires familles, prépare le texte, obtient le visa de la direction, programme l’envoi à 18 h. Une classe retirée de la cible avant l’envoi ne reçoit rien ; 2 échecs email sont relancés sans doublon chez les autres familles.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Annonces et messages | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Publier : CONDITIONNEL (visa du contenu métier requis) | Archiver : AUTORISÉ | CONDITIONNEL (journal d’envoi) |
| Notifications multicanales | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Envoyer : AUTORISÉ après destinataires et consentements vérifiés | Annuler une programmation : AUTORISÉ avant envoi | CONDITIONNEL |
| Agenda et événements | AUTORISÉ | AUTORISÉ | CONDITIONNEL | Publier : AUTORISÉ | Annuler un événement : CONDITIONNEL (notification) | CONDITIONNEL |
| Enquêtes et sondages | AUTORISÉ | Préparer : CONDITIONNEL | CONDITIONNEL | Lancer : SUR VALIDATION (ciblage R10) | INTERDIT des réponses | CONDITIONNEL (agrégats anonymisés) |
| Messagerie interne | AUTORISÉ | AUTORISÉ | CONDITIONNEL | Modérer : AUTORISÉ | Archiver : CONDITIONNEL | INTERDIT (contenus) |
| Tâches de communication | AUTORISÉ | AUTORISÉ | AUTORISÉ | Réceptionner : AUTORISÉ | Clore selon la règle : CONDITIONNEL | CONDITIONNEL |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Le visa du contenu métier (direction, pédagogie) suit les canaux configurés de l’école ; l’envoi courant après visa est direct et confirmé par le récapitulatif des destinataires. Un clic email ne vaut jamais accord du contenu.

## Décision, exécution et notification

Préparer ≠ envoyer : l’état envoyé n’existe qu’après le récapitulatif lu. Une classe retirée avant envoi ne reçoit rien ; les échecs sont prouvés par destinataire et relançables sans doublon.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R17

- Campagnes d’enquêtes : ciblage validé par le directeur, seuil d’anonymisation configurable (ARB-05/06).
- Télécoms (SMS/email) : connecteurs configurés par la plateforme sur mandat (ARB-19) ; R17 voit les quotas et échecs, jamais les secrets.

## Origine et suivi

Blueprint §05-R17, §09 ; V2 fiche « Responsable communication » et parcours « Diffuser un changement d’horaire ». Suivi V3 : R17 produit pour examen après R16.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé horaire |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucune diffusion groupe hors R08/R03 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages COM ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Centre de pilotage com |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Récapitulatifs avant envoi |
| 19 Calculs | Comptages de destinataires |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs (visa contenu) |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires comptés |
| 25 Notifications | Journal d’envoi par destinataire |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Archives d’envois |
| 28 Exports | Journal d’envoi seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage de la communication

<!--ID:COM-01-->
<!--NAV:Pages communication-->

`/school/communication`

Qu’est-ce qui doit partir aujourd’hui, à qui, et qu’est-ce qui a échoué ?

## Définition et objectif

Files du jour : messages urgents non lus, notifications en échec, annonces et événements à venir, campagnes programmées.

## Parcours et présentation

Cartes par canal avec comptages, file des échecs à relancer, programmations du jour.

Recherche et ordre • Urgence, date d’envoi.

Informations à afficher • Messages, notifications, annonces, événements, échecs.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Canal | Lecture | Portail, email, SMS configurés | Canal coupé nommé |
| Période | Oui | Bornes incluses | Incohérente refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un échec | Détail par destinataire | Relance ciblée seulement |
| Préparer un envoi | Composition avec visa si requis | Destinataires comptés avant |
| Voir le journal | Résultats par destinataire | Métadonnées seulement |

## Règle de décision

Un échec n’est jamais masqué par un total global : la preuve est par destinataire.

Habilitation • Piloter les communications de l’école.

Destinataires • Interne ; destinataires finaux seulement via les envois préparés.

## Permissions, cumul et délégations

Aucune décision métier dans les contenus diffusés.

## Validation directe et par email

NON APPLICABLE — pilotage ; les visas de contenu suivent leurs écrans.

## Variantes selon la taille

Petite école : envois de l’Owner. Grande école : campagnes par cycle avec R17.

## Exemple de travail

2 échecs email sur 96 envois du changement d’horaire : relance des 2 seules adresses, les 94 autres ne reçoivent rien de plus.

## Erreurs, notifications, historique et mobile

Canal en panne nommé avec son état. Journal conservé. Mobile : cartes.

## Contrôles de recette

1. Échec global affiché sans détail par destinataire : impossible.
2. Relance : seuls les échecs retentés.
3. Classe retirée avant envoi : zéro réception pour elle, prouvé au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-02 · Annonces et messages

---

# Annonces et messages

<!--ID:COM-02-->
<!--NAV:Pages communication-->

`/school/communication` · Messagerie interne

Quel texte, pour quelles classes comptées, avec quel visa — avant l’envoi ?

## Définition et objectif

Composition et envoi des annonces et messages : sélection des classes ou groupes, vérification des nombres, visa du contenu métier quand il est requis, programmation, suivi et modération.

## Parcours et présentation

Formulaire avec sélection de cibles, aperçu des destinataires par classe et canal, récapitulatif avant envoi, suivi par destinataire.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Objet, contenu, cibles comptées, canal, visa, résultat par destinataire.

Téléphone • Formulaire en une colonne, récapitulatif avant envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet | Oui | Longueurs par canal | Refus au champ |
| Contenu | Oui | Texte et pièces autorisées | Pièce nominative vers liste collective refusée |
| Cibles | Oui | Classes/groupes nommés, au moins une | Aucune cible refusée |
| Visa du contenu | Si métier | Décideur compétent nommé | Sans visa requis : envoi bloqué |
| Programmation | Non | Date/heure futures | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer | Brouillon avec comptages | Aucun envoi |
| Demander le visa | Transmet au rôle compétent | Canal configuré de l’école |
| Envoyer / programmer | Émet après récapitulatif lu | Cible retirée entre préparation et envoi exclue et signalée |
| Relancer les échecs | Réessaie les seuls destinataires en échec | Aucun doublon chez les joints |
| Modérer / archiver | Retire des fils courants | Historique conservé |

## Règle de décision

Sélectionner les classes et vérifier le nombre de destinataires avant tout envoi ; une classe retirée de la cible avant l’envoi ne reçoit rien. Une donnée individuelle ne part jamais en liste collective.

Habilitation • Composer et envoyer ; le contenu métier reste visé par son rôle.

Destinataires • Familles et personnel des cibles comptées, prouvés un à un.

## Permissions, cumul et délégations

La communication courante peut être déléguée ; les signatures de direction restent à leurs titulaires.

## Validation directe et par email

Visa du contenu selon les deux canaux configurés ; envoi confirmé par le récapitulatif.

## Variantes selon la taille

Petite école : annonces simples de l’Owner. Grande école : campagnes par cycle et modération.

## Exemple de travail

Changement d’horaire du mercredi pour 3 classes : 96 destinataires comptés, visa de la direction obtenu, envoi programmé à 18 h, 2 échecs relancés.

## Erreurs, notifications, historique et mobile

Consentement de canal absent : destinataire exclu avec motif au récapitulatif. Journal par destinataire. Mobile : récapitulatif toujours avant le bouton d’envoi.

## Contrôles de recette

1. Retirer une classe avant l’heure programmée : elle ne reçoit rien, preuve au journal.
2. Envoyer sans visa requis : bloqué.
3. Bulletin individuel joint à une annonce collective : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-03 · Notifications, agenda et enquêtes

---

# Notifications, agenda et enquêtes

<!--ID:COM-03-->
<!--NAV:Pages communication-->

Centre de notifications · Agenda · Enquêtes

Quels envois automatiques partirent, quels événements sont publiés, et que disent les enquêtes en agrégats anonymisés ?

## Définition et objectif

Centre de notifications (envois système et campagnes, consentements et préférences, journal), agenda scolaire et événements avec inscriptions, enquêtes et sondages avec agrégats anonymisés selon le seuil configuré.

## Parcours et présentation

Journal des notifications par canal et destinataire, calendrier des événements, résultats d’enquêtes en agrégats avec seuil appliqué visible.

Recherche et ordre • Date décroissante, canal.

Informations à afficher • Notification, destinataire masqué selon les droits, canal, résultat ; événement, inscrits ; enquête, réponses agrégées, seuil.

Téléphone • Cartes par envoi et événement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Préférences / consentements | Lus | Choix des destinataires par canal | Canal sans consentement : exclusion nommée |
| Événement | Oui pour créer | Titre, dates, lieu, inscriptions ouvertes ou non | Dates incohérentes refusées |
| Enquête : ciblage et questions | Oui pour lancer | Validés selon la règle | Sans validation du ciblage : lancement bloqué |
| Seuil d’anonymisation | Configuré | Minimum de réponses par cellule publiée | Sous le seuil : cellule masquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Relancer un échec | Réessaie le seul destinataire | Aucun doublon |
| Publier un événement | Le rend visible aux cibles choisies | Inscriptions gérées dans l’événement |
| Lancer une enquête | Envoie aux cibles validées | Anonymisation dès la conception |
| Lire les résultats | Agrégats au-dessus du seuil seulement | Jamais de réponse individuelle |

## Règle de décision

Les notifications transactionnelles suivent les consentements ; les campagnes exigent les cibles comptées. Les résultats d’enquête ne sont lisibles qu’en agrégats au-dessus du seuil configuré.

Habilitation • Notifications et agenda : R17 ; enquêtes : lancement validé par la direction.

Destinataires • Familles et personnel selon les cibles ; direction sur les agrégats.

## Permissions, cumul et délégations

Aucun accès aux contenus métier nominatifs au-delà de la diffusion visée.

## Validation directe et par email

Lancement d’enquête et campagnes sensibles : visa du ciblage selon le canal configuré ; envois courants confirmés par récapitulatif.

## Variantes selon la taille

Petite école : notifications simples de l’Owner. Grande école : campagnes et enquêtes par cycle.

## Exemple de travail

Enquête de satisfaction ouverte aux familles de 6e : 71 réponses, résultats publiés par question avec cellules ≥ seuil ; aucune réponse individuelle lisible, même par R17.

## Erreurs, notifications, historique et mobile

Échec par destinataire relançable. Seuil non atteint : cellule masquée avec le motif. Historique des envois conservé. Mobile : cartes.

## Contrôles de recette

1. Réponse individuelle cherchée dans les résultats : absente par construction.
2. Canal sans consentement : destinataire exclu au récapitulatif.
3. Événement passé : inscription close nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-01 · Pilotage de la communication

---

# Annexe — Écrans communication et points de vue R17

<!--ID:COM-ANNEXE-->
<!--NAV:Pages communication-->

| Code | Écran | Point de vue Communication |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page COM-01 ; files d’envoi |
| BP-SCH-014 | Communication et annonces | Page COM-02 |
| BP-SCH-015 | Messagerie interne | Conversations modérées |
| BP-SCH-016 | Centre de notifications | Page COM-03 |
| BP-SCH-017 | Tâches de communication | Campagnes préparées et suivies |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
