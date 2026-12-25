# Pédagogie groupe


BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Quels indicateurs pédagogiques publiés chaque école remonte-t-elle, par cycle et par matière, sur quelle base de calcul ?

## Définition et objectif

Consolidation des indicateurs pédagogiques publiés : moyennes, réussites et assiduité pédagogique par école, cycle et matière, avec la base de calcul (nombre d’élèves et nombre d’évaluations publiées). Les évaluations non publiées, les brouillons de notes et les appréciations individuelles restent dans les écoles.

## Parcours et présentation

Filtres école, cycle, matière et période ; tableau d’indicateurs avec la base de calcul sur chaque ligne ; comparaison entre écoles uniquement à cycle et matière comparables.

Recherche et ordre • Baisse d’indicateur en tête, école / cycle.

Informations à afficher • École, cycle, matière, période, moyenne, base de calcul.

Téléphone • Cartes par école et cycle, moyenne et base en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Rattachements avec domaine pédagogie | Hors domaine : absente |
| Cycle et matière | Non | Référentiels déclarés par les écoles | Matière absente d’une école : cellule « Non enseignée » |
| Période | Oui | Trimestre ou intervalle publié | Période incluant du non publié : seules les publications comptent |
| Seuil de base minimale | Configurable | Nombre minimal d’évaluations publiées pour afficher une moyenne | Sous le seuil : « Base insuffisante », jamais de moyenne trompeuse |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Télécharge les indicateurs filtrés avec leurs bases | Exige `group.pedagogy.export` et le consentement pédagogie de chaque école |
| Comparer | Aligne les écoles d’un même cycle et d’une même matière | Refusé entre référentiels de cycles non comparables |
| Filtrer | Recalcule le tableau | Conserve période et seuil |

## Règle de décision

Une moyenne de groupe n’est calculée que sur les évaluations publiées des écoles consenties, pondérée par les bases affichées. Si une école a copublié une évaluation après la lecture, le nouvel indicateur porte sa propre date et ne réécrit pas le précédent exporté.

Habilitation • Lire : `group.pedagogy.read` ; exporter : `group.pedagogy.export` ; gérer les politiques pédagogiques : voir BP-GRP-007 au titre des politiques communes.

Destinataires • Aucun envoi à la consultation ; le responsable pédagogique du groupe est informé des baisses marquées selon la politique configurée.

## Permissions, cumul et délégations

R02 lit les indicateurs publiés des écoles consenties. Il ne crée, ne modifie et ne valide aucune évaluation d’école au titre du groupe. Le responsable pédagogique du groupe prépare les plans d’amélioration ; le propriétaire du groupe les suit ici et dans les politiques communes.

## Validation directe et par email

NON APPLICABLE — consultation d’indicateurs déjà publiés par les écoles. La publication d’un bulletin reste une décision d’école selon son circuit.

## Exemple de travail

Trimestre 1, mathématiques, cycle collège : DEMO1 publie une moyenne de 12,4/20 sur 312 évaluations ; DEMO2 publie 11,8/20 sur 240 évaluations. La moyenne groupe pondérée affichée est calculée sur 552 évaluations et chaque école garde sa ligne. Une évaluation restée en brouillon à DEMO2 n’entre dans aucun des trois chiffres.

## Variantes selon la taille

Groupe d’une seule école : moyennes et bases sont celles de l’école, sans pondération inter-écoles. Grand groupe : la moyenne consolidée est pondérée par les bases publiées et chaque école garde sa ligne.

## Erreurs, notifications, historique et mobile

École sans publication sur la période : ligne « Aucune publication » exclue des moyennes. Base sous le seuil : moyenne masquée avec la mention de base. Notifications : aucune à la consultation. Historique des exports et des comparaisons conservé. Mobile : cartes par école, moyenne et base visibles sans défilement horizontal.

## Contrôles de recette

1. Publier une évaluation après un premier export : le second export porte la nouvelle base et la nouvelle date, le premier fichier reste inchangé.
2. Passer sous le seuil de base : la moyenne disparaît des deux écoles comparées et le motif s’affiche.
3. Tenter d’exporter une école sans consentement pédagogie : refus avant génération, aucun fichier partiel.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

