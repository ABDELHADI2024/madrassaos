# BP-SA1-003 — Fiche prospect

BP-SA1-003 · /group/sa/prospects/[id]

> Que doit permettre cet écran ? Détail d'un établissement prospect : informations de contact, historique des échanges, conversion possible.


## Définition et objectif

Détail d'un établissement prospect : informations de contact, historique des échanges, conversion possible.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : Super Admin (R01).


## Parcours et présentation

Emplacements des actions : barre latérale de navigation, cartes d'indicateurs, liste des éléments.

Contrôle propre à cet écran (source) : les données affichées doivent être cohérentes avec les écrans de détail correspondants.

Recherche et ordre : filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).


## Champs et contrôles

NON APPLICABLE — cet écran ne présente pas de formulaire d'écriture (vue de consultation et de navigation uniquement).


## Boutons et effets

| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Voir le détail | Ouverture de la fiche détaillée Destination : détail associé | sa.read · Activé : toujours · Confirmation : Non |
| Retour liste | Retour à la liste précédente | sa.read · Activé : toujours · Confirmation : Non |


## Règle de décision

Règle propre (source) : chaque élément cliquable redirige vers l'écran de détail associé en conservant le contexte (période, filtres appliqués).

Droits cités par les actions : sa.read.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui du dossier R01.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.


## Permissions, cumul et délégations

Rôles associés dans le référentiel : R01 Super Admin. Le cumul et les délégations s'appliquent selon le dossier R01 ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R01 — Page SA-01 ; synthèse plateforme et décisions de pilotage


## Validation directe et par email

NON APPLICABLE — aucune action de cet écran n'est soumise à un visa ; les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.


## Variantes selon la taille

Petite école : NON APPLICABLE — cet écran appartient à l'espace groupe SaaS, non à un établissement. Grande école : même règle. Groupe scolaire : l'accès groupe est natif pour le Super Admin sur cet écran ; les données couvrent toutes les écoles rattachées. Le comportement de fond est identique ; seules les données affichées changent selon le périmètre de l'utilisateur.


## Exemple de travail

Exemple le plus précis connu pour cet écran : R01 — « Page SA-01 ; synthèse plateforme et décisions de pilotage » (dossier R01).

Contrôle propre rappelé : les données affichées doivent être cohérentes avec les écrans de détail correspondants.


## Erreurs, notifications, historique et mobile

Aucun message d'erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).

Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).

Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, actions rapides en bas, erreurs non masquées — rejouer l'essai mobile des essais ci-dessous.


## Contrôles de recette

1. `sa` connecté → Accéder à /group/sa/prospects/[id] → Écran affiché avec les indicateurs attendus.
2. `sa` → Clic sur « Voir le détail » → Redirection vers la fiche détaillée.
3. Écran 375 px → Ouvrir /group/sa/prospects/[id] → Contenu empilé, actions visibles, erreurs non masquées.
4. Rejouer les cinq essais transversaux du dossier R02.


## Continuer vers

- Circuits associés : CIRC-02 à CIRC-19 selon l'écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `sa` (R01 Super Admin).
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
