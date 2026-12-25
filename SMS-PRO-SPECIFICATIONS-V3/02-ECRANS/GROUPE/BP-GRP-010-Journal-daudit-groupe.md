# Journal d’audit groupe


BP-GRP-010 · Espace groupe / Audit

`/group/audit`

Qui a fait quoi, pour quelle école, avec quel rôle et quel résultat — sans jamais pouvoir réécrire la preuve ?

## Définition et objectif

Consultation en lecture seule du journal des actions du groupe : rattachements, mandats, politiques, dérogations, publications, validations de consolidation et exports. Chaque entrée conserve l’auteur réel, le rôle exercé au moment de la décision, le mandat ou la délégation utilisé, l’objet, la version, le motif et le résultat.

## Parcours et présentation

Filtres période, auteur, fonction, école et type d’événement ; tableau chronologique récent en tête ; détail d’une entrée en lecture seule avec les valeurs avant/après autorisées à l’affichage.

Recherche et ordre • Date et heure avec fuseau, auteur, type / plus récent en tête.

Informations à afficher • Auteur, mandat, heure, objet, résultat, canal, version.

Téléphone • Chronologie verticale avec motif et résultat par entrée.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Deux dates incluses | Fin avant début : refus du filtre |
| Auteur | Non | Personnes ayant agi dans le groupe | Personne hors périmètre : absente des choix |
| Fonction exercée | Non | Rôles du groupe et rôles locaux cités au moment de l’action | Fonction inconnue du journal : « Aucune entrée » |
| École concernée | Non | Rattachements actifs ou historiques | École jamais rattachée : aucun résultat |
| Type d’événement | Non | Décision, accès, publication, export, incident | Type invalide : refus du filtre |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Déplie l’entrée : auteur, rôle, mandat, version, avant/après autorisés, motif, destinataires | Lecture seule ; les secrets et liens ne sont jamais affichés |
| Filtrer | Reconstitue la chronologie demandée | Conserve les filtres actifs visibles |
| Exporter audit | Télécharge un extrait CSV masqué du filtre | Exige `group.audit.export` ; affiche le nombre d’entrées et le masquage avant confirmation |
| Réinitialiser | Efface les filtres | Revient à la chronologie complète du périmètre |

## Règle de décision

Le journal prouve ; il ne décide pas et ne se modifie pas. La clôture d’une demande ne supprime ni ne réécrit son entrée. Une entrée dont l’auteur a quitté le groupe reste lisible avec son rôle d’époque. Un absent du journal n’est jamais présenté comme la preuve qu’une action n’a pas eu lieu sans la mention de la période couverte.

Habilitation • Lire : `group.audit.read` ; exporter un extrait : `group.audit.export`, droit distinct et tracé.

Destinataires • Aucun envoi à la consultation ; l’export lui-même génère une entrée au journal.

## Permissions, cumul et délégations

R02 et l’auditeur du groupe lisent le journal de leur groupe. Un titulaire cumulant un rôle local ne voit dans ce journal que les événements de groupe ; ses actions locales restent dans le journal de l’école, consultables en contexte école. Aucune délégation ne donne un droit d’écriture sur le journal.

## Validation directe et par email

NON APPLICABLE — lecture seule et export confirmé dans la page. Aucune correction ne s’opère ici : une erreur se corrige par une nouvelle décision tracée sur l’écran métier concerné.

## Exemple de travail

Le 10/01/2027 à 09:14 (fuseau du groupe), Karim retire DEMO2 du mandat de Salma. Le détail montre : auteur Karim, rôle `group_owner`, objet mandat de Salma, avant « DEMO1, DEMO2 », après « DEMO1 », motif « retrait du consentement financier de DEMO2 », canal directe, résultat « Mandat restreint ». L’entrée reste identique après la révocation ultérieure du mandat.

## Variantes selon la taille

Groupe d’une seule école : le journal couvre les décisions du groupe sans événement d’autres écoles. Grand groupe : les filtres par école et par fonction reconstituent les chaînes de décision par établissement.

## Erreurs, notifications, historique et mobile

Période sans entrée : message « Aucune entrée sur la période » distinct d’un refus d’accès. Entrée d’une école retirée : visible avec son rattachement d’époque, sans données nouvelles. Notifications : aucune à la consultation ; l’export crée sa propre trace. Mobile : chronologie en cartes, filtres en panneau.

## Contrôles de recette

1. Retrouver la décision de restriction d’un mandat : auteur, rôle, avant/après, motif, canal et résultat concordent avec BP-GRP-008.
2. Tenter de modifier ou supprimer une entrée par l’URL directe : refus, aucune écriture.
3. Exporter un extrait : vérifier l’absence de tout secret, lien d’invitation et donnée individuelle, et la présence de l’entrée d’export elle-même dans le journal suivant.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-008 · Gestion mandats
- BP-GRP-011 · Export CSV groupe

---

