# Catalogue, prêts et inventaire

<!--ID:BIB-02-->
<!--NAV:Pages bibliothèque-->

`/school/logistics/library`

Chaque exemplaire est-il au catalogue avec son code unique, et l’inventaire confirme-t-il les états ?

## Définition et objectif

Catalogue et exemplaires (codes uniques), prêts/retours complets, réservations ordonnées, pertes et dommages consignés, inventaire périodique rapprochant rayonnage et système.

## Parcours et présentation

Catalogue par titre avec exemplaires et états, registre des prêts, file des réservations, écarts d’inventaire.

Recherche et ordre • Titre, code ; date pour les prêts.

Informations à afficher • Titre, exemplaire, code, état, lecteur (besoin du service), échéance, réservation.

Téléphone • Cartes par titre et exemplaire.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / auteur | Oui | Notice du catalogue | Notice incomplète signalée |
| Code exemplaire | Oui | Unique dans l’école | Doublon de code refusé |
| État | Calculé | Disponible, prêté, réservé, perdu, endommagé | Transition illégale refusée |
| Réservation | Si demandée | Lecteur, date, rang | Rang recalculé affiché |
| Écart d’inventaire | Si constaté | Code, état système, constat | Écart sans constat refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ajouter un exemplaire | Code unique et état disponible | Doublon bloqué |
| Enregistrer un prêt | Lecteur et échéance horodatés | Disponible seulement |
| Enregistrer un retour | Clôt le prêt, avertit le réservataire | Prêt ouvert exigé |
| Consigner une perte | État perdu daté, frais éventuels transmis | Jamais de suppression du prêt |
| Lancer l’inventaire | Rapproche rayonnage et système | Écarts nommés avant validation |

## Règle de décision

Le code-barres fait foi pour l’exemplaire : deux exemplaires du même titre portent deux codes et deux états indépendants.

Habilitation • Tenir catalogue, prêts et inventaire du CDI.

Destinataires • Lecteurs pour prêts, retours et réservations disponibles ; finance sur les seuls frais de perte configurés.

## Permissions, cumul et délégations

Aucune décision hors bibliothèque ; les sanctions de retard relèvent des règles de l’école hors produit fonctionnel ici.

## Validation directe et par email

NON APPLICABLE — opérations directes horodatées.

## Variantes selon la taille

Petite école : catalogue court, inventaire annuel. Grande école : inventaires tournants par site.

## Exemple de travail

Inventaire de juin : 1 240 exemplaires attendus, 1 237 retrouvés, 2 perdus consignés, 1 endommagé retiré du prêt — écarts validés avec motifs avant clôture.

## Erreurs, notifications, historique et mobile

Code en double bloqué à la création. Historique complet des prêts et pertes. Mobile : scan par code.

## Contrôles de recette

1. Créer deux exemplaires avec le même code : refus du second.
2. Perte consignée : prêt clos sans suppression, frais transmis si configurés.
3. Inventaire : aucun écart validé sans constat ligne par ligne.
4. Rejouer les cinq essais communs.

## Continuer vers

- BIB-01 · CDI du jour

---

