# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles communes lire, et quelles dérogations bornées préparer ou accorder dans mes bornes déléguées ?

## Définition et objectif

Lecture des politiques communes en vigueur et de leurs versions, préparation et gestion des dérogations locales dans les bornes fixées par le propriétaire du groupe. R03 ne publie ni ne révoque une politique commune.

## Parcours et présentation

Liste des politiques (version, portée, effet), demandes de dérogation par école, historique des accords et refus.

Recherche et ordre • Effet, domaine / demandes en attente en tête.

Informations à afficher • Politique, version, portée, exceptions, dates.

Téléphone • Cartes politique et demandes repliées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique lue | Oui | Version en vigueur à la date choisie | Version future : marquée « à venir », jamais applicable |
| École demandeuse | Oui (dérogation) | École de la portée | Hors portée : refus |
| Dates de dérogation | Oui | Incluses, fin après début, dans la borne déléguée | Hors borne : transmission à R02 obligatoire |
| Motif | Oui | 10 à 1 000 caractères | Motif manquant refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte, version, portée et historique | Lecture seule pour R03 |
| Préparer une dérogation | Crée la demande datée pour une école | Droit de préparation du rôle |
| Accorder (borne déléguée) | Accorde si école, domaine et durée restent dans la délégation de R02 | Hors borne : bouton absent, dossier transmis à R02 |
| Refuser | Refuse avec motif | Notification à l’école demandeuse |
| Retirer une dérogation | Termine une dérogation accordée dans sa borne | Motif obligatoire ; effet à la date choisie |

## Règle de décision

La règle en vigueur gouverne hors dérogation, la dérogation seulement pour l’école et les dates nommées. Une demande hors borne n’est jamais accordée par contournement : elle part à R02 avec la préparation complète.

Habilitation • Lire les politiques ; gérer les dérogations dans la borne déléguée (`group.policies.override` borné) ; publier une politique : INTERDIT.

Destinataires • École concernée à chaque décision ; R02 en copie des accords de borne et des transmissions.

## Permissions, cumul et délégations

La borne déléguée (domaines, durée maximale, écoles) est affichée avant chaque accord. Le cumul local ne change pas la borne de groupe.

## Validation directe et par email

Accord dans la borne : action directe confirmée dans la page. Transmission hors borne : visa de R02 selon le canal configuré du groupe.

## Variantes selon la taille

École unique : dérogations de cette école. Grand groupe : bornes par domaine et file unique des demandes hors borne pour R02.

## Exemple de travail

Politique bulletins avant conseil, effet 01/10/2026. Borne déléguée à R03 : 15 jours maximum. DEMO1 demande 15 jours : accordée. DEMO2 demande 30 jours : préparée et transmise à Karim, accordée par lui seul.

## Erreurs, notifications, historique et mobile

Demande hors portée : refus au champ. École retirée : dérogations futures caduques. Notifications à l’école et à R02. Historique complet. Mobile : cartes et formulaires courts.

## Contrôles de recette

1. Demande de 30 jours avec borne de 15 : transmission obligatoire, aucun accord local possible.
2. Dérogation expirée : règle commune réappliquée sans action manuelle.
3. Tentative de publier une politique : refus, version inchangée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-009 · Rattachements écoles

---

