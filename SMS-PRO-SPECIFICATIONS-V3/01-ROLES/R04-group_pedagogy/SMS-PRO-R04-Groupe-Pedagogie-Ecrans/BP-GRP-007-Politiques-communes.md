# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles politiques pédagogiques lire, quelles dérogations préparer, et que transmettre à R02 ?

## Définition et objectif

Lecture des politiques communes et gestion des dérogations pédagogiques par école dans les bornes déléguées. R04 prépare les projets de politiques pédagogiques ; R02 les publie.

## Parcours et présentation

Liste des politiques et versions, demandes de dérogation pédagogique, projets transmis à R02.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Politique, version, portée, dates, état des demandes.

Téléphone • Cartes politique/demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Projet de politique | Pour préparation | Titre, règle, portée, effet proposé | Publication directe impossible pour R04 |
| École | Oui (dérogation) | École de la portée pédagogie | Hors portée refusé |
| Dates | Oui | Incluses, dans la borne déléguée | Hors borne : transmission à R02 |
| Motif | Oui | 10 à 1 000 caractères | Motif manquant refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions en lecture | Publication réservée à R02 |
| Préparer une dérogation | Demande datée complète | Droit de préparation |
| Accorder (borne) | Accord dans la délégation R02 | Hors borne : transmission |
| Transmettre un projet | Envoie le projet de politique à R02 | Aucun effet tant que R02 n’a pas publié |
| Refuser | Refus motivé dans la borne | Notification à l’école |

## Règle de décision

La politique en vigueur gouverne hors dérogation datée. Un projet transmis ne s’applique jamais avant sa publication par R02 à sa date d’effet.

Habilitation • Lire, préparer, accorder dans la borne ; publier : INTERDIT.

Destinataires • École concernée ; R02 sur les transmissions et accords de borne.

## Permissions, cumul et délégations

Bornes affichées avant chaque accord. Le cumul avec R11 local ne donne aucun droit de publication de groupe.

## Validation directe et par email

Accord de borne : directe confirmée. Hors borne et projets de politique : visa de R02 selon le canal configuré.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : file unique des transmissions pour R02.

## Exemple de travail

Dérogation pédagogique DEMO1 du 01/10 au 15/10/2026 accordée dans une borne de 30 jours ; demande de 45 jours transmise à Karim.

## Erreurs, notifications, historique et mobile

Hors portée : refus au champ. Échéance atteinte : règle commune automatique. Notifications aux écoles et à R02. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Projet transmis : aucune application avant publication R02.
2. Borne dépassée : transmission obligatoire.
3. Expiration de dérogation : retour automatique à la règle.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
- BP-GRP-001 · Tableau de bord groupe

---

