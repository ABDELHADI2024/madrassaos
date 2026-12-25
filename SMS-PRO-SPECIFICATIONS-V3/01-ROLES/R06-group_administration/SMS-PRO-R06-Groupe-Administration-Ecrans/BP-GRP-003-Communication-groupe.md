# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce administrative de rentrée publier, à quelles écoles et à quels destinataires comptés ?

## Définition et objectif

Annonces administratives du groupe (calendriers de rentrée, campagnes de dossiers, échéances communes) avec récapitulatif des destinataires par école.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |
| Date / priorité | Oui | Futur ou aujourd’hui | Valeurs invalides refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Droit de publication |
| Brouillon | Conserve sans publier | Jamais visible |
| Voir annonce | Détail et résultats | Lecture seule |

## Règle de décision

Publier fige texte, écoles et nombres ; un correctif donne une nouvelle annonce liée.

Habilitation • Créer et publier les annonces administratives.

Destinataires • Écoles cibles ; auteur en échec partiel.

## Permissions, cumul et délégations

Annonces administratives seulement ; le reste suit les domaines compétents.

## Validation directe et par email

Publication directe après récapitulatif ; visa éventuel selon la politique du groupe.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

« Dossiers de réinscription à compléter avant le 28/02/2027 » : destinataires comptés par école avant envoi.

## Erreurs, notifications, historique et mobile

Échec par école visible. Double clic sans doublon. Notifications aux cibles. Historique conservé. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Cible retirée pendant la rédaction : blocage, texte conservé.
2. Publication avec récapitulatif non lu : impossible, la confirmation exige l’affichage des nombres.
3. Échec partiel relancé sans republier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

