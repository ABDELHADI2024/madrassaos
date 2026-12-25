# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles anomalies, quels exports récents et quelles alertes de conformité suivre sans rien modifier ?

## Définition et objectif

Vue de lecture pour l’audit : indicateurs consolidés en contexte, file des anomalies ouvertes et exports récents à contrôler. Aucun bouton métier n’y est actif pour R07.

## Parcours et présentation

Indicateurs en lecture, tableau des écoles, file des anomalies et des alertes de conformité.

Recherche et ordre • Anomalie d’abord, période.

Informations à afficher • Établissements, actions auditées, anomalies, exports récents.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Rattachements du périmètre d’audit | Hors périmètre : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le journal | Ouvre BP-GRP-010 filtré | Lecture seule |
| Ouvrir une anomalie | Détail de l’action et du mandat à date | Aucune correction proposée |
| Exporter | Ouvre l’export audit | Domaine métier : refus |

## Règle de décision

Le tableau de bord de groupe n’est pour R07 qu’un contexte ; la preuve se lit au journal.

Habilitation • Lecture seule de tous les domaines consentis.

Destinataires • R02 sur les constats transmis depuis le journal.

## Permissions, cumul et délégations

Aucune écriture ; le cumul opérationnel éventuel est exclu du périmètre contrôlé par la personne (arbitrage).

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

École unique : contrôle exhaustif possible. Grand groupe : sondages documentés.

## Exemple de travail

Alerte « export incluant une école retirée » : le détail montre l’export du 11/01/2027 limité à DEMO1 ; anomalie non retenue, constat transmis.

## Erreurs, notifications, historique et mobile

Accès refusés journalisés. Aucune modification possible. Mobile : cartes.

## Contrôles de recette

1. Bouton métier tenté par URL : refus explicite.
2. Anomalie liée à sa preuve en un clic.
3. Export métier refusé, export audit ouvert.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

