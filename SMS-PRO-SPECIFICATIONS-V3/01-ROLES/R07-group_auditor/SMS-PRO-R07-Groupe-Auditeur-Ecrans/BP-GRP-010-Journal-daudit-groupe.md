# Journal d’audit groupe

BP-GRP-010 · Espace groupe / Audit

`/group/audit`

Chaque action sensible retrouve-t-elle son auteur, son rôle, son mandat, sa version et son résultat ?

## Définition et objectif

Écran principal de R07 : consultation et export masqué du journal du groupe, rédaction des constats transmis à R02. Le journal est en lecture seule pour tous, auditeur compris.

## Parcours et présentation

Filtres période, auteur, fonction exercée, école, type ; chronologie récente en tête ; détail d’entrée avec avant/après autorisés ; panneau de constat lié à une ou plusieurs entrées.

Recherche et ordre • Date décroissante.

Informations à afficher • Auteur, mandat, heure, objet, résultat, canal, version.

Téléphone • Chronologie en cartes, filtres en panneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Fin avant début refusée |
| Auteur / fonction | Non | Personnes et rôles du groupe | Hors périmètre absent des choix |
| École / type | Non | Rattachements et types d’événements | Valeur invalide refusée |
| Constat : référence d’entrée | Oui pour transmettre | Entrée existante du périmètre | Entrée introuvable : constat impossible |
| Constat : qualification | Oui | Conforme, anomalie, hors mandat, consentement, export | Qualification libre seule refusée sans référence |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Preuve complète en lecture seule | Secrets et liens jamais affichés |
| Exporter audit | Extrait CSV masqué du filtre | Droit distinct ; lignes et masquage confirmés avant téléchargement |
| Rédiger un constat | Lie les entrées, qualifie, transmet à R02 | Aucune modification des entrées ; transmission tracée |
| Filtrer / Réinitialiser | Chronologie demandée | Aucune écriture sur le journal |

## Règle de décision

Comparer l’action au mandat valable à sa date : école couverte, domaine consenti, plafond et dates respectés, auteur distinct du demandeur quand la séparation l’exige. Le constat tranche « conforme » ou « anomalie » avec preuves ; il ne sanctionne pas.

Habilitation • Lire (`group.audit.read`), exporter l’audit (`group.audit.export`), transmettre des constats. Aucune autre écriture.

Destinataires • R02 sur chaque constat ; personne d’autre à la simple consultation.

## Permissions, cumul et délégations

Lecture complète du périmètre d’audit ; aucune délégation ne donne un droit d’écriture sur le journal. Le conflit de cumul est traité par exclusion du périmètre contrôlé (arbitrage).

## Validation directe et par email

NON APPLICABLE — aucun visa n’est demandé à R07 et R07 n’en accorde aucun. La transmission du constat est un dépôt tracé.

## Variantes selon la taille

École unique : exhaustivité possible. Grand groupe : plans de contrôle par sondage explicités dans chaque constat.

## Exemple de travail

Le constat du mandat de Salma cite l’entrée de restriction du 10/01/2027 09:14 (R02, canal directe, avant DEMO1+DEMO2, après DEMO1) et les exports des 09/01 et 11/01/2027 : conforme sur les deux dates.

## Erreurs, notifications, historique et mobile

Période sans entrée distincte d’un refus. Tentative de modification d’une entrée : refus journalisé comme alerte. L’export crée sa propre entrée. Mobile : chronologie en cartes, constat en formulaire court.

## Contrôles de recette

1. Modifier une entrée par URL : refus + alerte.
2. Constat sans référence d’entrée : impossible à transmettre.
3. Export masqué : aucun secret, aucune donnée individuelle, en-tête de filtre présent.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-011 · Export CSV groupe
- BP-GRP-001 · Tableau de bord groupe

---

