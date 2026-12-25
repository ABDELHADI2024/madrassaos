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

