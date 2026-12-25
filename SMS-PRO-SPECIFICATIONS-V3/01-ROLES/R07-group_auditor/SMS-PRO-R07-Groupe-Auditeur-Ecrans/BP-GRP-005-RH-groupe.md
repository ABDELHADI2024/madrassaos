# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Les agrégats RH lus respectent-ils l’absence de données individuelles et les consentements ?

## Définition et objectif

Lecture des volumes RH pour vérifier qu’aucun export de groupe ne contient de donnée individuelle et que les écoles exclues sont respectées.

## Parcours et présentation

Tableau école/service en lecture avec dates de référence.

Recherche et ordre • École, date.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Référence commune ou par école | Total instantané comparé aux dates |
| École | Non | Périmètre d’audit | Hors consentement absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Exports RH correspondants | Aucun export RH pour R07 |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Tout nom, salaire ou identifiant dans un fichier de groupe est une anomalie majeure transmise immédiatement à R02.

Habilitation • Lecture seule des agrégats.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export RH.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son fichier témoin. Grand groupe : sondage des exports par période.

## Exemple de travail

Export RH du 05/01/2027 contrôlé : volumes seuls, aucune donnée individuelle ; conforme.

## Erreurs, notifications, historique et mobile

Dates différentes non signalées : anomalie de présentation. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin avec un nom : anomalie majeure rédigée.
2. Export RH par URL : refus.
3. Exclusion d’école respectée dans les totaux lus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

