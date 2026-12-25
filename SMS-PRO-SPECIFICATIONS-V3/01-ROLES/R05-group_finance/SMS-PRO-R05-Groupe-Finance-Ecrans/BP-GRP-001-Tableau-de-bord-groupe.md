# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels sont le facturé, l’encaissé et l’impayé par école et par devise, et quelles écritures attendent ma validation ?

## Définition et objectif

Vue financière du pilotage pour R05 : indicateurs par école consentie, écritures de consolidation en attente, écarts à instruire. Aucune écriture d’école ne se valide ici.

## Parcours et présentation

Cartes facturé/encaissé/impayé par devise, tableau par école, file des écritures en attente et des écarts.

Recherche et ordre • Écart décroissant, échéance de validation.

Informations à afficher • Facturé total, encaissé total, impayés, taux de recouvrement, rattachements financiers.

Téléphone • Cartes par devise et école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Clôturée ou provisoire signalée | Non clôturée : mention provisoire obligatoire |
| Devise | Oui | Une par total | Multi-devises sans règle : refus |
| École | Non | Consentement finance | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la finance | Détail même période et devise | Consentement requis |
| Valider une écriture | File des consolidations en attente | Hors demande propre ; plafond du mandat |
| Exporter | Export finance | Droit du domaine |

## Règle de décision

Taux de recouvrement = encaissé confirmé / facturé confirmé sur la période, par école et devise ; base nulle : « Non calculable ».

Habilitation • Lecture financière consentie ; validation bornée en file dédiée.

Destinataires • Interne ; alertes d’impayés selon la politique.

## Permissions, cumul et délégations

Le cumul R12 local ne rend aucune écriture d’école validable en contexte groupe.

## Validation directe et par email

Consultation hors validation ; les validations ouvertes suivent la politique du groupe.

## Variantes selon la taille

École unique : ses devises et périodes. Grand groupe : écarts triés et écoles exclues nommées.

## Exemple de travail

DEMO1 T1 : 1 240 000 MAD facturés, 1 050 000 MAD encaissés, recouvrement 84,7 %. DEMO2 exclue (non consenti).

## Erreurs, notifications, historique et mobile

Période provisoire marquée partout. Notifications d’écarts selon seuils. Historique des validations. Mobile : cartes.

## Contrôles de recette

1. Base de facturé nulle : « Non calculable », jamais 0 %.
2. Période non clôturée : mention provisoire sur cartes et exports.
3. Sa propre écriture en file : validation refusée avec le motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe
- BP-GRP-011 · Export CSV groupe

---

