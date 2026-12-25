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

