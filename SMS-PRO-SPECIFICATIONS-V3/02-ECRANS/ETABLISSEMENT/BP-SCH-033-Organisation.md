# BP-SCH-033 — Organisation

BP-SCH-033 · /school/governance/org

> Que doit permettre cet écran ? 

## Définition et objectif

Configuration organisationnelle de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Interdire une boucle de rattachement..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom commercial | Non | 2-120 caractères · Longueur max 120 | « Le nom commercial est invalide » |
| Adresse | Non | 0-200 caractères · Longueur max 200 | « L'adresse est invalide » |
| Téléphone | Non | format E.164 · Format E.164, max 20 | « Le numéro de téléphone est invalide » |
| Email de contact | Non | format email · Format email, max 254 | « L'email de contact est invalide » |
| Logo de l'établissement | Non | PNG/JPG, max 2 Mo · PNG/JPG, ≤ 2 Mo, ratio 1:1 recommandé | « Le logo est requis et doit être une image valide (PNG/JPG ≤ 2 Mo) » |
| Devise | Oui | Enum · Valeurs de l'énumération | « La devise sélectionnée n'est pas disponible » |
| Fuseau horaire | Oui | Enum · Valeurs de l'énumération | « Le fuseau horaire sélectionné n'est pas supporté » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer | Met à jour `schools` Résultat : « Organisation mise à jour » Destination : Recharge page | `school.organization.update` · Activé : Formulaire valide · Confirmation : Non |

## Règle de décision


Règle propre (source) : Interdire une boucle de rattachement..

Droits cités par les actions : `school.organization.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director, school_admin. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-04
- R10 — Structure préparée avec R11
- R13 — Structure technique (sites, services)

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-04 » (dossier R09).

Contrôle propre rappelé : Interdire une boucle de rattachement..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. `owner` connecté → Modifier téléphone et cliquer `Enregistrer` → Téléphone persisté, audit enregistré
2. Organisation : action « Enregistrer » disponible pour le rôle autorisé → Déclencher « Enregistrer »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
3. Organisation : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
4. Organisation : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/governance/org` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
5. Organisation : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
6. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`, `school_admin`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
