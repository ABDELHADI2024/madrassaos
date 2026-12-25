# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Quels effectifs et postes vacants suivre entre écoles, sans aucune fiche salariale ?

## Définition et objectif

Agrégats RH consentis pour la coordination : effectifs, postes vacants, recrutements ouverts par école et service. Aucun dossier individuel n’est accessible au titre du groupe.

## Parcours et présentation

Tableau par école avec filtres service et période.

Recherche et ordre • Vacants décroissants.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement RH | Hors domaine : absente |
| Service | Non | Services déclarés | Service inconnu : message dédié |
| Période | Oui | Date de référence | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export RH ; sans noms ni salaires |
| Filtrer | Recalcule effectifs et vacants | Conserve la date de référence |
| Détail école | Agrégats de l’école dans le mandat | Aucun dossier salarié |

## Règle de décision

Total instantané seulement si les écoles partagent la date de référence ; sinon dates affichées par école.

Habilitation • Lire et exporter les agrégats.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture et export d’agrégats ; les dossiers restent en contexte école pour les rôles locaux.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : ses vacants. Grand groupe : comparaison seulement à date commune.

## Exemple de travail

DEMO1 : 84 collaborateurs, 6 vacants. DEMO2 : 57, 1 vacant, même date de référence : total 141 affiché avec la date.

## Erreurs, notifications, historique et mobile

École non remontée : exclue et nommée. Aucun nom dans les exports (contrôle recette). Mobile : cartes.

## Contrôles de recette

1. Export sans aucune donnée individuelle (fichier témoin).
2. Dates différentes : total instantané refusé.
3. Retrait de consentement : totaux recalculés.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

