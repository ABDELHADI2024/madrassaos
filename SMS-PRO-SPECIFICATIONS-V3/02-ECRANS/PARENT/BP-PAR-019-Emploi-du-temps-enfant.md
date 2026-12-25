# BP-PAR-019 — Emploi du temps enfant

BP-PAR-019 · /portal/parent/timetable

> Que doit permettre cet écran ? 

## Définition et objectif

Support et assistance.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite, Zone actions / ligne.

Contrôle propre à cet écran (source) : Afficher l’annulation sans maintenir le cours parmi les séances actives..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Exporter PDF | Exécute l'action métier Résultat : « Action effectuée » Destination : `/portal/parent/timetable` | `parent.timetable.read` · Activé : Toujours · Confirmation : Non |
| Exporter CSV | Exécute l’action avec contrôle serveur Résultat : « Action effectuée » Destination : Même page / modale | `par.read` · Activé : Si administrable · Confirmation : Oui si sensible |

## Règle de décision


Règle propre (source) : Afficher l’annulation sans maintenir le cours parmi les séances actives..

Droits cités par les actions : `parent.timetable.read`, `par.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : parent. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R26 — Page PAR-02

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : chaque école forme un contexte cloisonné dans le même compte ; aucun croisement entre écoles. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R26 — « Page PAR-02 » (dossier R26).

Contrôle propre rappelé : Afficher l’annulation sans maintenir le cours parmi les séances actives..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `parent` connecté → Ouvrir `/portal/parent/timetable` → Uniquement les données autorisées affichées
2. Tentative accès à un autre élève → Accès direct URL/API → Refus serveur, zéro fuite de données
3. Emploi du temps enfant : action « Exporter PDF » disponible pour le rôle autorisé → Déclencher « Exporter PDF »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Emploi du temps enfant : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Emploi du temps enfant : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/portal/parent/timetable` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Emploi du temps enfant : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02, CIRC-06, CIRC-08, CIRC-09, CIRC-11, CIRC-14, CIRC-16, CIRC-17.
- Dossiers de rôle : `parent`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
