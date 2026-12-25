# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel extrait d’audit télécharger, masqué, sur quel filtre relu à l’instant ?

## Définition et objectif

Seul domaine exportable par R07 : le journal d’audit, en extrait masqué du filtre choisi, avec en-tête de périmètre. Les exports de domaines métiers restent interdits à l’auditeur.

## Parcours et présentation

Domaine « Audit » verrouillé pour R07, filtres du journal repris, aperçu des premières entrées, récapitulatif des masquages.

Recherche et ordre • Filtre du journal / aperçus prêts.

Informations à afficher • Période, filtres, colonnes masquées, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Audit pour R07 | Autre domaine absent des choix et refusé par URL |
| Filtres | Non | Ceux du journal | Incohérents refusés |
| Colonnes | Oui | Métadonnées et valeurs autorisées, secrets exclus | Colonne secrète impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières entrées du filtre exact | Droit de lecture d’audit |
| Exporter CSV | Extrait masqué téléchargé | Droit d’export d’audit ; aucun fichier partiel en échec |
| Réinitialiser | Filtre par défaut | Aucune écriture |

## Règle de décision

Le fichier égale le filtre relu ; l’en-tête liste filtres, masquages, auteur et date ; l’export lui-même entre au journal.

Habilitation • `group.audit.export` seulement.

Destinataires • Aucun envoi automatique ; usage externe uniquement sur décision de R02 hors produit.

## Permissions, cumul et délégations

Aucun export métier ; le journal reste la seule sortie de contrôle.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : extrait complet possible. Grand groupe : filtres par école, auteur et période exigés pour les gros volumes.

## Exemple de travail

Extrait « restrictions de mandats, janvier 2027 » : 4 entrées, aucun secret, en-tête avec filtres et masquages.

## Erreurs, notifications, historique et mobile

Filtre vide : refus motivé, jamais de fichier vide. Échec : trace au journal. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance choisi par URL : absent et refusé.
2. Fichier témoin : aucun secret ni donnée individuelle.
3. Entrée de l’export retrouvée au journal suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe
