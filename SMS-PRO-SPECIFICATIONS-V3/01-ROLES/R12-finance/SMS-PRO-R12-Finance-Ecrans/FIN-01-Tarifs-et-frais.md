# Tarifs et frais

<!--ID:FIN-01-->
<!--NAV:Pages finance-->

`/school/finance/fees`

Quelles grilles, réductions, bourses et fratries s’appliquent à cette famille cette année ?

## Définition et objectif

Construction des grilles par niveau ou classe : frais d’inscription, scolarité et échéanciers, frais annexes (cantine, transport, activités), réductions et bourses datées, règles de fratrie.

## Parcours et présentation

Grilles versionnées par année, simulateur par famille avec détail des réductions appliquées dans l’ordre documenté.

Recherche et ordre • Année, niveau / versions à venir en tête.

Informations à afficher • Grille, ligne, montant, échéance, remise, source de la décision.

Téléphone • Cartes par grille.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Grille | Oui | Année + niveau/classe | Niveau inconnu refusé |
| Prix unitaire | Oui | MAD, 2 décimales, ≥ 0 | Prix négatif refusé |
| Échéancier | Oui si scolarité | Dates et montants sommant au total | Somme incohérente refusée avec l’écart |
| Réduction / bourse | Si applicable | Pourcentage ou montant, dates, décision source | Sans décision datée : refus |
| Fratrie | Configurable | Rang et pourcentage, ordre d’application affiché | Double application bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle grille | Brouillon versionné pour l’année | Année publiée inchangée |
| Simuler une famille | Détail ligne par ligne avant émission | Aucune écriture |
| Publier la grille | Rend la version opposable aux nouvelles factures | Visa selon seuil ; effet daté |
| Exporter | Grilles et décisions datées | Droit d’export financier |

## Règle de décision

Ordre d’application affiché (exemple fictif : frais d’inscription, scolarité, bourse, fratrie, annexes) ; le simulateur montre chaque ligne. Une grille publiée ne se réécrit pas : nouvelle version pour la période suivante.

Habilitation • Établir et publier les grilles selon les seuils de l’école.

Destinataires • Familles sur leurs montants via factures ; direction sur les publications.

## Permissions, cumul et délégations

La publication d’une grille est un visa structurant : jamais l’auteur seul si la séparation l’exige.

## Validation directe et par email

Publication selon le canal configuré ; simulation sans effet.

## Variantes selon la taille

Petite école : grille unique par niveau. Grande école : grilles par site et filière, versions par année.

## Exemple de travail

Famille Haddad : scolarité 24 000 MAD, bourse 25 % (−6 000 MAD) sur le premier enfant, fratrie −10 % sur le second (−2 400 MAD de scolarité), inscription 1 500 MAD × 2 — détail ligne par ligne au simulateur, total 31 500 MAD hors annexes.

## Erreurs, notifications, historique et mobile

Échéancier incohérent nommé avec l’écart. Historique des grilles et décisions conservé. Mobile : cartes par grille.

## Contrôles de recette

1. Échéances ne sommant pas au total : refus avec l’écart chiffré.
2. Bourse sans décision datée : impossible à appliquer.
3. Grille publiée modifiée : nouvelle version exigée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation

---

