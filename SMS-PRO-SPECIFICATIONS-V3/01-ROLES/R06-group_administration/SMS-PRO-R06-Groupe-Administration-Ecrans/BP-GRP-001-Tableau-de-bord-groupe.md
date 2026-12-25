# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers incomplets, quelles capacités et quelles échéances administratives bloquent la rentrée ?

## Définition et objectif

Vue administrative du pilotage : admissions en cours, dossiers incomplets par école, besoins en personnel, annonces récentes, points bloquants datés.

## Parcours et présentation

Cartes admissions/RH, tableau des écoles, file des points bloquants avec responsable local et échéance.

Recherche et ordre • Échéance croissante des points bloquants.

Informations à afficher • Établissements, admissions en cours, effectif personnel, annonces récentes.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions/RH | Hors domaine : absente |
| Période de rentrée | Oui | Campagne en cours | Close : lecture seule signalée |
| Responsable local | Pour un point bloquant | Personne identifiée côté école | Sans responsable : point non transmissible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les admissions | Détail agrégé même période | Aucun dossier nominatif |
| Créer un point bloquant | Demande datée au service local | Référence créée, notification au service |
| Exporter | États admissions/RH | Droit du domaine à l’écran d’export |

## Règle de décision

Un point bloquant sans responsable local nommé ni échéance n’est pas transmis : il reste en préparation chez R06.

Habilitation • Lecture et préparation administratives ; aucune validation métier.

Destinataires • Services locaux sur leurs points ; R03/R02 sur la liste transmise.

## Permissions, cumul et délégations

Périmètre administratif consenti seulement ; le cumul local ne rend aucun dossier individuel visible en contexte groupe.

## Validation directe et par email

NON APPLICABLE — préparation et consultation ; les réponses locales sont validées côté école.

## Variantes selon la taille

École unique : sa préparation de rentrée. Grand groupe : points bloquants priorisés et transmis en liste unique.

## Exemple de travail

18 dossiers incomplets à DEMO1 (pièces manquantes) : point bloquant daté au 20/01/2027 vers les admissions de DEMO1, transmis à la direction dans la liste de rentrée.

## Erreurs, notifications, historique et mobile

École non renseignée nommée, jamais zéro. Notifications aux services locaux et à la direction. Historique des points conservé. Mobile : cartes.

## Contrôles de recette

1. Point sans responsable : transmission impossible, préparation conservée.
2. Réponse locale reçue : consolidation mise à jour à sa validation côté école.
3. Export égal au filtre affiché.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe

---

