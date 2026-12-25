# Responsable admissions

R15 · admissions · Espace établissement · Version 3 pour examen

Le responsable admissions fait entrer les élèves dans l’école sans jamais décider seul : campagnes et formulaires, contrôle des pièces et recherche de doublons, rendez-vous et tests éventuels configurés, transmission des dossiers complets à la décision du directeur, listes d’attente ordonnées, inscription confirmée, affectation en classe, responsables légaux et fratries reconnus, création des accès famille vérifiés, et relais vers la finance pour les frais déclenchés par la décision.

## Identité du rôle

| Élément | Définition pour R15 |
|---|---|
| Numéro et identifiant | R15 · `admissions` |
| Espace | Établissement (`/school/admissions`) |
| Objectif principal | Des dossiers complets, des décisions traçables et des entrées en classe sans doublon ni accès familial prématuré |
| Supérieur éventuel | Directeur (R10) pour les décisions ; Owner pour les règles de campagne structurantes |
| Collaborateurs | Secrétaire (R14), direction pédagogique (R11), finance (R12), familles candidates |
| Relations externes | Familles candidates et responsables légaux déclarés |

## Responsabilités

- **Principales** : ouvrir et paramétrer les campagnes (formulaires, pièces exigées, dates) ; recevoir et instruire les candidatures (doublons recherchés, pièces contrôlées, rendez-vous et tests si configurés) ; transmettre les dossiers complets à la décision ; gérer les listes d’attente dans l’ordre daté ; après accord, enregistrer classe et responsables légaux, déclencher les frais prévus vers la finance et préparer les accès Parent et Élève personnels vérifiés ; traiter les réinscriptions annuelles.
- **Secondaires** : statistiques de campagne pour la direction.
- **Cumulable** avec le secrétariat (R14) : instruction et décision restent deux étapes.
- **Interdits** : valider seul une admission contre la règle de l’école, créer une facture définitive (la finance émet), ouvrir un accès famille avant la vérification du lien, accéder aux finances complètes, gérer notes et évaluations.

## Cycle de vie du rôle

Nomination par le directeur/Owner avec campagnes couvertes ; activation ; suspension/révocation avec transmission des dossiers en cours (références conservées) ; champs obligatoires (pièces nommées, motifs) exigés à chaque étape.

## Première connexion

Arrivée sur les admissions : candidatures en cours par complétude, dossiers en attente de décision, listes d’attente, réinscriptions à traiter, places limitées par niveau en alerte.

## Navigation complète

Tableau de bord, Admissions (campagnes, candidatures, décisions transmises, listes d’attente), Réinscriptions, Élèves (nouveaux inscrits).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le secrétaire exerce les admissions ; la décision reste tracée séparément.
- **École moyenne** : R15 dédié, décision du directeur.
- **Grande école** : campagnes par cycle, tests configurés, listes d’attente par niveau.

## Le cas filé DEMO1

Campagne 2027-2028 : 141 candidatures en 6e pour 96 places. R15 détecte 2 doublons (même enfant déposé deux fois) rapprochés sur la référence initiale, transmet 88 dossiers complets acceptés par la directrice, 12 en liste d’attente numérotée, 11 refusés pour pièces manquantes restées sans réponse. Pour chaque admis : classe affectée, responsables légaux reconnus, frais transmis à la finance, accès Parent et Élève créés seulement après vérification des liens.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Campagnes et formulaires | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant ouverture) | Publier une campagne : SUR VALIDATION selon la règle | Clore : CONDITIONNEL (date) | AUTORISÉ |
| Candidatures et pièces | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (instruction) | Transmettre complet : AUTORISÉ | INTERDIT | CONDITIONNEL |
| Décisions d’admission | AUTORISÉ (transmises) | Préparer : AUTORISÉ | INTERDIT (décision au directeur) | Recevoir | INTERDIT | CONDITIONNEL |
| Listes d’attente | AUTORISÉ | Gérer : AUTORISÉ (ordre daté) | CONDITIONNEL (règles de rang) | Proposer l’admission depuis la liste : au décideur | INTERDIT | CONDITIONNEL |
| Inscription et affectation | AUTORISÉ | Après décision : AUTORISÉ | CONDITIONNEL (corrections tracées) | Confirmer : CONDITIONNEL (décision exigée) | INTERDIT | AUTORISÉ |
| Responsables légaux et fratries | AUTORISÉ | Reconnaître : AUTORISÉ (vérifié) | CONDITIONNEL | Valider les liens : selon la règle | INTERDIT un lien vérifié sans procédure | CONDITIONNEL |
| Accès famille | AUTORISÉ (états) | Préparer : AUTORISÉ | CONDITIONNEL | Activer : CONDITIONNEL (lien vérifié) | Suspendre un accès : CONDITIONNEL | NON APPLICABLE |
| Réinscriptions | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Transmettre : AUTORISÉ | INTERDIT | AUTORISÉ |
| Finances et notes | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

La décision d’admission suit le canal configuré par l’école (directe ou email du directeur) ; R15 ne choisit jamais le canal de sa propre transmission. L’activation des accès famille suit la vérification des liens, pas un visa de complaisance.

## Décision, exécution et notification

Référence unique par candidature du dépôt à l’inscription ; un refus conserve son motif sans ouvrir de scolarité ni créer de facture définitive ; l’acceptation déclenche dans l’ordre : inscription, frais transmis, accès préparés, notification famille.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R15

- Tests d’admission « si configurés » : le produit prévoit le rendez-vous et la consignation du résultat configuré par l’école ; aucun contenu d’épreuve n’est figé par le produit.
- Décision : la source impose la validation du directeur pour les admissions structurantes ; toute délégation de décision à R15 doit être une délégation bornée de l’Owner/directeur, tracée comme telle.

## Origine et suivi

Blueprint §05-R15, §09 ; V2 fiche « Responsable admissions » et parcours « Inscrire un nouvel élève ». Suivi V3 : R15 produit pour examen après R14.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé campagne |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucune décision groupe ; transmissions R08 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ADM-AD ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Campagnes (volumes, places) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Complétude et rangs de liste |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Références de candidatures |
| 28 Exports | Exports de campagne bornés |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Campagnes et candidatures

<!--ID:ADM-AD-01-->
<!--NAV:Pages admissions-->

`/school/admissions`

Quelles campagnes sont ouvertes, quels dossiers sont complets, et quels doublons rapprocher avant décision ?

## Définition et objectif

Ouverture des campagnes (formulaire, pièces exigées, dates, capacités par niveau), réception des candidatures, recherche de doublons et contrôle des pièces avec compléments datés.

## Parcours et présentation

Campagnes par niveau avec capacités, file des candidatures par complétude, fiche dossier avec checklist.

Recherche et ordre • Complétude, date de dépôt.

Informations à afficher • Campagne, niveau, capacité, candidatures, pièces présentes/manquantes, doublons.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui | Ouverte avec dates et capacités | Close : dépôt refusé |
| Candidat | Oui | Identité déclarée par la famille | Doublon probable proposé en rapprochement |
| Pièces | Par campagne | Présente, manquante, illisible nommée | Illisible = manquante motivée |
| Rendez-vous / test | Si configuré | Date et résultat consigné | Sans configuration : champ absent, jamais inventé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer une candidature | Référence unique et accusé | Doublon rapproché avant création |
| Marquer les pièces | Checklist datée | Aucune pièce supposée |
| Demander un complément | Message nommé avec échéance | Dossier hors file de décision |
| Transmettre complet | Au décideur désigné | Incomplet : refus |

## Règle de décision

Un doublon (même enfant, même campagne) est rapproché sur la référence initiale ; la seconde déposition devient un complément du même dossier, jamais une seconde candidature en compétition pour une place.

Habilitation • Instruire et transmettre ; décider : le directeur.

Destinataires • Famille pour accusés et compléments ; décideur pour les complets.

## Permissions, cumul et délégations

Instruction seule ; la décision suit la page suivante.

## Validation directe et par email

Transmission directe tracée ; les compléments partent par les canaux configurés de l’école.

## Variantes selon la taille

Petite école : une campagne, instruction de l’Owner-secrétaire. Grande école : campagnes par cycle, tests configurés.

## Exemple de travail

141 candidatures en 6e : 2 doublons rapprochés (même référence), 18 dossiers incomplets avec compléments nommés, 123 complets transmis.

## Erreurs, notifications, historique et mobile

Pièce illisible nommée. Notifications à la famille à chaque étape. Historique complet. Mobile : checklist en cartes.

## Contrôles de recette

1. Redeposer le même enfant : même référence rendue, aucun second dossier.
2. Transmettre incomplet : refus avec les pièces nommées.
3. Campagne close : dépôt refusé.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-02 · Décisions, listes d’attente et inscription

---

# Décisions, listes d’attente et inscription

<!--ID:ADM-AD-02-->
<!--NAV:Pages admissions-->

`/school/admissions` (décisions transmises)

Quelle décision le directeur a-t-il rendue, qui entre en liste d’attente, et comment l’inscription déclenche-t-elle frais et accès ?

## Définition et objectif

Suivi des décisions rendues par le directeur sur les dossiers complets, gestion des listes d’attente ordonnées, et exécution post-décision : inscription en classe, responsables légaux reconnus, fratries, transmission des frais à la finance, préparation des accès Parent et Élève vérifiés.

## Parcours et présentation

File des décisions par dossier avec motifs, listes d’attente par niveau avec rangs datés, exécution en checklist par admis.

Recherche et ordre • Rang de liste, date de complétude.

Informations à afficher • Décision et motif, rang, classe, responsables légaux, fratrie, frais transmis, états d’accès.

Téléphone • Cartes par candidat avec décision en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision reçue | Lecture | Acceptée, refusée, attente (directeur) | Sans décision : inscription impossible |
| Classe d’affectation | Oui si accepté | Classe avec capacité | Pleine : attente ou classe proposée selon la règle |
| Responsables légaux | Oui pour les accès | Liens vérifiés nommément | Lien non vérifié : accès non activé, motif affiché |
| Fratrie | Si applicable | Élèves déjà inscrits de la famille | Rapprochement proposé, jamais automatique sur homonymie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer l’inscription | Crée l’élève en classe après accord | Décision exigée ; refus = aucune scolarité |
| Transmettre les frais | Envoie les montants dus à la finance | Aucune facture créée ici |
| Préparer les accès famille | Comptes Parent et Élève personnels | Activation seulement après liens vérifiés |
| Faire entrer la liste d’attente | Propose le prochain rang au décideur | Jamais d’admission automatique |
| Notifier la famille | Décision et suite par les canaux de l’école | Motif joint pour refus et attente |

## Règle de décision

Un refus conserve son motif sans ouvrir de scolarité ni créer de facture définitive. La liste d’attente conserve l’ordre de complétude daté ; une place libérée propose le premier rang au décideur, qui statue à nouveau. Les accès Parent/Élève ne naissent qu’après vérification des liens personnels.

Habilitation • Exécuter après décision ; décider : le directeur (ou délégué borné tracé).

Destinataires • Famille à chaque décision ; finance sur les frais ; classe d’accueil sur l’inscription.

## Permissions, cumul et délégations

R15 n’admet, ne refuse et ne classe jamais seul au-delà de la transmission ; toute délégation de décision est bornée et datée.

## Validation directe et par email

La décision du directeur suit son canal configuré ; l’exécution R15 est directe et tracée après accord.

## Variantes selon la taille

Petite école : l’Owner/directeur décide, R15 exécute. Grande école : décisions par cycle, listes par niveau.

## Exemple de travail

88 dossiers acceptés inscrits avec classes, responsables légaux vérifiés et frais transmis ; 12 en attente numérotée ; pour chaque admis, accès Parent (compte du responsable) et Élève créés après vérification, jamais avant.

## Erreurs, notifications, historique et mobile

Classe pleine à l’exécution : retour au décideur avec la proposition, inscription non forcée. Lien familial non vérifié : accès en attente nommé. Historique complet. Mobile : cartes décision/exécution.

## Contrôles de recette

1. Tenter d’inscrire un refusé : refus, aucune scolarité ni facture.
2. Liste d’attente : le rang 1 est proposé au décideur, jamais admis automatiquement.
3. Accès famille avant vérification du lien : impossible.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-03 · Réinscriptions

---

# Réinscriptions

<!--ID:ADM-AD-03-->
<!--NAV:Pages admissions-->

`/school/admissions/enrollments`

Quels élèves se réinscrivent, quels dossiers sont complets, et quelles exceptions transmettre ?

## Définition et objectif

Campagne annuelle de réinscription : listes préparées depuis les effectifs, pièces et accords familiaux contrôlés, exceptions (départs, redoublements orientés, changements) transmises aux décideurs, frais annuels transmis à la finance après confirmation.

## Parcours et présentation

Volumes par classe (attendus, complets, en attente, exceptions), checklist par dossier, transmissions groupées relues.

Recherche et ordre • Classe, complétude.

Informations à afficher • Élève, classe actuelle, dossier, pièces, exception éventuelle, transmission.

Téléphone • Cartes par classe et dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne de réinscription | Oui | Dates de l’école | Close : préparation seulement |
| Accord familial | Oui | Réponse datée du responsable | Sans accord : dossier en attente nommé |
| Exception | Si applicable | Départ, redoublement, orientation | Exception sans motif refusée |
| Pièces | Par campagne | Checklist datée | Manquante nommée avant transmission |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer la campagne | Listes depuis les effectifs | Aucune réinscription automatique |
| Instruire un dossier | Pièces et accord datés | Incomplet exclu des transmissions |
| Transmettre les exceptions | Au décideur concerné | Motifs joints |
| Confirmer les réinscriptions | Après accord, frais transmis | Classe de l’année suivante vérifiée |

## Règle de décision

Une réinscription n’est effective qu’après accord familial, dossier complet et confirmation selon la règle ; le défaut de réponse à l’échéance est une exception transmise, jamais une radiation silencieuse.

Habilitation • Préparer et transmettre ; confirmer après accord.

Destinataires • Familles, R11 pour les passages, finance pour les frais confirmés.

## Permissions, cumul et délégations

Même frontière préparation/décision qu’aux candidatures.

## Validation directe et par email

Confirmation directe après accord ; exceptions au décideur selon son canal.

## Variantes selon la taille

Petite école : campagne courte de l’Owner. Grande école : campagnes par cycle avec échéances échelonnées.

## Exemple de travail

412 élèves attendus : 398 dossiers complets confirmés, 9 en attente d’accord, 5 exceptions (départs déclarés) transmises ; frais des confirmés transmis à la finance en un bordereau daté.

## Erreurs, notifications, historique et mobile

Sans réponse à l’échéance : exception nommée. Notifications aux familles. Historique par élève. Mobile : cartes par classe.

## Contrôles de recette

1. Confirmer sans accord familial : refus.
2. Radiation silencieuse à l’échéance : impossible, exception créée.
3. Transmission groupée : récapitulatif relu avant envoi.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-01 · Campagnes et candidatures

---

# Annexe — Écrans admissions et points de vue R15

<!--ID:ADM-AD-ANNEXE-->
<!--NAV:Pages admissions-->

| Code | Écran | Point de vue Admissions |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Vues campagnes : volumes, places, attentes |
| BP-SCH-010 | Admissions | Pages ADM-AD-01/02 |
| BP-SCH-011 | Réinscriptions | Page ADM-AD-03 |
| BP-SCH-057 | Élèves | Nouveaux inscrits et affectations post-décision |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
