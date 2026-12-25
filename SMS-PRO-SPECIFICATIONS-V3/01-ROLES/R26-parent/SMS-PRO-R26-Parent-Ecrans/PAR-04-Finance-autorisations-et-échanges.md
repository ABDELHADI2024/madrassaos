# Finance, autorisations et échanges

<!--ID:PAR-04-->
<!--NAV:Pages parent-->

Finance et factures · Autorisations · Messagerie · Notifications · Profil

Que dois-je payer, à quoi ai-je consenti, et comment échanger avec l’école de mon enfant ?

## Définition et objectif

Actes familiaux : consultation et paiement des factures des enfants avec reçus, autorisations parentales à donner ou refuser, messagerie avec les enseignants et le secrétariat des enfants liés, notifications et profil.

## Parcours et présentation

Factures par enfant et par école avec soldes, file des autorisations en attente avec pièces, conversations par enfant, notifications datées, profil du responsable légal.

Recherche et ordre • Échéance croissante pour factures et autorisations.

Informations à afficher • Factures, soldes, reçus ; autorisations et échéances ; conversations ; notifications ; profil.

Téléphone • Paiement guidé en une colonne ; autorisations avec pièces en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Facture | Lecture | Enfant sélectionné, solde exact | Facture d’une autre famille inaccessible |
| Paiement | Oui pour payer | Montant ≤ solde, moyen configuré | Dépassement bloqué sauf trop-perçu prévu |
| Autorisation : décision | Oui | Consentir ou refuser | Sans lecture des pièces : confirmation exigée |
| Message | Oui pour écrire | Conversation liée à l’enfant | Correspondant hors lien refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Payer | Règle le solde ou un acompte selon la règle | Reçu immédiat, solde recalculé |
| Consenter / refuser | Décision datée avec accusé | Première décision valable par version |
| Écrire à l’école | Message dans la conversation de l’enfant | Pièces autorisées seulement |
| Télécharger un reçu | Preuve du paiement | Ses paiements seulement |

## Règle de décision

Choisir l’enfant, lire l’objet, la date et les pièces ; accepter ou refuser avec le mode autorisé en confirmant son identité ; recevoir un accusé. Le responsable de l’activité voit la décision pour cet enfant. Un paiement confirmé en ligne solde la facture une seule fois ; un échec se retente sans doublon.

Habilitation • Payer et consentir pour ses enfants liés seulement.

Destinataires • Finance et école à chaque acte ; accusés au parent.

## Permissions, cumul et délégations

Plusieurs responsables légaux liés au même enfant agissent chacun sous leur identité ; les décisions contradictoires simultanées suivent la règle de l’école (première décision valable affichée aux autres responsables selon leurs liens).

## Validation directe et par email

Autorisation : réponse directe dans le portail ou lien personnel selon la configuration de la demande ; identité confirmée avant l’acte. Paiement : confirmation du prestataire configuré.

## Variantes selon la taille

Un enfant : parcours simple. Fratrie multi-écoles : factures et autorisations cloisonnées par enfant et école.

## Exemple de travail

Solde de 10 000 MAD payé en ligne le 16/01/2027 : reçu téléchargeable, solde à zéro dans le portail et en finance le jour même ; autorisation de sortie du 20/01 consentie après lecture des pièces, accusé reçu par l’école pour Adam seul.

## Erreurs, notifications, historique et mobile

Paiement échoué : facture toujours due, nouvelle tentative sans doublon. Lien expiré sur une autorisation : refus avec la voie de régularisation. Historique des actes conservé. Mobile : paiement et consentement en parcours guidés.

## Contrôles de recette

1. Consentir sans avoir ouvert les pièces : confirmation bloquée jusqu’à lecture.
2. Payer deux fois la même facture : seconde tentative bloquée par le solde nul.
3. Message à une école sans enfant lié : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-01 · Accueil parent et Mes enfants

---

