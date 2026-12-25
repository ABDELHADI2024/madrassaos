# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers attendent une réponse locale, quelles demandes attendent R02 et quelles annonces restent à publier ?

## Définition et objectif

Vue de coordination de R08 : dossiers transmis en attente, rattachements préparés en attente de décision, annonces courantes, correspondances à archiver.

## Parcours et présentation

Files par état (à transmettre, en attente de réponse, à archiver, à publier), indicateurs d’admissions agrégés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Établissements, admissions en cours, annonces récentes, rattachements en attente.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Oui pour enregistrer | Référence groupe unique | Doublon rapproché, jamais second dossier |
| Écoles concernées | Oui | Rattachements actifs | École inconnue refusée |
| Échéance de suivi | Oui | Date future ou aujourd’hui | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer une demande | Crée la référence et prépare la transmission | Écoles nommées obligatoires |
| Transmettre | Achemine au service local compétent avec la référence | Aucune décision attachée |
| Préparer un rattachement | Dossier complet pour R02 | Aucun effet tant que R02 n’a pas décidé |
| Publier une annonce | Formulaire de communication | Récapitulatif des destinataires |

## Règle de décision

Une demande sans école concernée nommée ou sans destinataire local identifiable reste en préparation, jamais transmise au hasard.

Habilitation • Enregistrer, transmettre, préparer, publier les annonces courantes ; décider : INTERDIT.

Destinataires • Services locaux à la transmission ; R02 aux dossiers préparés ; famille via l’école répondante.

## Permissions, cumul et délégations

Coordination seule ; le cumul local ne donne aucun accès supplémentaire au groupe.

## Validation directe et par email

NON APPLICABLE — les décisions préparées sont prises par leurs titulaires selon leurs canaux.

## Variantes selon la taille

École unique : coordination groupe-école. Grand groupe : file unique priorisée par échéance.

## Exemple de travail

DEMANDE-2027-0142 : deux écoles, deux transmissions, une pièce en doublon rapprochée, réponses suivies jusqu’à archivage.

## Erreurs, notifications, historique et mobile

Transmission en échec : dossier conservé avec motif et relance possible. Notifications aux services et à R02. Historique complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Demande sans école : enregistrement refusé.
2. Doublon : rapprochement sur la référence initiale visible.
3. Transmission échouée relancée sans second dossier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-003 · Communication groupe

---

