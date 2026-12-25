# Finance groupe


BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Quel est le facturé, l’encaissé et l’impayé de chaque école du groupe, dans chaque devise, sans jamais additionner des monnaies différentes ?

## Définition et objectif

Consolidation financière des écoles ayant consenti le domaine finances : facturé, encaissé et impayé par école et par devise, écarts et rapprochements de consolidation. L’écran ne saisit ni facture ni encaissement d’école ; il permet au propriétaire du groupe de suivre le recouvrement et de valider, le cas échéant, une écriture de consolidation du groupe.

## Parcours et présentation

Filtres période, école et devise ; tableau par école avec facturé, encaissé, impayé et écart par rapport à la période précédente ; totaux par devise uniquement. Une école sans consentement financier est absente des montants et comptée dans les écoles exclues.

Recherche et ordre • Écart décroissant, école / impayé décroissant.

Informations à afficher • École, devise, facturé, encaissé, impayé, période.

Téléphone • Carte par école : devise, impayé et écart en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au, bornes incluses | « La fin de période précède le début » |
| Devise | Oui | Une devise par total ; MAD dans les exemples marocains | Totaux multi-devises refusés : « Sélectionnez une seule devise par total » |
| École | Non | Rattachements avec domaine finances | École hors domaine : absente, jamais à zéro |
| Règle de conversion | Si total multi-devises demandé | Taux et date configurés par le propriétaire du groupe | Sans règle : « Consolidation monétaire impossible sans règle de conversion » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Télécharge les agrégats filtrés par école et par devise | Exige `group.finance.export` ; affiche le périmètre, la période et le nombre de lignes avant confirmation |
| Valider écriture | Valide une écriture de consolidation du groupe en attente | Exige `group.finance.validate` ; refusé sur sa propre demande et sur toute écriture scolaire ; confirmation avec motif |
| Filtrer | Recalcule tableau et totaux | Conserve l’école et la devise choisies |
| Détail école | Ouvre la consolidation de l’école dans le mandat | Aucun accès au détail familial ni aux pièces d’école |

## Règle de décision

Facturé, encaissé et impayé sont lus sur les périodes et devises déclarées par les écoles. Impayé = facturé confirmé − encaissements confirmés − avoirs validés, par école et par devise. Un remboursement déjà imputé ne réduit pas deux fois le même montant. La validation d’une écriture de consolidation ne modifie aucune écriture d’école : elle fige le chiffre de groupe publié.

Habilitation • Lire : `group.finance.read` ; exporter : `group.finance.export` ; valider une consolidation : `group.finance.validate` conditionnel ci-dessus. Les trois droits sont distincts.

Destinataires • Le responsable financier du groupe sur les écarts majeurs ; les Owners concernés par une écriture de consolidation les touchant, après validation effective.

## Permissions, cumul et délégations

R02 lit et exporte les finances consenties et peut valider une écriture de consolidation qui n’est pas la sienne. Il ne valide jamais une facture ou un encaissement d’école, même s’il détient par ailleurs un rôle local de finance : ce dernier droit s’exerce en contexte école dans « Mes rôles », avec sa propre trace. Déléguer la validation au responsable financier du groupe est la voie normale ; la délégation est bornée en montant de consolidation et en dates.

## Validation directe et par email

La validation d’une écriture de consolidation suit la politique du groupe : directe dans l’écran, ou par email si le canal direct est désactivé, selon les deux interrupteurs configurés pour cette opération. Lire et exporter ne sont pas des validations : l’export est confirmé dans la page et journalisé.

## Exemple de travail

Sur le trimestre clos le 31/12/2026, DEMO1 (MAD) : facturé 1 240 000 MAD, encaissé 1 050 000 MAD, impayé 190 000 MAD après un avoir de 20 000 MAD déjà déduit du facturé net. DEMO2 n’a pas consenti les finances : aucune ligne DEMO2. Un total groupe en MAD est donc celui de DEMO1 seul, avec la mention « 1 école exclue du domaine finances ».

## Variantes selon la taille

Groupe d’une seule école : facturé, encaissé et impayé sont ceux de l’école, toujours par devise. Grand groupe : les totaux par devise excluent nommément les écoles sans consentement financier.

## Erreurs, notifications, historique et mobile

École dont la remontée échoue : ligne « Données indisponibles » avec le dernier calcul, exclue des totaux et nommée. Double validation : la seconde tentative rend le résultat déjà enregistré. Notifications : responsable financier du groupe en cas d’écart dépassant le seuil configuré, Owner touché après validation. Historique : écritures validées, exports et refus conservés avec auteur, rôle et motif. Mobile : cartes par école, impayé et devise en tête.

## Contrôles de recette

1. Demander un total multi-devises sans règle de conversion : refus explicite, aucun chiffre mixte affiché.
2. Tenter de valider sa propre écriture de consolidation : refus avec la règle de séparation, demande conservée pour un autre valideur.
3. Exporter pendant qu’un consentement financier est retiré : le fichier exclut l’école et le récapitulatif le dit avant téléchargement.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

