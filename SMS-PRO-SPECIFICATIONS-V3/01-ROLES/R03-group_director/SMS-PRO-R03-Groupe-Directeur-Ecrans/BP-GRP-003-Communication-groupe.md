# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce opérationnelle publier, à quelles écoles, avec combien de destinataires dans chacune ?

## Définition et objectif

Création et publication des annonces opérationnelles du groupe par le directeur du groupe, avec récapitulatif des destinataires par école avant envoi. Les annonces de gouvernance (politiques) restent préparées par R02 ; celles-ci coordonnent le quotidien (rentrées, échéances, consignes communes).

## Parcours et présentation

Liste des annonces, formulaire « Nouvelle annonce », détail avec acheminement par école.

Recherche et ordre • Date, priorité, état / programmées en tête.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes titre/état ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs, au moins une | « Sélectionnez au moins un établissement du groupe » |
| Priorité | Oui | Basse, Normale, Haute, Urgente | Valeur invalide refusée |
| Date | Non | À partir d’aujourd’hui | Date passée refusée |
| Destinataires par école | Calculé | Nombre lu avant publication | École retirée : blocage et récapitulatif rouvert |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Ouvre le formulaire sans écrire | Droit de création du rôle |
| Publier | Récapitulatif lu, puis émission | Droit de publication ; refus si une cible a quitté le groupe |
| Brouillon | Conserve sans publier | Jamais visible des destinataires |
| Archiver | Retire des listes courantes | Seulement ses brouillons ou avec la borne déléguée ; confirmation |

## Règle de décision

Publier fige titre, contenu, écoles et nombres affichés. Un changement utile après publication donne une nouvelle annonce liée.

Habilitation • Créer, publier, archiver ses brouillons ; jamais au nom d’une école.

Destinataires • Responsables des écoles cibles ; auteur en cas d’échec partiel.

## Permissions, cumul et délégations

R03 publie les annonces opérationnelles dans son mandat. Une annonce engageant une politique nouvelle est transmise à R02 avant publication.

## Validation directe et par email

Publication directe confirmée par le récapitulatif. Si la politique du groupe impose un visa aux annonces urgentes, l’accord de R02 est requis selon le canal configuré.

## Variantes selon la taille

École unique : destinataires d’une école. Grand groupe : contrôle école par école et relance ciblée des échecs sans republier.

## Exemple de travail

Annonce « Ouverture des inscriptions 2027-2028 le 08/01/2027 » : DEMO1 412 destinataires, DEMO2 268. Échec email sur 3 adresses de DEMO2 : relance ciblée, annonce inchangée.

## Erreurs, notifications, historique et mobile

Échec partiel visible par école. Double clic : un seul envoi. Notifications aux écoles cibles et à l’auteur en cas d’échec. Historique conservé après archivage. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Retirer une cible pendant la rédaction : publication bloquée, texte conservé.
2. Titre trop court : refus au champ, brouillon conservé.
3. Échec sur une école : relance sans doublon.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

