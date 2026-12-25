# Membres, rôles et permissions

<!--ID:ADM-02-->
<!--NAV:Pages administrateur-->

`/school/governance/memberships` · `/school/governance/permissions`

Qui peut quoi, de quelle source — sans jamais accorder plus que mon propre mandat ?

## Définition et objectif

Gestion des membres, affectations, rôles et permissions granulaires : recherche de personne unique, comparaison avant/après, sources de chaque droit, restrictions par école/site/service et échéances.

## Parcours et présentation

Registre des membres, fiche personne avec affectations, matrice des permissions par fonction, panneau de comparaison.

Recherche et ordre • Personne, fonction / droits sans source en tête.

Informations à afficher • Membre, affectations, rôles, permissions et sources, limites, dates.

Téléphone • Cartes par personne et domaine.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Compte existant sélectionné | Création via l’écran comptes de l’Owner si introuvable |
| Affectation | Oui | École, site ou service du mandat de R13 | Hors mandat technique refusé |
| Actions | Au moins une lue | Par action, jamais inférées | Export sans droit distinct refusé |
| Plafond / restriction | Si applicable | Montant, devise, opérateur, dates | Incomplet refusé |
| Justification | Oui pour exception | Texte daté | Exception non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Comparer | Gains/pertes avant soumission | Aucune écriture |
| Soumettre | Envoie à l’autorité compétente | Droit au-delà du mandat de R13 : refus immédiat |
| Appliquer | Recalcule après accord | Notification à la personne |
| Suspendre un accès | Coupe le contexte visé | Motif et confirmation |

## Règle de décision

Impossible d’accorder des droits supérieurs à son mandat : la comparaison bloque avant soumission et nomme la borne. Un droit retiré sur un rôle mais conservé par une autre source affiche la source restante.

Habilitation • Préparer et appliquer dans son mandat ; mandats structurants : visa de l’Owner.

Destinataires • Personne concernée sur ses changements ; autorité de nomination sur differences.

## Permissions, cumul et délégations

Les remplacements préparés sont des affectations bornées datées, jamais des délégations autonomes de R13.

## Validation directe et par email

Attribution sensible : visa configuré. Restriction urgente de sécurité : effet immédiat confirmé, notification ensuite.

## Variantes selon la taille

Petite école : mandat technique de l’Owner-secrétaire. Grande école : périmètres par site, revues croisées.

## Exemple de travail

Remplacement de la secrétaire 15 jours : comparaison limitée à Admissions + Communication + Tâches, fin datée ; la tentative d’y ajouter la Finance est bloquée dès la comparaison (« au-delà de votre mandat »).

## Erreurs, notifications, historique et mobile

Droit sans source signalé. Notifications à la personne et à l’autorité. Historique avant/après. Mobile : matrice en cartes.

## Contrôles de recette

1. Tenter d’accorder un droit au-delà du mandat de R13 : refus à la comparaison.
2. Comparer puis annuler : aucun droit modifié.
3. Échéance de remplacement atteinte : droits retirés automatiquement, trace conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-01 · Gouvernance technique
- ADM-03 · Modules, workflows et sécurité

---

