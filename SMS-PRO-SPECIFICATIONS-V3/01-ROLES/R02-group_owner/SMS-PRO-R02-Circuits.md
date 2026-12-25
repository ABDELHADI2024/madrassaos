# SMS-PRO-R02 — Circuits métier du Propriétaire du groupe

Ce fichier décrit les circuits auxquels R02 participe, avec l’enchaînement
complet côté groupe. La fiche canonique de chaque circuit (20 circuits) est
produite en consolidation (`04-CIRCUITS/`) ; les sorties d’un rôle y
correspondent exactement aux entrées du rôle suivant.

## CIRC-20 — Groupe et consolidation (fiche principale de R02)

- **Objectif** : rattacher une école au groupe avec le consentement de son
  Owner, publier les agrégats consentis aux responsables mandatés, et
  retirer proprement une école ou un domaine.
- **Déclencheur** : demande de rattachement créée par R02 (ou R03 selon
  mandat) depuis BP-GRP-009.
- **Initiateur** : R02. **Personnes concernées** : Owner et directeur de
  l’école, responsables de groupe R03–R08 couverts par la portée.
- **Prérequis** : groupe constitué, école identifiée sur la plateforme,
  Owner habilité joignable dans son contexte d’école.
- **Étapes** :
  1. R02 choisit l’école, les domaines demandés, la durée et le motif
     (écran BP-GRP-009, panneau Demander).
  2. La demande reçoit une référence et une version ; elle est transmise à
     l’Owner de l’école par le canal configuré (directe ou email).
  3. L’Owner accepte tout, accepte partiellement (domaines nommés) ou
     refuse avec motif, dans son contexte école. Première décision valable
     seulement ; modification de portée = nouvelle version à consentir.
  4. R02 active le rattachement sur la portée consentie (confirmation avec
     résumé). L’école apparaît au tableau de bord et dans les consolidations
     des seuls domaines consentis.
  5. Les responsables de groupe mandatés lisent les agrégats ; leurs
     exports sont bornés aux mêmes domaines et écoles.
  6. Retrait : consentement retiré par l’Owner ou révocation par R02 avec
     motif → effet immédiat sur tableaux, exports et diffusions programmées ;
     l’historique déjà publié n’est pas réécrit.
- **Décisions et suppléants** : consentement = Owner de l’école ;
  activation = R02 ; suppléant de R02 uniquement par délégation datée.
- **Statuts** : Demande créée → En attente de consentement → Consentement
  partiel ou total → Active → Retirée ou révoquée ; Refus motivé → Close ;
  Expirée sans réponse → À redemander (nouvelle version).
- **Notifications** : Owner à la demande et à chaque décision ; R02 au refus,
  au retrait et à l’échéance proche ; responsables couverts à l’activation.
- **Refus, complément, annulation** : refus motivé toujours conservé ;
  complément demandé = nouvelle version de la portée ; annulation avant
  consentement = demande close sans effet.
- **Historique et doublons** : référence unique par demande et par version ;
  double acceptation = même résultat rendu, aucun second rattachement.
- **Variantes** : école unique dont l’Owner est aussi R02 (deux traces
  distinctes, deux contextes) ; grand groupe (mandats R03–R08 par école).
- **Tests** : voir le fichier Tests-Acceptation du rôle, scénarios
  RA-20-01 à RA-20-06.

```diagram
R02 demande le rattachement (école, domaines, durée, motif) | R02 · BP-GRP-009
→
Transmission à l'Owner (directe ou email configuré) | Système → Owner école
→
Consentement total, partiel ou refus motivé | Owner école (contexte école)
→
Activation sur la portée consentie uniquement | R02 · BP-GRP-009
→
Consolidations et exports bornés aux domaines consentis | R03–R08 mandatés
→
Retrait du consentement ou révocation motivée → arrêt immédiat des remontées | Owner ou R02
```

## CIRC-01 — Création et ouverture d’une école (participation de R02)

R02 n’ouvre pas les écoles : le Super Admin crée la fiche en préparation,
désigne l’Owner et ouvre les modules (chaîne complète dans le dossier R01
et la fiche canonique CIRC-01). R02 intervient après l’ouverture, pour
proposer le rattachement éventuel au groupe selon CIRC-20 ci-dessus.
La sortie « école ouverte avec Owner habilité » de CIRC-01 est l’entrée
« école joignable pour consentement » de CIRC-20 ; aucune donnée ne circule
entre les deux avant le consentement.

## Chaîne 7 — Groupe scolaire (transverse, §26 de la mission)

Propriétaire du groupe → demande de rattachement → Owner école →
consentement → mandat de groupe → consolidation → audit. Chaque maillon
est décrit côté R02 dans BP-GRP-009, BP-GRP-008, BP-GRP-001 à 006 et
BP-GRP-010 ; côté école dans les dossiers R09 (consentement, page
« Groupe scolaire » de l’Owner) et R10 (information de la direction).
Le classeur de consolidation finale vérifiera la correspondance exacte
entrée/sortie entre ces fiches.

## Chaîne 9 — Délégation (participation de R02)

R02 délègue des décisions bornées (dérogation, validation de consolidation)
à R03 ou R05 par délégation datée avec plafond de durée ; la révocation
recalcule les droits immédiatement, sessions ouvertes comprises, et les
décisions déjà exécutées restent au journal. Fiche détaillée : article
« Droits et décisions » du dossier R02 et BP-GRP-008.
