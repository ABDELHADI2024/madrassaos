# Service du jour

<!--ID:CAN-01-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Combien de repas réservés et de régimes déclarés pour ce service — et le décompte est-il transmis ?

## Définition et objectif

Pilotage du service : réservations attendues, régimes déclarés à préparer, pointages en cours, décompte du jour à transmettre à la finance.

## Parcours et présentation

Cartes repas réservés/servis, file des régimes du jour, état du décompte.

Recherche et ordre • Horaire de service croissant.

Informations à afficher • Repas du jour, réservations, consommations, régimes, facturation en attente.

Téléphone • Cartes par service, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Date de service | Oui | Jour concerné | Passé : consultation seulement |
| Régime déclaré | Lecture | Déclaré par la famille ou PAI transmis | Jamais inventé par le service |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le service | Réservations et pointages du jour | Régimes du besoin du service |
| Transmettre le décompte | Envoie les repas servis à la finance | Après rapprochement du jour |
| Signaler un stock faible | Alerte datée | Service suivant nommé |

## Règle de décision

Le décompte transmis égale les pointages confirmés du jour ; aucun repas réservé non consommé n’est facturé par ce canal.

Habilitation • Piloter le service cantine de l’école.

Destinataires • Cuisine et finance sur le décompte ; familles sur leurs menus.

## Permissions, cumul et délégations

Restrictions affichées au seul besoin du service.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien.

## Variantes selon la taille

Petite école : service unique. Grande école : services échelonnés par cycle.

## Exemple de travail

12/01/2027 : 210 réservations, 208 pointages, 1 annulation le matin, 1 absence non annoncée — décompte de 208 transmis le soir.

## Erreurs, notifications, historique et mobile

Stock faible signalé avant le service suivant. Historique des décomptes. Mobile : pointage tactile.

## Contrôles de recette

1. Décompte égal aux pointages confirmés, jamais aux réservations seules.
2. Régime déclaré visible au service, contenu médical absent.
3. Annulation du matin exclue du décompte avec motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-02 · Menus, réservations et pointage

---

