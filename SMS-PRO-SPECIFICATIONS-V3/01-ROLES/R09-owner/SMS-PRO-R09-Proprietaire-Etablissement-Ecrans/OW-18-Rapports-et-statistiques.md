# Rapports et statistiques

<!--ID:OW-18-->
<!--NAV:Pages du propriétaire-->

`/school/reports` · ROUTE CIBLE PROPOSÉE

Quels états datés produire, avec quels filtres écrits en en-tête, sans jamais contourner une habilitation ?

## Définition et objectif

Production d’états de gestion de l’école : synthèses datées, exports autorisés avec filtres et périmètre en en-tête, diffusions programmées vers des destinataires figés.

## Parcours et présentation

Catalogue de rapports, constructeur filtré avec aperçu, historique des générations et diffusions.

Recherche et ordre • Date de génération décroissante.

Informations à afficher • Rapport, période, filtres, périmètre, auteur, date, destinataires.

Téléphone • Cartes par rapport.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Rapport | Oui | Catalogue de l’école | Rapport inconnu refusé |
| Filtres | Selon le rapport | Périodes et périmètres bornés | Source hors habilitation : rapport refusé en bloc |
| Destinataires programmés | Si diffusion | Personnes nommées figées | Modification de liste = nouvelle diffusion à valider |
| Format | Oui | PDF ou CSV selon le rapport | Format non défini refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu | Premières lignes du périmètre exact | Aucun fichier créé |
| Générer | Produit le fichier daté avec en-tête | Droits de chaque source vérifiés |
| Exporter | Télécharge le fichier généré | Journalisé avec périmètre et lignes |
| Programmer une diffusion | Envoie aux destinataires figés aux dates choisies | Liste modifiée = nouvelle programmation |

## Règle de décision

Un rapport croisant plusieurs sources hérite de l’habilitation de chacune : une source interdite refuse le rapport entier, jamais un résultat tronqué en silence.

Habilitation • Générer et exporter selon les droits des sources ; PDFs officiels selon leurs règles.

Destinataires • Destinataires nommés des diffusions ; auteur sur les échecs.

## Permissions, cumul et délégations

L’Owner génère les états de son école ; il délègue la préparation sans élargir les sources accessibles au délégué.

## Validation directe et par email

NON APPLICABLE — génération confirmée dans la page ; les diffusions programmées sont tracées.

## Variantes selon la taille

Petite école : états simples de l’Owner. Grande école : diffusions programmées aux directions de service.

## Exemple de travail

État mensuel de novembre généré avec en-tête « DEMO1 · novembre 2026 · filtres… · 48 lignes » ; la source santé est absente car hors habilitation du demandeur — le rapport est refusé en bloc, pas amputé.

## Erreurs, notifications, historique et mobile

Source indisponible : génération refusée avec la source nommée. Historique des générations conservé. Mobile : aperçu en cartes.

## Contrôles de recette

1. Rapport multi-sources avec une source interdite : refus global expliqué.
2. Diffusion programmée puis changement de destinataire : nouvelle validation exigée.
3. Fichier égal à l’aperçu relu, en-tête présent.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-13 · Pilotage financier
- OW-14 · Pilotage pédagogique

---

