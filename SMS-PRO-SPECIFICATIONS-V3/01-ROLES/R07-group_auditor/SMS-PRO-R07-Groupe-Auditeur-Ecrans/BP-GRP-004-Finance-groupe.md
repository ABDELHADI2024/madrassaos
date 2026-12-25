# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Les consolidations publiées respectent-elles consentements, devises et séparations de validation ?

## Définition et objectif

Lecture des agrégats financiers consentis pour contrôler : école exclue respectée, devise unique par total, écritures validées hors demande propre, périodes provisoires signalées.

## Parcours et présentation

Tableau école/devise en lecture, statuts confirmé/provisoire, file des validations récentes.

Recherche et ordre • Validation récente, écart.

Informations à afficher • École, devise, facturé, encaissé, impayé, statut.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total lu | Mixte sans règle signalé |
| École | Non | Périmètre d’audit | Hors consentement : absente, exclusion vérifiée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consolidation de l’école en lecture | Aucune validation possible |
| Rapprocher du journal | Validations et exports correspondants | Lecture seule |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Une écriture validée par son auteur, ou incluant une école sans consentement financier à sa date, est une anomalie ; R07 la transmet, il ne l’annule pas.

Habilitation • Lecture seule ; valider et exporter un domaine : INTERDIT.

Destinataires • R02 sur les anomalies financières qualifiées.

## Permissions, cumul et délégations

Aucun droit d’écriture ; conflit de cumul traité selon l’arbitrage du rôle.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : contrôle exhaustif des validations. Grand groupe : sondage par période et devise.

## Exemple de travail

Validation du 12/01/2027 par Salma d’une consolidation préparée par R03, DEMO1 seule en MAD : conforme aux deux règles.

## Erreurs, notifications, historique et mobile

Période provisoire non signalée dans un export : anomalie. Mobile : cartes.

## Contrôles de recette

1. Validation propre auteur retrouvée au journal : anomalie qualifiée.
2. École exclue présente dans un total : anomalie avec les deux références.
3. Bouton Valider par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

