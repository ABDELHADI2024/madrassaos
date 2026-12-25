# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles écoles décrochent, quelles échéances approchent et quelles décisions attendent le propriétaire ?

## Définition et objectif

Même page que pour R02, vue pilotage : le directeur du groupe y lit les écarts entre écoles à période comparable, les échéances de rattachement et les files de dérogations et d’annonces à traiter. Il n’y modifie aucune donnée consolidée.

## Parcours et présentation

Cartes de synthèse, tableau des établissements par école et par devise, file « Écarts à traiter » et file « Décisions du propriétaire » en lecture d’information.

Recherche et ordre • Écart décroissant, école / période commune par défaut.

Informations à afficher • Établissements, effectif total, assiduité consolidée, recouvrement, rattachements, échéances.

Téléphone • Cartes empilées avec école, période et dernier calcul.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période commune | Oui | Du / au identiques pour comparer les écoles | Périodes différentes par école : comparaison refusée, lignes datées séparément |
| Devise | Oui | Une devise par total | « Sélectionnez une seule devise par total » |
| École filtrée | Non | Rattachements actifs consentis | Hors mandat : absente des choix |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir école | Consolidation filtrée sur l’école dans le mandat | Vue de groupe uniquement ; l’espace école exige l’affectation locale |
| Créer une annonce | Ouvre le formulaire de communication | Droit de publication du rôle ; récapitulatif des destinataires avant envoi |
| Gérer une dérogation | Ouvre la file des dérogations et demandes | Accord seulement dans les bornes déléguées par R02 |
| Exporter | Ouvre l’export du domaine voulu | Droit du domaine exigé à l’écran d’export |

## Règle de décision

Comparer deux écoles exige la même période, la même définition d’indicateur et des bases affichées. Une école sans données est « non renseignée », exclue des moyennes et nommée dans l’écart.

Habilitation • Lecture consolidée ; exports par domaine ; aucune validation de politique ni de mandat.

Destinataires • Interne ; les écarts transmis aux directions concernées partent par les écrans de référence, pas depuis cette page.

## Permissions, cumul et délégations

Le périmètre est celui du mandat de R03, identique à celui de R02 pour les domaines consentis lus ici. Le cumul local n’élargit pas la vue de groupe. Les bornes de dérogation déléguées par R02 sont affichées sur l’action concernée.

## Validation directe et par email

NON APPLICABLE — consultation. Les décisions ouvertes depuis la page suivent leurs fiches.

## Variantes selon la taille

Groupe d’une seule école : comparaison de l’école à ses périodes antérieures. Grand groupe : seuls les écarts dépassant les seuils configurés remontent en tête.

## Exemple de travail

Assiduité du trimestre : DEMO1 94,2 %, DEMO2 88,1 % sur base incomplète. La page marque DEMO2 « base incomplète », propose « Demander une explication » vers la direction de DEMO2 et conserve l’écart chiffré avec sa base.

## Erreurs, notifications, historique et mobile

Source indisponible : carte datée du dernier calcul, reste de la page utilisable. Notifications : alertes d’écart selon la politique, aucune à la simple consultation. Historique : ouvertures et exports journalisés. Mobile : cartes par école.

## Contrôles de recette

1. Comparer deux périodes différentes : refus de comparaison avec les deux dates affichées.
2. École sans remontée : mention « non renseignée », jamais 0.
3. Cliquer un indicateur : la liste du domaine s’ouvre sur la même période.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-003 · Communication groupe

---

