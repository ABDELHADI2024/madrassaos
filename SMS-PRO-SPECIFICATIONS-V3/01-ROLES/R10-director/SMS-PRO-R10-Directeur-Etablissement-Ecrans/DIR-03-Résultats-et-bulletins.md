# Résultats et bulletins

<!--ID:DIR-03-->
<!--NAV:Pages du propriétaire-->

`/school/grades`

Quelles séries sont prêtes à valider et publier — sans jamais toucher une note saisie par l’enseignant ?

## Définition et objectif

Validation des séries de notes et de la publication des bulletins préparés par la direction pédagogique : complétude, coefficients appliqués, conseils de classe tenus, puis publication aux portails autorisés.

## Parcours et présentation

Files par classe et période : séries incomplètes nommées, anomalies de calcul signalées, publication après validation.

Recherche et ordre • Période, classe / anomalies en tête.

Informations à afficher • Classe, période, complétude, anomalies, base de calcul, état de publication.

Téléphone • Cartes par classe et période.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Série | Oui | Classe et période publiables | Série incomplète nommée ligne par ligne |
| Motif de retour | Oui si retour | Texte au directeur pédagogique | Retour non motivé impossible |
| Publication | Décision | Aux portails des élèves et parents concernés | Classe non validée : publication refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider la série | Marque la série validée pour publication | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend les bulletins visibles aux destinataires habilités | Périmètre de classes confirmé au récapitulatif |
| Renvoyer en correction | Retour daté au R11 avec motifs | Aucune note modifiée par le directeur |
| Exporter les états publiés | États datés filtrés | Droit d’export, publications seulement |

## Règle de décision

Le directeur valide la publication, jamais il ne saisit ni ne corrige une note : toute correction passe par l’enseignant et revalide la série.

Habilitation • Valider et publier : le directeur dans son périmètre ; préparer : R11.

Destinataires • Familles et élèves concernés à la publication ; R11 sur les retours.

## Permissions, cumul et délégations

En petite école, le directeur peut cumuler la direction pédagogique : validation et préparation restent deux étapes tracées distinctement.

## Validation directe et par email

Publication selon le canal configuré de l’école pour cette opération ; une seule publication par version.

## Variantes selon la taille

Petite école : validation directe par le directeur. Grande école : séries par cycle déléguées au R11, arbitrage du directeur sur les anomalies.

## Exemple de travail

Série de 6e A incomplète (2 évaluations manquantes nommées) : retour au R11 ; série de 6e B complète validée et publiée le 20/12/2026 aux portails concernés.

## Erreurs, notifications, historique et mobile

Anomalie de coefficient bloquante tant qu’elle n’est pas corrigée côté pédagogie. Notifications aux familles à la publication seulement. Historique des validations. Mobile : cartes par classe.

## Contrôles de recette

1. Publier une série incomplète : refus avec les manques nommés.
2. Correction d’une note après validation : revalidation exigée avant republication.
3. Publication limitée aux classes confirmées au récapitulatif.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-07 · Finance

---

