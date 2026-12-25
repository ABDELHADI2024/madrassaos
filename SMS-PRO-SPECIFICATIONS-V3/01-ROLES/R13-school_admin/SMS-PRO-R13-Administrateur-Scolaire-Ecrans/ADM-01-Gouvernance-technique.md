# Gouvernance technique

<!--ID:ADM-01-->
<!--NAV:Pages administrateur-->

`/school/workspace`

Quels utilisateurs sont sans rôle, quelles demandes attendent, quels modules ou mandats expirent ?

## Définition et objectif

Tableau de bord technique : comptes sans affectation complète, demandes en attente de visa, délégations proches de l’échéance, alertes de sécurité, modules désactivés bloquant des usages.

## Parcours et présentation

Files datées par urgence, compteurs techniques, accès directs aux registres.

Recherche et ordre • Échéance croissante.

Informations à afficher • Utilisateurs, rôles actifs, modules, demandes, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Périmètre | Lecture seule | Mandat technique de R13 | Au-delà : files absentes, jamais estimées |
| Échéance | Calculé | Fin de mandat ou de module | Expiré nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une file | Registre filtré correspondant | Même périmètre |
| Préparer un remplacement | Affectation bornée datée | Soumise à l’autorité compétente |
| Exporter un registre | Métadonnées techniques filtrées | Aucun secret, aucune donnée métier |

## Règle de décision

Une file technique ne présente jamais un accès métier comme réparable ici : le renvoi vers le rôle compétent est explicite.

Habilitation • Lire et préparer dans son mandat technique.

Destinataires • Autorité de nomination sur les soumissions ; personnes concernées après application.

## Permissions, cumul et délégations

Le plancher de mandat est affiché : aucune action proposée ne dépasse les droits de R13.

## Validation directe et par email

Les soumissions sensibles suivent les canaux configurés ; la consultation n’en connaît pas.

## Variantes selon la taille

Petite école : files courtes tenues par l’Owner-admin. Grande école : files par site.

## Exemple de travail

2 comptes sans rôle, 1 délégation expire dans 3 jours, 1 module désactivé bloquant les admissions : files ouvertes dans cet ordre.

## Erreurs, notifications, historique et mobile

Sources indisponibles datées. Alertes aux autorités de nomination. Mobile : cartes.

## Contrôles de recette

1. File hors périmètre de mandat : absente, jamais devinée.
2. Remplacement préparé : aucune activation avant visa.
3. Export sans secret ni donnée métier (fichier témoin).
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-02 · Membres, rôles et permissions
- ADM-03 · Modules, workflows et sécurité

---

