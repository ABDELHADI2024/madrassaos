# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état de pilotage télécharger, sur quel domaine, avec quel périmètre relu à l’instant ?

## Définition et objectif

Export des agrégats de pilotage par domaine (admissions, finance, pédagogie, RH) avec aperçu, récapitulatif de périmètre et nombre de lignes avant téléchargement. L’audit complet n’est pas un domaine d’export de R03 au-delà de ses propres actions.

## Parcours et présentation

Sélection du domaine et des écoles consenties, période, colonnes du domaine, aperçu, récapitulatif.

Recherche et ordre • Domaine, période / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, format, lignes.

Téléphone • Sections empilées, aperçu en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions, finance, pédagogie, RH | Sans droit du domaine : absent des choix |
| Écoles | Oui | Consenties au domaine | Retirée entre aperçu et export : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Colonnes | Oui | Celles du domaine, jamais individuelles | Colonne interdite proposée acceptée par erreur : refus avant génération |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre exact | Droit de lecture du domaine |
| Exporter CSV | Périmètre recalculé, lignes confirmées, téléchargement | Droit d’export du domaine ; aucun fichier partiel en échec |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; l’en-tête nomme domaine, période, écoles incluses et exclues avec motifs, auteur et date.

Habilitation • Droit d’export par domaine détenu par R03 dans son mandat.

Destinataires • Aucun envoi automatique ; export journalisé.

## Permissions, cumul et délégations

Exports bornés aux consentements. Le cumul local n’ajoute aucun domaine de groupe.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page sur le récapitulatif.

## Variantes selon la taille

École unique : fichier de cette école. Grand groupe : en-tête d’exclusions détaillé par école.

## Exemple de travail

Export finance T1 2026-2027 : DEMO1 seule en MAD, DEMO2 exclue (domaine non consenti) nommée dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé, jamais de fichier vide déguisé. Échec : aucun téléchargement, trace au journal. Mobile : formulaire empilé.

## Contrôles de recette

1. Changement de périmètre entre aperçu et export : fichier conforme au nouveau récapitulatif.
2. Domaine sans droit : absent et refus par URL.
3. Fichier témoin sans données individuelles.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-004 · Finance groupe
