# Passages, PAI et stock

<!--ID:INF-02-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Le passage est-il consigné, le PAI à jour, le stock tracé — sans jamais exposer le clinique au-delà du besoin ?

## Définition et objectif

Exploitation du dossier de santé logiciel : contacts d’urgence vérifiés et datés, passages et soins consignés (sans protocole médical du produit), plans d’accueil individualisés versionnés d’après les pièces transmises, stock de médicaments tenu par mouvements, habilitations sanitaires suivies.

## Parcours et présentation

Dossiers élèves en accès habilité seulement, PAI par échéance, stock par produit avec mouvements, habilitations du personnel soignant.

Recherche et ordre • Échéance PAI croissante ; produit pour le stock.

Informations à afficher • Contact d’urgence, passage horodaté, soin consigné, PAI et version, produit, quantité, mouvement, habilitation et échéance.

Téléphone • Cartes par passage et produit ; contenus cliniques masqués hors détail habilité.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contact d’urgence | Oui pour transmettre | Personne habilitée nommée, vérifiée le cas échéant | Non vérifiée : transmission bloquée nommée |
| Passage | Oui | Date/heure, motif consigné sobrement, suite | Motif inventé refusé en conception |
| Soin consigné | Si applicable | Acte réalisé et heure, d’après la pratique de l’infirmier | Aucun protocole du produit |
| PAI | Si applicable | Pièce source, version, échéance, consignes du service | PAI sans pièce source signalé comme incomplet |
| Mouvement de stock | Oui | Entrée/sortie datée, quantité | Stock négatif refusé |
| Habilitation | Oui pour soigner | Autorité et échéance | Expirée : consignation bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer un passage | Consigne et programme le suivi | Habilitation valide exigée |
| Mettre à jour un contact | Nouvelle vérification datée | L’ancien contact reste à l’historique |
| Activer / réviser un PAI | Versionne les consignes du service | Pièce source jointe |
| Mouvement de stock | Entrée ou sortie tracée | Seuil bas signalé |
| Transmettre | Message minimal au nommé | Destinataire et contenu tracés au dossier |

## Règle de décision

Consigner le passage dans le dossier confidentiel et transmettre uniquement le message nécessaire ; programmer le suivi et tracer le destinataire de la communication.

Habilitation • Contenu clinique réservé aux habilitations santé valides ; personnel sans habilitation : états neutres seulement.

Destinataires • Familles et services nommés, au minimum nécessaire.

## Permissions, cumul et délégations

Aucune délégation de contenu clinique hors habilitation ; les transmissions d’urgence suivent les personnes habilitées du dossier.

## Validation directe et par email

NON APPLICABLE — consignation directe ; les PAI structurants peuvent suivre la règle de l’école si elle est configurée.

## Variantes selon la taille

Petite école : dossier tenu par le désigné habilité. Grande école : PAI par site, stocks par infirmerie.

## Exemple de travail

PAI d’un élève asthmatique (pièce transmise par la famille) versionné avec consignes du service et échéance de révision au 01/03/2027 ; en janvier, alerte d’échéance et stock du produit concerné suivi par mouvements.

## Erreurs, notifications, historique et mobile

Contact d’urgence manquant nommé avant toute transmission nominative. Historique confidentiel des versions. Mobile : masquage par défaut, détail seulement en session habilitée.

## Contrôles de recette

1. Élève sans contact d’urgence vérifié : transmission nominative bloquée avec le motif.
2. Sortie de stock rendant la quantité négative : refusée.
3. Habilitation expirée de l’infirmier : consignation bloquée, transmission au suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- INF-01 · Infirmerie du jour

---

