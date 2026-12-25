# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quelles capacités par niveau les écoles déclarent-elles pour préparer les plans de structure ?

## Définition et objectif

Lecture des capacités et tensions d’admission utiles aux décisions de structure (ouverture de classes, cycles) côté groupe. Aucune candidature individuelle n’est lisible.

## Parcours et présentation

Tableau école × niveau : capacité, candidatures, admis, places.

Recherche et ordre • Places croissantes.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions | Hors domaine : absente |
| Niveau | Non | Déclaré | Non enseigné : cellule dédiée |
| Campagne | Oui | En cours par défaut | Close : lecture seule |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Aucun dossier nominatif |
| Filtrer par statut | Filtre du tableau | Pagination réinitialisée |
| Exporter CSV | INTERDIT pour R04 sur ce domaine | Bouton absent ; refus par URL |

## Règle de décision

Les totaux excluent les écoles sans consentement admissions et nomment le nombre d’exclusions.

Habilitation • Lecture seule (`group.admissions.read` de son périmètre) ; export : INTERDIT.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

R04 lit les capacités ; il ne décide aucune admission et n’exporte pas ce domaine.

## Validation directe et par email

NON APPLICABLE — consultation.

## Variantes selon la taille

École unique : ses niveaux. Grand groupe : tensions comparées par niveau commun.

## Exemple de travail

DEMO1 6e : 96 places, 141 candidatures. DEMO2 sans campagne : « Campagne non ouverte ».

## Erreurs, notifications, historique et mobile

Filtre sans résultat distinct de l’état vide. Aucune notification automatique. Mobile : cartes.

## Contrôles de recette

1. Export tenté par R04 : refus, aucun fichier.
2. École hors domaine : absente des totaux, exclusion nommée.
3. Détail sans donnée nominative.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe

---

