# Devoirs et contenus

<!--ID:ENS-03-->
<!--NAV:Pages enseignant-->

`/portal/teacher/homework`

Quel devoir est publié, qui a rendu, et quelles corrections restent à rendre aux élèves ?

## Définition et objectif

Création des devoirs et contenus par classe affectée : consignes, échéances, pièces, suivi des rendus, corrections avec retours individualisés publiés aux élèves concernés.

## Parcours et présentation

Liste des devoirs par classe avec états de rendu, détail d’un devoir avec rendus et corrections, historique.

Recherche et ordre • Échéance croissante ; classe.

Informations à afficher • Classe, devoir, échéance, rendus, corrections, retours.

Téléphone • Cartes par devoir ; correction en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe et matière | Oui | Affectées de l’enseignant | Hors affectation refusé |
| Consigne | Oui | Texte et pièces autorisées | Vide refusée |
| Échéance | Oui | Date/heure futures à la création | Passée refusée hors rattrapage |
| Rendu élève | Lecture | Fichier déposé par l’élève | Retard nommé, jamais masqué |
| Correction | À la correction | Note éventuelle du barème et retour | Retour vide si correction publiée refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer un devoir | Publie la consigne à la classe | Aucun élève hors classe destinataire |
| Voir les rendus | Liste des dépôts datés | Retards nommés |
| Corriger et retourner | Publie le retour à l’élève concerné | Note seulement si le barème du devoir le prévoit |
| Prolonger une échéance | Nouvelle date tracée pour la classe ou un élève nommé | Historique conservé |

## Règle de décision

Un devoir n’est visible que par les élèves de la classe affectée ; la correction est publiée à l’élève destinataire seulement.

Habilitation • Créer et corriger dans ses classes et matières.

Destinataires • Élèves de la classe pour consignes ; chaque élève pour son retour.

## Permissions, cumul et délégations

Les contenus partagés entre enseignants restent dans leurs classes ; aucun accès aux classes d’un collègue sans affectation.

## Validation directe et par email

Publication de consigne directe tracée ; les notes éventuelles du devoir suivent le circuit des évaluations quand elles comptent pour la moyenne.

## Variantes selon la taille

Petite école : devoirs de toutes les classes de l’enseignant unique. Grande école : files de corrections par échéance.

## Exemple de travail

Devoir de fractions pour le 16/01/2027 : 24 rendus sur 26, 2 en retard nommés ; corrections publiées élève par élève avec retour écrit et, pour 1 rendu, demande de refaire une partie.

## Erreurs, notifications, historique et mobile

Dépôt élève corrompu signalé à l’enseignant sans correction fantôme. Notifications de rendus. Historique des versions de consignes. Mobile : corrections en cartes.

## Contrôles de recette

1. Publier un devoir à une classe non affectée : refus.
2. Retour publié à un mauvais élève : impossible par construction (destinataire lié au rendu).
3. Prolongation : nouvelle échéance datée, ancienne conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-04 · Évaluations et notes

---

