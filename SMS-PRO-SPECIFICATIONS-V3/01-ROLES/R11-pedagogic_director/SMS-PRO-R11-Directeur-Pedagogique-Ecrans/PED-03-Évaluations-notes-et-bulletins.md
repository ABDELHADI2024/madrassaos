# Évaluations, notes et bulletins

<!--ID:PED-03-->
<!--NAV:Pages pédagogiques-->

`/school/grades`

Quelles séries sont complètes et calculables, quelles corrections renvoyer, et quelle version publier ?

## Définition et objectif

Chaîne complète des résultats : évaluations définies, notes saisies par les enseignants (R20), vérification de complétude et des coefficients, renvoi des écarts, validation de la version consolidée, publication des bulletins aux élèves et parents liés.

## Parcours et présentation

Files par classe et période : incomplètes nommées, anomalies de calcul, séries validables ; publication par version avec récapitulatif des classes.

Recherche et ordre • Anomalies en tête, période.

Informations à afficher • Classe, matière, évaluations, complétude, coefficients appliqués, anomalies, état de publication.

Téléphone • Cartes par classe avec complétude en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Type, date, coefficient > 0, barème | Coefficient invalide refusé |
| Note | Saisie enseignant | /20 ou barème du référentiel | Hors barème refusée chez l’enseignant |
| Retour de correction | Oui si renvoi | Motif par ligne ou par série | Renvoi sans motif impossible |
| Version publiée | Calculé | v1, v2… datées | Publication d’une version remplacée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Vérifier la série | Complétude, barèmes, coefficients | Manques nommés par matière |
| Renvoyer en correction | Retour daté à l’enseignant concerné | Aucune note modifiée par R11 |
| Valider la version | Fige la série consolidée | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend la version visible aux destinataires habilités | Classes confirmées au récapitulatif |
| Publier un correctif | Nouvelle version suite à correction | v1 conservée au journal, portails basculés ensemble |

## Règle de décision

Moyenne matière pondérée par les coefficients des évaluations présentes au barème ; une évaluation manquante rend la série incomplète, jamais zéro. Une correction après publication produit une nouvelle version tracée ; le directeur (R10) valide la publication selon le circuit de l’école quand la règle l’exige.

Habilitation • Définir et vérifier : R11 ; saisir : R20 ; valider/publier : validation croisée R11/R10 selon la configuration.

Destinataires • Enseignants sur les retours ; élèves et parents liés à la publication ; R10 sur les anomalies.

## Permissions, cumul et délégations

Le R11-enseignant ne valide pas ses propres séries sans la trace des deux contextes et, si la règle l’exige, celle du directeur.

## Validation directe et par email

Validation de série directe dans l’écran ; publication soumise au canal configuré si un visa distinct est prévu.

## Variantes selon la taille

Petite école : séries de quelques classes.validées par le R11 seul. Grande école : validations par cycle, anomalies arbitrées centralement.

## Exemple de travail

6e A T1 : mathématiques incomplète (2 évaluations manquantes) renvoyée avec motifs ; histoire-géographie coefficient corrigé côté référentiel (version datée, période suivante) ; série revalidée puis publiée.

## Erreurs, notifications, historique et mobile

Manques et anomalies nommés ligne par ligne. Notifications aux enseignants et, à la publication, aux portails concernés seulement. Historique des versions. Mobile : cartes par classe.

## Contrôles de recette

1. Valider une série incomplète : refus avec les manques.
2. Note hors barème chez l’enseignant : refusée à la source.
3. Correction après publication : v2 publiée, v1 retrouvée au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-04 · Examens et compétences
- PED-05 · Rentrée, passage d’année et Massar

---

