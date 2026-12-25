# Secrétaire

R14 · secretary · Espace établissement · Version 3 pour examen

Le secrétaire accueille, instruit les dossiers administratifs et fait circuler : candidatures reçues et pièces vérifiées, réinscriptions préparées, attestations générées et signées selon la règle, rendez-vous, courriers et messages, tâches suivies jusqu’à réception. Il transmet les décisions aux décideurs désignés ; il ne décide ni une admission, ni une note, ni une dépense.

## Identité du rôle

| Élément | Définition pour R14 |
|---|---|
| Numéro et identifiant | R14 · `secretary` |
| Espace | Établissement (`/school/admissions`) |
| Objectif principal | Des dossiers complets et traçables, des correspondances archivées, des rendez-vous tenus — sans aucune décision métier substituée |
| Supérieur éventuel | Directeur (R10) ; coordination avec admissions (R15) et communication (R17) |
| Collaborateurs | Familles à l’accueil, R15, R17, enseignants pour les rendez-vous |
| Relations externes | Familles et visiteurs pour l’accueil et les documents courants |

## Responsabilités

- **Principales** : traiter les dossiers d’admission et de réinscription (réception, contrôle des pièces, compléments demandés aux familles) ; générer les attestations depuis la fiche élève et faire signer selon la règle ; tenir rendez-vous, courriers et messagerie courante ; créer et suivre les tâches administratives ; transmettre les dossiers complets au décideur désigné (admissions/direction) avec leur référence.
- **Secondaires** : annonces courantes après vérification des destinataires, archives de correspondance.
- **Cumulable** avec admissions (R15) : la préparation secrétariat et la décision admissions restent deux étapes tracées.
- **Interdits** : décider une admission, accéder aux finances complètes, gérer notes et évaluations, gérer le personnel RH, délivrer un document sans vérification du demandeur et de son lien.

## Cycle de vie du rôle

Nomination par le directeur ou l’Owner ; activation du contexte ; suspension/révocation par l’autorité de nomination avec réaffectation des dossiers en cours (références conservées) ; champs obligatoires (pièces manquantes nommées, destinataires vérifiés) exigés à chaque transmission.

## Première connexion

Arrivée sur les admissions : dossiers en attente de pièces, messages non lus, tâches en retard, annonces récentes. Un dossier sans pièce obligatoire est nommé avec le complément exact à demander.

## Navigation complète

Tableau de bord, Admissions, Réinscriptions, Messagerie interne, Centre de notifications, Tâches de communication, Documents et attestations, Élèves (registre de suivi).

## Organisation selon la taille de l’école

- **Petite école** : le secrétaire est souvent l’Owner ou le directeur ; mêmes contrôles de pièces et de destinataires.
- **École moyenne** : secrétariat dédié, admissions décidées par R15/R10.
- **Grande école** : accueil par site, files de dossiers par campagne.

## Le cas filé DEMO1

Une famille demande une attestation de scolarité pour son enfant et dépose un dossier de réinscription incomplet (justificatif de domicile absent). Nadia vérifie le lien de la demandeuse avec l’élève et l’année concernée, génère l’attestation depuis la fiche, la fait signer selon la règle, la remet avec sa référence ; pour la réinscription, elle demande le complément nommé au lieu de transmettre un dossier incomplet.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Admissions et réinscriptions | AUTORISÉ | Dossiers préparés : AUTORISÉ | CONDITIONNEL (pièces et suivi) | Décider : INTERDIT | INTERDIT | CONDITIONNEL (états de dossiers, sans pièces) |
| Élèves (suivi administratif) | AUTORISÉ | INTERDIT | CONDITIONNEL (coordonnées déclarées) | INTERDIT | INTERDIT | CONDITIONNEL |
| Messagerie et communications | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Envoyer les autorisées : AUTORISÉ après destinataires vérifiés | Archiver : AUTORISÉ | CONDITIONNEL (filtres) |
| Documents et attestations | AUTORISÉ | Générer : AUTORISÉ | CONDITIONNEL (nouvelle version) | Faire signer selon la règle : préparer | Archiver : CONDITIONNEL | AUTORISÉ (documents transmis) |
| Tâches administratives | AUTORISÉ | AUTORISÉ | AUTORISÉ | Réceptionner celles qu’il a créées : AUTORISÉ | Clore selon la règle : CONDITIONNEL | CONDITIONNEL |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Aucun visa propre au secrétariat : les dossiers complets sont transmis aux décideurs qui appliquent leurs canaux. L’envoi courant est direct après vérification des destinataires.

## Décision, exécution et notification

Chaque dossier garde sa référence du dépôt à la décision ; un complément demandé suspend le transfert sans effacer l’historique. Les attestations portent leur référence et leur version signée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R14

Aucun arbitrage nouveau ; la frontière préparation/décision est la règle cardinale du rôle.

## Origine et suivi

Blueprint §05-R14, §09 ; V2 fiche « Secrétaire » et parcours « Délivrer une attestation ». Suivi V3 : R14 produit pour examen après R13.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé attestation |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe hors transmissions R08 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SEC ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil administratif |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’envoi et de remise |
| 19 Calculs | Complétude des dossiers |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Références de dossiers et documents |
| 28 Exports | États de dossiers filtrés |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil administratif

<!--ID:SEC-01-->
<!--NAV:Pages secrétariat-->

`/school/admissions`

Quels dossiers attendent des pièces, quels messages et quelles tâches demandent une action aujourd’hui ?

## Définition et objectif

File d’accueil du secrétaire : dossiers d’admission et de réinscription en attente de pièces ou de transmission, messages non lus, tâches échues, annonces récentes à relayer.

## Parcours et présentation

Files par état (à compléter, à transmettre, en attente de décision, à archiver), compteurs datés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Dossiers, compléments attendus, messages, tâches, annonces.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Lecture | Référence unique du dépôt | Doublon rapproché, jamais second dossier |
| Pièce manquante | Nommée si incomplet | Liste du dossier | Transmission impossible tant qu’elle manque |
| Échéance de suivi | Oui | Date future | Passée refusée hors rattrapage motivé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le dossier | Détail et pièces | Selon habilitation |
| Demander un complément | Message nommé à la famille | Pièces listées exactement |
| Transmettre | Au décideur désigné | Dossier complet seulement |
| Créer une tâche | Attribution datée | Responsable identifié |

## Règle de décision

Une pièce manquante renvoie le dossier à compléter ; il n’est jamais transmis « pour avis » comme complet.

Habilitation • Traiter et transmettre dans son périmètre administratif.

Destinataires • Familles pour les compléments ; décideurs pour les dossiers complets.

## Permissions, cumul et délégations

Préparation seule ; la décision reste au désigné (R15/R10).

## Validation directe et par email

NON APPLICABLE — préparation et transmission tracées.

## Variantes selon la taille

Petite école : file courte de l’Owner-secrétaire. Grande école : files par campagne et site.

## Exemple de travail

File du 12/01/2027 : 6 dossiers à compléter (pièces nommées), 3 complets transmis, 2 messages urgents, 1 tâche échue réaffectée au demandeur.

## Erreurs, notifications, historique et mobile

Dossiers sans référence unique refusés à l’enregistrement. Notifications aux familles et décideurs. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Transmettre un dossier incomplet : refus avec les pièces nommées.
2. Doublon de dépôt : rapprochement proposé.
3. Tâche échue visible en tête jusqu’à réception.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-02 · Admissions et réinscriptions
- SEC-03 · Correspondance et attestations

---

# Admissions et réinscriptions

<!--ID:SEC-02-->
<!--NAV:Pages secrétariat-->

`/school/admissions`

Chaque pièce est-elle présente, le dossier peut-il partir au décideur, et que manque-t-il exactement à la famille ?

## Définition et objectif

Instruction administrative des candidatures et des réinscriptions : réception, contrôle exhaustif des pièces selon la campagne, demandes de complément datées, transmission du dossier complet au responsable admissions ou au directeur selon la règle de l’école.

## Parcours et présentation

Liste des dossiers par campagne et état, fiche dossier avec checklist de pièces, historique des compléments et transmissions.

Recherche et ordre • Date de dépôt croissante, équité de traitement tracée.

Informations à afficher • Dossier, candidat (habilité), pièces présentes/manquantes, compléments, transmissions.

Téléphone • Cartes dossier avec checklist réduite.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui | Campagne ouverte de l’école | Campagne close : dépôt refusé avec la règle |
| Pièces | Par campagne | Présente, manquante, illisible nommée | Illisible = manquante motivée |
| Complément demandé | Si incomplet | Pièces nommées et échéance | Demande vague refusée en conception |
| Transmission | Si complet | Décideur désigné de la règle | Décideur injoignable : attente tracée nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer le dépôt | Référence unique et accusé à la famille | Doublon familial rapproché |
| Marquer une pièce | Présente/manquante/illisible datés | Aucune pièce inventée |
| Demander un complément | Message à la famille avec échéance | Le dossier reste en préparation |
| Transmettre | Envoie le dossier complet au décideur | Incomplet : refus |
| Suivre la décision | Lit la décision rendue par référence | Aucune décision modifiée ici |

## Règle de décision

Le secrétaire contrôle et transmet ; il ne décide jamais. La décision finale d’admission revient au valideur désigné (R15/R10 selon la règle), sur la version complète transmise.

Habilitation • Instruire et transmettre ; traiter les réinscriptions préparées.

Destinataires • Famille pour accusés et compléments ; décideur pour les dossiers complets ; finance après décision et inscription via les circuits.

## Permissions, cumul et délégations

En cumul avec R15, préparation et décision restent deux étapes tracées distinctement.

## Validation directe et par email

Transmission directe tracée ; la décision suit le canal configuré de l’école.

## Variantes selon la taille

Petite école : le secrétaire prépare, l’Owner/directeur décide. Grande école : campagnes par niveau, files par service.

## Exemple de travail

Dossier n° 2027-0142 : justificatif de domicile manquant demandé le 12/01 avec échéance au 19/01 ; pièce reçue le 17/01, dossier transmis complet le 18/01 avec sa référence inchangée.

## Erreurs, notifications, historique et mobile

Pièce illisible traitée comme manquante motivée. Notifications à la famille à chaque étape. Historique complet du dossier. Mobile : checklist en cartes.

## Contrôles de recette

1. Transmettre avec une pièce manquante : refus nommé.
2. Complément demandé deux fois : même référence, historique enchaîné.
3. Décision lue par référence sans modification possible.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-01 · Accueil administratif
- SEC-03 · Correspondance et attestations

---

# Correspondance et attestations

<!--ID:SEC-03-->
<!--NAV:Pages secrétariat-->

`/school/communication` · Documents et attestations

Le demandeur est-il la bonne personne, le document est-il le bon, et la signature prévue est-elle apposée ?

## Définition et objectif

Courriers, messages et attestations du secrétariat : vérification du demandeur et de son lien avec l’élève, génération depuis la fiche, signature selon la règle, remise au destinataire nommé avec référence conservée.

## Parcours et présentation

Messagerie interne et externe autorisée, registre des attestations générées/signées/remises, rendez-vous liés.

Recherche et ordre • Date décroissante, état de signature.

Informations à afficher • Document, demandeur vérifié, élève, année, version, signataire, remise.

Téléphone • Cartes par correspondance.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Demandeur et lien | Oui | Lien familial ou qualité vérifiée | Lien non vérifié : génération refusée |
| Année concernée | Oui | Année de l’attestation | Année incohérente signalée |
| Modèle | Oui | Modèles actifs de l’école | Modèle indisponible refusé |
| Signature | Selon le type | Personne désignée par la règle | Signature par un tiers non habilité refusée |
| Destinataire de remise | Oui | Personne nommée | Remise à un tiers non prévu refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer l’attestation | Document depuis la fiche élève | Aucune donnée libre inventée |
| Demander la signature | Transmet au signataire désigné | Version figée pour signature |
| Remettre | Enregistre la remise au nommé avec référence | Accusé conservé |
| Envoyer un message | Aux destinataires vérifiés comptés | Aucune donnée individuelle en liste collective |

## Règle de décision

Une pièce manquante au dossier de l’élève renvoie la demande à compléter avant génération. La version signée est la seule remise ; toute correction donne une nouvelle version référencée.

Habilitation • Générer et préparer ; signer selon la désignation du type de document.

Destinataires • Demandeur vérifié ; signataire désigné.

## Permissions, cumul et délégations

Le secrétaire prépare ; la signature déléguée est bornée par type de document.

## Validation directe et par email

Signature selon la configuration du type de document ; remise directe tracée.

## Variantes selon la taille

Petite école : attestations signées par l’Owner/directeur. Grande école : modèles par type, signataires par fonction.

## Exemple de travail

Attestation de scolarité 2026-2027 d’un élève de 6e : demandeuse vérifiée (responsable légal), document généré, signé par la direction le 13/01/2027, remis le jour même avec référence ATT-2027-0091.

## Erreurs, notifications, historique et mobile

Lien non vérifié : génération impossible avec le motif exact. Historique des versions et remises. Mobile : cartes, aperçu en plein écran.

## Contrôles de recette

1. Demander une attestation sans lien vérifié : refus.
2. Signer une version modifiée après génération : nouvelle version exigée.
3. Remise à un tiers non prévu : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-04 · Tâches et rendez-vous

---

# Tâches et rendez-vous

<!--ID:SEC-04-->
<!--NAV:Pages secrétariat-->

`/school/tasks` · Tâches de communication

Quelles tâches administratives sont dues, quels rendez-vous organiser, et qui a réceptionné ?

## Définition et objectif

Tâches du secrétariat et rendez-vous avec familles, enseignants et services : attribution datée, pièces jointes autorisées, comptes rendus transmis au demandeur et réception.

## Parcours et présentation

Listes par état et échéance, agenda des rendez-vous de coordination, messages liés.

Recherche et ordre • Échéance croissante.

Informations à afficher • Tâche ou rendez-vous, responsable, échéance, pièces, état, compte rendu.

Téléphone • Cartes par tâche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / objet | Oui | Court et explicite | Vide refusé |
| Responsable | Oui | Personne identifiée ou soi-même | Texte libre refusé |
| Échéance / horaires | Oui | Futurs pour une création | Passés refusés hors rattrapage |
| Participant de rendez-vous | Oui si rendez-vous | Personnes nommées | Participant introuvable refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une tâche | Attribue sans droit nouveau | Responsable identifié exigé |
| Planifier un rendez-vous | Invite les nommés avec l’objet | Conflit d’horaire du responsable signalé |
| Signaler / transmettre | Fait passer le compte rendu au demandeur | Réception par le demandeur |
| Archiver | Classe tâche et correspondance | Historique conservé |

## Règle de décision

Une tâche ne modifie aucun droit ; si le responsable ne peut pas l’exécuter, il signale le blocage au demandeur qui réaffecte.

Habilitation • Créer et suivre dans son périmètre administratif.

Destinataires • Responsables et participants nommés ; demandeur à la réception.

## Permissions, cumul et délégations

Le secrétariat coordonne ; les décisions restent aux rôles compétents.

## Validation directe et par email

NON APPLICABLE — coordination tracée, pas de visa.

## Variantes selon la taille

Petite école : tâches de l’Owner-secrétaire. Grande école : files par service et agendas partagés.

## Exemple de travail

Rendez-vous famille-direction le 22/01/2027 à 10 h organisé, convocation envoyée aux nommés, compte rendu transmis à la direction et archivé.

## Erreurs, notifications, historique et mobile

Conflit d’horaire nommé avant invitation. Notifications aux participants. Historique complet. Mobile : cartes par tâche.

## Contrôles de recette

1. Tâche sans responsable : création refusée.
2. Rendez-vous en conflit pour le responsable : alerte avant envoi.
3. Compte rendu non réceptionné : tâche ouverte visible en tête.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-01 · Accueil administratif

---

# Annexe — Écrans du secrétariat et points de vue R14

<!--ID:SEC-ANNEXE-->
<!--NAV:Pages secrétariat-->

| Code | Écran | Point de vue Secrétaire |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SEC-01 ; files administratives |
| BP-SCH-010 | Admissions | Page SEC-02 ; instruction et transmission |
| BP-SCH-011 | Réinscriptions | Préparation des dossiers de réinscription |
| BP-SCH-015 | Messagerie interne | Correspondances courantes autorisées |
| BP-SCH-017 | Tâches de communication | Page SEC-04 |
| BP-SCH-019 | Documents et attestations | Page SEC-03 |
| BP-SCH-057 | Élèves | Registre de suivi administratif seulement |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
