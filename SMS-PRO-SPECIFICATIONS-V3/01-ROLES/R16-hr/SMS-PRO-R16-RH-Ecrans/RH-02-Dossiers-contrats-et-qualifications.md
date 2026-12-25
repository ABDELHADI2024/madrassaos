# Dossiers, contrats et qualifications

<!--ID:RH-02-->
<!--NAV:Pages RH-->

`/school/hr/employees`

Qui est employé, sous quel contrat versionné, avec quelles qualifications et échéances ?

## Définition et objectif

Dossiers du personnel : identité et pièces RH, contrats et avenants datés jamais réécrits, historique professionnel, qualifications et habilitations avec échéances, affectations connues sans les décider (elles relèvent des nominations).

## Parcours et présentation

Registre par service avec échéances en tête, fiche personne complète pour les habilités, historique des versions.

Recherche et ordre • Échéance croissante, service.

Informations à afficher • Personne, contrat, dates, pièces, qualifications, échéances, avenant en vigueur.

Téléphone • Cartes par personne (données sensibles masquées en liste).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Dossier existant ou converti du recrutement | Doublon proposé en rapprochement |
| Contrat | Oui si actif | Type, début, fin ou indéterminé daté | Dates incohérentes refusées |
| Avenant | Si modification | Nouvelle version datée et motivée | Réécriture de l’ancienne refusée |
| Qualification | Si déclarée | Intitulé, autorité, échéance | Expiree signalée, jamais purgée en silence |
| Pièces RH | Selon le contrat | Présente, manquante, expirée nommée | Manquante = dossier incomplet nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau dossier | Crée le dossier salarié | Aucun accès automatique |
| Ajouter un avenant | Version datée liée | Ancienne version consultable |
| Déclarer une qualification | Avec échéance si applicable | Expiration = alerte datée |
| Préparer un départ | Ouvre la chaîne de sortie | Voir page Congés et départs |

## Règle de décision

Modifier un contrat crée un avenant ; l’historique professionnel conserve les affectations passées sans les réécrire.

Habilitation • Dossiers RH par R16 (ou Owner exerçant) ; pièces sensibles selon habilitation.

Destinataires • Personne concernée sur son dossier ; direction sur les échéances.

## Permissions, cumul et délégations

Les qualifications exigées par un poste sont vérifiées avant l’affectation correspondante, sans que R16 affecte lui-même aux classes.

## Validation directe et par email

Embauche et avenant structurant selon les canaux configurés ; suivi courant direct.

## Variantes selon la taille

Petite école : dossiers de l’Owner-RH. Grande école : échéanciers par service.

## Exemple de travail

Contrat d’une enseignante : v1 du 01/09/2024, avenant du 01/09/2026 (passage à temps plein) ; les deux versions sont consultables, seule la v2 gouverne la paie courante.

## Erreurs, notifications, historique et mobile

Échéance de pièce ou de qualification en alerte datée. Notifications à la personne et au responsable. Historique complet. Mobile : cartes masquées en liste.

## Contrôles de recette

1. Modifier un contrat signé : avenant exigé, v1 intacte.
2. Qualification expirée : alerte et blocage de l’affectation concernée côté R11.
3. Doublon de dossier : rapprochement proposé, aucune fusion silencieuse.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-03 · Congés, remplacements et départs

---

