# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce courante publier après vérification des écoles et des destinataires ?

## Définition et objectif

Publication des annonces courantes du groupe (coordination, échéances, informations pratiques) après récapitulatif des destinataires par école. Les annonces engageant une décision sont transmises au décideur compétent.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement et archivage des correspondances liées.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Rendez-vous lié | Non | Date/heure du fuseau du groupe si applicable | Passé refusé |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Annonces courantes seulement |
| Transmettre au décideur | Envoie le dossier à R02/R03 selon le domaine | Aucune publication |
| Archiver | Classe l’annonce et sa correspondance | Historique conservé |

## Règle de décision

Publier fige le texte et les destinataires ; une annonce qui annonce une décision non rendue est transmise, jamais publiée.

Habilitation • Créer et publier les annonces courantes ; archiver ses brouillons et correspondances.

Destinataires • Écoles cibles ; décideur compétent sur les transmissions.

## Permissions, cumul et délégations

Coordination et diffusion courante ; aucune gouvernance.

## Validation directe et par email

Publication directe après récapitulatif ; les décisions transmises suivent les canaux de leurs titulaires.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

Annonce « Réunion de coordination des secrétariats le 20/01/2027 » publiée aux écoles rattachées avec rendez-vous lié ; accusés archivés.

## Erreurs, notifications, historique et mobile

Échec partiel visible par école. Double clic sans doublon. Correspondances archivées avec l’annonce. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Annonce annonçant une décision non rendue : transmission forcée, publication impossible.
2. Cible retirée pendant la rédaction : blocage, texte conservé.
3. Rendez-vous passé refusé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

