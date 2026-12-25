# BP-SCH-056 — Identité visuelle (Branding)

BP-SCH-056 · /school/settings/branding

> Que doit permettre cet écran ? 

## Définition et objectif

Identité visuelle et branding de l'établissement.

Informations affichées (source) : voir les indicateurs et colonnes de la liste ci-dessus.

Rôles concernés (source) : voir les dossiers de rôle associés.
## Parcours et présentation


Emplacements des actions : Haut droite.

Contrôle propre à cet écran (source) : Vérifier la lisibilité sur PDF et téléphone avant publication..

Recherche et ordre : voir les actions de filtrage et les essais ci-dessous ; filtrer avant de paginer, nombre de résultats affiché, retour retrouvant filtres et page (contrat commun, dossier R02).

## Champs et contrôles


| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Logo de l'établissement | Oui | PNG/JPG, max 2 Mo · PNG/JPG, ≤ 2 Mo, ratio 1:1 recommandé | « Le logo est requis et doit être une image valide (PNG/JPG ≤ 2 Mo) » |
| En-tête des documents officiels | Non | 0-200 caractères · Longueur max 200 | « L'en-tête dépasse 200 caractères » |
| Police des documents | Oui | Enum · Valeurs de l'énumération | « La police sélectionnée n'est pas supportée par la charte Horizon » |
| Couleur primaire des documents | Oui | Enum · Valeurs de l'énumération | « La couleur sélectionnée n'est pas conforme à la charte Horizon » |
| Pied de page des documents | Non | 0-200 caractères · Longueur max 200 | « Le pied de page dépasse 200 caractères » |

## Boutons et effets


| Commande | Effet au clic | Droit et conditions |
|---|---|---|
| Enregistrer | Sauvegarde le logo et l'en-tête Résultat : « Enregistrement effectué » Destination : Modale G1 | `school.branding.update` · Activé : Toujours · Confirmation : Non |

## Règle de décision


Règle propre (source) : Vérifier la lisibilité sur PDF et téléphone avant publication..

Droits cités par les actions : `school.branding.update`.

Habilitation • Par action et par rôle selon le tableau Boutons ; le périmètre reste celui des dossiers de rôle cités plus bas.

Destinataires • Voir la colonne Notification des actions et les points de vue par rôle.

## Permissions, cumul et délégations


Rôles associés dans le référentiel : owner, director. Le cumul et les délégations s’appliquent selon les dossiers de ces rôles (séparation des validations incluse) ; aucun droit supplémentaire ne se déduit de la seule présence sur cet écran.

Points de vue par rôle (dossiers V3) :
- R09 — Page OW-02
- R10 — Lecture ; changements via l’Owner

## Validation directe et par email


NON APPLICABLE — aucune action de cet écran n’est soumise à un visa dans la fiche source : les actions directes sont confirmées dans la page quand elles sont sensibles et tracées au journal.

## Variantes selon la taille


Petite école : les rôles cumulés de l’Owner exercent leurs restrictions propres sur cet écran (voir leurs dossiers). Grande école : le périmètre se borne aux classes, services ou enfants affectés du rôle connecté. Groupe scolaire : aucun accès groupe sur les écrans d’établissement hors points de vue des dossiers R02–R08. Le comportement de fond est identique ; seules les habilitations changent.

## Exemple de travail


Exemple le plus précis connu pour cet écran : R09 — « Page OW-02 » (dossier R09).

Contrôle propre rappelé : Vérifier la lisibilité sur PDF et téléphone avant publication..

## Erreurs, notifications, historique et mobile


Aucun message d’erreur littéral dans la source : appliquer le contrat commun (erreur près du champ, saisie conservée, premier champ fautif indiqué).
Notifications : aucune pour les actions de cet écran dans la source (hors journalisation des accès sensibles selon les règles des dossiers).
Historique : les actions sensibles sont journalisées avec auteur, rôle exercé et résultat (contrat commun). Mobile : lignes en cartes, action principale et retour visibles, erreurs non masquées — rejouer l’essai mobile des essais ci-dessous.

## Contrôles de recette


1. Rôle autorisé connecté → Ouvrir `/school/settings/branding` → Données de l'établissement affichées
2. Saisie valide → Mettre à jour le branding → Enregistrement persisté, audit créé
3. Identité visuelle (Branding) : action « Enregistrer » disponible pour le rôle autorisé → Déclencher « Enregistrer »  → L'action s'exécute dans le périmètre de l'écran · résultat persistant après rechargement · audit présent · aucune donnée hors périmètre
4. Identité visuelle (Branding) : règle métier violée → Soumettre une donnée invalide déclenchant l'erreur métier → Refus avec le message d'erreur métier correspondant à la règle violée · aucune écriture partielle · saisie conservée si formulaire
5. Identité visuelle (Branding) : utilisateur d'un autre rôle ou d'un autre périmètre (autre école/groupe/enfant/classe) → Accès direct par URL `/school/settings/branding` puis tentative d'action serveur → Refus explicite · aucune donnée étrangère affichée ou modifiée
6. Identité visuelle (Branding) : écran mobile 375 px, périmètre vide ou filtres sans résultat → Ouvrir l'écran puis filtrer sans résultat → Champs et boutons accessibles sur téléphone · message sans résultat · retour aux données après réinitialisation
7. Rôle autorisé, action d’écriture en cours → Double envoi → Une seule écriture confirmée · la seconde est refusée ou renvoyée au même résultat, sans doublon
4. Rejouer les cinq essais transversaux du dossier R02.

## Continuer vers


- Circuits associés : CIRC-02 à CIRC-19 selon l’écran (voir SMS-PRO-20-CIRCUITS-V3.md).
- Dossiers de rôle : `owner`, `director`.
- Modules parents : voir les fiches de pôles en `03-MODULES/` (codes des actions citées).
