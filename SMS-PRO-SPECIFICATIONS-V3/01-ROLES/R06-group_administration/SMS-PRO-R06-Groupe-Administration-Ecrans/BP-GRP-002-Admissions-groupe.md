# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quelles capacités, candidatures et pièces manquantes par école pour boucler la rentrée ?

## Définition et objectif

Agrégats d’admissions consentis pour la préparation des rentrées : capacités, candidatures, admis, dossiers incomplets en volume. Les dossiers nominatifs et les décisions restent dans les écoles.

## Parcours et présentation

Tableau école × niveau avec volumes de dossiers incomplets, filtres statut et campagne.

Recherche et ordre • Dossiers incomplets décroissants.

Informations à afficher • École, niveau, capacité, candidatures, admis, places, incomplets.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions | Hors domaine absente |
| Niveau | Non | Déclaré | Non enseigné signalé |
| Statut / complétude | Non | Volumes par statut, incomplets comptés | Statut invalide refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Aucun nom de candidat |
| Exporter CSV | Volumes filtrés | Droit d’export admissions ; lignes confirmées |
| Filtrer par statut | Volumes du statut | Pagination réinitialisée |

## Règle de décision

Un transfert de candidature entre écoles conserve l’école d’origine dans le volume et exige l’accord des deux écoles avant tout comptage côté destination.

Habilitation • Lire et exporter les agrégats consentis.

Destinataires • Services admissions locaux sur les relances ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucune décision d’admission au titre du groupe ; le cumul local s’exerce en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : sa campagne. Grand groupe : incomplets et tensions comparés par niveau commun.

## Exemple de travail

DEMO1 6e : 96 places, 141 candidatures, 18 dossiers incomplets en volume. Aucun nom n’apparaît à l’écran de groupe.

## Erreurs, notifications, historique et mobile

Campagne non ouverte : mention dédiée. Relances tracées vers les services. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Export sans aucun nom ni identifiant de candidat (fichier témoin).
2. Transfert sans accord : volume inchangé côté destination.
3. École hors domaine : exclue et nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

