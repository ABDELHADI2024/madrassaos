# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce pédagogique publier aux écoles, avec quels destinataires vérifiés par école ?

## Définition et objectif

Annonces pédagogiques du groupe : consignes de rentrée pédagogique, campagnes d’évaluation communes, ressources partagées. Le contenu engageant une politique nouvelle est transmis à R02 avant publication.

## Parcours et présentation

Liste, formulaire, récapitulatif des destinataires par école, détail d’acheminement.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Destinataires par école | Calculé | Affiché avant publication | École retirée : blocage, récapitulatif rouvert |
| Date / priorité | Oui | Futur ou aujourd’hui ; énumération | Valeurs invalides refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création pédagogique |
| Publier | Récapitulatif lu puis émission | Droit de publication ; cible retirée = blocage |
| Brouillon | Conserve sans publier | Jamais visible des destinataires |
| Voir annonce | Détail et acheminement | Lecture seule |

## Règle de décision

Publier fige le texte et les écoles. Un correctif utile donne une nouvelle annonce liée.

Habilitation • Créer et publier des annonces pédagogiques ; archiver ses brouillons.

Destinataires • Directions et enseignants ciblés des écoles ; auteur en échec partiel.

## Permissions, cumul et délégations

Annonces pédagogiques seulement ; une consigne financière ou de gouvernance part à R02/R03/R05 selon le domaine.

## Validation directe et par email

Publication directe après récapitulatif ; visa éventuel selon la politique du groupe pour les priorités urgentes.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

« Évaluations communes de mathématiques du 12 au 16/01/2027 » : DEMO1 et DEMO2 destinataires comptés avant envoi.

## Erreurs, notifications, historique et mobile

Échec par école visible, relance sans doublon. Notifications aux écoles cibles. Historique conservé. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Cible retirée pendant la rédaction : blocage sans perte du texte.
2. Double clic Publier : un seul envoi.
3. Annonce hors domaine pédagogie transmise à R02.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

