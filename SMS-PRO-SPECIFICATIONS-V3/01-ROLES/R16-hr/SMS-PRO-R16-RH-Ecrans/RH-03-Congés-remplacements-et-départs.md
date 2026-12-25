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

