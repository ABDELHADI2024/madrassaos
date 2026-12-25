# Personnel

<!--ID:OW-07-->
<!--NAV:Pages du propriétaire-->

`/school/hr/employees`

Qui est employé, sous quel contrat, jusqu’à quand — et que faut-il réaffecter avant un départ ?

## Définition et objectif

Dossiers du personnel : identité et pièces RH, contrats et avenants, qualifications, affectations, absences liées, départs préparés. Les éléments de paie suivent leur habilitation distincte.

## Parcours et présentation

Registre du personnel par service, échéances de contrats et de pièces, préparation des départs avec liste de réaffectation.

Recherche et ordre • Échéance croissante, service.

Informations à afficher • Personne, fonction, contrat, début/fin, pièces, état.

Téléphone • Cartes par personne (données non sensibles en liste).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Dossier existant ou converti du recrutement | Doublon proposé en rapprochement, jamais fusionné en silence |
| Contrat | Oui pour un salarié actif | Type, dates, avenants versionnés | Dates incohérentes refusées |
| Pièces RH | Selon le contrat | Documents datés | Pièce expirée signalée à l’échéance |
| Fin de contrat / départ | Si départ | Date, motif, réaffectations | Départ sans réaffectation des responsabilités bloqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau dossier | Crée le dossier salarié | Aucun accès automatique |
| Ajouter un avenant | Nouvelle version datée | L’ancienne version reste consultable |
| Préparer un départ | Liste responsabilités, tâches et accès à fermer | Validation de la chaîne de départ exigée |
| Fermer les accès | Termine les affectations visées | Comptes personnels conservés hors école |

## Règle de décision

Le départ suit la chaîne complète : fin de contrat → réaffectation des responsabilités → fermeture des accès de l’école → conservation de l’historique. Un avenant ne réécrit jamais le contrat passé.

Habilitation • Dossiers RH par R16 ou Owner exerçant la fonction ; paie : habilitation distincte.

Destinataires • Personne concernée sur son dossier ; direction sur les échéances.

## Permissions, cumul et délégations

La fonction RH peut être exercée par l’Owner seul dans la petite école ; les pièces sensibles restent bornées par habilitation.

## Validation directe et par email

Embauche et départ : visa selon la configuration ; suivi courant : directe.

## Variantes selon la taille

Petite école : dossiers tenus par l’Owner. Grande école : RH dédiée avec échéanciers par service.

## Exemple de travail

Départ d’une enseignante le 31/08/2027 : ses classes, sa délégation et son accès école sont listés, réaffectés, puis fermés à la date ; son historique de décisions subsiste au journal.

## Erreurs, notifications, historique et mobile

Pièce expirée et contrat arrivant à échéance en alertes datées. Notifications à la personne et à la direction. Mobile : cartes sans données sensibles en clair sur la liste.

## Contrôles de recette

1. Départ sans réaffectation : blocage nommé.
2. Avenant : ancienne version retrouvée à l’identique.
3. Fermeture d’accès : poste et compte personnels inchangés hors école.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-08 · Comptes utilisateurs
- OW-06 · Recrutement

---

