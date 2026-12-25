# Organisation pédagogique

<!--ID:PED-01-->
<!--NAV:Pages pédagogiques-->

`/school/academics` (années, classes, matières)

La structure est-elle cohérente — cycles, classes, matières, coefficients — avant d’y affecter élèves et enseignants ?

## Définition et objectif

Construction de la structure : année scolaire, cycles et niveaux, filières, classes avec capacités, matières et coefficients, programmes par niveau. Toute modification après ouverture passe par une version datée.

## Parcours et présentation

Étapes année → cycles → classes → matières/coefficients → programmes, avec contrôles de cohérence en continu.

Recherche et ordre • Étapes par dépendance / anomalies en tête.

Informations à afficher • Année, cycles, classes, capacités, matières, coefficients, programmes.

Téléphone • Étapes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année | Oui | Dates de début/fin incluses, une seule ouverte à la fois par cycle | Chevauchement refusé |
| Cycle / niveau / filière | Oui | Référentiel de l’école | Doublon refusé |
| Classe | Oui | Nom, niveau, capacité > 0 | Capacité nulle refusée |
| Matière et coefficient | Oui | Coefficient > 0 | Coefficient nul ou négatif refusé |
| Programme | Selon niveau | Progression et objectifs | Programme manquant signalé, jamais inventé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer l’année suivante | Copie en brouillon versionné | L’année en cours inchangée |
| Vérifier la cohérence | Liste classes sans matière, matières sans enseignant prévu | Anomalies nommées |
| Publier la structure | Rend la version opposable | Conflits bloquants levés |

## Règle de décision

Un changement de coefficient en cours d’année ne recalcule pas rétroactivement les moyennes publiées : il s’applique à la période suivante par nouvelle version.

Habilitation • Construire et modifier avant ouverture ; ouvrir selon la règle de l’école.

Destinataires • Enseignants des classes concernées à la publication.

## Permissions, cumul et délégations

En petite école, l’Owner-R11 prépare tout seul ; en grande école, R11 propose et le directeur arbitre les capacités.

## Validation directe et par email

Ouverture d’année et publication de structure : confirmation directe avec récapitulatif ; visa email seulement si la politique l’impose.

## Variantes selon la taille

Petite école : structure courte tenue par le R11-enseignant. Grande école : cycles multiples, vérifications par site.

## Exemple de travail

Année 2027-2028 préparée en brouillon : la classe de 6e affiche une capacité de 30 ; une affectation de 32 élèves sera bloquée à la page Affectations.

## Erreurs, notifications, historique et mobile

Matière sans enseignant prévu nommée avant la rentrée. Historique des versions de structure. Mobile : étapes empilées.

## Contrôles de recette

1. Coefficient nul refusé sans perdre la saisie.
2. Copie d’année : source intacte.
3. Changement de coefficient après publication : période suivante seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-02 · Emplois du temps et affectations
- PED-03 · Évaluations, notes et bulletins

---

