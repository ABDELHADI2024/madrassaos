# Menus, réservations et pointage

<!--ID:CAN-02-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Le repas réservé correspond-il au menu et au régime déclarés, et le passage est-il pointé une seule fois ?

## Définition et objectif

Exploitation complète : menus publiés avec régimes proposés, réservations et annulations datées, capacités par service, pointage des consommations, décompte transmis à la finance.

## Parcours et présentation

Menus par semaine, réservations par date et régime, pointage par élève au service, décomptes par jour.

Recherche et ordre • Date croissante, service.

Informations à afficher • Menu, régimes, réservations, capacités, pointages, décompte.

Téléphone • Pointage par liste d’élèves, menu en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Menu du jour | Oui | Plats et régimes proposés | Date incohérente refusée |
| Réservation | Oui par repas | Élève inscrit, date, régime déclaré | Élève non inscrit refusé |
| Annulation | Si applicable | Motif et date avant le service | Après service : consommation à justifier |
| Pointage | Au passage | Horodaté, un par élève et par service | Second pointage bloqué |
| Capacité | Configurée | Places par service | Dépassement en attente nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Publier un menu | Visible des familles concernées | Régimes affichés sans contenu médical |
| Confirmer une réservation | Réserve la place du service | Capacité revérifiée |
| Annuler | Libère la place avec motif | Avant le service sinon justification |
| Pointer un passage | Enregistre la consommation horodatée | Doublon bloqué |
| Transmettre le décompte | Repas servis à la finance | Journée rapprochée exigée |

## Règle de décision

Vérifier la réservation, la date et les consignes alimentaires utiles ; pointer le passage et transmettre le nombre de repas servis. Le parent retrouve le service consommé et la finance reçoit le décompte. Un second pointage ne crée ni repas ni frais supplémentaires.

Habilitation • Gérer menus, réservations et pointages ; facturer : la finance sur le décompte.

Destinataires • Familles pour menus et réservations ; finance sur les décomptes.

## Permissions, cumul et délégations

Les restrictions sont affichées au besoin du service seulement.

## Validation directe et par email

Pointage direct tracé ; publication de menu après récapitulatif des régimes proposés.

## Variantes selon la taille

Petite école : menu simple, réservations par la secrétaire. Grande école : services échelonnés et régimes multiples.

## Exemple de travail

Élève avec régime sans gluten déclaré : réservation confirmée, pointage unique à 12 h 05, décompte du soir incluant ce repas une seule fois.

## Erreurs, notifications, historique et mobile

Double pointage bloqué avec le premier horodatage affiché. Annulation tardive motivée. Historique des décomptes. Mobile : pointage tactile rapide.

## Contrôles de recette

1. Pointer deux fois le même passage : un seul repas compté.
2. Réservation au-delà de la capacité : attente nommée, jamais de dépassement silencieux.
3. Décompte transmis égal aux pointages confirmés.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-01 · Service du jour

---

