# BP-SCH-009 — Compétences

BP-SCH-009 · /school/academics/competencies

> Que doit permettre cet écran ? 

## Définition et objectif

Répertoire des compétences par matière et par niveau.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Ne pas compter une compétence non évaluée comme un échec..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de la compétence | Oui | 4-160 caractères · Longueur min 4, max 160 | « Ce nom de compétence existe déjà pour cette matière et ce niveau » / « Le nom de la compétence est requis (4 à 160 caractères) » |
| Matière | Oui | UUID | « Sélectionnez une matière valide » |
| Niveau | Oui | UUID | « Sélectionnez un niveau valide » |
| Catégorie de la compétence | Oui | Enum · Valeurs de l'énumération | « La catégorie sélectionnée n'est pas valide » |
| Description de la compétence | Non | 0-1000 caractères · Longueur max 1000 | « La description dépasse 1000 caractères » |
| Compétence active | Oui | Booléen | message du champ dans la source |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| + Nouvelle compétence | Ouvre modale G1 Résultat : « Compétence créée » Destination : Modale `BP-SCH-009-MODAL-001` | `school.competencies.create` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Ne pas compter une compétence non évaluée comme un échec..

Droits cités par les actions : `school.competencies.create`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, pedagogic_director, teacher. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Indicateurs de synthèse seulement
- R10 — Synthèses par cycle seulement
- R11 — Page PED-04 ; cycles sans notes
- R20 — Référentiels de ses cycles

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Indicateurs de synthèse seulement » (dossier R09).

Contrôle propre rappelé : Ne pas compter une compétence non évaluée comme un échec..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `pedagogic_director` → Créer compétence `CMP-02` → Compétence enregistrée et visible
2. Compétences : action « + Nouvelle compétence » disponible pour le rôle autorisé → Déclencher « + Nouvelle compétence »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Compétences : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Compétences : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/academics/competencies` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Compétences : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
6. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `pedagogic_director`, `teacher`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
