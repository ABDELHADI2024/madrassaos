# Admissions groupe


BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Où sont les places, les candidatures et les décisions par école, sans mélanger les candidats d’une famille multi-sites ?

## Définition et objectif

Vue consolidée des admissions des écoles rattachées qui ont consenti le domaine admissions : capacités, candidatures, admis et places restantes par école et par niveau. Elle ne recrute ni ne décide à la place d’une école ; elle permet de repérer une tension (école pleine, liste d’attente) et de saisir le responsable local.

## Parcours et présentation

Filtres par école, niveau et statut de candidature, tableau par école avec capacité, candidatures, admis, liste d’attente et places. Le détail d’une école s’ouvre en lecture consolidée ; les dossiers nominatifs restent dans l’école.

Recherche et ordre • École, niveau, statut / places restantes croissantes (tensions en tête).

Informations à afficher • École, niveau, capacité, candidatures, admis, places, liste d’attente.

Téléphone • Cartes par école avec places et tendance d’admis.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Sélection parmi les rattachements avec domaine admissions | École hors domaine : absente des choix, jamais devinée |
| Niveau | Non | Cycles et niveaux déclarés par les écoles | Niveau inconnu d’une école : ligne vide signalée |
| Statut de candidature | Non | Déposée, en examen, admise, liste d’attente, refusée | « Ce statut n’est pas valide » |
| Période de campagne | Oui | Campagne en cours par défaut | Campagne close : lecture seule affichée comme telle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Ouvre le détail consolidé des admissions de l’école (ROUTE CIBLE PROPOSÉE : `/group/admissions/[school_id]` documentée au référentiel écrans) | Refusé si le consentement admissions est retiré ; aucun dossier nominatif visible |
| Filtrer par statut | Filtre le tableau sans recharger le contexte | Réinitialise la pagination |
| Exporter CSV | Télécharge les agrégats filtrés du domaine admissions | Exige `group.admissions.export` et le consentement de chaque école exportée ; affiche le nombre de lignes avant confirmation |
| Réinitialiser | Efface les filtres | Revient au périmètre complet consenti |

## Règle de décision

Une même famille candidate dans deux écoles du groupe compte deux fois dans le total des candidatures et une seule fois comme « famille multi-sites » signalée dans le détail : les deux chiffres sont affichés avec leurs libellés, jamais fusionnés silencieusement. Les candidatures d’une école qui n’a pas consenti le domaine sont absentes du total, avec une mention du nombre d’écoles exclues.

Habilitation • `group.admissions.read` pour consulter ; `group.admissions.export` séparé pour exporter.

Destinataires • Aucun envoi à la consultation. L’export est journalisé avec périmètre et nombre de lignes.

## Permissions, cumul et délégations

R02 consulte et exporte les agrégats des écoles ayant consenti le domaine. Le cumul avec un rôle local d’admissions ne change pas la vue de groupe : il donne accès aux dossiers de cette école uniquement après changement de contexte. Une délégation de lecture ne peut pas inclure l’export si le mandat ne le prévoit pas.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmés dans la page. Aucune décision d’admission ne se prend ici ; les décisions appartiennent à l’école (R15/R10) selon leurs circuits.

## Exemple de travail

Campagne 2027-2028 : DEMO1 affiche 96 places en 6e, 141 candidatures, 88 admises, 12 en liste d’attente. Une famille a candidaté à DEMO1 et à DEMO2 pour le même enfant : le total groupe affiche 141 + 63 candidatures par école et signale « 3 familles candidates dans deux écoles », sans déduire un candidat unique du détail.

## Variantes selon la taille

Groupe d’une seule école : la capacité et les candidatures sont celles de l’école, sans signal multi-sites. Grand groupe : le signal « familles candidates dans deux écoles » devient le premier tri proposé.

## Erreurs, notifications, historique et mobile

École sans campagne ouverte : ligne affichée « Campagne non ouverte », pas zéro. Filtre sans résultat : message distinct de la première utilisation. Aucune notification automatique aux écoles à la consultation ; une alerte de capacité peut être demandée manuellement par R08. Historique : consultations sensibles et exports journalisés. Mobile : cartes par école, places et liste d’attente en premier.

## Contrôles de recette

1. Retirer le consentement admissions de DEMO2 : ses lignes et sa part des totaux disparaissent ; un export lancé avant le retrait refuse et ne livre aucun fichier partiel.
2. Exporter après filtrage : le fichier contient exactement les lignes affichées, avec l’en-tête du périmètre et de la période.
3. Ouvrir le détail d’une école hors domaine par l’URL directe : refus sans aucun chiffre de cette école.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

