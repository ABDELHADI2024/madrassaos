# Historique et sécurité

<!--ID:OW-19-->
<!--NAV:Pages du propriétaire-->

`/school/audit`

Qui a fait quoi dans mon école, avec quel rôle, quel résultat — et quelle anomalie signaler ?

## Définition et objectif

Journal de l’école en lecture seule : actions sensibles et courantes tracées (auteur réel, fonction exercée, délégation, objet, version, motif, résultat), signaux de sécurité et exports d’audit masqués.

## Parcours et présentation

Filtres période, personne, fonction, domaine, type ; chronologie récente ; détail d’une entrée avec avant/après autorisés.

Recherche et ordre • Date décroissante.

Informations à afficher • Auteur, rôle, mandat/délégation, heure, objet, résultat, canal.

Téléphone • Chronologie en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Incohérente refusée |
| Personne / fonction | Non | Acteurs de l’école | Hors périmètre absent |
| Domaine / type | Non | Familles d’événements | Valeur invalide refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la preuve | Détail en lecture seule | Secrets jamais affichés |
| Signaler une anomalie | Transmet à la plateforme ou au groupe selon le périmètre | Aucune correction ici |
| Exporter un extrait | CSV masqué du filtre | Droit distinct ; lignes confirmées |
| Filtrer | Reconstitue la chronologie | Aucune écriture |

## Règle de décision

Le journal prouve et ne se réécrit pas. Une correction se fait par une nouvelle décision tracée sur l’écran métier. L’identité de l’auteur subsiste après son départ.

Habilitation • Lire : Owner ; exporter : droit distinct tracé.

Destinataires • Plateforme ou groupe uniquement sur signalement explicite ; aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture de son école seulement. La trace distingue le contexte exercé en cas de cumul.

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

Petite école : journal court relu par l’Owner. Grande école : filtres par service et revues périodiques.

## Exemple de travail

Revue du 10/01/2027 : restriction d’une délégation à 09:14 retrouvée avec auteur, rôle, motif et résultat ; export masqué généré sans aucun secret.

## Erreurs, notifications, historique et mobile

Période vide distincte d’un refus. Tentatives d’écriture au journal refusées et signalées. L’export crée sa propre trace. Mobile : chronologie en cartes.

## Contrôles de recette

1. Modifier une entrée par URL : refus.
2. Action d’un collaborateur parti : preuve lisible avec rôle d’époque.
3. Export témoin sans secret ni lien.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-09 · Rôles et autorisations
- OW-20 · Paramètres

---

