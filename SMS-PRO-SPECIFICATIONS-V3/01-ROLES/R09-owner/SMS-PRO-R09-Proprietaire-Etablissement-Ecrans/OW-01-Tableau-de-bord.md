# Tableau de bord

<!--ID:OW-01-->
<!--NAV:Pages du propriétaire-->

`/school/dashboard`

Quels sont les effectifs, les alertes et les décisions en attente de mon école aujourd’hui ?

## Définition et objectif

Page d’atterrissage de l’Owner : effectifs, admissions, résultats publiés, finances, présences, alertes, demandes en attente et tâches urgentes — chaque chiffre ouvrant la liste qui l’explique. En démarrage seul, elle présente les étapes et les données à compléter au lieu de zéros trompeurs.

## Parcours et présentation

Étapes de démarrage en premier si l’école n’est pas ouverte aux familles, puis cartes de synthèse, files décisions/tâches/alertes et tableau des classes.

Recherche et ordre • Année, période / décisions et alertes en tête.

Informations à afficher • Élèves inscrits, personnel actif, admissions, réussite publiée, facturé/encaissé, présences, échéances.

Téléphone • Cartes empilées datées par indicateur.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année scolaire | Oui | Année ouverte ou en préparation signalée | Année absente : étapes de démarrage affichées |
| Période des indicateurs | Oui | Bornes incluses | Incohérente refusée |
| Devise des totaux financiers | Oui | Une par total | Multi-devises sans règle refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une carte | Liste filtrée expliquant le chiffre | Même période, même périmètre |
| Valider l’ouverture | Décide l’ouverture interne puis séparément aux familles | Prérequis revérifiés ; confirmation du périmètre |
| Désigner le directeur | Page Organigramme pré-remplie poste directeur | Personne identifiée exigée |
| Gérer l’abonnement | Modules et échéances | Lecture ; extension demandée au Super Admin |

## Règle de décision

Effectifs = élèves inscrits à la date choisie ; personnel = collaborateurs actifs ; réussite = taux publiés des classes sur la période ; facturé/encaissé par devise. Une source indisponible garde son dernier horodatage et se nomme.

Habilitation • Lecture du pilotage de son école ; les exports suivent les droits des domaines.

Destinataires • Interne ; aucune notification à la consultation.

## Permissions, cumul et délégations

Vue transversale de son école ; l’accès nominatif aux données sensibles reste soumis aux habilitations distinctes. En exercice solitaire, l’Owner décide avec ses fonctions professionnelles dans « Mes rôles », jamais en doublant sa signature.

## Validation directe et par email

NON APPLICABLE — consultation ; l’ouverture et les décisions liées suivent leurs canaux.

## Variantes selon la taille

Petite école : étapes de démarrage et fonctions de l’Owner seul. Grande école : files par service et délégations de l’Owner.

## Exemple de travail

DEMO1 au 05/09/2026 : 412 élèves, 38 personnel actif, 24 admissions en cours, facturé septembre 210 000 MAD dont 160 000 MAD encaissés. La carte cliquée ouvre la liste des factures du mois.

## Erreurs, notifications, historique et mobile

Données absentes distinguées des zéros. Alertes d’effectif en baisse, d’impayés et de sécurité selon seuils configurés. Historique des ouvertures de listes sensibles journalisé selon la politique. Mobile : cartes empilées.

## Contrôles de recette

1. Cliquer chaque carte : liste concordante à période égale.
2. Source en panne : horodatage conservé, reste de la page utilisable.
3. Première utilisation sans année : étapes proposées, aucun zéro affiché comme réel.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-11 · Validations
- OW-13 · Pilotage financier

---

