# RH groupe


BP-GRP-005 · Espace groupe / RH

`/group/hr`

Combien de collaborateurs, de postes vacants et de dossiers ouverts chaque école déclare-t-elle, sans jamais exposer une fiche salariale ?

## Définition et objectif

Consolidation des ressources humaines en agrégats : effectif par école et par service, postes vacants, recrutements ouverts et échéances de dossiers. Les fiches individuelles, contrats et éléments de paie restent dans les écoles ; l’écran de groupe ne compare que des effectifs et des volumes.

## Parcours et présentation

Filtres école, service et période ; tableau par école : effectif, postes pourvus, postes vacants, recrutements en cours. Les écoles sans consentement RH sont comptées comme exclues, jamais estimées.

Recherche et ordre • Postes vacants décroissants, école / effectif.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école avec effectif et vacants en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Rattachements avec domaine RH | Hors domaine : absente des choix |
| Service | Non | Services déclarés par les écoles | Service inexistant : « Aucune école ne déclare ce service sur la période » |
| Période | Oui | Date de référence ou intervalle | Fin avant début : refus du filtre |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Télécharge les agrégats RH filtrés | Exige `group.hr.export` ; aucun salaire individuel, aucun nom ; périmètre affiché avant confirmation |
| Filtrer | Recalcule effectifs et vacants | Conserve la période |
| Détail école | Ouvre les agrégats RH de l’école dans le mandat | Refusé hors consentement ; aucun dossier salarié accessible |

## Règle de décision

Un poste vacant compte une fois par école déclarante ; un même poste publié par deux écoles du groupe reste deux lignes, jamais fusionné. L’effectif groupe est la somme des effectifs déclarés à la même date de référence ; si les dates diffèrent, l’écran affiche les dates par école et refuse le total présenté comme instantané.

Habilitation • Lire : `group.hr.read` ; exporter les agrégats : `group.hr.export`. Aucun droit de consultation d’un dossier salarié au titre du groupe.

Destinataires • Aucun envoi à la consultation ; l’export est journalisé.

## Permissions, cumul et délégations

R02 lit les agrégats RH consentis. S’il cumule un rôle RH local, les dossiers de son école ne sont visibles qu’en contexte école. La délégation au responsable administratif du groupe peut couvrir la lecture et l’export des agrégats, jamais l’accès aux dossiers individuels.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page. Aucune embauche, aucun congé et aucun contrat ne se valide ici.

## Exemple de travail

Au 01/09/2026 : DEMO1 déclare 84 collaborateurs, 6 postes vacants dont 2 enseignants de mathématiques ; DEMO2 déclare 57 collaborateurs, 1 poste vacant. Le total groupe affiche 141 collaborateurs avec la mention « effectifs déclarés au 01/09/2026 par les deux écoles ».

## Variantes selon la taille

Groupe d’une seule école : effectif et vacants sont ceux de l’école à la date déclarée. Grand groupe : le total n’est instantané que si toutes les écoles partagent la même date de référence.

## Erreurs, notifications, historique et mobile

École sans remontée RH : ligne « Non remonté » exclue des totaux. Export contenant un nom ou un salaire : impossible par construction, et le contrôle de recette le vérifie sur un fichier témoin. Notifications : aucune à la consultation ; alerte manuelle possible par le secrétaire du groupe. Historique des exports conservé. Mobile : cartes par école.

## Contrôles de recette

1. Exporter les RH : vérifier l’absence de tout nom, salaire et identifiant individuel dans le fichier.
2. Retirer le consentement RH d’une école : ses effectifs sortent des totaux dès l’actualisation.
3. Comparer deux dates de référence différentes : le total instantané est refusé et les dates restent affichées par école.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

