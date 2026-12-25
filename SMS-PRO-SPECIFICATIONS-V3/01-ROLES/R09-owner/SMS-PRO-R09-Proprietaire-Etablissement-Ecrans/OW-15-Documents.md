# Documents

<!--ID:OW-15-->
<!--NAV:Pages du propriétaire-->

`/school/documents`

Quels documents officiels existent, en quelle version, signés par qui, partagés à qui ?

## Définition et objectif

Gestion documentaire de l’école : modèles et attestations, génération PDF, archivage et versionnage, signatures et validations, partages bornés par destinataire.

## Parcours et présentation

Registre par type et état (brouillon, validé, signé, archivé), aperçu versionné, panneau de partage avec destinataires nommés.

Recherche et ordre • Type, date / documents à signer en tête.

Informations à afficher • Titre, type, version, auteur, signataire, destinataires, état.

Téléphone • Cartes par document.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / type | Oui | Modèles de l’école | Type inconnu refusé |
| Version | Calculé | Nouvelle version à chaque modification publiée | Réécriture d’une version signée interdite |
| Destinataires | Oui pour partager | Personnes ou groupes nommés avec motif | Partage collectif nominatif refusé |
| Signature | Si officiel | Par la personne habilitée désignée | Signature par un tiers non habilité refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau document | Brouillon versionné | Jamais visible avant validation |
| Générer le PDF | Rendu de la version figée | Filigrane école/auteur/date sur les officiels |
| Partager | Donne accès aux seuls destinataires nommés | Révocation immédiate possible |
| Archiver | Retire de l’usage courant | Historique et versions conservés |

## Règle de décision

Un document signé ne se modifie pas : on publie une nouvelle version liée. Un partage suit les habilitations du destinataire, pas seulement l’intention de l’émetteur.

Habilitation • Créer/valider/partager selon les types ; signer : personne désignée.

Destinataires • Destinataires nommés à chaque partage ; auteur à la signature.

## Permissions, cumul et délégations

L’Owner peut tout produire seul ; la signature peut être déléguée par type de document, bornée et datée.

## Validation directe et par email

Validation de document officiel : selon la configuration de l’école pour ce type. Partage courant : confirmation directe avec destinataires affichés.

## Variantes selon la taille

Petite école : documents tenus par l’Owner-secrétaire. Grande école : modèles par service, signatures par fonction.

## Exemple de travail

Attestation de scolarité générée en v2 après correction d’une date ; la v1 signée reste consultable, la v2 est partagée à la famille concernée nommément.

## Erreurs, notifications, historique et mobile

Partage à un groupe incluant une personne hors école : refus nommé. Versions toutes retrouvables. Mobile : cartes, aperçu en plein écran.

## Contrôles de recette

1. Modifier un document signé : nouvelle version exigée, v1 intacte.
2. Partager puis révoquer : accès coupé immédiatement, trace conservée.
3. Destinataire hors périmètre refusé au partage.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-16 · Communication
- OW-19 · Historique et sécurité

---

