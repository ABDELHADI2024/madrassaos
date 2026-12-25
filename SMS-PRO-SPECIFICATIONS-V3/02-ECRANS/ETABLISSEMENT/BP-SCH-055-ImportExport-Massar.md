# BP-SCH-055 — Import/Export Massar

BP-SCH-055 · /school/massar

> Que doit permettre cet écran ? 

## Définition et objectif

Import/Export vers Massar.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Zone import, Zone export, Zone actions / ligne.

Contrôle propre à cet écran (source) : Réimporter seulement les corrections sans dupliquer les succès..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


NON APPLICABLE — cet écran ne présente pas de formulaire d’écriture dans la fiche source (vue de consultation ou d’action directe) : aucun champ de saisie n’est inventé. Les filtres éventuels sont décrits avec les boutons ci-dessous.

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Importer | Importe les élèves Massar Résultat : « Import terminé » Destination : Recharge page | `school.massar.import` · Activé : Fichier valide · Confirmation : Oui |
| Exporter | Télécharge fichier Massar Résultat : « Export terminé » Destination : Téléchargement | `school.massar.export` · Activé : Classe sélectionnée · Confirmation : Non |
| Exporter CSV | Exécute l’action avec contrôle serveur Résultat : « Action effectuée » Destination : Même page / modale | `sch.read` · Activé : Si administrable · Confirmation : Oui si sensible |

## Règle de décision


Règle propre (source) : Réimporter seulement les corrections sans dupliquer les succès..

Droits cités par les actions : `school.massar.import`, `school.massar.export`, `sch.read`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Imports validés ; exports selon habilitation
- R10 — Imports relus avant validation
- R11 — Page PED-05
- R13 — Préparation technique ; confirmation au R11

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Imports validés ; exports selon habilitation » (dossier R09).

Contrôle propre rappelé : Réimporter seulement les corrections sans dupliquer les succès..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Fichier Massar valide → Cliquer `Importer` → Élèves créés/mis à jour avec `code_massar`
2. Classe `6e A`, S1 → Cliquer `Exporter` → Fichier Massar téléchargé
3. Import/Export Massar : action « Importer » disponible pour le rôle autorisé → Déclencher « Importer »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Import/Export Massar : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Import/Export Massar : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/massar` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Import/Export Massar : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
