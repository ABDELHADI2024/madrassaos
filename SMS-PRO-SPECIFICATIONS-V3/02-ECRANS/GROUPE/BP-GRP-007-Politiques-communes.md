# Politiques communes


BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelle règle commune s’applique à toutes les écoles, à partir de quand, et quelles dérogations locales datées la tempèrent ?

## Définition et objectif

Registre des politiques communes du groupe, versionnées et datées : chaque politique possède un domaine, une règle opposable aux écoles rattachées dans le périmètre du mandat, une date d’effet et l’historique de ses versions. Les dérogations locales sont des exceptions bornées dans le temps, accordées à une école nommée, jamais des modifications silencieuses de la règle.

## Parcours et présentation

Liste des politiques avec version en vigueur, portée (écoles et domaines), date d’effet et nombre de dérogations actives ; panneau de création/modification ; ligne de politique avec action « Gérer dérogation ».

Recherche et ordre • Date d’effet, domaine, état / versions à venir en tête.

Informations à afficher • Politique, version, portée, exceptions, date d’effet.

Téléphone • Politique, version et effet en carte ; dérogations repliées sous la ligne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de la politique | Oui | 4 à 160 caractères | « Le titre de la politique est requis (4 à 160 caractères) » |
| Domaine | Oui | Pédagogie, finance, admissions, vie scolaire, documents | Domaine hors mandat d’une école : école exclue de la portée avec motif |
| Règle | Oui | Texte opposable, 20 à 5 000 caractères | « La règle est requise (20 à 5 000 caractères) » |
| Portée | Oui | Écoles rattachées sélectionnées, au moins une | École non rattachée ou sans consentement du domaine : refusée de la sélection |
| Date d’effet | Oui | JJ/MM/AAAA, future pour une nouvelle version | Date passée pour une création : « La date d’effet ne peut pas être passée » |
| Motif de version | Oui pour une modification | Texte, 10 à 1 000 caractères | « Le motif de la nouvelle version est requis » |
| Dérogation : école | Oui | École de la portée de la politique | École hors portée : refus |
| Dérogation : du / au | Oui | Dates incluses, fin postérieure au début | « La fin de dérogation précède le début » |
| Dérogation : motif | Oui | 10 à 1 000 caractères | « Le motif de dérogation est requis » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle politique | Ouvre le formulaire de création en brouillon | Exige publier une politique : droit de gestion des politiques de R02 |
| Publier | Fige la version et programme la date d’effet | Visa selon la politique du groupe (directe ou email) ; l’ancienne version reste en vigueur jusqu’à l’effet |
| Nouvelle version | Copie la règle en vigueur en brouillon modifiable | Le motif est obligatoire ; la version publiée n’est jamais réécrite |
| Gérer dérogation | Ouvre le formulaire de dérogation pour une école de la portée | Création avec confirmation ; notification à l’école concernée |
| Révoquer politique | Termine la règle à une date donnée avec motif | Ne supprime ni les versions ni les dérogations déjà accordées ; les écoles sont informées |
| Accorder / refuser une dérogation demandée | Décide la demande de l’école dans son délai | Refus toujours motivé ; accord borné par les dates saisies |

## Règle de décision

Une politique publiée ne s’applique qu’aux écoles de sa portée et aux domaines consentis par chacune. Une dérogation ne vaut que pour l’école, le domaine et les dates nommés : à la date de fin, la règle commune reprend sans nouvelle décision. Modifier une règle déjà en vigueur crée une nouvelle version ; toute école ayant une dérogation active est informée avant la date d’effet.

Habilitation • Gérer les politiques : R02 (et R03 selon son mandat) ; gérer les dérogations : R02 tranche, les responsables de groupe peuvent préparer.

Destinataires • Owners et directeurs des écoles de la portée à la publication et à chaque nouvelle version ; école concernée pour sa dérogation.

## Permissions, cumul et délégations

R02 publie et révoque les politiques communes et tranche les dérogations. Il ne peut pas imposer une politique à une école sur un domaine qu’elle n’a pas consenti au rattachement : la portée exclut cette école avec le motif affiché. Une délégation peut confier la préparation d’une politique à R04 ou R03 ; la publication reste au titulaire ou à son délégué borné.

## Validation directe et par email

Publication et accord de dérogation : visa selon la configuration du groupe (directe, email, ou les deux canaux). Le demandeur école choisit son canal ; la première décision valable clôture la demande. Demander un complément ne prolonge jamais une dérogation en cours.

## Exemple de travail

Politique « Les bulletins sont publiés avant le conseil de classe », domaine pédagogie, portée DEMO1 et DEMO2, effet au 01/10/2026. DEMO1 demande une dérogation du 01/10 au 15/10/2026, motif « conseil déplacé pour travaux ». Karim accorde : du 01/10 au 15/10, DEMO1 suit son calendrier dérogatoire ; le 16/10 à 00 h locale, la règle commune s’applique. La politique v1 reste consultable avec cette dérogation attachée.

## Variantes selon la taille

Groupe d’une seule école : la politique vise l’école unique et la dérogation reste bornée dans le temps. Grand groupe : la portée exclut nommément les écoles sans consentement du domaine.

## Erreurs, notifications, historique et mobile

Date d’effet passée : refus sans créer de version. École retirée du groupe : ses dérogations futures sont caduques, les dérogations déjà vécues restent au journal. Notifications : écoles de la portée à chaque effet, école dérogataire à l’accord et au refus. Historique complet des versions conservé. Mobile : cartes par politique, formulaire en une colonne, récapitulatif avant Publier.

## Contrôles de recette

1. Publier une v2 avec effet futur : la v1 gouverne jusqu’à la veille, la v2 prend le relais à la date, les dérogations actives sont notifiées.
2. Créer une dérogation qui finit un dimanche : le lundi suivant, la règle commune est de nouveau affichée comme applicable sans action manuelle.
3. Tenter d’inclure une école hors portée ou sans consentement du domaine : refus au champ avec le motif exact.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-001 · Tableau de bord groupe

---

