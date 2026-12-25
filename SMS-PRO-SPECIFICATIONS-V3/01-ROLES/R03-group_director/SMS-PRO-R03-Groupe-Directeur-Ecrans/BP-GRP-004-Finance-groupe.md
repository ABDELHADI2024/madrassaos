# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Quels sont les écarts financiers entre écoles à suivre, sans jamais valider une écriture d’école ?

## Définition et objectif

Lecture et export des consolidations financières consenties pour le pilotage : facturé, encaissé, impayé par école et par devise, écarts entre périodes. Le directeur du groupe ne valide aucune écriture, ni d’école ni de consolidation.

## Parcours et présentation

Filtres période, école, devise ; tableau par école avec écart à la période précédente.

Recherche et ordre • Écart décroissant.

Informations à afficher • École, devise, facturé, encaissé, impayé.

Téléphone • Cartes par école, impayé en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au | Fin avant début refusée |
| Devise | Oui | Une par total | Multi-devises sans règle : refus |
| École | Non | Consentement finances | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export finance ; périmètre confirmé |
| Filtrer | Recalcule tableau et totaux | Conserve école et devise |
| Détail école | Consolidation de l’école dans le mandat | Aucun détail familial |

## Règle de décision

Impayé = facturé confirmé − encaissements confirmés − avoirs validés, par école et devise. Les écarts se comparent à période et devise égales.

Habilitation • Lire et exporter ; valider : INTERDIT pour R03.

Destinataires • Responsable financier du groupe sur les écarts majeurs selon la politique.

## Permissions, cumul et délégations

R03 lit et exporte, ne valide pas. La validation de consolidation appartient à R02 ou R05 selon leurs mandats, hors demande propre.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : suivi de ses périodes. Grand groupe : écarts triés et écoles sans consentement nommées exclues.

## Exemple de travail

DEMO1 trimestre : facturé 1 240 000 MAD, encaissé 1 050 000 MAD, impayé 190 000 MAD. DEMO2 hors consentement : aucune ligne financière.

## Erreurs, notifications, historique et mobile

Remontée en échec : ligne datée « Données indisponibles ». Alertes d’écart selon seuils configurés. Exports journalisés. Mobile : cartes par école.

## Contrôles de recette

1. Total multi-devises sans règle : refus explicite.
2. Bouton Valider absent ou refusé pour R03, y compris par URL.
3. Export égal au filtre affiché.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

