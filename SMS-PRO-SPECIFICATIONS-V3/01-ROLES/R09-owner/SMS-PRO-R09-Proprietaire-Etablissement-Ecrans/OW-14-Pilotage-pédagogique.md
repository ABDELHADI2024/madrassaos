# Pilotage pédagogique

<!--ID:OW-14-->
<!--NAV:Pages du propriétaire-->

`/school/academics` (indicateurs)

Quels cycles, classes ou matières demandent un plan d’action — et avec quel indicateur de suivi ?

## Définition et objectif

Synthèse pédagogique de l’Owner : assiduité, résultats publiés, alertes par cycle. Elle sert à demander à la direction pédagogique un plan daté ; elle ne modifie aucune note.

## Parcours et présentation

Indicateurs par cycle et période avec bases publiées, baisses signalées, plans en cours avec échéances.

Recherche et ordre • Baisse décroissante, cycle.

Informations à afficher • Cycle, classe, matière, moyenne publiée, base, assiduité, plans.

Téléphone • Cartes par cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications incluses | Non publié exclu |
| Seuil de base | Configurable | Minimum de publications | Sous le seuil : « Base insuffisante » |
| Plan demandé | Pour un plan | Indicateur visé, échéance, responsable R11 | Sans échéance : refus |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander un plan d’action | Transmet la commande datée au R11 | Aucune note modifiée |
| Ouvrir le détail | Indicateurs de la fonction pédagogie | Publications seulement |
| Exporter | Synthèse datée filtrée | Droit d’export pédagogique |

## Règle de décision

Les moyennes sont calculées sur les publications avec bases affichées. Un plan se suit aux périodes suivantes sur le même indicateur.

Habilitation • Lire la synthèse : Owner ; détail et exports : habilitations des domaines.

Destinataires • Directeur pédagogique sur les plans ; équipe de direction sur les synthèses.

## Permissions, cumul et délégations

L’Owner peut exercer la fonction pédagogique dans la petite école ; en grande école il demande et suit, le R11 instruit.

## Validation directe et par email

NON APPLICABLE — pilotage ; les publications restent décidées dans la fonction pédagogie.

## Variantes selon la taille

Petite école : l’Owner suit directement ses cycles. Grande école : plans par cycle avec R11.

## Exemple de travail

Mathématiques collège T1 en baisse de 0,6 point sur base suffisante : plan demandé au R11 avec relecture T2 ; T2 stable puis en hausse, base affichée.

## Erreurs, notifications, historique et mobile

Base insuffisante masquée avec motif. Plans suivis datés. Mobile : cartes par cycle.

## Contrôles de recette

1. Brouillon exclu des moyennes de synthèse.
2. Plan sans échéance refusé.
3. Suivi à période suivante sur le même indicateur.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-04 · Organisation scolaire
- OW-18 · Rapports et statistiques

---

