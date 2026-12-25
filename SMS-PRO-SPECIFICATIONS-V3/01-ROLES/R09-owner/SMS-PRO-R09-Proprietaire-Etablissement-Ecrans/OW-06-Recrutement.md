# Recrutement

<!--ID:OW-06-->
<!--NAV:Pages du propriétaire-->

`/school/hr/recruitment`

Quels besoins sont ouverts, où en sont les candidatures et qui passe en entretien ?

## Définition et objectif

Suivi des recrutements de l’école : besoins déclarés, candidatures, entretiens, offres. La candidature acceptée devient un dossier salarié sans double saisie ; le recrutement ne crée aucun accès tant que l’embauche et la nomination ne sont pas décidées.

## Parcours et présentation

Besoins ouverts, pipeline par étape, entretiens datés, offres émises.

Recherche et ordre • Étape, échéance / besoins urgents en tête.

Informations à afficher • Besoin, poste, candidatures, entretiens, offre, étape.

Téléphone • Cartes par besoin.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Besoin | Oui | Poste ou fonction, service | Besoin sans poste refusé ou poste vacant créé |
| Candidat | Oui | Personne identifiée, jamais un simple nom libre pour un accès | Compte créé seulement à l’embauche décidée |
| Étape | Calculé | Déclaré → présélection → entretien → offre → accepté/refusé | Transition interdite refusée |
| Entretien | Si programmer | Date et participants | Date passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Déclarer un besoin | Ouvre le recrutement rattaché au poste | Poste vacant proposé |
| Programmer un entretien | Invite les participants nommés | Aucun accès créé par l’invitation |
| Émettre une offre | Fige les conditions proposées | Visa selon la règle de l’école |
| Convertir en dossier salarié | Crée le dossier sans ressaisie | Décision d’embauche exigée |

## Règle de décision

Recruter, enregistrer le collaborateur, créer son compte, l’affecter, le nommer : cinq décisions distinctes, jamais fusionnées en un clic.

Habilitation • Déclarer et suivre : RH (R16) ou Owner exerçant la fonction ; embaucher : visa configuré.

Destinataires • Candidats sur leurs étapes ; service demandeur sur les décisions.

## Permissions, cumul et délégations

L’Owner seul peut mener un recrutement de bout en bout dans la petite école ; la conversion en accès passe par les pages Comptes et nominations.

## Validation directe et par email

Offre et embauche : visa selon la configuration. Suivi courant : directe dans la page.

## Variantes selon la taille

Petite école : Owner-RH unique. Grande école : RH dédiée, entretiens par service.

## Exemple de travail

Besoin « enseignant de mathématiques » : 9 candidatures, 3 entretiens programmés, 1 offre émise le 12/01/2027 ; l’acceptation crée le dossier salarié, pas encore l’accès.

## Erreurs, notifications, historique et mobile

Candidat sans dossier complet : étape bloquée nommée. Notifications aux candidats et au service. Historique des étapes conservé. Mobile : cartes par besoin.

## Contrôles de recette

1. Accepter une candidature : dossier créé, aucun compte activé automatiquement.
2. Entretien sans participant : refus.
3. Besoin urgent en tête de liste après rechargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-07 · Personnel
- OW-08 · Comptes utilisateurs

---

