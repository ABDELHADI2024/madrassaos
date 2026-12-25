# Messagerie, agenda et profil

<!--ID:STU-06-->
<!--NAV:Pages élève-->

Messagerie · Agenda · Notifications · Mon profil

Qui puis-je contacter dans l’école, quels événements me concernent, et quel est mon profil visible ?

## Définition et objectif

Échanges autorisés de l’élève (enseignants de ses classes, surveillant, bibliothécaire), agenda de ses événements scolaires, notifications qui le concernent, et profil limité à ses coordonnées déclarées dans le produit.

## Parcours et présentation

Conversations par correspondant autorisé, agenda par date, notifications datées, profil sobre.

Recherche et ordre • Date décroissante.

Informations à afficher • Conversations, événements, notifications, profil.

Téléphone • Cartes par conversation et événement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Correspondant | Oui | Rôles autorisés de ses classes | Hors périmètre refusé |
| Message | Oui pour écrire | Texte court | Vide refusé |
| Profil | Lecture et corrections déclarées | Coordonnées permises par l’école | Correction sensible renvoyée au secrétariat |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Écrire | Message dans la conversation autorisée | Destinataires de ses classes seulement |
| Ouvrir un événement | Détail et inscription si ouverte | Événements de ses classes |
| Marquer lu | Accuse la notification | Ses notifications seulement |
| Mettre à jour mon profil | Coordonnées permises datées | Le reste au secrétariat |

## Règle de décision

L’élève écrit dans ses conversations liées uniquement ; les messages des parents et de la famille ne transitent pas par son compte.

Habilitation • Ses conversations et son profil seulement.

Destinataires • Correspondants nommés autorisés.

## Permissions, cumul et délégations

Aucun accès à la messagerie parentale ni aux conversations d’autres élèves.

## Validation directe et par email

NON APPLICABLE — échanges directs tracés.

## Variantes selon la taille

Petite école : conversations simples multi-rôles. Grande école : conversations par matière et par service.

## Exemple de travail

Question à son enseignante de mathématiques dans la conversation de la classe, réponse publiée dans le même fil ; badge de notification effacé après lecture.

## Erreurs, notifications, historique et mobile

Correspondant hors de ses classes refusé avant envoi. Historique de ses conversations conservé selon les règles de l’école. Mobile : fils en cartes.

## Contrôles de recette

1. Écrire à un enseignant hors de ses classes : refus.
2. Lire la conversation parentale depuis le compte élève : impossible.
3. Notification marquée lue : état conservé après rechargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-01 · Accueil élève

---

