# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels indicateurs pédagogiques publiés méritent un plan de soutien, et sur quelles bases ?

## Définition et objectif

Vue de pilotage restreinte aux volets pédagogiques utiles à R04 : réussites et moyennes publiées par école et cycle, alertes de baisse, bases insuffisantes, demandes de dérogation pédagogique.

## Parcours et présentation

Cartes pédagogiques, tableau par école et cycle, file des baisses signalées avec bases.

Recherche et ordre • Baisse décroissante, base visible.

Informations à afficher • Réussite consolidée publiée, assiduité pédagogique, effectifs par cycle, alertes.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publiée uniquement | Période sans publication : « Aucune publication » |
| Cycle | Non | Référentiels comparables | Barèmes incompatibles : comparaison bloquée |
| École | Non | Consentement pédagogie | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la pédagogie | Détail filtré même période et école | Publications seulement |
| Créer une annonce pédagogique | Formulaire de communication | Récapitulatif destinations avant envoi |
| Exporter | Export pédagogie | Droit du domaine à l’écran d’export |

## Règle de décision

Aucune moyenne sans base publiée suffisante ; les barèmes incompatibles sont signalés avant comparaison.

Habilitation • Lecture des publications consenties.

Destinataires • Interne ; alertes selon la politique configurée.

## Permissions, cumul et délégations

Lecture seule des consolidations ; les notes locales restent en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation.

## Variantes selon la taille

École unique : évolution de ses cycles. Grand groupe : alertes par seuil et cycles comparés uniquement.

## Exemple de travail

T1 collège : DEMO1 12,4/20 (312 évaluations), DEMO2 11,8/20 (240). Base suffisante des deux côtés : comparaison autorisée.

## Erreurs, notifications, historique et mobile

Base insuffisante : moyenne masquée avec motif. Aucune notification à la consultation. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Barème différent sur une école : comparaison bloquée avec le motif.
2. Publication ajoutée après lecture : nouvelle date, ancien export inchangé.
3. École hors domaine par URL : refus sans indicateur.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
- BP-GRP-007 · Politiques communes

---

