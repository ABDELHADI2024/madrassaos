# Groupe scolaire

<!--ID:OW-17-->
<!--NAV:Pages du propriétaire-->

`/school/group` · ROUTE CIBLE PROPOSÉE

Suis-je rattaché, à quelle portée ai-je consenti, et que reçoit exactement le groupe ?

## Définition et objectif

Page de consentement de l’école : propositions de rattachement du groupe, portées par domaine, durée, personnes destinataires des consolidations, retrait et historique. Le rattachement ne transfère ni la propriété ni la gestion locale.

## Parcours et présentation

État courant du rattachement, demandes en attente avec portée détaillée, historique des consentements et retraits.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Groupe, domaines consentis/refusés, durée, destinataires, état.

Téléphone • Cartes par demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaines | Oui pour consentir | Acceptés et refusés nommés | Consentement global flou refusé : domaine par domaine |
| Durée | Oui | Dates incluses ou reconduction explicite | Sans échéance ni revue : refus |
| Motif de refus/retrait | Oui | 10 à 1 000 caractères | Motif requis |
| Destinataires | Lu | Fonctions de groupe couvertes | Fonction nouvelle : nouveau consentement requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Consulter la demande | Portée complète avant décision | Aucun effet |
| Consenter (total ou partiel) | Active la remontée des seuls domaines acceptés | Visa selon la configuration (directe ou email) |
| Refuser | Clôt avec motif | L’école reste indépendante |
| Retirer un domaine | Arrête sa remontée immédiatement | Confirmation ; historique conservé |
| Quitter le groupe | Termine le rattachement | Motif ; effet immédiat sur les consolidations futures |

## Règle de décision

Sans consentement explicite versionné, rien ne remonte. Un retrait arrête les remontées futures et les diffusions programmées ; les données déjà consolidées ne sont pas réécrites mais leur origine reste traçable.

Habilitation • Consenter et retirer : l’Owner dans son contexte école ; lire : direction informée selon les règles de l’école.

Destinataires • Propriétaire du groupe à chaque décision ; équipe de l’école sur les portées actives.

## Permissions, cumul et délégations

Si la même personne est Owner et propriétaire du groupe, demande et consentement sont deux décisions tracées dans leurs contextes respectifs. La préparation peut être déléguée ; le consentement ne se délègue pas sans délégation expresse bornée.

## Validation directe et par email

Consentement selon les interrupteurs configurés pour cette opération côté école ; première décision valable sur la version présentée.

## Variantes selon la taille

École indépendante : aucune demande, état « Non rattachée » simple. École rattachée multi-domaines : portées par domaine suivies séparément.

## Exemple de travail

Atlas consent les effectifs et refuse les finances : la page affiche « Effectifs : consentis jusqu’au 31/08/2027 — Finances : refusés le … (motif) ». Aucun montant d’Atlas n’apparaît côté groupe.

## Erreurs, notifications, historique et mobile

Demande expirée : nouvelle version requise. Historique complet des consentements. Mobile : cartes par demande.

## Contrôles de recette

1. Consentir partiellement : seul le domaine accepté remonte côté groupe.
2. Retirer un domaine : disparition immédiate des consolidations suivantes.
3. Demande sur ancienne portée après modification : refus, nouvelle version exigée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-02 · Mon établissement
- OW-19 · Historique et sécurité

---

