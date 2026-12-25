# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Les annonces publiées correspondent-elles aux droits de publication et aux destinataires affichés ?

## Définition et objectif

Lecture des annonces du groupe pour contrôler auteur, droit de publication, écoles cibles et résultats d’envoi journalisés. R07 ne crée, ne publie et n’archive rien.

## Parcours et présentation

Liste des annonces en lecture, détail avec destinataires par école et acteur.

Recherche et ordre • Date décroissante.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat, auteur.

Téléphone • Cartes titre/état.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Incohérente refusée |
| Auteur | Non | Personnes du groupe | Hors périmètre absent |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir annonce | Détail et acheminement | Lecture seule |
| Rapprocher du journal | Entrées de publication correspondantes | Aucune republication possible |
| Filtrer | Restreint la liste | Aucune écriture |

## Règle de décision

Une annonce dont l’auteur ne détenait pas le droit de publication à la date d’envoi est une anomalie qualifiée transmise à R02.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune publication ni archivage pour R07.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses annonces. Grand groupe : sondage par auteur et période.

## Exemple de travail

Annonce du 08/01/2027 publiée par R03 avec droit détenu ; destinataires par école conformes au journal.

## Erreurs, notifications, historique et mobile

Annonce sans trace au journal : anomalie. Mobile : cartes.

## Contrôles de recette

1. Publier une annonce par URL : refus.
2. Auteur sans droit : anomalie référencée.
3. Destinataires affichés = journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

