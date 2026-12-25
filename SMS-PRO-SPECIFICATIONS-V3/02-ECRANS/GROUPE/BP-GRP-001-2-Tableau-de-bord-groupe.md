# Tableau de bord groupe


BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles écoles sont dans le groupe, comment évoluent-elles et qu’ai-je à décider aujourd’hui ?

## Définition et objectif

La page d’atterrissage du groupe consolidé les indicateurs des écoles rattachées dans les limites des mandats consentis. Elle sert à repérer une école qui décroche, une échéance de rattachement ou un mandat à revoir, puis à ouvrir la fiche qui explique chaque chiffre.

## Parcours et présentation

Nom et année du groupe en haut, cartes de synthèse, puis le tableau des établissements avec, par école, ses effectifs, son assiduité, son facturé et son encaissé dans la devise de l’école. Deux files distinctes suivent : décisions en attente (rattachements, dérogations, mandats) et alertes (échéances, écoles sans remontée).

Recherche et ordre • Filtres école, période, domaine / décisions et alertes en tête.

Informations à afficher • Établissements, effectif total, assiduité consolidée, recouvrement, rattachements consentis, mandats du groupe.

Téléphone • Cartes empilées ; chaque carte nomme l’école, la période et le dernier calcul réussi.

## Indicateurs

| Indicateur | Utilité | Données et règle de calcul | Période et périmètre | Affichage et clic |
|---|---|---|---|---|
| Nombre d’établissements | Savoir la taille réelle du groupe | Compte des écoles avec rattachement actif à la date de fin de période | Période choisie ; groupe entier | « Non calculable » si la source échoue ; le clic ouvre la liste filtrée |
| Effectif total | Mesurer la population couverte | Somme des effectifs déclarés par les écoles consenties, jamais une somme sur une école hors mandat | Année en cours ; écoles du mandat finances/effectifs selon le domaine | Zéro affiché « 0 » avec la mention « aucune école ne remonte » si le périmètre est vide |
| Taux d’assiduité consolidé | Comparer la présence entre écoles | Présences pondérées : total des présences / total des présences attendues sur les écoles qui remontent, en pourcentage à une décimale | Mois ou trimestre choisi ; écoles consenties en présences | École sans remontée listée à part, jamais comptée comme 0 % |
| Recouvrement scolaire | Suivre l’argent des familles par école, par devise | Facturé et encaissé confirmés par école et par devise ; aucun total multi-devises sans règle de conversion | Période choisie ; écoles consenties en finances | Devises séparées ; le clic ouvre la finance groupe filtrée |
| Rattachements consentis | Voir ce qui est couvert et jusqu’à quand | Rattachements actifs avec portée et date de fin | Instant courant ; groupe entier | Alerte si une échéance tombe dans les 30 jours (seuil configurable) |

Mise à jour attendue : à chaque lecture confirmée par une école ; la date du dernier calcul réussi est affichée par carte. Une source indisponible conserve son dernier horodatage et n’envoie aucune relance automatique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au, bornes incluses | « La fin de période précède le début » |
| École filtrée | Non | Sélection parmi les rattachements actifs | Valeur hors mandat refusée sans divulgation |
| Domaine affiché | Oui | Effectifs, présences, finances | Domaine non consenti par une école : ligne absente, jamais zéro |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir école | Ouvre la consolidation filtrée sur l’école dans les limites du mandat | Refusé si l’école a quitté le mandat depuis l’affichage ; n’ouvre pas l’espace de travail de l’école sans affectation locale |
| Demander rattachement | Ouvre le formulaire de demande (BP-GRP-009) | Toujours visible pour R02 ; demande sans effet tant que l’Owner n’a pas consenti |
| Voir les décisions | Ouvre la file des demandes en attente avec leurs références | File vide : message « Aucune décision en attente » |
| Actualiser | Relit les consolidations et affiche l’heure du dernier calcul | Conserve filtres et tri |

## Règle de décision

Aucune moyenne ne mélange les écoles qui remontent et celles qui ne remontent pas : l’école sans remontée est isolée et nommée. Un total multi-devises est refusé tant qu’aucune règle de conversion n’est configurée par le propriétaire du groupe.

Habilitation • Lecture consolidée du périmètre des mandats ; exporter exige le droit du domaine sur BP-GRP-011.

Destinataires • Interne au groupe. Aucun email à la simple consultation.

## Permissions, cumul et délégations

R02 lit l’ensemble des consolidations consenties. Un titulaire cumulant un rôle local voit, en contexte groupe, exactement le même périmètre qu’un titulaire sans rôle local ; ses droits locaux apparaissent uniquement après changement de contexte dans « Mes rôles ». Une délégation de lecture à un suppléant ne peut pas élargir les écoles ni les domaines.

## Validation directe et par email

NON APPLICABLE — consultation simple. Les décisions ouvertes depuis cette page suivent leurs propres fiches (rattachement, mandat, politique).

## Exemple de travail

Au 15/01/2027, le tableau d’Horizon affiche DEMO1 (effectifs et finances consentis) : 412 élèves, assiduité 94,2 %, facturé 1 240 000 MAD, encaissé 1 050 000 MAD sur la période. DEMO2 n’a consenti que les effectifs : sa ligne financière est absente, pas à zéro. Atlas n’a consenti que les effectifs : elle apparaît en effectifs seuls, et le refus financier reste visible dans BP-GRP-009.

## Variantes selon la taille

Groupe d’une seule école : les cartes affichent les chiffres de cette école avec les mêmes formules, et les files de décisions restent celles du groupe. Grand groupe : les écoles sans remontée sont isolées une à une et les écarts trient le tableau.

## Erreurs, notifications, historique et mobile

Erreur de source : la carte concernée affiche « Données indisponibles, dernier calcul le … » et le reste de la page fonctionne. Aucune notification ne part à la consultation ; les alertes d’échéance alimentent la cloche de notifications du groupe. Chaque ouverture d’école et chaque export depuis cette page est journalisé avec le rôle exercé. Sur téléphone, les cartes s’empilent et le tableau des écoles devient des cartes par école avec nom, statut et effectif.

## Contrôles de recette

1. Retirer DEMO2 du mandat finances pendant que la page est ouverte, puis actualiser : la ligne financière de DEMO2 disparaît et un lien mémorisé refuse l’accès sans donnée.
2. Cliquer sur le recouvrement : la finance groupe s’ouvre sur la même période et la même devise, avec le même total.
3. Forcer une source indisponible : la carte garde son horodatage, aucune relance automatique ne part.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-004 · Finance groupe
- BP-GRP-008 · Gestion mandats

---

