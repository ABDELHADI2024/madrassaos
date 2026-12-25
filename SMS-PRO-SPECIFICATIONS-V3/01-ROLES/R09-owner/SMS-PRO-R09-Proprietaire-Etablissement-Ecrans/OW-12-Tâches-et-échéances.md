# Tâches et échéances

<!--ID:OW-12-->
<!--NAV:Pages du propriétaire-->

`/school/tasks`

Quel travail est attribué, à qui, pour quand — et qu’est-ce qui bloque ?

## Définition et objectif

Tâches manuelles et automatiques de l’école avec responsable, échéance, pièces et réception du résultat. Une tâche attribue un travail ; elle ne modifie aucun droit. Si le responsable ne peut pas l’exécuter, il signale le blocage au demandeur.

## Parcours et présentation

Listes par état (à faire, en cours, bloquée, à réceptionner, terminée), échéances visibles, escalades datées.

Recherche et ordre • Échéance croissante / urgentes en tête.

Informations à afficher • Titre, responsable, échéance, état, pièces, demandeur.

Téléphone • Cartes par tâche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 200 caractères | Titre requis |
| Responsable | Oui | Personne identifiée ou soi-même | Texte libre refusé |
| Échéance | Oui | JJ/MM/AAAA, future pour une création | Passée refusée hors rattrapage motivé |
| Pièces | Non | Documents autorisés au responsable | Pièce hors périmètre refusée |
| Compte rendu | À la clôture | Texte et résultat | Clôture sans rendu refusée si exigée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une tâche | Attribue sans aucun droit nouveau | Responsable identifié exigé |
| Signaler un blocage | Renvoie au demandeur avec motif | La tâche reste ouverte et datée |
| Réaffecter | Change le responsable avec motif | Historique conservé |
| Réceptionner | Valide le compte rendu ou le renvoie | Seul le demandeur réceptionne |

## Règle de décision

Une tâche échue sans réception reste en tête des files avec son ancien responsable nommé ; l’escalade ne change ni l’échéance initiale ni l’historique.

Habilitation • Créer pour soi ou autrui selon le mandat ; réceptionner : le demandeur.

Destinataires • Responsable à l’attribution, demandeur aux blocages et clôtures.

## Permissions, cumul et délégations

L’Owner se désigne lui-même en école solitaire. Déléguer une tâche ne délègue aucun droit métier.

## Validation directe et par email

NON APPLICABLE — travail attribué, pas un visa. Les décisions liées restent dans leurs écrans.

## Variantes selon la taille

Petite école : tâches de l’Owner seul. Grande école : files par service avec escalades.

## Exemple de travail

« Préparer la visite de rentrée » attribuée à la secrétaire pour le 28/08/2027 avec pièces jointes ; blocage signalé le 25/08, réaffecté à l’administrateur scolaire, réceptionné par l’Owner.

## Erreurs, notifications, historique et mobile

Échéance dépassée visible, jamais masquée. Notifications à l’attribution, au blocage et à la clôture. Historique complet. Mobile : cartes par tâche.

## Contrôles de recette

1. Attribution à une personne sans compte : refus avec proposition de rattachement.
2. Blocage puis réaffectation : historique enchaîné sans perte.
3. Tâche terminée sans compte rendu exigé : refus de clôture.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-05 · Organigramme et nominations

---

