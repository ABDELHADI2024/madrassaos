# Personnel administratif et technique

R21 · staff · Espace établissement · Version 3 pour examen

Le personnel administratif et technique exécute les missions qui lui sont attribuées dans l’espace de travail : ouvrir une tâche, signaler un blocage ou joindre la preuve du travail effectué, notifier le demandeur qui clôture ou demande une reprise. Une tâche ne confère aucun accès implicite au dossier dont elle parle.

## Identité du rôle

| Élément | Définition pour R21 |
|---|---|
| Numéro et identifiant | R21 · `staff` |
| Espace | Établissement (`/school/workspace`) |
| Objectif principal | Exécuter les tâches assignées dans le périmètre des documents autorisés, avec preuves et comptes rendus vérifiables |
| Supérieur éventuel | Demandeur des tâches (directeur, secrétaire, administrateur) |
| Collaborateurs | Secrétaire, administrateur, enseignants et autres personnels des missions |
| Relations externes | Aucune directe hors l’école sauf mission expresse tracée |

## Responsabilités

- **Principales** : accomplir les tâches assignées avant l’échéance ; signaler un blocage avec motif au lieu de laisser expirer silencieusement ; joindre les preuves du travail (documents autorisés, photos de réalisation si la mission l’exige, comptes rendus) ; participer aux workflows comme exécutant.
- **Secondaires** : signaler les dysfonctionnements d’équipement ou de locaux rencontrés en mission.
- **Cumulable** avec un rôle de service (transport, cantine…) : les missions restent tracées par tâche.
- **Interdits** : accéder aux notes et présences élèves, gérer les finances, gérer la RH, ouvrir un dossier parce qu’une tâche y fait référence, valider son propre travail.

## Cycle de vie du rôle

Attribution par le directeur ou l’administrateur avec missions types ; activation ; suspension/révocation par la même autorité — les tâches ouvertes sont réaffectées ; champs obligatoires (compte rendu, preuve) exigés à la clôture.

## Première connexion

Arrivée sur l’espace de travail : mes tâches par échéance, documents récents mis à disposition, notifications de workflow, échéances proches.

## Navigation complète

Tableau de bord personnel, Espace de travail, Mes tâches. Aucun module métier au-delà des documents joints aux missions.

## Organisation selon la taille de l’école

- **Petite école** : personnel polyvalent, missions simples de l’Owner.
- **École moyenne** : missions par service technique.
- **Grande école** : files par équipe avec superviseurs demandeurs.

## Le cas filé DEMO1

Mission « réparer l’éclairage du couloir B avant le 20/01/2027 » attribuée à un technicien : il ouvre la tâche, vérifie l’échéance, signale un blocage (ampoules en rupture) avec référence du stock, puis joint la photo de l’installation terminée ; le secrétaire demandeur réceptionne et clôture. La tâche ne lui a donné accès à aucun dossier d’élève.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes tâches | AUTORISÉ | NON APPLICABLE | CONDITIONNEL (avancement, blocages) | INTERDIT (réception au demandeur) | INTERDIT | CONDITIONNEL (mes tâches) |
| Documents des missions | AUTORISÉ (joints seulement) | Ajouter des preuves : AUTORISÉ | CONDITIONNEL (ses pièces) | INTERDIT | Retirer sa pièce avant réception : CONDITIONNEL | INTERDIT |
| Espace de travail partagé | AUTORISÉ (espaces autorisés) | Dans l’espace autorisé : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Logistique/activités (missions) | CONDITIONNEL (mission en cours) | Signalements : AUTORISÉ | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Notes, finances, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE — exécution de tâches, aucun visa propre. Les validations vivent chez les demandeurs.

## Décision, exécution et notification

Attribuée → En cours → Blocquée (motivée) → Réalisée avec preuves → Réceptionnée ou renvoyée en reprise. Le demandeur seul clôture.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R21

Aucun arbitrage nouveau ; la frontière « une tâche ne confère aucun accès implicite » est la règle cardinale.

## Origine et suivi

Blueprint §05-R21, §09 ; V2 fiche « Personnel » et parcours « Exécuter une tâche ». Suivi V3 : R21 produit pour examen après R20 dans l’ordre de mission (R21 après R19 dans le présent enchaînement documentaire, sans écart de contenu).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé mission |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ST ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Espace de travail |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de signalement |
| 19 Calculs | NON APPLICABLE — aucun calcul métier (justifié) |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Tâches et preuves |
| 28 Exports | Mes tâches seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Espace de travail

<!--ID:ST-01-->
<!--NAV:Pages personnel-->

`/school/workspace`

Quelles missions me sont attribuées, pour quand, avec quels documents autorisés ?

## Définition et objectif

Réception des tâches et documents de mission : échéances, pièces autorisées jointes, signalements de blocage et preuves à produire.

## Parcours et présentation

Files par échéance (retard, aujourd’hui, à venir), documents récents des missions, notifications de workflow.

Recherche et ordre • Échéance croissante.

Informations à afficher • Mes tâches, documents récents, notifications, échéances.

Téléphone • Cartes par tâche, action principale visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Tâche ouverte | Lecture | Attribuée à la personne | Tâche d’autrui absente des choix |
| Échéance | Lecture | Date du demandeur | Échue nommée en alerte |
| Pièce de mission | Selon la tâche | Documents autorisés joints | Pièce hors mission refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une tâche | Détail et pièces autorisées | Aucun accès implicite de plus |
| Signaler un blocage | Motif daté au demandeur | Tâche conservée ouverte |
| Joindre une preuve | Pièce versée à la tâche | Types autorisés seulement |
| Demander une reprise | Renvoie au demandeur après clôture refusée | Historique conservé |

## Règle de décision

Une tâche ne confère aucun accès implicite au dossier dont elle parle : seuls les documents joints à la mission sont ouvrables.

Habilitation • Lire et exécuter ses tâches ; valider : le demandeur.

Destinataires • Demandeur à chaque signalement et à la réalisation.

## Permissions, cumul et délégations

Aucun pouvoir de validation ; le cumul de service reste tracé par mission.

## Validation directe et par email

NON APPLICABLE — exécution tracée.

## Variantes selon la taille

Petite école : missions simples. Grande école : files par équipe.

## Exemple de travail

Mission éclairage couloir B : ouverte avec échéance du 20/01, blocage « ampoules en rupture » signalé le 15/01, preuve photo jointe le 19/01, réceptionnée le 20/01.

## Erreurs, notifications, historique et mobile

Tâche échue visible jusqu’à réception. Notifications au demandeur à chaque transition. Historique complet. Mobile : cartes, preuves en photo.

## Contrôles de recette

1. Tâche référençant un dossier élève : accès refusé hors pièce jointe autorisée.
2. Blocage signalé : demandeur notifié, tâche toujours ouverte.
3. Réalisation sans preuve requise : clôture impossible côté demandeur.
4. Rejouer les cinq essais communs.

## Continuer vers

- ST-02 · Exécuter une tâche

---

# Exécuter une tâche

<!--ID:ST-02-->
<!--NAV:Pages personnel-->

`/school/tasks` (mes tâches)

Comment avancer, prouver et transmettre sans jamais outrepasser la mission ?

## Définition et objectif

Traitement quotidien des tâches assignées : avancement, blocages argumentés, preuves jointes, compte rendu au demandeur qui clôture ou demande une reprise.

## Parcours et présentation

Détail de tâche avec instructions du demandeur, zone de travail et de preuves, historique des échanges.

Recherche et ordre • Échéance, état.

Informations à afficher • Tâche, instructions, échéance, pièces, échanges, état.

Téléphone • Détail empilé, preuve en photo directe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Avancement | Oui | En cours, bloquée, réalisée | Transition illégale refusée |
| Motif de blocage | Oui si bloquée | Texte daté au demandeur | Blocage silencieux impossible |
| Preuve | Oui pour réaliser | Photo, document ou compte rendu selon la mission | Réalisation sans preuve refusée |
| Compte rendu | À la transmission | Texte court du résultat | Vide refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Démarrer | Passe la tâche en cours | Une seule fois par reprise |
| Signaler un blocage | Transmet le motif au demandeur | Réaffectation possible par le demandeur |
| Joindre une preuve | Verse la pièce à la tâche | Types autorisés seulement |
| Transmettre pour réception | Soumet le résultat au demandeur | Aucune auto-clôture |

## Règle de décision

Ouvrir une mission attribuée et vérifier la date limite ; signaler un blocage ou joindre la preuve ; notifier le demandeur qui clôture ou demande une reprise.

Habilitation • Exécuter ses tâches seulement.

Destinataires • Demandeur à chaque transition de fond.

## Permissions, cumul et délégations

Aucune validation propre ; la mission ne donne aucun droit métier nouveau.

## Validation directe et par email

NON APPLICABLE — la réception est l’acte du demandeur.

## Variantes selon la taille

Petite école : missions directes de l’Owner. Grande école : workflows multi-exécutants tracés par étape.

## Exemple de travail

Tâche « préparer la salle d’examen » : démarrée à 7 h, blocage aucun, photos des rangées jointes à 7 h 40, transmise et réceptionnée avant 8 h.

## Erreurs, notifications, historique et mobile

Preuve interdite (donnée d’élève) refusée au téléversement. Historique complet des transitions. Mobile : photo directe et boutons larges.

## Contrôles de recette

1. Clôturer soi-même sa tâche : impossible, réception au demandeur.
2. Téléverser une note d’élève comme « preuve » : refusé.
3. Reprise demandée : même référence, historique enchaîné.
4. Rejouer les cinq essais communs.

## Continuer vers

- ST-01 · Espace de travail

---

# Annexe — Écrans du personnel et points de vue R21

<!--ID:ST-ANNEXE-->
<!--NAV:Pages personnel-->

| Code | Écran | Point de vue Personnel |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Ses tâches et échéances seulement |
| BP-SCH-048 | Logistique et équipements | Missions techniques en cours |
| BP-SCH-049 | Activités parascolaires | Missions d’appui éventuelles |
| BP-SCH-058 | Tâches de l’établissement | Page ST-02 |
| BP-SCH-059 | Espace de travail (Workspace) | Page ST-01 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.
