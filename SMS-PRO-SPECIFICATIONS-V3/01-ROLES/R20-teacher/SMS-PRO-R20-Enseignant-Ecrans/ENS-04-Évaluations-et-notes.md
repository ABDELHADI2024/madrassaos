# Évaluations et notes

<!--ID:ENS-04-->
<!--NAV:Pages enseignant-->

`/portal/teacher/grades`

Quelles notes saisir, comment distinguer absence et zéro, et quelle série soumettre ?

## Définition et objectif

Saisie des évaluations et notes de ses classes et matières : barèmes respectés, absence distinguée du zéro, séries complètes soumises à la validation du directeur pédagogique avant toute publication.

## Parcours et présentation

Évaluations par classe et période avec barèmes, grille de saisie par élève, état de complétude, soumission de série.

Recherche et ordre • Période, classe, matière.

Informations à afficher • Évaluation, barème, coefficient, notes, absents, complétude, état de soumission.

Téléphone • Grille de saisie simplifiée par élève, complétude toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Classe, matière, date, barème | Hors affectation refusé |
| Note | Oui par élève évalué | Dans le barème | Hors barème refusée au champ |
| Absent à l’évaluation | Distinct du zéro | État « absent » motivé si connu | Zéro par défaut interdit |
| Période | Lecture | Ouverte à la saisie | Verrouillée : saisie interdite nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les notes | Enregistre en brouillon de série | Hors barème bloqué ligne par ligne |
| Marquer un absent | État distinct sans note | Jamais converti en zéro |
| Soumettre la série | Transmet au directeur pédagogique | Complétude vérifiée avant envoi |
| Corriger après retour | Nouvelle version de série | L’ancienne soumission reste au journal |

## Règle de décision

Créer une évaluation pour une classe et une matière affectées ; saisir les notes en distinguant absence et zéro ; soumettre la série à la direction pédagogique. Après validation et publication, chaque élève reçoit son résultat individuel. Valider seul ses notes pour publication est interdit quand le visa est requis.

Habilitation • Saisir et soumettre dans ses classes ; valider : le directeur pédagogique.

Destinataires • Direction pédagogique à la soumission ; élèves et parents liés seulement après publication validée.

## Permissions, cumul et délégations

En cumul R11, la validation de ses propres séries suit la règle de séparation de l’école et reste tracée en deux contextes.

## Validation directe et par email

Soumission directe ; validation R11 selon les canaux configurés de l’école.

## Variantes selon la taille

Petite école : séries courtes soumises au directeur-enseignant lui-même vu sous l’autre contexte. Grande école : soumissions par période et par classe.

## Exemple de travail

Évaluation de mathématiques /20 en 6e A : 24 notes saisies, 1 absent marqué distinctement, 1 zéro réel ; série soumise complète, validée, publiée — chaque élève voit son seul résultat.

## Erreurs, notifications, historique et mobile

Note hors barème refusée sans perdre la grille. Notifications de soumission et de retours. Historique des versions de séries. Mobile : saisie par élève avec complétude visible.

## Contrôles de recette

1. Saisir 21/20 : refus au champ, ligne conservée pour correction.
2. Absent converti en zéro par défaut : impossible par construction.
3. Publier sa série sans validation requise : bouton absent, refus par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-01 · Tableau enseignant

---

