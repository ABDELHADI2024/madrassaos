# Paramètres

<!--ID:OW-20-->
<!--NAV:Pages du propriétaire-->

`/school/settings`

Quelles règles de l’école appliquer — validations, notifications, remplacements — avec quel aperçu d’impact ?

## Définition et objectif

Configuration de l’école : politiques de validation par opération (canaux, seuils, décideurs), notifications et préférences, suppléances, confidentialité. Tout changement est prévisualisé (demandes et personnes touchées) avant enregistrement versionné.

## Parcours et présentation

Rubriques par domaine avec valeur en vigueur, valeur proposée et impact ; comparaison avant/après en pied de page.

Recherche et ordre • Rubrique / changements non enregistrés en tête.

Informations à afficher • Paramètre, périmètre, valeur en vigueur, auteur, date, impact.

Téléphone • Sections empilées, résumé d’impact avant confirmation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Canal email / directe par opération | Au moins un si visa obligatoire | Deux interrupteurs | Les deux désactivés : refus avec l’opération concernée |
| Seuil par opération | Configurable | Montant strict/inclusif + devise si financier | Sans devise refusé |
| Décideur / suppléant | Oui si visa | Personnes habilitées | Séparation impossible nommée |
| Préférences de notification | Non | Par type d’événement | Canal indisponible signalé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prévisualiser | Liste demandes et personnes touchées | Aucune écriture |
| Enregistrer | Applique la nouvelle version datée | Confirmation du résumé d’impact |
| Annuler | Conserve la configuration en vigueur | Brouillon perdu seulement après confirmation |
| Restaurer une version | Prépare une copie d’une ancienne configuration | Nouvelle validation si applicable |

## Règle de décision

Une configuration globale ne se propage pas silencieusement : l’aperçu nomme l’école et les opérations touchées. Une valeur par défaut de la plateforme s’applique aux nouvelles configurations, pas rétroactivement sans décision.

Habilitation • Configurer : l’Owner ; paramètres imposés par la plateforme : lecture et motif affichés.

Destinataires • Responsables touchés par un changement effectif de règle.

## Permissions, cumul et délégations

La configuration peut être préparée par l’administrateur scolaire ; l’enregistrement des règles structurantes reste à l’Owner ou à son délégué borné.

## Validation directe et par email

Les changements de règles suivent eux-mêmes la configuration en vigueur pour les opérations sensibles ; l’aperçu et la confirmation sont directs dans la page.

## Variantes selon la taille

Petite école : règles simples portées par l’Owner. Grande école : seuils et suppléances par service.

## Exemple de travail

Activer le canal direct pour les validations de dépenses < 10 000 MAD : l’aperçu liste 3 demandes en attente qui basculeront ; l’enregistrement conserve l’historique des décisions déjà rendues par email.

## Erreurs, notifications, historique et mobile

Impact mal compris : l’aperçu est obligatoire avant Enregistrer. Historique des versions de configuration consultable. Mobile : résumé d’impact avant confirmation.

## Contrôles de recette

1. Désactiver les deux canaux d’un visa obligatoire : refus, version précédente conservée.
2. Aperçu puis annulation : aucune règle modifiée.
3. Restauration : nouvelle version datée, anciennes décisions inchangées.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-11 · Validations
- OW-19 · Historique et sécurité

---

