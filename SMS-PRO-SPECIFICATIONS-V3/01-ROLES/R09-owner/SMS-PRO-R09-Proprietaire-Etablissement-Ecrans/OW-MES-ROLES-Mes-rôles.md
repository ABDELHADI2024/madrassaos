# Mes rôles

<!--ID:OW-MES-ROLES-->
<!--NAV:Pages du propriétaire-->

`/school/dashboard` (accès par le sélecteur permanent)

Comment passer d’une fonction à l’autre sans déconnexion, sans perdre un brouillon et sans jamais mélanger les périmètres ?

## Définition et objectif

« Mes rôles » est le sélecteur permanent des contextes valides d’une même personne : fonctions professionnelles de son école, contexte de groupe éventuel, portails famille si le lien personnel vérifié existe. Il rend visible ce qui est actif, ce qui est indisponible et pourquoi, et il journalise chaque changement de contexte.

## Parcours et présentation

Liste des contextes avec école ou groupe, rôle, état (actif, suspendu, module désactivé, habilitation manquante) et motif d’indisponibilité lisible. Le contexte actif est toujours affiché en barre supérieure avec l’année scolaire.

Recherche et ordre • Contexte actif en tête, puis ordre des espaces.

Informations à afficher • Rôles visibles, rôles indisponibles et motifs, modules inactifs, délégations en cours avec échéances.

Téléphone • Liste en cartes, changement en deux touches maximum.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contexte choisi | Oui | Parmi les contextes valides de la personne | Contexte suspendu ou révoqué : choix refusé avec le motif |
| Brouillon en cours | À la proposition | Enregistré, abandonné ou conservé pour reprise selon la page | Perte silencieuse interdite : confirmation exigée |
| Motif de retour | Non | Retour au contexte précédent après une action | Aucun effet sur les droits |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Changer de contexte | Propose de sauver le brouillon, puis recharge listes, indicateurs, boutons et notifications du nouveau périmètre | Refusé si le contexte cible vient d’être révoqué ; confirmation affichée |
| Voir les délégations actives | Liste bornée avec dates et plafonds | Lecture seule depuis le sélecteur |
| Retour | Revient au contexte précédent | Les brouillons du contexte quitté restent conservés selon leur page |

## Règle de décision

Changer de rôle ne crée aucun droit : il active seulement un contexte déjà attribué, avec ses limites propres. La révocation d’un rôle pendant une session retire immédiatement ses boutons et ses exports et fait échouer l’envoi d’un brouillon ouvert à ce titre ; les autres contextes valides sont conservés. Les notifications du nouveau contexte remplacent celles de l’ancien ; les non-lues de l’ancien contexte restent comptées dans leur propre espace.

Habilitation • Chaque contexte revérifié au changement et à chaque action sensible.

Destinataires • Aucun envoi au simple changement ; le changement est journalisé.

## Permissions, cumul et délégations

L’Owner seul voit ses fonctions professionnelles dans le même sélecteur, sans second compte. Un cumul n’additionne jamais les périmètres : la trace cite le contexte exercé. Les délégations reçues apparaissent avec leur délégant, leur borne et leur échéance.

## Validation directe et par email

NON APPLICABLE — le sélecteur ne valide rien ; il active des contextes déjà accordés.

## Variantes selon la taille

Petite école : fonctions de l’Owner seul listées comme contexte unique. Grande école : contextes par service avec suppléances. Groupe : contextes groupe et école séparés même pour la même personne.

## Exemple de travail

Ahmed, Owner de DEMO1 et directeur nommé, ouvre « Mes rôles » : contexte Owner (décisions structurantes), contexte Directeur (opérationnel). Il passe en Directeur avec un brouillon de délégation enregistré ; revenu en Owner, il retrouve le brouillon à l’identique.

## Erreurs, notifications, historique et mobile

Contexte révoqué pendant l’affichage : la liste se rafraîchit avec le motif. Historique des changements de contexte au journal. Mobile : cartes.

## Contrôles de recette

1. Changer de contexte avec un formulaire modifié non enregistré : proposition de sauvegarde, aucune perte silencieuse.
2. Révoquer un rôle pendant la session : boutons et liens refusés sans donnée du rôle retiré.
3. Retour par le lien précédent après changement : contexte revérifié avant affichage.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord

---

