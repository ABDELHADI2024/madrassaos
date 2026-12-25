# Responsable RH

R16 · hr · Espace établissement · Version 3 pour examen

Le responsable RH fait entrer et sortir les collaborateurs dans les règles : recrutement et entretiens, dossiers salariés et contrats avec avenants, qualifications et habilitations suivies, présences et congés instruits, remplacements préparés, variables de paie transmises à la jointure finance, évaluations et formation consignées, départs conduits jusqu’à la fermeture des accès de l’école. Un contrat saisi seul ne donne jamais accès aux classes.

## Identité du rôle

| Élément | Définition pour R16 |
|---|---|
| Numéro et identifiant | R16 · `hr` |
| Espace | Établissement (`/school/hr`) |
| Objectif principal | Des dossiers exacts, des contrats à jour, des absences décidées dans les règles et des départs sans accès orphelin |
| Supérieur éventuel | Directeur (R10) ; nomination par l’Owner |
| Collaborateurs | Directeur pédagogique (disponibilités), finance pour la paie (R12), administrateur scolaire (comptes), personnes concernées |
| Relations externes | Candidats en recrutement ; aucun accès aux notes d’élèves |

## Responsabilités

- **Principales** : conduire le recrutement (besoins, candidatures, entretiens, offres préparées) ; créer et tenir les dossiers salariés, contrats et avenants versionnés, pièces RH et qualifications avec échéances ; instruire congés et absences (soldes vérifiés, recevabilité) et transmettre au décideur désigné ; préparer les remplacements ; transmettre les variables de paie à la jointure finance ; suivre évaluations et formations ; conduire les départs jusqu’à la fermeture des accès école.
- **Secondaires** : suivi des habilitations arrivant à échéance, statistiques d’effectifs pour la direction et le groupe (agrégats).
- **Cumulable** avec un rôle de service : les dossiers des personnes qu’il supervise directement restent soumis aux visas prévus.
- **Interdits** : donner accès aux classes par le seul contrat, payer seul une paie sensible hors jointure, accéder aux finances complètes hors paie, gérer les notes des élèves, clore un départ sans réaffecter les responsabilités.

## Cycle de vie du rôle

Nomination par l’Owner/directeur ; activation ; suspension/révocation avec transmission des dossiers ouverts ; champs obligatoires (dates de contrat, motifs, pièces) exigés à chaque acte.

## Première connexion

Arrivée sur `/school/hr` : effectif, congés en cours, recrutements ouverts, contrats et habilitations arrivant à échéance, absences prolongées.

## Navigation complète

Tableau de bord RH, Dossiers du personnel, Contrats (dans les dossiers), Carrière et évolutions, Congés et absences RH, Paie du personnel (variables et jointure), Qualifications et diplômes, Recrutement.

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le secrétaire tient la RH courante ; mêmes contrôles de contrat et de départ.
- **École moyenne** : RH dédiée, paie en jointure avec R12.
- **Grande école** : RH par site, recrutements par service, habilitations suivies centralement.

## Le cas filé DEMO1

Intégration d’une enseignante de mathématiques recrutée pour le 01/09/2027 : R16 vérifie la candidature retenue, le poste et les dates, crée le dossier salarié et le contrat, transmet la demande de compte et d’affectation à l’administrateur scolaire ; la direction pédagogique reçoit sa disponibilité seulement après l’affectation aux classes, jamais par le seul contrat. En juin 2028, son congé annuel est instruit avec solde vérifié et transmis au décideur ; un remplacement est préparé avec expertise de la matière.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Recrutement et candidatures | AUTORISÉ | AUTORISÉ | AUTORISÉ | Offre : SUR VALIDATION | INTERDIT | CONDITIONNEL |
| Dossiers salariés et contrats | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avenants versionnés) | Embauche : SUR VALIDATION | INTERDIT (archivage au départ) | CONDITIONNEL (registres habilités) |
| Qualifications et habilitations | AUTORISÉ | AUTORISÉ | CONDITIONNEL (échéances) | INTERDIT | INTERDIT | CONDITIONNEL |
| Congés et absences RH | AUTORISÉ | Demandes instruites : préparer | CONDITIONNEL | Décider : CONDITIONNEL (décideur désigné) | INTERDIT | CONDITIONNEL |
| Remplacements | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Activer : SUR VALIDATION | INTERDIT | NON APPLICABLE |
| Variables de paie | AUTORISÉ | Saisir/transmettre : AUTORISÉ | CONDITIONNEL (avant cutoff) | Payer : jointure finance (R12) | INTERDIT après cutoff | CONDITIONNEL (habilitation paie) |
| Évaluations et formation | AUTORISÉ | Consigner : AUTORISÉ | CONDITIONNEL | INTERDIT (appréciations des managers) | INTERDIT | CONDITIONNEL |
| Départs et fermeture d’accès | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Valider la chaîne : SUR VALIDATION | Fermer les accès école : après validation | NON APPLICABLE |
| Finances complètes et notes élèves | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Embauche, congé long, activation d’un remplacement structurant, clôture de départ : canaux configurés par l’école (directe ou email), une seule décision par version. La jointure paie suit la validation conjointe décrite en page Paie.

## Décision, exécution et notification

Contrat signé ≠ accès aux classes : compte, affectation et nomination sont des étapes distinctes exécutées par leurs rôles. Chaque acte RH laisse une référence datée au dossier.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R16

- Paie : variables saisies par R16, contrôlées et payées par R12 (jointure du dossier R12) ; la validation conjointe est requise au-delà des seuils configurés par l’école.
- Aucune règle de droit du travail n’est figée dans le produit : types de congés, durées et seuils sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R16, §09 ; V2 fiche « Responsable RH » et parcours « Intégrer une enseignante ». Suivi V3 : R16 produit pour examen après R15.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé intégration |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Agrégats RH vers R06 seulement |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages RH ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau RH |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’embauche et de départ |
| 19 Calculs | Soldes de congés et échéances |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Dossiers et avenants versionnés |
| 28 Exports | Registres habilités seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau RH

<!--ID:RH-00-->
<!--NAV:Pages RH-->

`/school/hr`

Quels contrats arrivent à échéance, quels congés sont en cours et quels recrutements ouverts suivre ?

## Définition et objectif

Synthèse RH : effectif actif, congés en cours, recrutements ouverts, échéances de contrats et d’habilitations, absences prolongées.

## Parcours et présentation

Cartes datées par échéance, files congés/recrutements/départs préparés.

Recherche et ordre • Échéance croissante.

Informations à afficher • Effectif, congés, recrutements, échéances, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de référence | Oui | Date du jour par défaut | Future refusée hors préparation |
| Service | Non | Services de l’école | Inconnu signalé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une échéance | Dossier concerné | Habilitation RH |
| Traiter une demande de congé | Instruction du dossier | Solde revérifié au clic |
| Exporter | Registres habilités datés | Droit d’export RH |

## Règle de décision

Les compteurs sont ceux des dossiers actifs à la date de référence ; un dossier en départ préparé reste visible jusqu’à sa clôture.

Habilitation • Lire les dossiers RH de l’école.

Destinataires • Interne ; personnes concernées sur leurs actes.

## Permissions, cumul et délégations

Aucun accès aux notes d’élèves ni aux finances hors paie jointe.

## Validation directe et par email

NON APPLICABLE — synthèse en lecture.

## Variantes selon la taille

Petite école : synthèse de l’Owner-RH. Grande école : synthèses par site.

## Exemple de travail

Au 15/01/2027 : 42 collaborateurs actifs, 3 congés en cours, 2 recrutements ouverts, 1 contrat et 2 habilitations échéant sous 30 jours.

## Erreurs, notifications, historique et mobile

Échéances nommées avec la personne (habilitée). Notifications aux responsables concernés. Mobile : cartes.

## Contrôles de recette

1. Compteur égal au registre à date égale.
2. Échéance passée visible jusqu’à traitement.
3. Export sans accès aux autres domaines.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-02 · Dossiers, contrats et qualifications

---

# Recrutement et intégration

<!--ID:RH-01-->
<!--NAV:Pages RH-->

`/school/hr/recruitment`

La candidature retenue correspond-elle au poste et aux dates — et l’accès, lui, suit-il son propre circuit ?

## Définition et objectif

Conduite des recrutements : besoins déclarés par les services, candidatures et entretiens, offres préparées, puis intégration en trois actes distincts — dossier salarié, compte et affectation transmis, disponibilité reçue par la direction pédagogique.

## Parcours et présentation

Besoins ouverts, pipeline par étape, intégration en checklist (dossier → compte demandé → affectation → classes reçues par R11).

Recherche et ordre • Besoin urgent, échéance.

Informations à afficher • Besoin, poste, candidatures, entretiens, offre, intégration.

Téléphone • Cartes par besoin.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Besoin | Oui | Poste, service, dates | Poste inexistant : poste vacant proposé |
| Candidat | Oui | Personne identifiée | Nom libre seul refusé pour un dossier |
| Entretien | Si programmé | Date et participants | Date passée refusée |
| Contrat proposé | À l’offre | Type, dates, service | Dates incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Déclarer un besoin | Ouvre le recrutement | Service demandeur nommé |
| Programmer un entretien | Invite les participants | Aucun accès créé |
| Préparer l’offre | Conditions figées pour visa | Embauche seulement après accord |
| Créer le dossier salarié | Acte RH distinct du compte | Aucun accès aux classes |
| Transmettre compte/affectation | Demande à l’administrateur scolaire | Disponibilité ensuite seulement |

## Règle de décision

Un contrat saisi seul ne doit pas donner accès aux classes : le compte est demandé, l’affectation est décidée par l’autorité compétente, la direction pédagogique reçoit alors la disponibilité.

Habilitation • Recruter et préparer ; embaucher : visa selon la règle.

Destinataires • Candidats sur leurs étapes ; R11 sur la disponibilité après affectation ; R13 sur la demande de compte.

## Permissions, cumul et délégations

En petite école, l’Owner-RH mène tout le circuit avec les mêmes séparations d’actes.

## Validation directe et par email

Offre et embauche selon les canaux configurés ; suivi courant direct tracé.

## Variantes selon la taille

Petite école : intégrations rares menées par l’Owner. Grande école : recrutements par service avec entretiens multiples.

## Exemple de travail

Enseignante de mathématiques intégrée le 01/09/2027 : dossier et contrat créés le 20/08, compte transmis le 21/08, affectation aux classes de 6e et 5e validée le 25/08, disponibilité reçue par R11 le 26/08 — aucun accès avant le 25/08 au soir du traitement.

## Erreurs, notifications, historique et mobile

Candidature sans dossier complet : étape bloquée nommée. Notifications aux candidats et services. Historique du pipeline. Mobile : cartes par besoin.

## Contrôles de recette

1. Contrat créé seul : aucun accès aux classes vérifié.
2. Offre sans visa requis : impossible à émettre comme définitive.
3. Disponibilité reçue par R11 seulement après affectation.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-02 · Dossiers, contrats et qualifications

---

# Dossiers, contrats et qualifications

<!--ID:RH-02-->
<!--NAV:Pages RH-->

`/school/hr/employees`

Qui est employé, sous quel contrat versionné, avec quelles qualifications et échéances ?

## Définition et objectif

Dossiers du personnel : identité et pièces RH, contrats et avenants datés jamais réécrits, historique professionnel, qualifications et habilitations avec échéances, affectations connues sans les décider (elles relèvent des nominations).

## Parcours et présentation

Registre par service avec échéances en tête, fiche personne complète pour les habilités, historique des versions.

Recherche et ordre • Échéance croissante, service.

Informations à afficher • Personne, contrat, dates, pièces, qualifications, échéances, avenant en vigueur.

Téléphone • Cartes par personne (données sensibles masquées en liste).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Dossier existant ou converti du recrutement | Doublon proposé en rapprochement |
| Contrat | Oui si actif | Type, début, fin ou indéterminé daté | Dates incohérentes refusées |
| Avenant | Si modification | Nouvelle version datée et motivée | Réécriture de l’ancienne refusée |
| Qualification | Si déclarée | Intitulé, autorité, échéance | Expiree signalée, jamais purgée en silence |
| Pièces RH | Selon le contrat | Présente, manquante, expirée nommée | Manquante = dossier incomplet nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau dossier | Crée le dossier salarié | Aucun accès automatique |
| Ajouter un avenant | Version datée liée | Ancienne version consultable |
| Déclarer une qualification | Avec échéance si applicable | Expiration = alerte datée |
| Préparer un départ | Ouvre la chaîne de sortie | Voir page Congés et départs |

## Règle de décision

Modifier un contrat crée un avenant ; l’historique professionnel conserve les affectations passées sans les réécrire.

Habilitation • Dossiers RH par R16 (ou Owner exerçant) ; pièces sensibles selon habilitation.

Destinataires • Personne concernée sur son dossier ; direction sur les échéances.

## Permissions, cumul et délégations

Les qualifications exigées par un poste sont vérifiées avant l’affectation correspondante, sans que R16 affecte lui-même aux classes.

## Validation directe et par email

Embauche et avenant structurant selon les canaux configurés ; suivi courant direct.

## Variantes selon la taille

Petite école : dossiers de l’Owner-RH. Grande école : échéanciers par service.

## Exemple de travail

Contrat d’une enseignante : v1 du 01/09/2024, avenant du 01/09/2026 (passage à temps plein) ; les deux versions sont consultables, seule la v2 gouverne la paie courante.

## Erreurs, notifications, historique et mobile

Échéance de pièce ou de qualification en alerte datée. Notifications à la personne et au responsable. Historique complet. Mobile : cartes masquées en liste.

## Contrôles de recette

1. Modifier un contrat signé : avenant exigé, v1 intacte.
2. Qualification expirée : alerte et blocage de l’affectation concernée côté R11.
3. Doublon de dossier : rapprochement proposé, aucune fusion silencieuse.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-03 · Congés, remplacements et départs

---

# Congés, remplacements et départs

<!--ID:RH-03-->
<!--NAV:Pages RH-->

`/school/hr/leaves`

Le solde autorise-t-il ce congé, qui remplace, et que faut-il fermer avant un départ ?

## Définition et objectif

Instruction des congés et absences du personnel (soldes vérifiés, recevabilité, transmission au décideur), préparation des remplacements, et chaîne complète des départs jusqu’à la fermeture des accès de l’école.

## Parcours et présentation

Demandes par état avec soldes, remplacements préparés datés, checklist de départ (responsabilités, tâches, accès).

Recherche et ordre • Date de début croissante.

Informations à afficher • Personne, type, dates, solde, décision, remplaçant éventuel, checklist de départ.

Téléphone • Cartes par demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Type de congé | Oui | Types configurés par l’école | Type inconnu refusé |
| Dates | Oui | Début/fin inclus, chevauchement de solde vérifié | Solde insuffisant nommé avant décision |
| Justificatif | Si exigé par le type | Pièce datée | Manquant = demande irrecevable nommée |
| Remplacement | Si poste critique | Personne habilitée et dates | Sans remplaçant : escalade à la direction |
| Départ : date et motif | Oui | Checklist complète | Départ sans réaffectation bloqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire une demande | Solde et recevabilité datés | Aucune décision hors règle |
| Transmettre au décideur | Dossier complet au désigné | Décision selon son canal |
| Préparer un remplacement | Affectation bornée datée | Activation par l’autorité compétente |
| Valider la chaîne de départ | Réaffectations puis fermeture des accès école | Compte personnel conservé hors école |

## Règle de décision

Le congé est décompté selon les règles configurées de l’école (aucune règle légale figée dans le produit). Le départ suit : fin de contrat → réaffectation des responsabilités → fermeture des accès → conservation de l’historique.

Habilitation • Instruire et préparer : R16 ; décider : le désigné de la règle ; fermer : administrateur scolaire après validation.

Destinataires • Personne concernée, remplaçant, direction ; R13 sur les fermetures.

## Permissions, cumul et délégations

Les remplacements RH préparent les affectations limitées traitées en page Gouvernance de R13/Owner.

## Validation directe et par email

Décision de congé long ou de départ selon les canaux configurés ; instruction courante directe tracée.

## Variantes selon la taille

Petite école : congés instruits par l’Owner-RH, remplacements rares. Grande école : files par service, remplacements anticipés.

## Exemple de travail

Congé annuel de 18 jours avec solde de 21 jours : instruit, transmis, accordé ; remplacement de la classe préparé pour la période avec fin automatique. Départ d’une surveillante le 31/08 : son secteur et ses tâches sont réaffectés, ses accès école fermés à la date, son historique conservé.

## Erreurs, notifications, historique et mobile

Solde insuffisant nommé avant toute décision. Départ sans réaffectation bloqué. Notifications à la personne, au remplaçant et à la direction. Historique complet. Mobile : cartes par demande.

## Contrôles de recette

1. Demander au-delà du solde : refus nommé avec le solde exact.
2. Congé accordé : décompte appliqué une seule fois après annulation/reprise.
3. Départ : accès école fermés à la date, compte personnel intact ailleurs.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-04 · Paie en jointure et formation

---

# Paie en jointure et formation

<!--ID:RH-04-->
<!--NAV:Pages RH-->

`/school/hr/payroll` · Carrière, évaluations et formation

Quelles variables transmettre à la finance sans payer deux fois, et quelles formations suivre ?

## Définition et objectif

Préparation de la paie en jointure avec R12 : variables saisies par la RH (présences, heures, primes et retenues justifiées), cutoff daté, transmission contrôlée, bulletins émis par la finance ; évaluations professionnelles et formations consignées avec échéances d’habilitation.

## Parcours et présentation

Périodes de paie par statut (préparation, transmises, cutoff passé, payées par la finance), variables par personne habilitée, formations et évaluations par personne.

Recherche et ordre • Période décroissante.

Informations à afficher • Période, variables, justifications, statut de transmission ; formation, évaluation, échéance.

Téléphone • Cartes par période (montants nominatifs seulement aux habilités).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Variable | Oui | Type, montant ou durée, justification | Sans justificatif au-delà du seuil refusé |
| Période | Oui | Mois configuré de l’école | Cutoff passé : correction en période suivante |
| Formation | Si applicable | Intitulé, dates, échéance d’habilitation | Expirée = alerte datée |
| Évaluation consignée | Si applicable | Date, auteur manager, synthèse | Aucune appréciation inventée par la RH |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les variables | Prépare la transmission à R12 | Aucun paiement ici |
| Transmettre et figer | Cutoff de la période pour jointure | Après cutoff : régularisation suivante |
| Consigner une formation | Échéance d’habilitation suivie | Alerte avant expiration |
| Exporter la préparation | État des variables transmises | Habilitation paie conjointe |

## Règle de décision

La RH transmet des éléments justifiés ; la finance contrôle et paie une seule fois par période (référence bloquante, dossier R12). Une correction après cutoff suit la période de régularisation, jamais un second paiement déguisé.

Habilitation • Variables : R16 ; payer : R12 en jointure ; montants nominatifs : habilitation paie des deux côtés.

Destinataires • Finance sur les transmissions ; personnes sur leurs formations et échéances.

## Permissions, cumul et délégations

En petite école, l’Owner cumulant RH et finance garde les deux traces distinctes et le même blocage de double paiement.

## Validation directe et par email

Transmission directe tracée ; le paiement suit la validation conjointe du dossier R12.

## Variantes selon la taille

Petite école : préparation mensuelle simple. Grande école : cutoffs par site, contrôles d’écarts avant transmission.

## Exemple de travail

Variables de novembre transmises le 25/11/2026 (cutoff) : 3 heures supplémentaires justifiées pour une personne ; une correction du 27/11 part en régularisation de décembre, la paie de novembre reste payée une fois par la finance.

## Erreurs, notifications, historique et mobile

Cutoff dépassé nommé avec la période de régularisation. Notifications de transmission à la finance. Historique des variables et formations. Mobile : cartes par période.

## Contrôles de recette

1. Variable après cutoff : régularisation suivante exigée.
2. Seconde transmission de la même période : refus, période déjà figée nommée.
3. Formation expirée : alerte avant l’échéance d’habilitation.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-00 · Tableau RH

---

# Annexe — Écrans RH et points de vue R16

<!--ID:RH-ANNEXE-->
<!--NAV:Pages RH-->

| Code | Écran | Point de vue RH |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page RH-00 ; vues RH seulement |
| BP-SCH-041 | Tableau de bord RH | Page RH-00 |
| BP-SCH-042 | Carrière et évolutions | Historique professionnel des dossiers |
| BP-SCH-043 | Dossiers du personnel | Page RH-02 |
| BP-SCH-044 | Congés et absences RH | Page RH-03 |
| BP-SCH-045 | Paie du personnel | Page RH-04 ; jointure finance, habilitation conjointe |
| BP-SCH-046 | Qualifications et diplômes | Page RH-02 ; échéances |
| BP-SCH-047 | Recrutement | Page RH-01 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
