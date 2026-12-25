# Accueil élève

<!--ID:STU-01-->
<!--NAV:Pages élève-->

`/portal/student`

Que dois-je rendre, quel est mon emploi du jour et qu’est-ce qui vient d’être publié pour moi ?

## Définition et objectif

Synthèse du jour de l’élève : devoirs à rendre par échéance, emploi du jour, résultats récents publiés, notifications non lues, changements d’emploi du temps.

## Parcours et présentation

Cartes devoirs/résultats/notifications, emploi du jour en liste, alertes de retard de rendu.

Recherche et ordre • Échéance croissante.

Informations à afficher • Mes devoirs à rendre, mon emploi du jour, mes résultats récents, mes notifications.

Téléphone • Cartes empilées, échéances en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe en vigueur | Lecture | Affectation de l’élève | Changement de classe : contexte rechargé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un devoir | Consigne et dépôt | Mes classes seulement |
| Voir mon emploi du jour | Créneaux et salles publiés | Version en vigueur |
| Lire une notification | Détail de l’annonce publiée | Mes notifications seulement |

## Règle de décision

Les alertes nomment l’échéance exacte ; un devoir en retard reste visible comme tel jusqu’à son rendu ou sa clôture par l’enseignant.

Habilitation • Ses données seulement.

Destinataires • Interne à son compte ; l’école reçoit ses dépôts et demandes.

## Permissions, cumul et délégations

Aucun accès aux données d’autres élèves ni aux factures familiales.

## Validation directe et par email

NON APPLICABLE — consultation et actes directs tracés.

## Variantes selon la taille

Petite école : emploi simple. Grande école : changements de salle et remplacements signalés en tête.

## Exemple de travail

À 8 h : devoir de fractions pour aujourd’hui encore à rendre, emploi du jour avec salle changée en mathématiques, résultat publié d’hier en notification.

## Erreurs, notifications, historique et mobile

Changement d’emploi du temps signalé avec l’ancienne et la nouvelle version datées. Historique des preuves conservé. Mobile : cartes par échéance.

## Contrôles de recette

1. Devoir d’une autre classe cherché dans ses files : absent.
2. Changement de classe : anciennes files closes, nouveau contexte complet.
3. Retard nommé jusqu’au dépôt ou à la clôture.
4. Rejouer les cinq essais communs.


---

