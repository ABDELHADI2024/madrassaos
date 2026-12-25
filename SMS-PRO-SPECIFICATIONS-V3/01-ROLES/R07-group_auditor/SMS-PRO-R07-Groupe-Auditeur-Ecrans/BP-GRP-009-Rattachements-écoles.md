# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Chaque rattachement actif repose-t-il sur un consentement en vigueur de la portée exacte ?

## Définition et objectif

Lecture des rattachements, portées consenties, refus et révocations pour vérifier la correspondance entre consentement, activation et remontées réelles.

## Parcours et présentation

Registre en lecture avec détail des consentements datés et des domaines.

Recherche et ordre • État, échéance, école.

Informations à afficher • École, propriétaire, portée, consentement, état.

Téléphone • Cartes école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Registre du périmètre | Jamais rattachée : aucun résultat |
| Période | Non | Effets des rattachements | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consentements, portée, historique | Lecture seule |
| Rapprocher du journal | Décisions d’activation et de retrait | Aucune décision possible |
| Filtrer | Restreint le registre | Aucune écriture |

## Règle de décision

Une remontée sur un domaine refusé ou après retrait du consentement est une anomalie majeure ; la preuve cite le consentement et la remontée datés.

Habilitation • Lecture seule.

Destinataires • R02 immédiatement sur les anomalies de consentement.

## Permissions, cumul et délégations

Aucun droit de demande ni de décision.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son consentement. Grand groupe : contrôle par école et domaine.

## Exemple de travail

Atlas : effectifs consentis, finances refusées ; aucune ligne financière d’Atlas dans les consolidations contrôlées : conforme.

## Erreurs, notifications, historique et mobile

Consentement expiré activé : anomalie. Historique conservé. Mobile : cartes.

## Contrôles de recette

1. Activation sans consentement en vigueur : anomalie majeure.
2. Retrait non appliqué aux exports suivants : anomalie datée.
3. Aucune action de rattachement possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

