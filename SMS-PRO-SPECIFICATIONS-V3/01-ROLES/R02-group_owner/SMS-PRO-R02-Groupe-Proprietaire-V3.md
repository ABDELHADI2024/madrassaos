# Propriétaire du groupe

R02 · group_owner · Espace groupe scolaire · Version 3 pour examen

Le propriétaire du groupe gouverne un ensemble d’écoles qui restent juridiquement et opérationnellement autonomes. Il rattache des établissements avec le consentement de leurs Owners, définit les politiques communes et leurs dérogations, nomme les responsables du groupe et lit les consolidations prévues par chaque mandat. Il ne devient jamais, par ce seul rôle, propriétaire, directeur ou enseignant d’une école rattachée.

## Identité du rôle

| Élément | Définition pour R02 |
|---|---|
| Numéro et identifiant | R02 · `group_owner` |
| Nom affiché | Propriétaire du groupe |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Gouverner le groupe : rattachements consentis, mandats des six autres rôles du groupe, politiques communes et dérogations, lecture consolidée |
| Place dans l’organisation | Sommet du groupe ; aucun supérieur dans le groupe |
| Supérieur éventuel | Aucun au sein du groupe ; le Super Admin plateforme traite la constitution, la suspension du rôle et les litiges de dernier ressort |
| Collaborateurs | Directeur du groupe (R03), responsables pédagogique, financier, administratif, auditeur et secrétaire du groupe (R04 à R08) |
| Personnes supervisées | Les titulaires des mandats de groupe R03 à R08, dans les limites de chaque mandat |
| Relations externes | Owners des écoles rattachées (consentement aux rattachements et aux portées), directeurs d’écoles pour les plans d’action, Super Admin pour la constitution du groupe |

## Responsabilités

### Responsabilités principales

- Demander le rattachement d’une école et recueillir le consentement de son Owner sur la portée (domaines, durée, destinataires des consolidations).
- Accepter, refuser ou révoquer un rattachement ; vérifier qu’une école retirée disparaît des totaux, des exports programmés et des liens mémorisés.
- Nommer, restreindre, suspendre et révoquer les mandats des rôles R03 à R08.
- Publier, versionner et révoquer les politiques communes ; accorder ou refuser les dérogations locales demandées par une école.
- Déléguer temporairement une partie de ses décisions de groupe (par exemple la validation d’une dérogation bornée) sans déléguer la propriété du groupe.
- Lire les consolidations du tableau de bord et retirer un droit d’export devenu injustifié.

### Responsabilités secondaires

- Publier une annonce de groupe aux écoles rattachées lorsque le contenu engage le groupe entier.
- Valider une écriture de consolidation financière du groupe (jamais une écriture scolaire d’une école) dans les conditions de la fiche Finance groupe.
- Lire le journal d’audit du groupe et faire corriger une diffusion programmée devenue hors mandat.

### Responsabilités cumulables, délégables, non délégables

- **Cumulables** : R02 peut aussi détenir un mandat local dans une école du groupe (par exemple Owner de DEMO1) avec le même compte. Les deux contextes restent séparés dans « Mes rôles » et les traces distinguent le rôle exercé au moment de l’action.
- **Délégables** : décisions bornées et datées — valider une politique mineure, accorder une dérogation dans un plafond, traiter une demande de rattachement déjà consentie par l’Owner. La délégation ne crée pas un nouveau `group_owner`.
- **Non délégables** : transférer ou céder la propriété du groupe, s’auto-attribuer un mandat, révoquer son propre dernier mandat de secours sans relève validée, consentir à la place de l’Owner d’une école.

### Actions interdites

- Accéder aux données d’une école non rattachée, ou aux domaines exclus du mandat consenti (par exemple les finances si l’Owner n’a consenti que les effectifs).
- Modifier une note, une présence, une facture ou un dossier d’élève d’une école au titre du seul rôle de groupe.
- Lire une donnée individuelle (note d’un élève nommé, fiche de paie d’un salarié nommé) dans les écrans de consolidation.
- Se donner les droits du Super Admin plateforme, ou exercer un rôle local sans l’affectation locale correspondante dans « Mes rôles ».

## Cycle de vie du rôle

1. **Constitution du groupe** — le Super Admin crée le groupe et désigne le premier titulaire, ou le fondateur se déclare avec visa plateforme (voir l’arbitrage C-03 du pilotage). Le groupe naît sans école rattachée ; cette vacance est un état normal, pas une erreur.
2. **Invitation ou activation directe** — la désignation suit la politique de remise de la plateforme : activation directe après vérification d’identité, ou lien personnel par email à usage unique. Le choix du canal ne remplace jamais la décision de nomination.
3. **Affectation** — le titulaire est rattaché au groupe identifié ; ses autres affectations (école, enseignant) sont conservées et listées dans « Mes rôles ».
4. **Nomination des collaborateurs** — le titulaire nomme R03 à R08 par mandats datés et bornés aux écoles consenties.
5. **Modification** — changement de portée, de durée ou de suppléant : nouvelle version soumise au visa prévu, jamais d’élargissement silencieux.
6. **Suspension** — les droits de groupe cessent immédiatement, y compris dans les sessions ouvertes ; les affectations locales valides sont conservées.
7. **Remplacement** — un successeur est désigné et confirmé avant la clôture de l’ancien mandat ; les demandes en attente sont réaffectées, jamais perdues ni dupliquées.
8. **Fin de fonction et révocation** — par le Super Admin, ou par un co-titulaire distinct avec visa ; l’auto-révocation du dernier titulaire sans solution de relève validée est refusée.
9. **Archivage historique** — les décisions, mandats et consolidations publiés restent lisibles dans le journal avec le rôle exercé à l’époque ; la personne conserve son compte.

## Première connexion

1. Après authentification, la personne choisit le contexte « Groupe scolaire Horizon Démonstration » dans « Mes rôles » si elle détient aussi un contexte d’école ; sinon elle arrive directement sur le tableau de bord du groupe.
2. La page d’accueil est `/group` : nom du groupe, année scolaire en cours, nombre d’écoles rattachées, alertes (rattachements expirants, mandats révoqués, écoles hors périmètre) et actions prioritaires.
3. Sans école rattachée, l’état vide propose « Demander le rattachement d’une école » et affiche les étapes : choisir l’école, préciser la portée, recueillir le consentement de son Owner.
4. Le sélecteur « Mes rôles » liste les contextes valides avec leur état : groupe actif, école indisponible si son mandat est suspendu, rôle local distinct. Changer de contexte propose d’enregistrer le brouillon en cours, puis recharge les listes, indicateurs et boutons du nouveau périmètre sans déconnexion.
5. Les notifications non lues du groupe (demandes de rattachement, décisions d’Owner, expirations) sont signalées dans la barre supérieure ; aucune donnée d’une autre école ou d’un autre groupe ne s’affiche pendant le chargement du nouveau contexte.

## Navigation complète

Menu latéral de l’espace groupe, dans cet ordre : Tableau de bord groupe, Admissions groupe, Communication groupe, Finance groupe, RH groupe, Pédagogie groupe, Politiques communes, Gestion des mandats, Rattachements écoles, Journal d’audit groupe, Export CSV groupe. Sous-pages : détail d’une annonce (`/group/communication/[id]`), détail d’une entrée d’audit (`/group/audit/[id]`) ; aucune autre sous-page n’est documentée pour R02 et toute proposition nouvelle est marquée ROUTE CIBLE PROPOSÉE dans la fiche concernée.

Barre supérieure : nom du groupe, sélecteur d’établissement pour les vues filtrées, notifications, « Mes rôles », profil et déconnexion. Le changement d’école filtrée ne change ni le mandat ni les droits : il limite seulement la consolidation affichée.

## Organisation selon la taille du groupe

- **Groupe d’une seule école (forme minimale)** — le propriétaire peut être la même personne que l’Owner de l’école. Il gouverne avec son compte unique, rattache sa propre école avec son consentement d’Owner tracé séparément, et peut ne nommer aucun responsable de groupe : les consolidations restent celles de l’école unique. La séparation demandeur/consentant reste consignée même si les deux décisions portent la même personne physique, avec deux rôles exercés distincts.
- **Groupe de taille moyenne** — le propriétaire conserve rattachements, mandats et politiques ; il délègue la consolidation financière à R05 et la pédagogique à R04 par mandats bornés aux écoles et domaines consentis.
- **Grand groupe** — chaque responsable de groupe (R03 à R08) a un titulaire, un suppléant et une revue datée ; le propriétaire ne lit que les consolidations et le journal, et révoque les diffusions devenues hors mandat.

## Le cas filé Horizon Démonstration

1. Karim constitue le groupe scolaire Horizon Démonstration. DEMO1, dont Ahmed est Owner, consent d’abord les effectifs et les finances. Atlas Démonstration, école indépendante, consent uniquement les effectifs et refuse les finances.
2. Karim demande le rattachement de DEMO1 avec une portée « effectifs + finances, 12 mois ». Ahmed accepte dans SMS PRO. DEMO1 apparaît dans le tableau de bord ; ses dossiers individuels restent dans l’école.
3. Karim nomme Salma, responsable financier du groupe, sur DEMO1 et DEMO2 uniquement. DEMO2 consent ensuite les effectifs mais pas les finances : les exports de Salma couvrent DEMO1 seul en finance.
4. Atlas refuse le volet finances : aucune ligne financière d’Atlas n’apparaît jamais, même en total de groupe, et le refus est conservé au journal.
5. Karim publie la politique commune « Les bulletins sont publiés avant le conseil de classe » avec effet au 01/10/2026. DEMO1 obtient une dérogation datée jusqu’au 15/10/2026 ; après cette date, la règle commune s’applique sans nouvelle décision.

---

# Droits et décisions

Les capacités ci-dessous sont les règles proposées pour R02. Chaque case conditionnelle est suivie de sa condition exacte dans le texte. Un module désactivé par le Super Admin bloque l’usage correspondant sans supprimer les données historiques, et sans jamais créer un droit individuel.

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (périmètre des mandats) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | SUR DÉLÉGATION (voir Export CSV) |
| Admissions groupe | AUTORISÉ (agrégats consentis) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | CONDITIONNEL (domaine admissions consenti) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (annonce non publiée) | Publier : SUR VALIDATION des destinataires affichés | Archiver : AUTORISÉ sur ses annonces | NON APPLICABLE |
| Finance groupe | AUTORISÉ (agrégats consentis) | INTERDIT | INTERDIT | CONDITIONNEL (écriture de consolidation groupe, hors demande propre) | INTERDIT | CONDITIONNEL (domaine finances consenti) |
| RH groupe | AUTORISÉ (effectifs et postes vacants) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | CONDITIONNEL (hors fiches salariales individuelles) |
| Pédagogie groupe | AUTORISÉ (indicateurs publiés) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | CONDITIONNEL (domaine pédagogie consenti) |
| Politiques communes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (nouvelle version, effet daté) | AUTORISÉ (visa du titulaire) | Révoquer : AUTORISÉ avec motif | NON APPLICABLE |
| Dérogations locales | AUTORISÉ | Accorder : AUTORISÉ | Modifier : CONDITIONNEL (même école, durée bornée) | Demande école : recevoir | Refuser/retirer : AUTORISÉ avec motif | NON APPLICABLE |
| Mandats des membres | AUTORISÉ | AUTORISÉ | AUTORISÉ | SUR VALIDATION selon la politique du groupe | Révoquer : CONDITIONNEL (jamais soi-même sans relève) | NON APPLICABLE |
| Rattachements écoles | AUTORISÉ | Demander : AUTORISÉ | CONDITIONNEL (nouvelle portée = nouveau consentement) | Accepter après consentement Owner : AUTORISÉ | Révoquer : AUTORISÉ avec motif | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (lecture seule) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (extrait masqué, droit distinct) |
| Délégations du groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (élargissement = nouvelle validation) | SUR VALIDATION selon la politique | Révoquer : AUTORISÉ | NON APPLICABLE |

Lecture de la matrice : « AUTORISÉ » vaut dans le périmètre du groupe et des écoles consenties uniquement. Le tableau de bord affiche la file des décisions à prendre ; il ne modifie aucune donnée consolidée.

## Deux interrupteurs par opération

| Email | Directe | Conséquence |
|---|---|---|
| Oui | Oui | Le décideur choisit un canal. Une seule décision est acceptée ; l’autre canal devient caduc. |
| Oui | Non | Le destinataire vérifie son identité puis confirme la version reçue par le lien personnel. |
| Non | Oui | La personne habilitée confirme dans SMS PRO sans attendre un email. |
| Non | Non | Règle refusée si le visa est obligatoire ; la configuration précédente est conservée. |

Opérations du groupe soumises à visa : acceptation d’un rattachement après consentement de l’Owner, nomination ou révocation d’un mandat, publication d’une politique commune, délégation. La consultation simple d’un tableau ne connaît aucun de ces canaux. Un clic sur l’email ne vaut jamais décision : l’écran montre l’objet, sa version, la portée et les conséquences ; le valideur choisit Approuver, Refuser avec motif ou Demander un complément. Toute modification significative invalide la demande et les liens antérieurs. Email non reçu, lien expiré ou déjà utilisé, destinataire modifié, validation simultanée sur deux appareils : dans chaque cas, une seule décision prévaut, la seconde tentative affiche le résultat déjà enregistré sans créer de doublon, et la reprise passe par une nouvelle version datée.

## Décision, exécution et notification

1. Chaque demande reçoit une référence unique et une version. Les droits sont revérifiés au moment de l’action, y compris depuis un lien direct reçu par email.
2. Après accord, distinguer « Approuvé », « À exécuter » et « Exécuté ». Si l’exécution échoue (par exemple une école devient introuvable entre l’accord et l’application), la demande reste « À exécuter » et la reprise ne crée ni second rattachement ni second mandat.
3. L’envoi est suivi séparément de la décision : si la décision réussit et que la notification échoue, on réessaie la notification seule ; si le contenu change, on redemande un visa.
4. Le journal conserve acteur, rôle exercé, groupe, école concernée, date, canal, version, motif, plafond le cas échéant, résultat et destinataires informés. L’identité de l’auteur reste conservée même si son mandat prend fin.

## Nominations, autorisations et délégations au niveau du groupe

Distinguer toujours : le compte (une personne, une connexion), le mandat (le lien daté entre la personne et un rôle du groupe), la portée (écoles et domaines consentis), l’autorisation (l’action précise permise), la délégation (un droit transmis borné dans le temps), la tâche (un travail attribué sans aucun droit nouveau).

Parcours complet : constituer le groupe → retrouver ou créer le compte de la personne → lui donner un mandat R03 à R08 → fixer les écoles couvertes parmi les écoles consenties → limiter les domaines et les exports → activer selon la politique (directe ou email) → contrôler le journal → restreindre, suspendre ou révoquer → réaffecter les demandes ouvertes.

Exemple borné, repris des fiches atelier du V2 et adapté au groupe : Salma reçoit un mandat de finance du groupe (R05) sur DEMO1 et DEMO2, en lecture et export des agrégats financiers, du 01/09/2026 au 31/08/2027. Si DEMO2 retire son consentement financier le 10/01/2027, les totaux et exports de Salma ne contiennent plus que DEMO1 dès la décision enregistrée ; un lien mémorisé vers la finance de DEMO2 affiche un refus sans aucune donnée. Salma ne peut ni rétablir le mandat ni ouvrir un dossier de famille grâce à son droit d’export.

Délégation decisionnelle du propriétaire, avec bornes vérifiables : Karim délègue à la directrice du groupe la validation des dérogations locales d’un montant d’impact nul mais d’une durée maximale de 30 jours, du 01/10/2026 au 31/10/2026 inclus. Une dérogation de 30 jours est validable par la délégataire ; une dérogation de 31 jours remonte à Karim ; une demande présentée avant le 01/10 ou après le 31/10 est impossible au titre de la délégation ; la révocation le 15/10 fait échouer l’envoi d’un brouillon encore ouvert de la délégataire, conserve les dérogations déjà accordées et rend les demandes en attente à Karim. Si la délégataire détient aussi un autre rôle donnant le même droit sur le même objet, la source restante est affichée dans « Mes rôles » et le journal cite les deux sources.

## Cumul des rôles dans le groupe

Une même personne peut cumuler, avec un seul compte : `group_owner` et un mandat local d’Owner ou de directeur dans une école du groupe ; deux mandats de groupe si l’organisation l’exige (par exemple directeur du groupe et responsable financier), à condition que la règle de séparation applicable soit respectée. Restrictions dures : nul ne valide sa propre demande sous un second rôle ; nul ne consent un rattachement à sa propre école au titre du seul rôle de groupe (le consentement appartient à l’Owner de l’école, même si c’est la même personne physique, et les deux traces restent distinctes) ; le cumul ne fusionne jamais les périmètres : « Mes rôles » affiche chaque contexte avec ses écoles et ses limites propres.

---

# Règles de lecture et de recette

Ce dossier décrit uniquement le fonctionnement attendu. Les écrans reprennent les codes et chemins du référentiel (BP-GRP-001 à 011). Les propositions nouvelles portent la mention ROUTE CIBLE PROPOSÉE. Les essais sont à exécuter lors de la recette du produit ; aucun essai décrit ici n’est présenté comme déjà exécuté.

## Contrat commun aux écrans du groupe

- Contexte. Le nom du groupe et, le cas échéant, l’école filtrée restent visibles. Un retour de fiche retrouve recherche, filtres, tri et page. Changer d’école filtrée ou de rôle avec un panneau ouvert fait revérifier les droits avant tout affichage ou toute sauvegarde.
- Listes. Filtrer avant de paginer, afficher le nombre de résultats, permettre Précédent et Suivant. Un export reprend tout le filtre autorisé, affiche le nombre de lignes avant confirmation, et recalcule le périmètre juste avant le téléchargement.
- État vide. Distinguer première utilisation (aucune école rattachée), filtre sans correspondance, accès refusé et erreur technique ; proposer respectivement l’action autorisée, Réinitialiser, le contact compétent ou Réessayer. Une liste réellement vide ne doit jamais afficher les données d’une autre école.
- Formulaires. Afficher les champs requis et les formats près des contrôles ; contrôler à la saisie puis à la confirmation ; conserver la saisie non sensible après une erreur ; demander confirmation avant de fermer un panneau modifié.
- Accessibilité et mobile. Parcours clavier, focus ramené au bouton d’origine, états exprimés par du texte et pas seulement par la couleur. Sur téléphone, les lignes deviennent des cartes et le retour ainsi que l’action principale restent visibles sans masquer les erreurs.
- Préservation. Les champs calculés ou verrouillés sont contrôlés par le système ; modifier un identifiant dans le lien ne donne aucun accès nouveau ; une opération sensible présente un récapitulatif et exige un motif lorsque la fiche le prévoit.

## Cinq essais transversaux à rejouer sur chaque écran

1. Depuis une session sans le droit requis, tenter la consultation ou l’action directe par l’URL et par un lien mémorisé. Attendre un refus sans divulgation ni écriture.
2. Changer d’école filtrée, de rôle ou de contexte « Mes rôles » avec un panneau ouvert, puis revenir par le lien précédent. Vérifier contexte et permissions avant affichage ou sauvegarde.
3. Tester double clic, panne puis reprise. Vérifier une seule écriture ou, en lecture, une seule liste cohérente.
4. Essayer une liste vide puis un filtre sans résultat, et une fiche d’une autre école. Le message doit permettre une reprise et ne jamais afficher les données du dossier précédent.
5. Sur téléphone puis au clavier, ouvrir la fiche, provoquer une erreur de champ, la corriger et revenir. Contrôler focus, libellés, trace utile et destinataires.

## Arbitrages propres à R02

- Bootstrap du premier titulaire : proposition C-03 du pilotage (désignation Super Admin ou auto-déclaration du fondateur avec visa plateforme), en attente de décision du propriétaire.
- « Ouvrir école » depuis le tableau de bord : V3 définit l’accès comme une vue consolidée filtrée sur l’école dans les limites du mandat consenti ; l’entrée dans l’espace de travail de l’école exige l’affectation locale correspondante dans « Mes rôles ». L’auditeur de groupe et le propriétaire y voient les mêmes agrégats que le tableau de bord ne montre pas individuellement.
- Validation financière de groupe : le droit `group.finance.validate` du contrat R02 est limité aux écritures de consolidation du groupe ; il ne valide jamais une écriture scolaire et jamais la demande de son auteur. Toute autre lecture est refusée.
- Export groupe : le droit requis est celui du domaine exporté (admissions, finance, pédagogie, RH, audit) et non un droit unique d’audit ; la fiche Export CSV groupe corrige le droit générique porté par l’ancien référentiel d’écran.

## Origine et suivi

Référentiel du projet ABDELHADI2024/madrassaos · docs/MADRASSAOS-MASTER-BLUEPRINT.md sections 04, 05 (R02), 06, 08, 09 (BP-GRP-001 à 011), 11, 14, 15 et 16 ; cahier fonctionnel V2, fiche « Propriétaire du groupe » et fiches BP-GRP-001 à 011. Décisions de la mission V3 §06 (compte unique, cumul, « Mes rôles », deux modes de validation). Les précisions de ce dossier sont des propositions soumises à l’examen du propriétaire.

Suivi V3 · R02 produit pour examen. Les 25 rôles suivants restent à reprendre dans l’ordre imposé.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque fiche écran ; identité du rôle |
| 02 Utilité | Décision attendue et risque évité dans chaque fiche |
| 03 Acteurs | Matrice des permissions ; ligne Habilitation de chaque fiche |
| 04 Prérequis | Cycle de vie ; règle de décision de chaque fiche |
| 05 Exemple | Exemple de travail de chaque fiche ; cas filé Horizon |
| 06 Petite école | Organisation selon la taille ; variantes des écrans |
| 07 Grande école | Organisation selon la taille ; variantes des écrans |
| 08 Groupe | Tout le dossier ; consentements et mandats |
| 09 Menu | Navigation complète ; chemin de chaque fiche |
| 10 Pages | Les 11 fiches BP-GRP et leurs « Continuer vers » |
| 11 Présentation | Parcours et présentation de chaque fiche |
| 12 Indicateurs | Tableau Indicateurs de BP-GRP-001 ; informations affichées |
| 13 Colonnes | Tableaux de champs et colonnes décrits par fiche |
| 14 Recherche | Recherche et ordre de chaque fiche ; contrat commun |
| 15 Formulaires | Tableaux de champs ; vues de consultation sans écriture signalées |
| 16 Obligations | Colonne Requis des tableaux de champs |
| 17 Boutons | Tableaux Boutons et effets de chaque fiche |
| 18 Panneaux | Modales et confirmations décrites par action |
| 19 Calculs | Règle de décision et formules de BP-GRP-001 et BP-GRP-004 |
| 20 Permissions | Matrice des permissions ; rubrique Permissions de chaque fiche |
| 21 Cumul | Rubrique Cumul des rôles ; rubrique Permissions de chaque fiche |
| 22 Validation | Deux interrupteurs ; rubrique Validation de chaque fiche concernée |
| 23 Circuit | Circuits du dossier rôle ; schéma de chaque fiche d’action |
| 24 Relations | Échanges du rôle ; destinataires de chaque fiche |
| 25 Notifications | Ligne Destinataires et rubrique Notifications des fiches |
| 26 Erreurs | Colonne « Si le contrôle échoue » ; rubrique Erreurs des fiches |
| 27 Historique | Décision, exécution et notification ; BP-GRP-010 |
| 28 Exports | BP-GRP-011 et boutons Exporter des fiches domaines |
| 29 Mobile | Rubrique mobile de chaque fiche ; essais communs |
| 30 Recette | Contrôles de recette de chaque fiche ; fichier Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles écoles sont dans le groupe, comment évoluent-elles et qu’ai-je à décider aujourd’hui ?

## Définition et objectif

La page d’atterrissage du groupe consolidé les indicateurs des écoles rattachées dans les limites des mandats consentis. Elle sert à repérer une école qui décroche, une échéance de rattachement ou un mandat à revoir, puis à ouvrir la fiche qui explique chaque chiffre.

## Parcours et présentation

Nom et année du groupe en haut, cartes de synthèse, puis le tableau des établissements avec, par école, ses effectifs, son assiduité, son facturé et son encaissé dans la devise de l’école. Deux files distinctes suivent : décisions en attente (rattachements, dérogations, mandats) et alertes (échéances, écoles sans remontée).

Recherche et ordre • Filtres école, période, domaine / décisions et alertes en tête.

Informations à afficher • Établissements, effectif total, assiduité consolidée, recouvrement, rattachements consentis, mandats du groupe.

Téléphone • Cartes empilées ; chaque carte nomme l’école, la période et le dernier calcul réussi.

## Indicateurs

| Indicateur | Utilité | Données et règle de calcul | Période et périmètre | Affichage et clic |
|---|---|---|---|---|
| Nombre d’établissements | Savoir la taille réelle du groupe | Compte des écoles avec rattachement actif à la date de fin de période | Période choisie ; groupe entier | « Non calculable » si la source échoue ; le clic ouvre la liste filtrée |
| Effectif total | Mesurer la population couverte | Somme des effectifs déclarés par les écoles consenties, jamais une somme sur une école hors mandat | Année en cours ; écoles du mandat finances/effectifs selon le domaine | Zéro affiché « 0 » avec la mention « aucune école ne remonte » si le périmètre est vide |
| Taux d’assiduité consolidé | Comparer la présence entre écoles | Présences pondérées : total des présences / total des présences attendues sur les écoles qui remontent, en pourcentage à une décimale | Mois ou trimestre choisi ; écoles consenties en présences | École sans remontée listée à part, jamais comptée comme 0 % |
| Recouvrement scolaire | Suivre l’argent des familles par école, par devise | Facturé et encaissé confirmés par école et par devise ; aucun total multi-devises sans règle de conversion | Période choisie ; écoles consenties en finances | Devises séparées ; le clic ouvre la finance groupe filtrée |
| Rattachements consentis | Voir ce qui est couvert et jusqu’à quand | Rattachements actifs avec portée et date de fin | Instant courant ; groupe entier | Alerte si une échéance tombe dans les 30 jours (seuil configurable) |

Mise à jour attendue : à chaque lecture confirmée par une école ; la date du dernier calcul réussi est affichée par carte. Une source indisponible conserve son dernier horodatage et n’envoie aucune relance automatique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au, bornes incluses | « La fin de période précède le début » |
| École filtrée | Non | Sélection parmi les rattachements actifs | Valeur hors mandat refusée sans divulgation |
| Domaine affiché | Oui | Effectifs, présences, finances | Domaine non consenti par une école : ligne absente, jamais zéro |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir école | Ouvre la consolidation filtrée sur l’école dans les limites du mandat | Refusé si l’école a quitté le mandat depuis l’affichage ; n’ouvre pas l’espace de travail de l’école sans affectation locale |
| Demander rattachement | Ouvre le formulaire de demande (BP-GRP-009) | Toujours visible pour R02 ; demande sans effet tant que l’Owner n’a pas consenti |
| Voir les décisions | Ouvre la file des demandes en attente avec leurs références | File vide : message « Aucune décision en attente » |
| Actualiser | Relit les consolidations et affiche l’heure du dernier calcul | Conserve filtres et tri |

## Règle de décision

Aucune moyenne ne mélange les écoles qui remontent et celles qui ne remontent pas : l’école sans remontée est isolée et nommée. Un total multi-devises est refusé tant qu’aucune règle de conversion n’est configurée par le propriétaire du groupe.

Habilitation • Lecture consolidée du périmètre des mandats ; exporter exige le droit du domaine sur BP-GRP-011.

Destinataires • Interne au groupe. Aucun email à la simple consultation.

## Permissions, cumul et délégations

R02 lit l’ensemble des consolidations consenties. Un titulaire cumulant un rôle local voit, en contexte groupe, exactement le même périmètre qu’un titulaire sans rôle local ; ses droits locaux apparaissent uniquement après changement de contexte dans « Mes rôles ». Une délégation de lecture à un suppléant ne peut pas élargir les écoles ni les domaines.

## Validation directe et par email

NON APPLICABLE — consultation simple. Les décisions ouvertes depuis cette page suivent leurs propres fiches (rattachement, mandat, politique).

## Exemple de travail

Au 15/01/2027, le tableau d’Horizon affiche DEMO1 (effectifs et finances consentis) : 412 élèves, assiduité 94,2 %, facturé 1 240 000 MAD, encaissé 1 050 000 MAD sur la période. DEMO2 n’a consenti que les effectifs : sa ligne financière est absente, pas à zéro. Atlas n’a consenti que les effectifs : elle apparaît en effectifs seuls, et le refus financier reste visible dans BP-GRP-009.

## Variantes selon la taille

Groupe d’une seule école : les cartes affichent les chiffres de cette école avec les mêmes formules, et les files de décisions restent celles du groupe. Grand groupe : les écoles sans remontée sont isolées une à une et les écarts trient le tableau.

## Erreurs, notifications, historique et mobile

Erreur de source : la carte concernée affiche « Données indisponibles, dernier calcul le … » et le reste de la page fonctionne. Aucune notification ne part à la consultation ; les alertes d’échéance alimentent la cloche de notifications du groupe. Chaque ouverture d’école et chaque export depuis cette page est journalisé avec le rôle exercé. Sur téléphone, les cartes s’empilent et le tableau des écoles devient des cartes par école avec nom, statut et effectif.

## Contrôles de recette

1. Retirer DEMO2 du mandat finances pendant que la page est ouverte, puis actualiser : la ligne financière de DEMO2 disparaît et un lien mémorisé refuse l’accès sans donnée.
2. Cliquer sur le recouvrement : la finance groupe s’ouvre sur la même période et la même devise, avec le même total.
3. Forcer une source indisponible : la carte garde son horodatage, aucune relance automatique ne part.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-004 · Finance groupe
- BP-GRP-008 · Gestion mandats

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Où sont les places, les candidatures et les décisions par école, sans mélanger les candidats d’une famille multi-sites ?

## Définition et objectif

Vue consolidée des admissions des écoles rattachées qui ont consenti le domaine admissions : capacités, candidatures, admis et places restantes par école et par niveau. Elle ne recrute ni ne décide à la place d’une école ; elle permet de repérer une tension (école pleine, liste d’attente) et de saisir le responsable local.

## Parcours et présentation

Filtres par école, niveau et statut de candidature, tableau par école avec capacité, candidatures, admis, liste d’attente et places. Le détail d’une école s’ouvre en lecture consolidée ; les dossiers nominatifs restent dans l’école.

Recherche et ordre • École, niveau, statut / places restantes croissantes (tensions en tête).

Informations à afficher • École, niveau, capacité, candidatures, admis, places, liste d’attente.

Téléphone • Cartes par école avec places et tendance d’admis.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Sélection parmi les rattachements avec domaine admissions | École hors domaine : absente des choix, jamais devinée |
| Niveau | Non | Cycles et niveaux déclarés par les écoles | Niveau inconnu d’une école : ligne vide signalée |
| Statut de candidature | Non | Déposée, en examen, admise, liste d’attente, refusée | « Ce statut n’est pas valide » |
| Période de campagne | Oui | Campagne en cours par défaut | Campagne close : lecture seule affichée comme telle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Ouvre le détail consolidé des admissions de l’école (ROUTE CIBLE PROPOSÉE : `/group/admissions/[school_id]` documentée au référentiel écrans) | Refusé si le consentement admissions est retiré ; aucun dossier nominatif visible |
| Filtrer par statut | Filtre le tableau sans recharger le contexte | Réinitialise la pagination |
| Exporter CSV | Télécharge les agrégats filtrés du domaine admissions | Exige `group.admissions.export` et le consentement de chaque école exportée ; affiche le nombre de lignes avant confirmation |
| Réinitialiser | Efface les filtres | Revient au périmètre complet consenti |

## Règle de décision

Une même famille candidate dans deux écoles du groupe compte deux fois dans le total des candidatures et une seule fois comme « famille multi-sites » signalée dans le détail : les deux chiffres sont affichés avec leurs libellés, jamais fusionnés silencieusement. Les candidatures d’une école qui n’a pas consenti le domaine sont absentes du total, avec une mention du nombre d’écoles exclues.

Habilitation • `group.admissions.read` pour consulter ; `group.admissions.export` séparé pour exporter.

Destinataires • Aucun envoi à la consultation. L’export est journalisé avec périmètre et nombre de lignes.

## Permissions, cumul et délégations

R02 consulte et exporte les agrégats des écoles ayant consenti le domaine. Le cumul avec un rôle local d’admissions ne change pas la vue de groupe : il donne accès aux dossiers de cette école uniquement après changement de contexte. Une délégation de lecture ne peut pas inclure l’export si le mandat ne le prévoit pas.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmés dans la page. Aucune décision d’admission ne se prend ici ; les décisions appartiennent à l’école (R15/R10) selon leurs circuits.

## Exemple de travail

Campagne 2027-2028 : DEMO1 affiche 96 places en 6e, 141 candidatures, 88 admises, 12 en liste d’attente. Une famille a candidaté à DEMO1 et à DEMO2 pour le même enfant : le total groupe affiche 141 + 63 candidatures par école et signale « 3 familles candidates dans deux écoles », sans déduire un candidat unique du détail.

## Variantes selon la taille

Groupe d’une seule école : la capacité et les candidatures sont celles de l’école, sans signal multi-sites. Grand groupe : le signal « familles candidates dans deux écoles » devient le premier tri proposé.

## Erreurs, notifications, historique et mobile

École sans campagne ouverte : ligne affichée « Campagne non ouverte », pas zéro. Filtre sans résultat : message distinct de la première utilisation. Aucune notification automatique aux écoles à la consultation ; une alerte de capacité peut être demandée manuellement par R08. Historique : consultations sensibles et exports journalisés. Mobile : cartes par école, places et liste d’attente en premier.

## Contrôles de recette

1. Retirer le consentement admissions de DEMO2 : ses lignes et sa part des totaux disparaissent ; un export lancé avant le retrait refuse et ne livre aucun fichier partiel.
2. Exporter après filtrage : le fichier contient exactement les lignes affichées, avec l’en-tête du périmètre et de la période.
3. Ouvrir le détail d’une école hors domaine par l’URL directe : refus sans aucun chiffre de cette école.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce le groupe publie-t-il, à quelles écoles, et combien de personnes la recevront-elles dans chaque école ?

## Définition et objectif

Registre et publication des annonces de groupe : le propriétaire du groupe (et, selon leurs mandats, R03 à R06 et R08) prépare une annonce, choisit les écoles cibles parmi les rattachements actifs, vérifie le nombre de destinataires par école, puis publie. La publication de groupe ne remplace jamais une communication d’école aux familles d’une école précise.

## Parcours et présentation

Liste des annonces avec écoles cibles, canal, date et résultat d’envoi ; bouton « Nouvelle annonce » en haut à droite ouvrant le formulaire ; détail d’une annonce avec le compte de destinataires par école et l’état d’acheminement.

Recherche et ordre • Date de publication, priorité, état / annonces programmées en tête.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat, nombre de destinataires par école.

Téléphone • Titre, écoles cibles et état d’envoi en carte ; le formulaire en une colonne.

## Champs et contrôles

Introduction du formulaire : le titre et le contenu sont obligatoires ; les écoles cibles sont pré-cochées sur les rattachements actifs mais chaque retrait est explicite ; le nombre de destinataires par école est calculé et affiché avant toute publication.

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de l’annonce | Oui | Texte, 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu de l’annonce | Oui | Zone de texte, 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Sélection multiple parmi les rattachements actifs, au moins une | « Sélectionnez au moins un établissement du groupe » |
| Canal | Oui | Annonce dans le portail concerné, email si configuré | Canal indisponible pour une école : école signalée avant envoi |
| Priorité | Oui | Basse, Normale, Haute, Urgente ; défaut Normale | « La priorité sélectionnée n’est pas valide » |
| Date de publication | Non | JJ/MM/AAAA, à partir d’aujourd’hui ; défaut aujourd’hui | « La date de publication est antérieure à aujourd’hui » |
| Pièce jointe | Non | Document du groupe selon la politique d’école du destinataire | Pièce d’une école hors cible refusée |

Champs calculés : nombre de destinataires par école cible, total, écoles exclues du mandat et motif. Ces valeurs ne sont pas saisissables.

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Ouvre le formulaire sans rien écrire | Exige `group.communication.create` ; visible selon le droit |
| Publier | Affiche le récapitulatif (écoles, destinataires par école, canal, date) puis émet l’annonce | Exige `group.communication.publish` ; refusé si une école cible a quitté le groupe depuis le chargement |
| Enregistrer brouillon | Conserve l’annonce non publiée, modifiable par son auteur | Un brouillon ne part jamais ; il n’apparaît pas dans les portails |
| Voir annonce | Ouvre le détail et l’état d’acheminement par école | Lecture seule pour tous les rôles de groupe concernés |
| Archiver | Retire l’annonce des listes courantes sans la supprimer | Exige le droit d’archivage du titulaire sur ses annonces ; confirmation obligatoire ; historique conservé |

## Règle de décision

Publier fige le libellé, la liste des écoles et le nombre de destinataires affichés au récapitulatif. Si le contenu change après publication, on publie une nouvelle annonce liée, on ne réécrit pas l’ancienne. Une école retirée du groupe entre l’ouverture du formulaire et le clic Publier bloque la publication et impose de rouvrir le récapitulatif.

Habilitation • Créer (`group.communication.create`), publier (`group.communication.publish`), archiver sur ses annonces : trois droits distincts ; R02 les détient dans son mandat.

Destinataires • Les responsables des écoles cibles après publication effective ; les échecs d’envoi reviennent à l’auteur et au secrétaire du groupe.

## Permissions, cumul et délégations

R02 peut créer, publier et archiver ses annonces de groupe. Il ne peut pas publier dans le portail d’une école en tant que cette école, ni modifier une annonce publiée par un autre responsable de groupe : il peut l’archiver avec motif si son mandat le prévoit. Une délégation de publication bornée à une campagne précise reste possible, avec journal du canal utilisé.

## Validation directe et par email

La publication est une action directe confirmée dans la page (récapitulatif lu, nombre de destinataires vu). Aucun visa par email n’est requis pour une annonce ordinaire du groupe ; si la politique du groupe impose un visa pour les annonces urgentes, la fiche de la politique concernée s’applique et la publication attend l’accord avant envoi.

## Exemple de travail

Annonce « Rentrée anticipée des classes préparatoires le 01/09/2027 » : DEMO1 compte 412 destinataires familles, DEMO2 268. Le récapitulatif affiche ces deux nombres ; l’école Atlas, non rattachée, n’apparaît nulle part. Après publication, DEMO1 accuse réception le jour même, DEMO2 signale un échec d’email pour 3 adresses : l’auteur voit l’échec par école et peut relancer l’envoi de ces 3 adresses sans republier l’annonce.

## Variantes selon la taille

Groupe d’une seule école : l’annonce vise l’unique école rattachée et le récapitulatif ne compte que ses destinataires. Grand groupe : le nombre par école est vérifié école par école et un retrait en cours de rédaction bloque la publication.

## Erreurs, notifications, historique et mobile

Échec d’envoi par école : état « Échec partiel » avec le détail, jamais de fausse confirmation globale. Double clic sur Publier : une seule annonce et un seul envoi. Notifications : responsables des écoles cibles à la publication, auteur en cas d’échec, secrétaire du groupe en copie de synthèse. Historique : annonce, auteur, canal, écoles, nombres et résultats conservés après archivage. Mobile : formulaire en une colonne, récapitulatif avant le bouton Publier toujours visible en fin de page.

## Contrôles de recette

1. Retirer une école cible pendant la rédaction : Publier refuse et rouvre le récapitulatif avec l’école marquée retirée ; le texte saisi est conservé.
2. Publier avec un titre de 3 caractères : refus au champ, brouillon conservé, aucun envoi.
3. Simuler un échec sur une école : l’annonce reste publiée pour les autres, l’échec est visible par école et relançable sans doublon.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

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

# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Quels indicateurs pédagogiques publiés chaque école remonte-t-elle, par cycle et par matière, sur quelle base de calcul ?

## Définition et objectif

Consolidation des indicateurs pédagogiques publiés : moyennes, réussites et assiduité pédagogique par école, cycle et matière, avec la base de calcul (nombre d’élèves et nombre d’évaluations publiées). Les évaluations non publiées, les brouillons de notes et les appréciations individuelles restent dans les écoles.

## Parcours et présentation

Filtres école, cycle, matière et période ; tableau d’indicateurs avec la base de calcul sur chaque ligne ; comparaison entre écoles uniquement à cycle et matière comparables.

Recherche et ordre • Baisse d’indicateur en tête, école / cycle.

Informations à afficher • École, cycle, matière, période, moyenne, base de calcul.

Téléphone • Cartes par école et cycle, moyenne et base en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Rattachements avec domaine pédagogie | Hors domaine : absente |
| Cycle et matière | Non | Référentiels déclarés par les écoles | Matière absente d’une école : cellule « Non enseignée » |
| Période | Oui | Trimestre ou intervalle publié | Période incluant du non publié : seules les publications comptent |
| Seuil de base minimale | Configurable | Nombre minimal d’évaluations publiées pour afficher une moyenne | Sous le seuil : « Base insuffisante », jamais de moyenne trompeuse |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Télécharge les indicateurs filtrés avec leurs bases | Exige `group.pedagogy.export` et le consentement pédagogie de chaque école |
| Comparer | Aligne les écoles d’un même cycle et d’une même matière | Refusé entre référentiels de cycles non comparables |
| Filtrer | Recalcule le tableau | Conserve période et seuil |

## Règle de décision

Une moyenne de groupe n’est calculée que sur les évaluations publiées des écoles consenties, pondérée par les bases affichées. Si une école a copublié une évaluation après la lecture, le nouvel indicateur porte sa propre date et ne réécrit pas le précédent exporté.

Habilitation • Lire : `group.pedagogy.read` ; exporter : `group.pedagogy.export` ; gérer les politiques pédagogiques : voir BP-GRP-007 au titre des politiques communes.

Destinataires • Aucun envoi à la consultation ; le responsable pédagogique du groupe est informé des baisses marquées selon la politique configurée.

## Permissions, cumul et délégations

R02 lit les indicateurs publiés des écoles consenties. Il ne crée, ne modifie et ne valide aucune évaluation d’école au titre du groupe. Le responsable pédagogique du groupe prépare les plans d’amélioration ; le propriétaire du groupe les suit ici et dans les politiques communes.

## Validation directe et par email

NON APPLICABLE — consultation d’indicateurs déjà publiés par les écoles. La publication d’un bulletin reste une décision d’école selon son circuit.

## Exemple de travail

Trimestre 1, mathématiques, cycle collège : DEMO1 publie une moyenne de 12,4/20 sur 312 évaluations ; DEMO2 publie 11,8/20 sur 240 évaluations. La moyenne groupe pondérée affichée est calculée sur 552 évaluations et chaque école garde sa ligne. Une évaluation restée en brouillon à DEMO2 n’entre dans aucun des trois chiffres.

## Variantes selon la taille

Groupe d’une seule école : moyennes et bases sont celles de l’école, sans pondération inter-écoles. Grand groupe : la moyenne consolidée est pondérée par les bases publiées et chaque école garde sa ligne.

## Erreurs, notifications, historique et mobile

École sans publication sur la période : ligne « Aucune publication » exclue des moyennes. Base sous le seuil : moyenne masquée avec la mention de base. Notifications : aucune à la consultation. Historique des exports et des comparaisons conservé. Mobile : cartes par école, moyenne et base visibles sans défilement horizontal.

## Contrôles de recette

1. Publier une évaluation après un premier export : le second export porte la nouvelle base et la nouvelle date, le premier fichier reste inchangé.
2. Passer sous le seuil de base : la moyenne disparaît des deux écoles comparées et le motif s’affiche.
3. Tenter d’exporter une école sans consentement pédagogie : refus avant génération, aucun fichier partiel.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelle règle commune s’applique à toutes les écoles, à partir de quand, et quelles dérogations locales datées la tempèrent ?

## Définition et objectif

Registre des politiques communes du groupe, versionnées et datées : chaque politique possède un domaine, une règle opposable aux écoles rattachées dans le périmètre du mandat, une date d’effet et l’historique de ses versions. Les dérogations locales sont des exceptions bornées dans le temps, accordées à une école nommée, jamais des modifications silencieuses de la règle.

## Parcours et présentation

Liste des politiques avec version en vigueur, portée (écoles et domaines), date d’effet et nombre de dérogations actives ; panneau de création/modification ; ligne de politique avec action « Gérer dérogation ».

Recherche et ordre • Date d’effet, domaine, état / versions à venir en tête.

Informations à afficher • Politique, version, portée, exceptions, date d’effet.

Téléphone • Politique, version et effet en carte ; dérogations repliées sous la ligne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre de la politique | Oui | 4 à 160 caractères | « Le titre de la politique est requis (4 à 160 caractères) » |
| Domaine | Oui | Pédagogie, finance, admissions, vie scolaire, documents | Domaine hors mandat d’une école : école exclue de la portée avec motif |
| Règle | Oui | Texte opposable, 20 à 5 000 caractères | « La règle est requise (20 à 5 000 caractères) » |
| Portée | Oui | Écoles rattachées sélectionnées, au moins une | École non rattachée ou sans consentement du domaine : refusée de la sélection |
| Date d’effet | Oui | JJ/MM/AAAA, future pour une nouvelle version | Date passée pour une création : « La date d’effet ne peut pas être passée » |
| Motif de version | Oui pour une modification | Texte, 10 à 1 000 caractères | « Le motif de la nouvelle version est requis » |
| Dérogation : école | Oui | École de la portée de la politique | École hors portée : refus |
| Dérogation : du / au | Oui | Dates incluses, fin postérieure au début | « La fin de dérogation précède le début » |
| Dérogation : motif | Oui | 10 à 1 000 caractères | « Le motif de dérogation est requis » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle politique | Ouvre le formulaire de création en brouillon | Exige publier une politique : droit de gestion des politiques de R02 |
| Publier | Fige la version et programme la date d’effet | Visa selon la politique du groupe (directe ou email) ; l’ancienne version reste en vigueur jusqu’à l’effet |
| Nouvelle version | Copie la règle en vigueur en brouillon modifiable | Le motif est obligatoire ; la version publiée n’est jamais réécrite |
| Gérer dérogation | Ouvre le formulaire de dérogation pour une école de la portée | Création avec confirmation ; notification à l’école concernée |
| Révoquer politique | Termine la règle à une date donnée avec motif | Ne supprime ni les versions ni les dérogations déjà accordées ; les écoles sont informées |
| Accorder / refuser une dérogation demandée | Décide la demande de l’école dans son délai | Refus toujours motivé ; accord borné par les dates saisies |

## Règle de décision

Une politique publiée ne s’applique qu’aux écoles de sa portée et aux domaines consentis par chacune. Une dérogation ne vaut que pour l’école, le domaine et les dates nommés : à la date de fin, la règle commune reprend sans nouvelle décision. Modifier une règle déjà en vigueur crée une nouvelle version ; toute école ayant une dérogation active est informée avant la date d’effet.

Habilitation • Gérer les politiques : R02 (et R03 selon son mandat) ; gérer les dérogations : R02 tranche, les responsables de groupe peuvent préparer.

Destinataires • Owners et directeurs des écoles de la portée à la publication et à chaque nouvelle version ; école concernée pour sa dérogation.

## Permissions, cumul et délégations

R02 publie et révoque les politiques communes et tranche les dérogations. Il ne peut pas imposer une politique à une école sur un domaine qu’elle n’a pas consenti au rattachement : la portée exclut cette école avec le motif affiché. Une délégation peut confier la préparation d’une politique à R04 ou R03 ; la publication reste au titulaire ou à son délégué borné.

## Validation directe et par email

Publication et accord de dérogation : visa selon la configuration du groupe (directe, email, ou les deux canaux). Le demandeur école choisit son canal ; la première décision valable clôture la demande. Demander un complément ne prolonge jamais une dérogation en cours.

## Exemple de travail

Politique « Les bulletins sont publiés avant le conseil de classe », domaine pédagogie, portée DEMO1 et DEMO2, effet au 01/10/2026. DEMO1 demande une dérogation du 01/10 au 15/10/2026, motif « conseil déplacé pour travaux ». Karim accorde : du 01/10 au 15/10, DEMO1 suit son calendrier dérogatoire ; le 16/10 à 00 h locale, la règle commune s’applique. La politique v1 reste consultable avec cette dérogation attachée.

## Variantes selon la taille

Groupe d’une seule école : la politique vise l’école unique et la dérogation reste bornée dans le temps. Grand groupe : la portée exclut nommément les écoles sans consentement du domaine.

## Erreurs, notifications, historique et mobile

Date d’effet passée : refus sans créer de version. École retirée du groupe : ses dérogations futures sont caduques, les dérogations déjà vécues restent au journal. Notifications : écoles de la portée à chaque effet, école dérogataire à l’accord et au refus. Historique complet des versions conservé. Mobile : cartes par politique, formulaire en une colonne, récapitulatif avant Publier.

## Contrôles de recette

1. Publier une v2 avec effet futur : la v1 gouverne jusqu’à la veille, la v2 prend le relais à la date, les dérogations actives sont notifiées.
2. Créer une dérogation qui finit un dimanche : le lundi suivant, la règle commune est de nouveau affichée comme applicable sans action manuelle.
3. Tenter d’inclure une école hors portée ou sans consentement du domaine : refus au champ avec le motif exact.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-001 · Tableau de bord groupe

---

# Gestion mandats

BP-GRP-008 · Espace groupe / Membres

`/group/members`

Qui détient quel mandat de groupe, sur quelles écoles, dans quels domaines, jusqu’à quand — et que se passe-t-il quand je le retire ?

## Définition et objectif

Registre des mandats des six autres rôles du groupe (R03 à R08) : personne, fonction, écoles couvertes parmi les rattachements consentis, domaines et exports autorisés, dates de début et de fin, suppléant et responsable de la revue. Seul le propriétaire du groupe attribue, restreint, suspend et révoque ces mandats ; le titulaire d’un mandat ne peut pas s’en donner un nouveau ni l’élargir.

## Parcours et présentation

Tableau des membres et mandats, filtres par fonction et par école, bouton « Inviter un membre » en haut à droite, panneau de modification avec comparaison avant/après, confirmation explicite pour toute révocation.

Recherche et ordre • Fin de mandat croissante, fonction / mandats expirant en tête.

Informations à afficher • Membre, fonction, écoles, limites, début, fin, état.

Téléphone • Carte par mandat : personne, fonction, écoles et échéance en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Compte existant retrouvé ou créé par l’invitation ; jamais un nom libre seul | « Sélectionnez un compte existant ou lancez une invitation » |
| Fonction | Oui | Une des six fonctions R03 à R08 ; `group_owner` jamais attribué ici | Fonction de propriétaire refusée sur cet écran |
| Écoles couvertes | Oui | Au moins une école rattachée dont le domaine est consenti | École sans consentement du domaine : exclue avec motif |
| Domaines et actions | Oui | Lecture, export, préparation, validation selon la fonction | Export sans lecture du domaine : refus de cohérence |
| Début | Oui | JJ/MM/AAAA avec heure du fuseau du groupe | Début passé pour une création : refus |
| Fin | Non | Date incluse ou indéterminée avec date de revue obligatoire | Fin antérieure au début : refus |
| Suppléant | Non | Titulaire d’un mandat compatible sans conflit de validation | Suppléant identique au titulaire : refus |
| Motif | Oui pour suspension/révocation | 10 à 1 000 caractères | « Le motif est requis » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Inviter un membre | Ouvre l’invitation avec la fonction et la portée pré-remplies | Envoi selon la politique : canal email ou activation directe après vérification ; aucune école hors consentement ne peut être couverte |
| Modifier rôle | Ouvre la comparaison avant/après puis soumet la nouvelle version | Élargissement soumis au visa prévu ; restriction immédiate après confirmation |
| Suspendre | Bloque les droits du mandat sans le supprimer | Motif obligatoire ; recalcul immédiat, y compris sessions ouvertes |
| Révoquer mandat | Termine le mandat, réaffecte les demandes ouvertes, conserve le compte et les éventuels rôles locaux | Confirmation avec résumé d’impact ; jamais sur son propre mandat `group_owner` |
| Voir l’historique | Ouvre les versions du mandat et ses décisions | Lecture seule, traces datées |

## Règle de décision

Un mandat ne couvre jamais une école au-delà du consentement de son Owner ni un domaine au-delà de la portée consentie. Restreindre une école retire immédiatement ses lignes des tableaux et exports du titulaire, arrête les diffusions programmées devenues interdites et fait refuser les liens mémorisés. Révoquer termine le mandat sans supprimer le compte de la personne ni ses autres affectations valides.

Habilitation • `group.members.manage` pour R02 seul sur cet écran ; `group.members.read` pour voir le registre selon les mandats de lecture.

Destinataires • La personne concernée à chaque changement effectif ; son suppléant à la suspension ; les Owners des écoles retirées de la portée.

## Permissions, cumul et délégations

R02 attribue les six fonctions délégables du groupe. Il ne peut pas s’attribuer `group_owner` sur cet écran, ni révoquer le dernier mandat de secours du groupe sans relève validée. Un même titulaire peut cumuler deux mandats de groupe si les fonctions sont compatibles et si la séparation des validations reste possible ; le cumul est affiché dans « Mes rôles » avec les deux portées. Déléguer une décision de mandat à R03 est possible par délégation bornée et datée, jamais pour s’élargir soi-même.

## Validation directe et par email

Attribution et élargissement : visa selon la politique du groupe (directe ou email). Restriction, suspension et révocation urgentes : effet immédiat après confirmation dans l’écran, notification ensuite ; le canal ne retarde jamais une coupure de sécurité.

## Exemple de travail

Salma reçoit le mandat R05 sur DEMO1 et DEMO2, domaines finances en lecture et export, du 01/09/2026 au 31/08/2027. Le 10/01/2027, DEMO2 retire son consentement financier : Karim retire DEMO2 du mandat de Salma. Ses exports suivants ne contiennent que DEMO1 ; un lien mémorisé vers la finance de DEMO2 affiche « École hors mandat ». Salma garde son mandat sur DEMO1 et son compte inchangé.

## Variantes selon la taille

Groupe d’une seule école : les mandats couvrent l’unique école consentie et la revue reste datée. Grand groupe : chaque mandat liste ses écoles et un retrait d’école restreint immédiatement tableaux et exports.

## Erreurs, notifications, historique et mobile

Personne sans compte : l’invitation propose la création ou le rattachement du compte, puis revient au formulaire avec fonction et portée conservées. Mandat déjà révoqué par un autre titulaire : la page affiche le nouvel état et demande une relecture avant toute nouvelle action. Notifications : titulaire et suppléant à chaque effet. Historique : versions, motifs et résultats conservés. Mobile : cartes par mandat, révocation dans un panneau de confirmation en pleine largeur.

## Contrôles de recette

1. Retirer l’école B du mandat d’un responsable finance : l’export restant ne contient que l’école A, et l’ancienne URL vers B refuse sans donnée.
2. Tenter d’attribuer `group_owner` depuis cet écran : refus explicite « Fonction réservée à la constitution du groupe ».
3. Révoquer un mandat pendant que son titulaire a un panneau ouvert : son envoi suivant échoue, ses demandes en attente sont réaffectées, son compte local reste actif.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-009 · Rattachements écoles
- BP-GRP-010 · Journal d’audit groupe

---

# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Quelle école est rattachée, sur quelle portée consentie, et que remonte-t-elle exactement au groupe ?

## Définition et objectif

Registre des rattachements entre le groupe et les écoles : demande motivée, portée par domaine, consentement de l’Owner de l’école, durée, état (en attente, actif, refusé, révoqué, expiré) et historique. Le rattachement ne fusionne ni les écoles ni les comptes : il autorise seulement la remontée des agrégats prévus, aux personnes nommées dans les mandats.

## Parcours et présentation

Tableau des rattachements avec école, Owner, portée, consentement et état ; bouton « Demander rattachement » en haut à droite ; détail d’un rattachement avec les domaines consentis, refusés et la date d’effet.

Recherche et ordre • État, échéance / demandes en attente en tête.

Informations à afficher • École, propriétaire, portée, consentement, état, dates.

Téléphone • Carte par école : nom, état et portée résumée.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Oui | Référence parmi les écoles connues de la plateforme | École inconnue ou déjà rattachée : refus avec le motif |
| Domaines demandés | Oui | Effectifs, présences, admissions, finances, pédagogie, RH — au moins un | Aucun domaine : « Sélectionnez au moins un domaine » |
| Durée | Oui | Date de début et date de fin incluses ou reconduction explicite | Fin antérieure au début : refus |
| Motif de la demande | Oui | 10 à 1 000 caractères | « Le motif de la demande est requis » |
| Portée consentie | Réponse de l’Owner | Domaines acceptés, refusés et conditions | Consentement partiel : seuls les domaines acceptés deviennent actifs |
| Preuve de consentement | À l’activation | Décision datée de l’Owner, canal utilisé, version de la portée | Consentement absent ou périmé : activation refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander rattachement | Crée la demande et la transmet à l’Owner de l’école | Exige `group.links.request` ; aucune donnée ne remonte avant le consentement |
| Accepter rattachement | Active le rattachement sur la portée consentie | Exige `group.links.decide` et la preuve du consentement en vigueur ; confirmation avec résumé de portée |
| Rejeter rattachement | Clôt la demande avec motif et conserve la réponse | L’école reste indépendante ; aucune relance automatique |
| Modifier la portée | Propose une nouvelle portée à l’Owner | Toute extension exige un nouveau consentement ; toute réduction prend effet à la confirmation |
| Révoquer rattachement | Termine la remontée et purge les consolidations futures de l’école | Motif obligatoire ; les exports déjà émis restent tels quels au journal |

## Règle de décision

Sans consentement explicite de l’Owner de l’école, aucune donnée ne remonte — ni en ligne, ni en total, ni en export. Un consentement partiel active exactement les domaines acceptés. Le retrait du consentement ou la révocation du rattachement arrête les remontées dès la décision enregistrée, retire l’école des diffusions programmées et fait échouer les liens mémorisés ; les données déjà consolidées et exportées ne sont pas réécrites, mais leur origine reste traçable.

Habilitation • Demander : `group.links.request` ; décider : `group.links.decide` pour R02 ; consentir : l’Owner de l’école dans son contexte.

Destinataires • L’Owner de l’école à la demande, à la décision et à toute modification de portée ; les responsables de groupe couverts à l’activation effective.

## Permissions, cumul et délégations

R02 demande et décide côté groupe ; il ne consent jamais à la place d’un Owner, même s’il cumule ce rôle localement : dans ce cas, la demande et le consentement sont deux décisions tracées, exercées dans deux contextes distincts de « Mes rôles ». Il ne devient pas propriétaire de l’école rattachée et n’accède pas à ses dossiers individuels.

## Validation directe et par email

Le consentement de l’Owner suit les deux interrupteurs configurés pour cette opération : directe dans SMS PRO ou lien personnel par email, selon la politique. La première décision valable clôture la demande pour la version présentée ; une refonte de la portée crée une nouvelle version à consentir. Refus de l’Owner : la demande est close, l’école reste indépendante et le refus est conservé.

## Exemple de travail

Karim demande à Atlas Démonstration un rattachement « effectifs + finances » pour 12 mois. L’Owner d’Atlas accepte les effectifs et refuse les finances, avec le motif « autonomie tarifaire ». Le rattachement s’active sur les effectifs seuls : Atlas apparaît dans les effectifs du groupe, jamais en finance, et son refus financier reste visible au détail du rattachement.

## Variantes selon la taille

Groupe d’une seule école : le rattachement et le consentement peuvent porter sur la même personne physique, avec deux traces contextuelles distinctes. Grand groupe : chaque école garde sa portée propre et un refus partiel ne bloque pas les autres rattachements.

## Erreurs, notifications, historique et mobile

École déjà rattachée : la demande est refusée et propose d’ouvrir le rattachement existant. Consentement expiré avant activation : nouvelle demande requise, aucun rattachement implicite. Notifications : Owner à chaque étape, responsables de groupe à l’activation, propriétaire du groupe au refus ou au retrait. Historique complet des consentements conservé. Mobile : cartes par école, détail en panneau plein écran.

## Contrôles de recette

1. Faire refuser le volet finances par un Owner : vérifier qu’aucun montant de cette école n’apparaît ni en ligne ni en total, et que le refus est au journal.
2. Révoquer un rattachement actif : l’école disparaît du tableau de bord et des exports suivants dès l’actualisation ; un export déjà téléchargé n’est pas modifié ni rappelé.
3. Tenter d’accepter sans preuve de consentement ou avec un consentement sur une ancienne portée : refus, demande conservée en attente d’une nouvelle version.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-008 · Gestion mandats
- BP-GRP-001 · Tableau de bord groupe

---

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

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel fichier exact vais-je télécharger — quel domaine, quelles écoles, quelle période, combien de lignes — avec quel droit ?

## Définition et objectif

Point unique d’export des agrégats du groupe par domaine (admissions, finance, pédagogie, RH, audit) : sélection du domaine, des écoles couvertes, de la période et des colonnes, aperçu des lignes, confirmation du nombre de lignes, puis téléchargement. L’export de groupe ne contient jamais de donnée individuelle et ne contourne ni un consentement retiré ni un mandat restreint.

## Parcours et présentation

Formulaire en sections : domaine, écoles, période, colonnes proposées du domaine ; aperçu des premières lignes sous le formulaire ; récapitulatif de périmètre avant téléchargement. Chaque domaine possède ses propres colonnes et son propre droit.

Recherche et ordre • Domaine, écoles, période / aperçus prêts en tête.

Informations à afficher • Période, écoles, colonnes, format, total de lignes.

Téléphone • Sections empilées, aperçu en cartes, bouton de téléchargement toujours après le récapitulatif.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions, finance, pédagogie, RH, audit | Domaine sans droit pour la personne : absent des choix |
| Écoles | Oui | Rattachements actifs consentis au domaine, au moins une | École retirée entre l’aperçu et l’export : exclue du récapitulatif avec motif |
| Période | Oui | Du / au incluses | Fin avant début : refus |
| Colonnes | Oui | Colonnes du domaine, jamais de donnée individuelle | Colonne sensible proposée par erreur : refusée avant génération |
| Format | Oui | CSV, séparateur conforme à la locale choisie | Autre format : NON APPLICABLE — seul CSV est défini pour le groupe |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Affiche les premières lignes du périmètre exact | Exige le droit de lecture du domaine ; aucun fichier créé |
| Exporter CSV | Recalcule le périmètre, affiche le nombre de lignes, puis télécharge | Exige le droit d’export du domaine sélectionné ; refusé si le périmètre a changé sans relecture de l’aperçu |
| Réinitialiser | Revient aux valeurs par défaut du domaine | Aucun fichier créé |

## Règle de décision

Le périmètre est recalculé juste avant le téléchargement : une école retirée du mandat ou du consentement entre l’aperçu et le clic sort du fichier, et le récapitulatif relu le dit avant que le téléchargement ne parte. Le fichier porte en en-tête domaine, période, écoles incluses et exclues avec motifs, auteur et date. Un échec de génération ne livre aucun fichier partiel.

Habilitation • Par domaine : admissions `group.admissions.export`, finance `group.finance.export`, pédagogie `group.pedagogy.export`, RH `group.hr.export`, audit `group.audit.export`. Aucun droit unique ne couvre tous les domaines.

Destinataires • Aucun envoi automatique ; le téléchargement est local à la personne et journalisé (domaine, périmètre, lignes, résultat).

## Permissions, cumul et délégations

R02 détient les droits d’export de son mandat de propriétaire dans les limites des consentements. Un responsable de groupe ne reçoit que les domaines de son mandat. Un cumul de rôles n’additionne pas les exports au-delà de chaque contexte : l’export de groupe reste limité aux agrégats consentis, l’export d’école relève du contexte école.

## Validation directe et par email

NON APPLICABLE — l’export est confirmé dans la page par le récapitulatif et le nombre de lignes. Ce n’est pas une validation métier au sens des deux canaux ; la trace de l’export est créée au journal.

## Exemple de travail

Karim exporte les finances du trimestre clos le 31/12/2026 : aperçu sur DEMO1 seul (DEMO2 sans consentement financier, Atlas sans consentement financier), 3 lignes par école et par devise avec en-tête « 2 écoles exclues : DEMO2 (domaine non consenti), Atlas (domaine non consenti) ». Le fichier fait 1 ligne école en MAD pour DEMO1 plus l’en-tête de périmètre ; le journal note « Export finance, 1 école, 1 ligne de données ».

## Variantes selon la taille

Groupe d’une seule école : l’export porte l’en-tête de l’école unique et de son domaine. Grand groupe : l’en-tête nomme les écoles incluses et exclues avec motifs, et le périmètre est recalculé avant téléchargement.

## Erreurs, notifications, historique et mobile

Aucune donnée sur le périmètre : aperçu vide explicite et export refusé avec le motif, jamais de fichier vide déguisé. Échec de génération : message « Échec de l\'export », aucun téléchargement, trace de l’échec au journal. Notifications : aucune par défaut. Historique : chaque export réussi ou échoué est une entrée du journal d’audit. Mobile : formulaire empilé, aperçu en cartes, récapitulatif avant le bouton.

## Contrôles de recette

1. Retirer une école du consentement entre l’aperçu et le téléchargement : le récapitulatif la montre exclue et le fichier ne la contient pas.
2. Choisir le domaine finances sans le droit d’export correspondant : domaine absent des choix et refus direct par l’URL.
3. Vérifier sur un fichier témoin l’absence de noms d’élèves, de salaires et de secrets, et la présence de l’en-tête de périmètre.
4. Rejouer les cinq essais communs du dossier.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe
- BP-GRP-001 · Tableau de bord groupe
