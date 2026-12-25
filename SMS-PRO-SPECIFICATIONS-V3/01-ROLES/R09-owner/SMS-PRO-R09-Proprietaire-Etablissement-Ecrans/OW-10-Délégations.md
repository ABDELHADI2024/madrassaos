# Délégations

<!--ID:OW-10-->
<!--NAV:Pages du propriétaire-->

`/school/governance/delegations` · ROUTE CIBLE PROPOSÉE (registre délégué)

Quelle décision bornée confier, à qui, jusqu’à quand, avec quel plafond — et comment la reprendre ?

## Définition et objectif

Registre des délégations de l’école : délégant, bénéficiaire actif distinct, domaine et actions transmissibles, périmètre, dates, plafond éventuel, sous-délégation, suppléant, motif et décisions. La délégation ajoute un droit délimité ; le délégant conserve les siens et la nomination du bénéficiaire reste indépendante.

## Parcours et présentation

Registre avec statuts (brouillon, soumise, approuvée, planifiée, active, suspendue, expirée, révoquée), création guidée avec simulation sur un cas concret.

Recherche et ordre • Échéance croissante / délégations actives en tête.

Informations à afficher • Collaborateur, délégant, domaine, actions, plafond, dates, statut, dernière décision.

Téléphone • Cartes par délégation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Délégant | Lecture seule | Personne connectée et fonction exercée | Non modifiable |
| Bénéficiaire | Oui | Collaborateur actif de l’école, distinct du délégant | Sans collaborateur : « Aucun collaborateur actif », proposer affectation ou exercice par soi-même |
| Domaine et actions | Oui | Transmissibles seulement | Action non transmissible listée et refusée |
| Début / fin | Oui | Fuseau de l’école, fin exclusive explicite | Fin avant début refusée |
| Plafond | Si financier | Montant par opération, devise, opérateur strict ou inclusif | Sans opérateur explicite : refus |
| Sous-délégation | Non | Désactivée par défaut, jamais plus large | Extension refusée |
| Motif | Oui | Raison et référence éventuelle | Motif requis |
| Suppléant | Non | Personne habilitée compatible | Identique au bénéficiaire refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Vérifier | Simule le droit sur un cas concret chiffré | Aucune écriture |
| Soumettre | Crée une seule demande dans Validations | Visa selon la règle ; lien personnel si canal email |
| Approuver / refuser | Décide avec motif de refus obligatoire | Notification des deux côtés |
| Suspendre / reprendre | Recalcule immédiatement les accès | Dates revérifiées |
| Révoquer | Retire le mandat et ses sous-délégations | La nomination du bénéficiaire est conservée |

## Règle de décision

Brouillon → Soumise → Validation → Approuvée → Planifiée ou active → Expirée ou révoquée. Une suspension bloque les droits sans effacer le mandat. Un élargissement crée une nouvelle version à valider.

Habilitation • Déléguer et révoquer : détenteur du droit délégable ; exercer : le bénéficiaire dans la borne seulement.

Destinataires • Bénéficiaire, délégant et responsables des dossiers transférés, sur les seuls changements utiles.

## Permissions, cumul et délégations

Exemple borné du § « Nommer, autoriser, déléguer » : 9 999 MAD passe sous un plafond strict < 10 000 MAD ; 10 000 MAD remonte ; la révocation en session ouverte fait échouer la validation en cours.

## Validation directe et par email

Selon la configuration de l’école pour cette opération ; une seule décision valable ; modification significative = nouvelle version.

## Variantes selon la taille

Petite école : « Exercer moi-même » ou poste vacant ; aucune délégation fictive. Grande école : suppléances et revues par service.

## Exemple de travail

Délégation admissions à la directrice du 01/09 au 31/12/2026 : préparation et décision des admissions courantes ; la décision d’exception tarifaire reste à l’Owner.

## Erreurs, notifications, historique et mobile

Bénéficiaire désactivé en cours de mandat : droits suspendus au recalcul. Historique des versions et décisions conservé. Mobile : cartes, révocation en panneau de confirmation.

## Contrôles de recette

1. Simuler 9 999 / 10 000 / 10 001 MAD sous plafond strict : passe, remonte, refuse hors délégation.
2. Révoquer pendant la consultation du bénéficiaire : sa validation échoue, sa nomination subsiste.
3. Sans collaborateur actif : message dédié et chemin « Exercer moi-même ».
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-09 · Rôles et autorisations
- OW-11 · Validations

---

