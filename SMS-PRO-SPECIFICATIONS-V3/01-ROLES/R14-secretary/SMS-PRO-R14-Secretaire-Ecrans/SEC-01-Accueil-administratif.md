# Accueil administratif

<!--ID:SEC-01-->
<!--NAV:Pages secrétariat-->

`/school/admissions`

Quels dossiers attendent des pièces, quels messages et quelles tâches demandent une action aujourd’hui ?

## Définition et objectif

File d’accueil du secrétaire : dossiers d’admission et de réinscription en attente de pièces ou de transmission, messages non lus, tâches échues, annonces récentes à relayer.

## Parcours et présentation

Files par état (à compléter, à transmettre, en attente de décision, à archiver), compteurs datés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Dossiers, compléments attendus, messages, tâches, annonces.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Lecture | Référence unique du dépôt | Doublon rapproché, jamais second dossier |
| Pièce manquante | Nommée si incomplet | Liste du dossier | Transmission impossible tant qu’elle manque |
| Échéance de suivi | Oui | Date future | Passée refusée hors rattrapage motivé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le dossier | Détail et pièces | Selon habilitation |
| Demander un complément | Message nommé à la famille | Pièces listées exactement |
| Transmettre | Au décideur désigné | Dossier complet seulement |
| Créer une tâche | Attribution datée | Responsable identifié |

## Règle de décision

Une pièce manquante renvoie le dossier à compléter ; il n’est jamais transmis « pour avis » comme complet.

Habilitation • Traiter et transmettre dans son périmètre administratif.

Destinataires • Familles pour les compléments ; décideurs pour les dossiers complets.

## Permissions, cumul et délégations

Préparation seule ; la décision reste au désigné (R15/R10).

## Validation directe et par email

NON APPLICABLE — préparation et transmission tracées.

## Variantes selon la taille

Petite école : file courte de l’Owner-secrétaire. Grande école : files par campagne et site.

## Exemple de travail

File du 12/01/2027 : 6 dossiers à compléter (pièces nommées), 3 complets transmis, 2 messages urgents, 1 tâche échue réaffectée au demandeur.

## Erreurs, notifications, historique et mobile

Dossiers sans référence unique refusés à l’enregistrement. Notifications aux familles et décideurs. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Transmettre un dossier incomplet : refus avec les pièces nommées.
2. Doublon de dépôt : rapprochement proposé.
3. Tâche échue visible en tête jusqu’à réception.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-02 · Admissions et réinscriptions
- SEC-03 · Correspondance et attestations

---

