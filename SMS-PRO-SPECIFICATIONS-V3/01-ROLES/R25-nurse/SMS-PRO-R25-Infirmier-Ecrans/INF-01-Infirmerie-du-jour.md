# Infirmerie du jour

<!--ID:INF-01-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Qui est passé, quelles urgences suivent, quels PAI et stocks demandent une action ?

## Définition et objectif

Pilotage confidentiel du jour : passages en cours, urgences ouvertes, PAI actifs et échéances, stock bas, contacts d’urgence manquants — affichés au seul niveau nécessaire par rôle.

## Parcours et présentation

Files par état (en cours, à transmettre, suivi programmé), alertes d’échéance et de stock, contacts manquants nommés.

Recherche et ordre • Heure croissante pour les passages ; urgence d’abord.

Informations à afficher • Passages du jour, urgences, PAI actifs, stock, alertes.

Téléphone • Cartes par passage, contenu clinique jamais en liste.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Habilitation santé | Oui pour ouvrir | Valide et non expirée | Expirée : accès clinique refusé, états neutres seuls |
| Élève passé | Oui pour consigner | Identité vérifiée | Non identifié : passage non consignable nominativement dans le produit (procédure de l’école hors produit) |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un passage | Dossier confidentiel de l’élève | Habilitation santé exigée |
| Transmettre le nécessaire | Message minimal au destinataire nommé | Destinataire tracé |
| Programmer un suivi | Échéance dans le dossier | Visible au seul habilité |
| Voir les stocks bas | Mouvements récents | Commande selon la règle de l’école |

## Règle de décision

Vérifier l’identité de l’élève et les personnes habilitées à être contactées avant toute consignation nominative.

Habilitation • Contenu clinique : habilitation santé valide uniquement.

Destinataires • Familles et services nommés, au minimum nécessaire, tracés.

## Permissions, cumul et délégations

Aucun cumul ne donne le contenu clinique sans l’habilitation santé.

## Validation directe et par email

NON APPLICABLE — consignation directe confidentielle.

## Variantes selon la taille

Petite école : infirmerie à temps partiel du désigné habilité. Grande école : sites cloisonnés.

## Exemple de travail

10 h 15 : passage mal de tête consigné, famille jointe au numéro vérifié, suivi programmé le lendemain ; les enseignants ne voient que « sorti pour l’infirmerie, suivi en cours ».

## Erreurs, notifications, historique et mobile

Habilitation expirée : fermetures des contenus avec transmission au suivant habilité. Historique confidentiel conservé. Mobile : états neutres en liste, détail sur demande habilitée.

## Contrôles de recette

1. Session sans habilitation santé : aucun contenu clinique par URL directe.
2. Passage consigné : destinataire de la transmission nommé au dossier.
3. PAI expirant sous 7 jours en alerte datée.
4. Rejouer les cinq essais communs.


---

