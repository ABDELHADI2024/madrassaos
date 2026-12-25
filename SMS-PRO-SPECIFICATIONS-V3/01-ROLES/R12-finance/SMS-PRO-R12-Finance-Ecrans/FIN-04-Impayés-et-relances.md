# Impayés et relances

<!--ID:FIN-04-->
<!--NAV:Pages finance-->

`/school/finance` (file impayés)

Qui relancer, quand, avec quel plan d’apurement — sans jamais écrire à une mauvaise famille ?

## Définition et objectif

Suivi des soldes échus : campagnes de relance configurables par canal, plans d’apurement datés avec échéances, litiges tracés. Les relances partent aux seules familles concernées, avec leurs montants exacts.

## Parcours et présentation

File des impayés échus par ancienneté, campagnes programmées, plans en cours avec prochaines échéances.

Recherche et ordre • Retard décroissant, montant.

Informations à afficher • Famille, facture, solde, retard, dernière relance, plan éventuel.

Téléphone • Cartes impayé avec solde et retard.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui pour relancer | Canal, modèle, dates configurés | Canal sans consentement famille signalé |
| Plan d’apurement | Si accord | Échéances sommant au solde, dates futures | Somme incohérente refusée avec l’écart |
| Motif de litige | Si litige | Texte et pièces | Litige sans pièce accepté seulement comme déclaration datée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Relancer | Envoie aux seules familles échues du filtre | Aperçu des destinataires comptés avant envoi |
| Proposer un plan | Échéancier daté à la famille | Acceptation tracée avant effet sur le solde |
| Suspendre une relance | Arrête les campagnes du dossier | Litige ou plan en cours |
| Exporter les impayés | Liste datée filtrée | Droit d’export financier |

## Règle de décision

Un plan d’apurement accepté remplace les relances courantes par ses propres échéances ; un défaut sur une échéance du plan est signalé avant toute nouvelle relance globale. Les montants relancés sont ceux du solde à la date d’envoi, jamais recalculés en silence après préparation.

Habilitation • Relancer : R12 ; accorder un plan au-delà du seuil : visa.

Destinataires • Familles concernées nommément ; direction sur les volumes et plans majeurs.

## Permissions, cumul et délégations

Les campagnes sont préparées par R12 ; les plans sensibles suivent les seuils de l’école.

## Validation directe et par email

Relances directes après récapitulatif ; plans au-delà du seuil selon les canaux configurés. L’acceptation familiale du plan est tracée par son canal propre.

## Variantes selon la taille

Petite école : relances manuelles de l’Owner. Grande école : campagnes par ancienneté avec plans par famille.

## Exemple de travail

Solde de 10 000 MAD : plan accepté en 2 échéances de 5 000 MAD les 05/02/2027 et 05/03/2027 ; relance globale suspendue pour ce dossier ; défaut le 05/02 signalé avec reprise du solde intact.

## Erreurs, notifications, historique et mobile

Mauvaise famille en destinataires : aperçu nominatif avant envoi obligatoire. Échecs d’envoi par destinataire relançables. Historique des relances et plans. Mobile : cartes impayés.

## Contrôles de recette

1. Campagne incluant une famille non échue : exclue au récapitulatif, jamais relancée.
2. Plan dont les échéances ne somment pas au solde : refus avec l’écart.
3. Défaut sur plan : alerte avant nouvelle campagne.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

