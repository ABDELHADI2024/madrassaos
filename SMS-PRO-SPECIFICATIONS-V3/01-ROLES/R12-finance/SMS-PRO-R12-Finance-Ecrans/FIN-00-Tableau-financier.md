# Tableau financier

<!--ID:FIN-00-->
<!--NAV:Pages finance-->

`/school/finance`

Quel est le recouvrement du mois, quels impayés relancer et la caisse est-elle équilibrée ?

## Définition et objectif

Synthèse du jour : facturé, encaissé, impayés échus, taux de recouvrement, solde de caisse, factures et relances en attente.

## Parcours et présentation

Cartes par devise, file des impayés échus, état de caisse du jour.

Recherche et ordre • Échéance des impayés croissante.

Informations à afficher • Facturé, encaissé, impayés, recouvrement, caisse, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total | Mixte refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les impayés | Liste échue même période | Relance préparée depuis la liste |
| Ouvrir la caisse | État du jour | Caisse non ouverte nommée |
| Exporter la synthèse | État daté par devise | Droit d’export financier |

## Règle de décision

Recouvrement = encaissé confirmé / facturé échu ; les montants provisoires sont marqués.

Habilitation • Lire la synthèse financière de l’école.

Destinataires • Interne ; familles uniquement via leurs factures et reçus.

## Permissions, cumul et délégations

Le cumul avec direction ne change ni les seuils ni la séparation.

## Validation directe et par email

NON APPLICABLE — lecture de synthèse.

## Variantes selon la taille

Petite école : synthèse quotidienne de l’Owner-financier. Grande école : synthèses par site avant consolidation.

## Exemple de travail

Novembre 2026 : facturé échu 812 000 MAD, encaissé 690 000 MAD, recouvrement 85,0 %, 23 familles en impayé échus en volume.

## Erreurs, notifications, historique et mobile

Source indisponible : dernier arrêté horodaté. Alertes de caisse basse selon seuils. Mobile : cartes.

## Contrôles de recette

1. Base échue nulle : « Non calculable ».
2. Caisse fermée : encaissement espèces proposé vers l’ouverture, jamais en fraude.
3. Carte impayés = liste concordante.
4. Rejouer les cinq essais communs.


---

