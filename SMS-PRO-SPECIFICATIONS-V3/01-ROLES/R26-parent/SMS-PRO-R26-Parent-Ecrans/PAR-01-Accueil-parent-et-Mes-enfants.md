# Accueil parent et Mes enfants

<!--ID:PAR-01-->
<!--NAV:Pages parent-->

`/portal/parent` · `/portal/parent/children`

Quels enfants, quelles écoles, et qu’y a-t-il de nouveau pour l’enfant sélectionné aujourd’hui ?

## Définition et objectif

Point de départ familial multi-enfants et multi-écoles : sélecteur d’enfant permanent, synthèse de l’enfant sélectionné (résultats récents publiés, présence du jour, factures à payer, autorisations en attente, messages non lus). Changer d’enfant recharge tout le contexte.

## Parcours et présentation

Sélecteur d’enfant en tête avec école de chaque lien, cartes de synthèse de l’enfant sélectionné, alertes datées.

Recherche et ordre • Enfant sélectionné d’abord ; aucun mélange inter-enfants.

Informations à afficher • Mes enfants, résultats récents publiés, présences du jour, factures à payer, messages non lus, autorisations en attente.

Téléphone • Sélecteur en pastilles, cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Enfant sélectionné | Oui si plusieurs liens | Liens vérifiés actifs | Lien expiré : absent des choix avec mention |
| École du lien | Lecture | École de l’enfant | Hors lien : aucun accès |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Changer d’enfant | Recharge intégralement le contexte | Brouillon parental en cours proposé à l’enregistrement |
| Ouvrir un bulletin | Document publié de l’enfant sélectionné | Publié seulement |
| Payer une facture | Parcours de paiement de la famille | Solde revérifié au clic |
| Répondre à une autorisation | Page des autorisations de l’enfant | Pièces lues avant décision |

## Règle de décision

Un autre enfant ou un lien familial expiré ne doit pas être accessible : le sélecteur ne propose que les liens vérifiés actifs, et un lien mémorisé d’un enfant retiré refuse l’accès sans donnée.

Habilitation • Ses enfants liés vérifiés uniquement.

Destinataires • Interne au compte parent ; l’école reçoit ses actes (paiements, autorisations, messages).

## Permissions, cumul et délégations

Plusieurs écoles = plusieurs contextes cloisonnés dans le même compte ; aucun croisement de données entre fratries au-delà des factures familiales prévues par l’école.

## Validation directe et par email

NON APPLICABLE — consultation ; les actes suivent leurs pages.

## Variantes selon la taille

Un enfant : contexte unique. Plusieurs enfants/écoles : sélecteur et rechargements complets.

## Exemple de travail

Sara sélectionne Adam (DEMO1) : présence du jour, facture de 10 000 MAD à payer, autorisation de sortie en attente. Elle bascule sur Lina (DEMO2) : tout l’écran change d’école, aucun chiffre d’Adam ne subsiste.

## Erreurs, notifications, historique et mobile

Lien retiré pendant la session : contexte vidé avec le motif. Alertes par enfant et par école. Historique des accusés conservé. Mobile : sélecteur compact, cartes.

## Contrôles de recette

1. Changer d’enfant avec un message en brouillon : sauvegarde proposée, aucun envoi mélangé.
2. Ouvrir par URL l’enfant d’une fratrie retirée : refus sans donnée.
3. Cartes = mêmes chiffres que les pages détaillées de l’enfant sélectionné.
4. Rejouer les cinq essais communs.


---

