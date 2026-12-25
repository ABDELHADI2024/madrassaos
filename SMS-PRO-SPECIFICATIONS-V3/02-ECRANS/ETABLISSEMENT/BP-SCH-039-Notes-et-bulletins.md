# BP-SCH-039 — Notes et bulletins

BP-SCH-039 · /school/grades

> Que doit permettre cet écran ? 

## Définition et objectif

Gestion des notes et édition des bulletins.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Bas grille, Haut droite.

Contrôle propre à cet écran (source) : Vérifier le calcul sur une dispense et un zéro..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | UUID | « Sélectionnez une évaluation valide ou non verrouillée » |
| Élève | Oui | UUID | « Cet élève a déjà une note pour cette évaluation » / « Sélectionnez un élève de la classe » |
| Note | Oui | 0-20, 2 décimales · 0-20, 2 décimales | « Note hors barème : maximum 20 » / « La note doit être comprise entre 0 et le barème » |
| Appréciation | Non | 0-500 caractères · Longueur max 500 | « L'appréciation dépasse 500 caractères » |
| Coefficient | Non | 0.5-10.0, 1 décimale · 0.5-10.0 | « Le coefficient doit être compris entre 0,5 et 10,0 » |
| Statut de la note | Oui | Enum · Valeurs de l'énumération | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer les notes | Enregistre les notes en lot Résultat : « Notes enregistrées » Destination : Recharge grille | `school.grades.write` · Activé : Notes valides (`0..max_score`) · Confirmation : Non |
| Publier bulletins | Exécute RPC `report_card_publish` Résultat : « Bulletins publiés » Destination : Recharge page | `school.report_cards.publish` · Activé : Période complète · Confirmation : Oui |

## Règle de décision


Règle propre (source) : Vérifier le calcul sur une dispense et un zéro..

Droits cités par les actions : `school.grades.write`, `school.report_cards.publish`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Publications relues ; saisie aux enseignants
- R10 — Page DIR-03
- R11 — Page PED-03
- R20 — Ses séries soumises

## Validation directe et par email


Des actions de cet écran exigent une confirmation (voir tableau Boutons) : elles suivent la configuration de l’école — validation directe dans l’écran ou lien personnel par email selon les deux interrupteurs de l’opération, une seule décision valable par version.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Publications relues ; saisie aux enseignants » (dossier R09).

Contrôle propre rappelé : Vérifier le calcul sur une dispense et un zéro..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `teacher` affecté à `6e A` → Ouvrir `/school/grades` → Uniquement ses classes et matières visibles
2. Note 16,50 saisie pour Yassine → Cliquer `Enregistrer les notes` → Note persistée, audit enregistré
3. `pedagogic_director` → Cliquer `Publier bulletins` et confirmer → Bulletins visibles aux parents/élèves
4. Notes et bulletins : action « Enregistrer les notes » disponible pour le rôle autorisé → Déclencher « Enregistrer les notes »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
5. Notes et bulletins : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
6. Notes et bulletins : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/grades` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
7. Notes et bulletins : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
8. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
