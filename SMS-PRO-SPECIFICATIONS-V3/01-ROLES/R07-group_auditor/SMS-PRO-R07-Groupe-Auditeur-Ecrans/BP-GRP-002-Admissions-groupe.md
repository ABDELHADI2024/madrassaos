# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Les volumes d’admissions lus correspondent-ils aux extractions journalisées des écoles consenties ?

## Définition et objectif

Lecture des agrégats d’admissions pour rapprocher les volumes affichés des exports et décisions journalisés. Aucun dossier nominatif n’est consultable.

## Parcours et présentation

Tableau école × niveau en lecture, filtres période et statut.

Recherche et ordre • Écart avec les exports en tête.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Périmètre d’audit | Hors périmètre absente |
| Période | Oui | Bornes incluses | Incohérente refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Ouvre les entrées d’export correspondantes | Aucun export de domaine pour R07 |
| Filtrer | Recalcule les volumes lus | Aucune écriture |

## Règle de décision

Un écart entre volume lu et export journalisé est qualifié par ses références ; R07 ne corrige pas le volume.

Habilitation • Lecture seule ; export admissions : INTERDIT pour R07.

Destinataires • R02 sur les anomalies qualifiées.

## Permissions, cumul et délégations

Lecture seule stricte.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : rapprochement complet. Grand groupe : sondage par école et période documenté.

## Exemple de travail

Volumes DEMO1 de décembre rapprochés de l’export du 05/01/2027 : concordance, constat « conforme » transmis.

## Erreurs, notifications, historique et mobile

École sans consentement : absente, exclusion nommée au constat. Mobile : cartes.

## Contrôles de recette

1. Export admissions par URL : refus.
2. Écart volume/export : référence des deux pièces au constat.
3. Aucun nom de candidat accessible.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

