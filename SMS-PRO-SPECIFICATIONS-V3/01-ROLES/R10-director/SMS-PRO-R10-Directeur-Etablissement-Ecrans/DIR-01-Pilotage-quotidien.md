# Pilotage quotidien

<!--ID:DIR-01-->
<!--NAV:Pages du directeur-->

`/school/dashboard`

Qu’est-ce qui demande une décision aujourd’hui — places, résultats, présences, budget, incidents ?

## Définition et objectif

Tableau de bord opérationnel du directeur : files d’admissions à décider, résultats en attente de validation, absences répétées escaladées, enveloppes budgétaires, incidents ouverts. Chaque carte ouvre la liste qui l’explique à période égale.

## Parcours et présentation

Files par urgence datée, cartes effectifs/admissions/résultats/présences/finances en volumes, incidents en cours.

Recherche et ordre • Échéance décroissante / files en tête.

Informations à afficher • Effectifs, admissions à décider, résultats à valider, alertes d’assiduité, impayés en volume, incidents.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Classe / cycle | Non | Classes de l’école | Classe close signalée |
| Seuil d’alerte | Configurable | Pourcentage ou volume | Seuil absent : toutes les alertes visibles |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une file | Liste datée même période | Décisions revérifiées au clic |
| Valider une inscription | Confirme après décision | Place revérifiée à l’instant |
| Escalader à l’Owner | Transmet avec préparation complète | Motif obligatoire |
| Exporter l’activité | État daté filtré | Droit d’export du domaine |

## Règle de décision

Aucune file ne présente un zéro pour une donnée non remontée : la source est nommée « non renseignée » avec son service responsable.

Habilitation • Lire et décider dans son périmètre nommé.

Destinataires • Services concernés à chaque décision ; Owner sur les escalades.

## Permissions, cumul et délégations

Le directeur décide ; il ne valide jamais sa propre demande sensible en cumul.

## Validation directe et par email

Les décisions de la file suivent leurs canaux configurés ; la consultation n’en connaît pas.

## Variantes selon la taille

Petite école : files courtes, cumul fréquent avec un service. Grande école : synthèse et escalades seulement.

## Exemple de travail

Au 08/09/2026 : 3 admissions à décider dont 1 place restante en 6e B, 2 classes en attente de validation de résultats, 1 incident ouvert. La double décision sur la dernière place est arbitrée par la référence de place.

## Erreurs, notifications, historique et mobile

Source en panne : file datée du dernier calcul. Notifications aux services à chaque décision. Historique des arbitrages. Mobile : cartes par file.

## Contrôles de recette

1. Deux décisions simultanées sur la dernière place : une seule attribution.
2. Carte cliquée = liste concordante à période égale.
3. Service sans remontée nommé, jamais à zéro.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-03 · Résultats et bulletins

---

