# Correspondance et attestations

<!--ID:SEC-03-->
<!--NAV:Pages secrétariat-->

`/school/communication` · Documents et attestations

Le demandeur est-il la bonne personne, le document est-il le bon, et la signature prévue est-elle apposée ?

## Définition et objectif

Courriers, messages et attestations du secrétariat : vérification du demandeur et de son lien avec l’élève, génération depuis la fiche, signature selon la règle, remise au destinataire nommé avec référence conservée.

## Parcours et présentation

Messagerie interne et externe autorisée, registre des attestations générées/signées/remises, rendez-vous liés.

Recherche et ordre • Date décroissante, état de signature.

Informations à afficher • Document, demandeur vérifié, élève, année, version, signataire, remise.

Téléphone • Cartes par correspondance.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Demandeur et lien | Oui | Lien familial ou qualité vérifiée | Lien non vérifié : génération refusée |
| Année concernée | Oui | Année de l’attestation | Année incohérente signalée |
| Modèle | Oui | Modèles actifs de l’école | Modèle indisponible refusé |
| Signature | Selon le type | Personne désignée par la règle | Signature par un tiers non habilité refusée |
| Destinataire de remise | Oui | Personne nommée | Remise à un tiers non prévu refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer l’attestation | Document depuis la fiche élève | Aucune donnée libre inventée |
| Demander la signature | Transmet au signataire désigné | Version figée pour signature |
| Remettre | Enregistre la remise au nommé avec référence | Accusé conservé |
| Envoyer un message | Aux destinataires vérifiés comptés | Aucune donnée individuelle en liste collective |

## Règle de décision

Une pièce manquante au dossier de l’élève renvoie la demande à compléter avant génération. La version signée est la seule remise ; toute correction donne une nouvelle version référencée.

Habilitation • Générer et préparer ; signer selon la désignation du type de document.

Destinataires • Demandeur vérifié ; signataire désigné.

## Permissions, cumul et délégations

Le secrétaire prépare ; la signature déléguée est bornée par type de document.

## Validation directe et par email

Signature selon la configuration du type de document ; remise directe tracée.

## Variantes selon la taille

Petite école : attestations signées par l’Owner/directeur. Grande école : modèles par type, signataires par fonction.

## Exemple de travail

Attestation de scolarité 2026-2027 d’un élève de 6e : demandeuse vérifiée (responsable légal), document généré, signé par la direction le 13/01/2027, remis le jour même avec référence ATT-2027-0091.

## Erreurs, notifications, historique et mobile

Lien non vérifié : génération impossible avec le motif exact. Historique des versions et remises. Mobile : cartes, aperçu en plein écran.

## Contrôles de recette

1. Demander une attestation sans lien vérifié : refus.
2. Signer une version modifiée après génération : nouvelle version exigée.
3. Remise à un tiers non prévu : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-04 · Tâches et rendez-vous

---

