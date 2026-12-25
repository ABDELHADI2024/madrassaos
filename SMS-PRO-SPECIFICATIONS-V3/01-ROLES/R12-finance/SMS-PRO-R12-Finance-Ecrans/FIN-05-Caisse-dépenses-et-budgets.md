# Caisse, dépenses et budgets

<!--ID:FIN-05-->
<!--NAV:Pages finance-->

`/school/finance/cash` · `/school/finance/expenses` · `/school/finance/budgets`

La caisse du jour est-elle équilibrée, les dépenses justifiées dans les enveloppes, les budgets tenus ?

## Définition et objectif

Trésorerie opérationnelle : ouverture et clôture de caisse avec comptage, petites dépenses justifiées, demandes d’achat et commandes fournisseurs, budgets et enveloppes, validation des dépenses par un approbateur distinct du demandeur.

## Parcours et présentation

État de caisse du jour, mouvements justifiés, enveloppes budgétaires avec consommé/restant, file des dépenses à valider.

Recherche et ordre • Date décroissante, enveloppe.

Informations à afficher • Caisse, mouvements, justificatifs, enveloppe, consommé, restant, demandeur, valideur.

Téléphone • Cartes par enveloppe et mouvement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ouverture de caisse | Oui pour espèces | Fonds d’ouverture compté | Déjà ouverte : état affiché |
| Mouvement / dépense | Oui | Montant, objet, justificatif | Sans justificatif au-delà du seuil refusé |
| Enveloppe | Oui | Budget ouvert avec restant | Dépassement : transmission au valideur supérieur |
| Fournisseur | Si achat | Fiche fournisseur de l’école | Fournisseur inconnu proposé en création tracée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir / clôturer la caisse | Fige le comptage du jour avec écart éventuel | Écart non expliqué : clôture refusée |
| Enregistrer une dépense | Prépare la demande justifiée | Aucun paiement avant validation |
| Valider une dépense | Engage l’enveloppe | Jamais sa propre demande sensible |
| Rapprocher | Compare mouvements et pièces bancaires | Écarts nommés ligne par ligne |
| Exporter | Journaux et budgets datés | Droit d’export financier |

## Règle de décision

Une dépense valide son enveloppe au moment de la validation (restant revérifié), pas à la préparation. La clôture de caisse compare comptage physique et mouvements : tout écart est expliqué ou la journée reste ouverte en anomalie tracée.

Habilitation • Caisse : caissier/R12 ; valider les dépenses : approbateur distinct selon les enveloppes et seuils.

Destinataires • Demandeur sur la décision ; direction sur les écarts majeurs ; consolidation groupe mensuelle si consentie.

## Permissions, cumul et délégations

Les plafonds de caisse et de validation sont datés et affichés ; le cumul ne supprime pas la séparation.

## Validation directe et par email

Validation de dépense selon les canaux configurés au-delà des seuils ; dans les enveloppes courantes, directe tracée.

## Variantes selon la taille

Petite école : caisse unique de l’Owner. Grande école : caisses par site, rapprochements quotidiens, budgets par service.

## Exemple de travail

Clôture du 15/01/2027 : comptage 12 340 MAD, mouvements attendus 12 390 MAD, écart −50 MAD expliqué par un justificatif de frais bancaires joint ; journée clôturée avec l’écart documenté.

## Erreurs, notifications, historique et mobile

Écart de caisse non expliqué bloquant la clôture. Double validation impossible (même résultat rendu). Historique complet. Mobile : cartes, clôture en panneau guidé.

## Contrôles de recette

1. Clôturer avec écart inexpliqué : refus.
2. Valider sa propre dépense : refus de séparation.
3. Dépasser l’enveloppe entre préparation et validation : blocage au restant réel.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-06 · Comptabilité et paie

---

