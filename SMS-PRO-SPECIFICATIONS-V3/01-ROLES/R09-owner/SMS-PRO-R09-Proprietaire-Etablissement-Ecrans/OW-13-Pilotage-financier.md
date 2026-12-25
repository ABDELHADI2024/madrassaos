# Pilotage financier

<!--ID:OW-13-->
<!--NAV:Pages du propriétaire-->

`/school/finance`

Quels sont les soldes, les impayés et les écarts de mon école — et qui doit agir ?

## Définition et objectif

Synthèse financière de l’Owner : créances, encaissements, dépenses, trésorerie et écarts, avec ouverture vers le détail autorisé de la fonction finance. La synthèse ne remplace ni la caisse ni la comptabilité de l’école.

## Parcours et présentation

Cartes par devise (facturé, encaissé, impayé, dépenses du mois), écarts signalés, échéances de relance et de budgets.

Recherche et ordre • Écart décroissant, période.

Informations à afficher • Devise, facturé, encaissé, impayé, dépenses, budgets, écarts.

Téléphone • Cartes par devise.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total | Multi-devises refusé sans règle |
| Seuil d’écart | Configurable | Montant ou pourcentage | Sans seuil : écarts tous signalés |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le détail | Vue de la fonction finance même période | Habilitation financière exigée |
| Demander une justification | Transmet l’écart au responsable finance | Réponse datée versée |
| Exporter | État daté filtré | Droit d’export financier distinct |

## Règle de décision

Les montants de synthèse sont ceux des pièces confirmées de l’école, par devise ; une période non arrêtée est marquée provisoire.

Habilitation • Lire la synthèse : Owner ; exporter et détail nominatif famille : habilitation finance.

Destinataires • Responsable finance sur les écarts ; Owner sur les seuils dépassés.

## Permissions, cumul et délégations

L’Owner exerçant la finance cumule la lecture et l’exécution dans des contextes tracés séparément ; la séparation des validations reste applicable.

## Validation directe et par email

NON APPLICABLE — pilotage en lecture ; les validations financières vivent dans la fonction finance.

## Variantes selon la taille

Petite école : l’Owner tient la synthèse depuis ses écritures. Grande école : synthèse relue, détail délégué au R12.

## Exemple de travail

Septembre 2026 : facturé 210 000 MAD, encaissé 160 000 MAD, impayé 50 000 MAD ; écart de trésorerie signalé avec les 12 familles concernées en volume, détail ouvert en contexte finance.

## Erreurs, notifications, historique et mobile

Source indisponible : dernier arrêté horodaté. Alertes selon seuils. Exports journalisés. Mobile : cartes par devise.

## Contrôles de recette

1. Total multi-devises refusé sans règle.
2. Détail sans habilitation finance : refus sans montant nominatif.
3. Écart égal au seuil : signalé selon l’opérateur configuré (strict ou inclusif affiché).
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-18 · Rapports et statistiques

---

