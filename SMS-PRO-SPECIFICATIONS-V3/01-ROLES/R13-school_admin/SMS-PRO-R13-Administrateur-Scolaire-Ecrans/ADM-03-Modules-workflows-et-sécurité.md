# Modules, workflows et sécurité

<!--ID:ADM-03-->
<!--NAV:Pages administrateur-->

`/school/governance/features` · `/school/governance/workflows` · `/school/governance/security`

Quels modules sont actifs dans la couverture, quels workflows gouvernent les visas, et quelles alertes de sécurité suivre ?

## Définition et objectif

Configuration technique dans les limites imposées : lecture des modules activés et de leurs dépendances, configuration des workflows de validation (canaux, seuils, décideurs) sans jamais désactiver les deux canaux d’un visa obligatoire, lecture de l’audit et des alertes, classifications de confidentialité.

## Parcours et présentation

Sections modules, workflows par opération, sécurité/confidentialité avec aperçus d’impact avant enregistrement.

Recherche et ordre • Changements non enregistrés en tête, impact.

Informations à afficher • Module, couverture, dépendances ; opération, canaux, seuil, décideur ; alerte, date, état.

Téléphone • Sections empilées, impact avant confirmation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Module demandé | Pour une demande | Catalogue activable | Hors couverture : demande transmise, jamais activé |
| Canaux d’un visa | Au moins un | Email / directe indépendants | Les deux désactivés refusés |
| Décideur / suppléant | Oui si visa | Personnes habilitées | Séparation impossible nommée |
| Classification | Selon l’objet | Publique, interne, sensible, santé/paie | Déclassement d’une donnée sensible refusé sans visa |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prévisualiser l’impact | Demandes et personnes touchées | Aucune écriture |
| Enregistrer la configuration | Nouvelle version datée | Visa selon la règle pour les structurants |
| Demander un module | Transmet à l’Owner/plateforme | Aucune activation directe hors couverture |
| Accuser une alerte | Traite l’alerte technique dans sa file | Correction métier renvoyée au rôle compétent |

## Règle de décision

Un module désactivé bloque l’usage sans supprimer l’historique ; l’activer ne donne aucun droit individuel automatique. La configuration ne peut jamais rendre un visa obligatoire impossible (deux canaux coupés) ni supprimer une séparation imposée.

Habilitation • Configurer dans les règles imposées ; structures au-delà : visa de l’Owner.

Destinataires • Personnes touchées par les changements effectifs ; autorité de nomination sur les alertes.

## Permissions, cumul et délégations

R13 prépare les workflows ; les seuils structurants et les habilitations sensibles restent validés par l’Owner.

## Validation directe et par email

Changements de workflows sensibles : visa configuré. Alertes courantes : traitement direct tracé.

## Variantes selon la taille

Petite école : configuration courte de l’Owner-admin. Grande école : workflows par service, revues de sécurité périodiques.

## Exemple de travail

Activer le canal direct pour les validations < seuil : l’aperçu liste les demandes en attente concernées ; l’enregistrement conserve les décisions déjà rendues par email.

## Erreurs, notifications, historique et mobile

Impact toujours prévisualisé. Historique des versions de configuration. Mobile : sections empilées, aperçu avant confirmation.

## Contrôles de recette

1. Couper les deux canaux d’un visa obligatoire : refus.
2. Activer un module hors couverture par l’écran : impossible, demande transmise.
3. Alerte de sécurité accusée : trace avec auteur et date.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-01 · Gouvernance technique

---

