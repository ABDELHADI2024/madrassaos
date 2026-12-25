# Directeur du groupe

R03 · group_director · Espace groupe scolaire · Version 3 pour examen

Le directeur du groupe pilote l’opérationnel consolidé : il compare les écoles, traite les écarts avec les directions locales, gère les dérogations bornées et publie les annonces opérationnelles. Il ne nomme personne, ne publie aucune politique commune et ne demande aucun rattachement d’école : ces décisions appartiennent au propriétaire du groupe (R02), après consentement des Owners.

## Identité du rôle

| Élément | Définition pour R03 |
|---|---|
| Numéro et identifiant | R03 · `group_director` |
| Nom affiché | Directeur du groupe |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Pilotage opérationnel multi-établissements : suivre les indicateurs, traiter les écarts, gérer les dérogations, publier les annonces, exporter les états de pilotage |
| Place dans l’organisation | Second du propriétaire du groupe pour l’opérationnel ; aucun pouvoir de gouvernance fondamentale |
| Supérieur éventuel | Propriétaire du groupe (R02) |
| Collaborateurs | Responsables pédagogique, financier et administratif du groupe (R04, R05, R06), secrétaire (R08), auditeur (R07) |
| Personnes supervisées | Aucun mandat de groupe ; coordination fonctionnelle des directions locales des écoles rattachées sur les plans d’action suivis |
| Relations externes | Directeurs et Owners des écoles rattachées, responsables de services locaux |

## Responsabilités

### Responsabilités principales

- Lire les consolidations (effectifs, assiduité, recouvrement, admissions, RH, pédagogie) dans le périmètre des mandats consentis et repérer les écarts entre écoles à période comparable.
- Demander une explication à la direction concernée, convenir d’une action datée, suivre le résultat et rendre compte au propriétaire du groupe.
- Préparer, accorder dans les bornes déléguées et suivre les dérogations locales aux politiques communes.
- Créer et publier les annonces opérationnelles de groupe après vérification des destinataires par école.
- Exporter les états de pilotage des domaines où son mandat l’autorise.

### Responsabilités secondaires

- Préparer les éléments de décision du propriétaire (plans d’action, demandes de dérogation hors bornes, alertes de rattachement).
- Coordonner les rentrées et les échéances communes entre écoles.

### Cumul, délégation, interdits

- **Cumulable** avec un rôle local (directeur d’une école du groupe) : les contextes restent séparés dans « Mes rôles » et les traces citent le rôle exercé.
- **Délégable par R02** : accord de dérogation borné en durée et en domaine ; réception d’un dossier d’écart précis. La délégation ne donne ni mandat ni politique.
- **Non délégable** : publier une politique commune, nommer ou révoquer un membre, consentir un rattachement à la place d’un Owner.
- **Interdit** : gérer les mandats du groupe, publier ou révoquer les politiques communes, demander ou décider un rattachement d’école, accéder hors périmètre consenti, lire une donnée individuelle d’élève ou de salarié dans les écrans de groupe.

## Cycle de vie du rôle

1. **Attribution** : mandat donné par R02 sur une proposition de personne identifiée ; le compte existant est réutilisé.
2. **Activation** : directe après vérification, ou lien personnel par email selon la politique du groupe ; l’acceptation ne vaut pas élargissement de portée.
3. **Périmètre** : écoles rattachées et domaines consentis au moment de l’attribution ; référence dans le tableau des mandats, lisible par R02.
4. **Modification** : restriction ou suspension par R02 avec effet immédiat ; élargissement seulement par nouvelle version du mandat confirmée par R02.
5. **Suspension et révocation** : par R02 ; les demandes en cours (dérogations préparées, annonces en brouillon) sont réaffectées ou conservées en brouillon pour reprise, jamais publiées au nom du titulaire révoqué. Les champs obligatoires de chaque formulaire (motif, dates, écoles) restent exigés même en urgence de pilotage.
6. **Fin ordinaire** : échéance atteinte sans renouvellement ; les plans d’action suivis sont transmis à R02 ou au successeur avec leur historique.

## Première connexion

1. Arrivée sur `/group` : indicateurs consolidés en lecture, alertes d’écart et d’échéance, raccourcis « Créer une annonce », « Gérer une dérogation », « Exporter des données ».
2. Sans école remontant de données, l’état vide nomme les écoles concernées « non renseignées » et propose d’alerter leurs directions ; jamais un zéro de substitution.
3. « Mes rôles » distingue le contexte groupe (lecture consolidée, dérogations, annonces) des contextes locaux éventuels ; changer de contexte avec un brouillon d’annonce ouvert propose l’enregistrement du brouillon, puis recharge le périmètre.

## Navigation complète

Menu : Tableau de bord groupe, Admissions groupe, Communication groupe, Finance groupe, RH groupe, Pédagogie groupe, Politiques communes (lecture et dérogations), Rattachements écoles (lecture), Export CSV groupe. La Gestion des mandats et le Journal d’audit en écriture n’existent pas dans son menu ; le journal est lisible sur ses propres actions journalisées selon son droit de lecture d’audit, sans écran dédié propre (voir BP-GRP-010 côté R02/R07).

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : le directeur du groupe compare l’école à elle-même sur les périodes et suit ses écarts internes ; il peut être la même personne que le directeur local, avec deux contextes distincts.
- **Groupe moyen** : il traite les écarts entre deux ou trois écoles et délègue la préparation des analyses à R04/R05.
- **Grand groupe** : il ne lit que les synthèses et les écarts signalés ; les plans d’action par école sont instruits par R04 (pédagogie) et R05 (finance), transmis par R08.

## Le cas filé Horizon Démonstration

À la rentrée 2026-2027, l’assiduité consolidée d’Horizon baisse à 91,8 % contre 94,2 % pour DEMO1 seul au trimestre précédent. Le directeur du groupe isole DEMO2, dont l’assiduité déclarée chute à 88,1 % avec une base incomplète : il demande l’explication à la direction de DEMO2, convient d’un plan d’action daté au 15/11/2026, suit le résultat et transmet le bilan à Karim (R02). DEMO2 reste « non renseignée » sur les semaines sans remontée, jamais ramenée à zéro.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (périmètre consenti) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (via Export CSV, droit du domaine) |
| Admissions groupe | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (domaine consenti) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Publier : AUTORISÉ après récapitulatif des destinataires | Archiver : CONDITIONNEL (ses annonces non publiées) | NON APPLICABLE |
| Finance groupe | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (domaine consenti) |
| RH groupe | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (agrégats, sans données individuelles) |
| Pédagogie groupe | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (indicateurs publiés) |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Dérogations locales | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL (dans les bornes déléguées) | Accorder : CONDITIONNEL (borne déléguée par R02, sinon transmission à R02) | Retirer : CONDITIONNEL (même borne, avec motif) | NON APPLICABLE |
| Mandats des membres | AUTORISÉ (ses propres limites affichées) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Rattachements écoles | AUTORISÉ (lecture) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions et celles de son périmètre de lecture) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (extrait de son périmètre, droit distinct) |
| Délégations du groupe | AUTORISÉ (celles qui le concernent) | INTERDIT | INTERDIT | Recevoir | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Mêmes règles que le dossier R02, article « Droits et décisions » : chaque opération soumise à visa (accord d’une dérogation hors bornes déléguées transmise à R02, publication d’annonce si la politique du groupe impose un visa) suit la configuration email/directe du groupe ; la consultation et l’export confirmé dans la page n’en sont pas. Une seule décision valable clôture la demande ; un clic email ne vaut jamais accord ; toute modification significative invalide les liens.

## Décision, exécution et notification

Référence unique et version par demande ; revérification des droits au moment de l’action, y compris depuis un lien ; états Approuvé / À exécuter / Exécuté distincts ; reprise sans doublon ; notification suivie séparément de la décision ; journal avec auteur, rôle exercé, école, domaine, dates, motif et destinataires.

## Plans d’action et écarts

Un écart traité se convertit en plan d’action daté : école concernée, indicateur visé, action convenue avec la direction, échéance, responsable de suivi (R03 ou responsable de domaine R04/R05). Le plan ne modifie aucune donnée d’école ; il est suivi dans les consolidations et transmis à R02 en bilan. Une école sans données reste « non renseignée » sur l’indicateur concerné jusqu’à sa remontée.

---

# Règles de lecture et de recette

Contrat commun identique au dossier R02 (contexte visible, filtres avant pagination, états vides distingués, formulaires conservés après erreur, accessibilité clavier et mobile, champs verrouillés contrôlés par le système). Cinq essais transversaux à rejouer sur chaque écran, tels que définis dans le dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R03

- Les fiches sources citent R03 sur l’action « Gérer les politiques » : V3 tranche selon le contrat du rôle — R03 lit les politiques et gère les dérogations dans les bornes déléguées ; la publication d’une politique reste à R02. Décision propriétaire souhaitée si une délégation permanente est voulue.
- R03 détient `group.pedagogy.policies` au contrat : V3 le lit comme préparation des politiques pédagogiques (projets transmis à R02), non comme publication.

## Origine et suivi

Blueprint §05-R03, §09 (BP-GRP-001 à 007, 009, 011) ; V2 fiche « Directeur du groupe » et fiches écrans associées ; décisions mission V3 §06. Suivi V3 : R03 produit pour examen après R02.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque fiche écran |
| 02 Utilité | Décision attendue et risque évité par fiche |
| 03 Acteurs | Matrice des permissions ; Habilitation des fiches |
| 04 Prérequis | Règle de décision des fiches |
| 05 Exemple | Exemple de travail de chaque fiche ; cas filé |
| 06 Petite école | Organisation selon la taille ; Variantes des fiches |
| 07 Grande école | Organisation selon la taille ; Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 9 fiches BP-GRP du dossier |
| 11 Présentation | Parcours et présentation des fiches |
| 12 Indicateurs | BP-GRP-001 ; informations affichées |
| 13 Colonnes | Tableaux de champs des fiches |
| 14 Recherche | Recherche et ordre des fiches |
| 15 Formulaires | Tableaux de champs ; vues lecture seule signalées |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Modales et confirmations par action |
| 19 Calculs | Règles des fiches domaines |
| 20 Permissions | Matrice ; rubrique Permissions des fiches |
| 21 Cumul | Rubrique Permissions des fiches |
| 22 Validation | Deux interrupteurs ; rubrique Validation des fiches |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires des fiches |
| 25 Notifications | Rubrique Erreurs/notifications des fiches |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal ; rubrique historique des fiches |
| 28 Exports | BP-GRP-011 ; boutons Exporter |
| 29 Mobile | Rubrique mobile des fiches |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles écoles décrochent, quelles échéances approchent et quelles décisions attendent le propriétaire ?

## Définition et objectif

Même page que pour R02, vue pilotage : le directeur du groupe y lit les écarts entre écoles à période comparable, les échéances de rattachement et les files de dérogations et d’annonces à traiter. Il n’y modifie aucune donnée consolidée.

## Parcours et présentation

Cartes de synthèse, tableau des établissements par école et par devise, file « Écarts à traiter » et file « Décisions du propriétaire » en lecture d’information.

Recherche et ordre • Écart décroissant, école / période commune par défaut.

Informations à afficher • Établissements, effectif total, assiduité consolidée, recouvrement, rattachements, échéances.

Téléphone • Cartes empilées avec école, période et dernier calcul.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période commune | Oui | Du / au identiques pour comparer les écoles | Périodes différentes par école : comparaison refusée, lignes datées séparément |
| Devise | Oui | Une devise par total | « Sélectionnez une seule devise par total » |
| École filtrée | Non | Rattachements actifs consentis | Hors mandat : absente des choix |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir école | Consolidation filtrée sur l’école dans le mandat | Vue de groupe uniquement ; l’espace école exige l’affectation locale |
| Créer une annonce | Ouvre le formulaire de communication | Droit de publication du rôle ; récapitulatif des destinataires avant envoi |
| Gérer une dérogation | Ouvre la file des dérogations et demandes | Accord seulement dans les bornes déléguées par R02 |
| Exporter | Ouvre l’export du domaine voulu | Droit du domaine exigé à l’écran d’export |

## Règle de décision

Comparer deux écoles exige la même période, la même définition d’indicateur et des bases affichées. Une école sans données est « non renseignée », exclue des moyennes et nommée dans l’écart.

Habilitation • Lecture consolidée ; exports par domaine ; aucune validation de politique ni de mandat.

Destinataires • Interne ; les écarts transmis aux directions concernées partent par les écrans de référence, pas depuis cette page.

## Permissions, cumul et délégations

Le périmètre est celui du mandat de R03, identique à celui de R02 pour les domaines consentis lus ici. Le cumul local n’élargit pas la vue de groupe. Les bornes de dérogation déléguées par R02 sont affichées sur l’action concernée.

## Validation directe et par email

NON APPLICABLE — consultation. Les décisions ouvertes depuis la page suivent leurs fiches.

## Variantes selon la taille

Groupe d’une seule école : comparaison de l’école à ses périodes antérieures. Grand groupe : seuls les écarts dépassant les seuils configurés remontent en tête.

## Exemple de travail

Assiduité du trimestre : DEMO1 94,2 %, DEMO2 88,1 % sur base incomplète. La page marque DEMO2 « base incomplète », propose « Demander une explication » vers la direction de DEMO2 et conserve l’écart chiffré avec sa base.

## Erreurs, notifications, historique et mobile

Source indisponible : carte datée du dernier calcul, reste de la page utilisable. Notifications : alertes d’écart selon la politique, aucune à la simple consultation. Historique : ouvertures et exports journalisés. Mobile : cartes par école.

## Contrôles de recette

1. Comparer deux périodes différentes : refus de comparaison avec les deux dates affichées.
2. École sans remontée : mention « non renseignée », jamais 0.
3. Cliquer un indicateur : la liste du domaine s’ouvre sur la même période.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-003 · Communication groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Où sont les places et les tensions par école pour préparer la coordination des rentrées ?

## Définition et objectif

Lecture consolidée des admissions consenties (capacités, candidatures, admis, listes d’attente) pour coordonner les rentrées entre écoles. Aucune décision d’admission ne se prend ici.

## Parcours et présentation

Tableau par école et niveau avec filtres école, niveau, statut, période de campagne.

Recherche et ordre • Places restantes croissantes.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école et niveau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Rattachements consentis au domaine | Hors domaine : absente |
| Niveau | Non | Niveaux déclarés | Niveau non enseigné : « Non enseigné dans cette école » |
| Statut | Non | Déposée, en examen, admise, attente, refusée | Statut invalide : refus du filtre |
| Campagne | Oui | Campagne en cours par défaut | Campagne close : lecture seule signalée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Détail consolidé des admissions de l’école | Aucun dossier nominatif ; refusé hors consentement |
| Exporter CSV | Agrégats filtrés du domaine | Droit d’export admissions ; nombre de lignes confirmé avant téléchargement |
| Filtrer par statut | Filtre du tableau | Réinitialise la pagination |

## Règle de décision

Les familles candidates dans deux écoles sont signalées comme multi-sites dans le détail ; les totaux par école restent séparés.

Habilitation • Lire et exporter les agrégats consentis.

Destinataires • Aucun envoi à la consultation ; export journalisé.

## Permissions, cumul et délégations

Même périmètre que R02 pour la lecture de ce domaine. Aucun droit de décision d’admission au titre du groupe.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

Groupe d’une seule école : tension de cette école seule. Grand groupe : priorisation des écoles à capacité tendue et familles multi-sites.

## Exemple de travail

DEMO1 : 96 places en 6e, 141 candidatures, 12 en attente. DEMO2 sans campagne ouverte : « Campagne non ouverte », hors totaux de tension.

## Erreurs, notifications, historique et mobile

École sans campagne : mention explicite, pas de zéro. Notifications : aucune automatique. Historique des exports conservé. Mobile : cartes par niveau.

## Contrôles de recette

1. Filtrer un statut sans résultat : message distinct de la première utilisation.
2. Exporter : fichier égal au filtre affiché, en-tête de périmètre présent.
3. URL directe sur école hors domaine : refus sans chiffre.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce opérationnelle publier, à quelles écoles, avec combien de destinataires dans chacune ?

## Définition et objectif

Création et publication des annonces opérationnelles du groupe par le directeur du groupe, avec récapitulatif des destinataires par école avant envoi. Les annonces de gouvernance (politiques) restent préparées par R02 ; celles-ci coordonnent le quotidien (rentrées, échéances, consignes communes).

## Parcours et présentation

Liste des annonces, formulaire « Nouvelle annonce », détail avec acheminement par école.

Recherche et ordre • Date, priorité, état / programmées en tête.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes titre/état ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs, au moins une | « Sélectionnez au moins un établissement du groupe » |
| Priorité | Oui | Basse, Normale, Haute, Urgente | Valeur invalide refusée |
| Date | Non | À partir d’aujourd’hui | Date passée refusée |
| Destinataires par école | Calculé | Nombre lu avant publication | École retirée : blocage et récapitulatif rouvert |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Ouvre le formulaire sans écrire | Droit de création du rôle |
| Publier | Récapitulatif lu, puis émission | Droit de publication ; refus si une cible a quitté le groupe |
| Brouillon | Conserve sans publier | Jamais visible des destinataires |
| Archiver | Retire des listes courantes | Seulement ses brouillons ou avec la borne déléguée ; confirmation |

## Règle de décision

Publier fige titre, contenu, écoles et nombres affichés. Un changement utile après publication donne une nouvelle annonce liée.

Habilitation • Créer, publier, archiver ses brouillons ; jamais au nom d’une école.

Destinataires • Responsables des écoles cibles ; auteur en cas d’échec partiel.

## Permissions, cumul et délégations

R03 publie les annonces opérationnelles dans son mandat. Une annonce engageant une politique nouvelle est transmise à R02 avant publication.

## Validation directe et par email

Publication directe confirmée par le récapitulatif. Si la politique du groupe impose un visa aux annonces urgentes, l’accord de R02 est requis selon le canal configuré.

## Variantes selon la taille

École unique : destinataires d’une école. Grand groupe : contrôle école par école et relance ciblée des échecs sans republier.

## Exemple de travail

Annonce « Ouverture des inscriptions 2027-2028 le 08/01/2027 » : DEMO1 412 destinataires, DEMO2 268. Échec email sur 3 adresses de DEMO2 : relance ciblée, annonce inchangée.

## Erreurs, notifications, historique et mobile

Échec partiel visible par école. Double clic : un seul envoi. Notifications aux écoles cibles et à l’auteur en cas d’échec. Historique conservé après archivage. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Retirer une cible pendant la rédaction : publication bloquée, texte conservé.
2. Titre trop court : refus au champ, brouillon conservé.
3. Échec sur une école : relance sans doublon.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Quels sont les écarts financiers entre écoles à suivre, sans jamais valider une écriture d’école ?

## Définition et objectif

Lecture et export des consolidations financières consenties pour le pilotage : facturé, encaissé, impayé par école et par devise, écarts entre périodes. Le directeur du groupe ne valide aucune écriture, ni d’école ni de consolidation.

## Parcours et présentation

Filtres période, école, devise ; tableau par école avec écart à la période précédente.

Recherche et ordre • Écart décroissant.

Informations à afficher • École, devise, facturé, encaissé, impayé.

Téléphone • Cartes par école, impayé en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au | Fin avant début refusée |
| Devise | Oui | Une par total | Multi-devises sans règle : refus |
| École | Non | Consentement finances | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export finance ; périmètre confirmé |
| Filtrer | Recalcule tableau et totaux | Conserve école et devise |
| Détail école | Consolidation de l’école dans le mandat | Aucun détail familial |

## Règle de décision

Impayé = facturé confirmé − encaissements confirmés − avoirs validés, par école et devise. Les écarts se comparent à période et devise égales.

Habilitation • Lire et exporter ; valider : INTERDIT pour R03.

Destinataires • Responsable financier du groupe sur les écarts majeurs selon la politique.

## Permissions, cumul et délégations

R03 lit et exporte, ne valide pas. La validation de consolidation appartient à R02 ou R05 selon leurs mandats, hors demande propre.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : suivi de ses périodes. Grand groupe : écarts triés et écoles sans consentement nommées exclues.

## Exemple de travail

DEMO1 trimestre : facturé 1 240 000 MAD, encaissé 1 050 000 MAD, impayé 190 000 MAD. DEMO2 hors consentement : aucune ligne financière.

## Erreurs, notifications, historique et mobile

Remontée en échec : ligne datée « Données indisponibles ». Alertes d’écart selon seuils configurés. Exports journalisés. Mobile : cartes par école.

## Contrôles de recette

1. Total multi-devises sans règle : refus explicite.
2. Bouton Valider absent ou refusé pour R03, y compris par URL.
3. Export égal au filtre affiché.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Quels effectifs et postes vacants suivre entre écoles, sans aucune fiche salariale ?

## Définition et objectif

Agrégats RH consentis pour la coordination : effectifs, postes vacants, recrutements ouverts par école et service. Aucun dossier individuel n’est accessible au titre du groupe.

## Parcours et présentation

Tableau par école avec filtres service et période.

Recherche et ordre • Vacants décroissants.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement RH | Hors domaine : absente |
| Service | Non | Services déclarés | Service inconnu : message dédié |
| Période | Oui | Date de référence | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export RH ; sans noms ni salaires |
| Filtrer | Recalcule effectifs et vacants | Conserve la date de référence |
| Détail école | Agrégats de l’école dans le mandat | Aucun dossier salarié |

## Règle de décision

Total instantané seulement si les écoles partagent la date de référence ; sinon dates affichées par école.

Habilitation • Lire et exporter les agrégats.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture et export d’agrégats ; les dossiers restent en contexte école pour les rôles locaux.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : ses vacants. Grand groupe : comparaison seulement à date commune.

## Exemple de travail

DEMO1 : 84 collaborateurs, 6 vacants. DEMO2 : 57, 1 vacant, même date de référence : total 141 affiché avec la date.

## Erreurs, notifications, historique et mobile

École non remontée : exclue et nommée. Aucun nom dans les exports (contrôle recette). Mobile : cartes.

## Contrôles de recette

1. Export sans aucune donnée individuelle (fichier témoin).
2. Dates différentes : total instantané refusé.
3. Retrait de consentement : totaux recalculés.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Quels indicateurs publiés comparer entre écoles, sur quelles bases, pour décider un plan d’amélioration ?

## Définition et objectif

Lecture des indicateurs pédagogiques publiés des écoles consenties, avec bases de calcul, pour traiter les écarts avec R04 et les directions locales. Aucune évaluation ne se crée ni ne se valide ici.

## Parcours et présentation

Filtres école, cycle, matière, période ; tableau moyennes et bases, comparaison à référentiel comparable.

Recherche et ordre • Baisse en tête.

Informations à afficher • École, cycle, matière, période, moyenne, base.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement pédagogie | Hors domaine : absente |
| Cycle/matière | Non | Référentiels écoles | Non comparable : comparaison refusée |
| Période | Oui | Publications incluses | Non publié exclu par construction |
| Seuil de base | Configurable | Minimum d’évaluations publiées | Sous le seuil : « Base insuffisante » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Indicateurs et bases filtrés | Droit d’export pédagogie |
| Comparer | Écoles à cycle/matière comparables | Refus hors comparabilité |
| Filtrer | Recalcule sans la publication en cours | Dates des lectures affichées |

## Règle de décision

Moyennes calculées sur publications seulement, pondérées par les bases. Le directeur du groupe prépare les projets de politiques pédagogiques (`group.pedagogy.policies` en préparation) transmis à R02 pour publication.

Habilitation • Lire, exporter, préparer ; publier une politique : R02.

Destinataires • R04 et direction concernée sur les plans convenus.

## Permissions, cumul et délégations

Préparation sans publication. La publication pédagogique commune suit BP-GRP-007 côté R02.

## Validation directe et par email

NON APPLICABLE — consultation d’indicateurs publiés.

## Variantes selon la taille

École unique : évolution par période. Grand groupe : pondération par bases et cycles comparables uniquement.

## Exemple de travail

Mathématiques collège T1 : DEMO1 12,4/20 sur 312 évaluations, DEMO2 11,8/20 sur 240. Moyenne pondérée sur 552, lignes conservées.

## Erreurs, notifications, historique et mobile

Aucune publication : ligne exclue et nommée. Base insuffisante : moyenne masquée. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Brouillon d’école exclu des moyennes.
2. Seuil de base : moyenne masquée avec motif.
3. Comparaison non comparable refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles communes lire, et quelles dérogations bornées préparer ou accorder dans mes bornes déléguées ?

## Définition et objectif

Lecture des politiques communes en vigueur et de leurs versions, préparation et gestion des dérogations locales dans les bornes fixées par le propriétaire du groupe. R03 ne publie ni ne révoque une politique commune.

## Parcours et présentation

Liste des politiques (version, portée, effet), demandes de dérogation par école, historique des accords et refus.

Recherche et ordre • Effet, domaine / demandes en attente en tête.

Informations à afficher • Politique, version, portée, exceptions, dates.

Téléphone • Cartes politique et demandes repliées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique lue | Oui | Version en vigueur à la date choisie | Version future : marquée « à venir », jamais applicable |
| École demandeuse | Oui (dérogation) | École de la portée | Hors portée : refus |
| Dates de dérogation | Oui | Incluses, fin après début, dans la borne déléguée | Hors borne : transmission à R02 obligatoire |
| Motif | Oui | 10 à 1 000 caractères | Motif manquant refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte, version, portée et historique | Lecture seule pour R03 |
| Préparer une dérogation | Crée la demande datée pour une école | Droit de préparation du rôle |
| Accorder (borne déléguée) | Accorde si école, domaine et durée restent dans la délégation de R02 | Hors borne : bouton absent, dossier transmis à R02 |
| Refuser | Refuse avec motif | Notification à l’école demandeuse |
| Retirer une dérogation | Termine une dérogation accordée dans sa borne | Motif obligatoire ; effet à la date choisie |

## Règle de décision

La règle en vigueur gouverne hors dérogation, la dérogation seulement pour l’école et les dates nommées. Une demande hors borne n’est jamais accordée par contournement : elle part à R02 avec la préparation complète.

Habilitation • Lire les politiques ; gérer les dérogations dans la borne déléguée (`group.policies.override` borné) ; publier une politique : INTERDIT.

Destinataires • École concernée à chaque décision ; R02 en copie des accords de borne et des transmissions.

## Permissions, cumul et délégations

La borne déléguée (domaines, durée maximale, écoles) est affichée avant chaque accord. Le cumul local ne change pas la borne de groupe.

## Validation directe et par email

Accord dans la borne : action directe confirmée dans la page. Transmission hors borne : visa de R02 selon le canal configuré du groupe.

## Variantes selon la taille

École unique : dérogations de cette école. Grand groupe : bornes par domaine et file unique des demandes hors borne pour R02.

## Exemple de travail

Politique bulletins avant conseil, effet 01/10/2026. Borne déléguée à R03 : 15 jours maximum. DEMO1 demande 15 jours : accordée. DEMO2 demande 30 jours : préparée et transmise à Karim, accordée par lui seul.

## Erreurs, notifications, historique et mobile

Demande hors portée : refus au champ. École retirée : dérogations futures caduques. Notifications à l’école et à R02. Historique complet. Mobile : cartes et formulaires courts.

## Contrôles de recette

1. Demande de 30 jours avec borne de 15 : transmission obligatoire, aucun accord local possible.
2. Dérogation expirée : règle commune réappliquée sans action manuelle.
3. Tentative de publier une politique : refus, version inchangée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-009 · Rattachements écoles

---

# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Quelles écoles sont rattachées, sur quelle portée, en lecture pour préparer le pilotage ?

## Définition et objectif

Lecture du registre des rattachements : écoles, Owners, portées consenties, états et échéances. R03 ne demande, n’accepte, ne rejette ni ne révoque aucun rattachement ; il signale au propriétaire les échéances et les blocages de remontée.

## Parcours et présentation

Tableau des rattachements avec portée par domaine et état ; détail en lecture seule.

Recherche et ordre • Échéance croissante, état.

Informations à afficher • École, propriétaire, portée, consentement, état.

Téléphone • Cartes école/état/portée.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non (filtre) | Rattachements connus | École jamais rattachée : aucun résultat |
| État | Non | Active, en attente, retirée, expirée | État invalide refusé |
| Période | Non | Intervalle d’effet | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Portée, consentement, dates, historique | Lecture seule pour R03 |
| Filtrer | Restreint le registre | Aucune écriture |
| Signaler une échéance | Transmet l’alerte à R02 avec la référence | Aucune modification du rattachement |

Les commandes Demander / Accepter / Rejeter / Révoquer sont absentes pour R03 : leur présence par URL directe donne un refus explicite.

## Règle de décision

Le registre lu est celui des consentements en vigueur ou historiques ; une école en attente de consentement ne remonte rien et apparaît comme telle.

Habilitation • `group.links.read` seulement.

Destinataires • R02 sur les signalements ; aucun envoi à l’école depuis cette vue.

## Permissions, cumul et délégations

Lecture bornée au mandat de R03. Le consentement reste à l’Owner ; la décision, à R02.

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

École unique : son rattachement et son échéance. Grand groupe : portées comparées par domaine entre écoles.

## Exemple de travail

Atlas : effectifs consentis, finances refusées, échéance au 31/08/2027. R03 lit cette portée, pilote les effectifs, et signale l’échéance à Karim 30 jours avant.

## Erreurs, notifications, historique et mobile

Aucun rattachement : état vide avec la prochaine étape (transmettre à R02). Historique conservé après retrait. Mobile : cartes.

## Contrôles de recette

1. Tenter Demander par URL : refus, aucun rattachement créé.
2. Portée partielle respectée dans les totaux lus ailleurs.
3. Échéance signalée : R02 destinataire tracé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-007 · Politiques communes

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état de pilotage télécharger, sur quel domaine, avec quel périmètre relu à l’instant ?

## Définition et objectif

Export des agrégats de pilotage par domaine (admissions, finance, pédagogie, RH) avec aperçu, récapitulatif de périmètre et nombre de lignes avant téléchargement. L’audit complet n’est pas un domaine d’export de R03 au-delà de ses propres actions.

## Parcours et présentation

Sélection du domaine et des écoles consenties, période, colonnes du domaine, aperçu, récapitulatif.

Recherche et ordre • Domaine, période / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, format, lignes.

Téléphone • Sections empilées, aperçu en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions, finance, pédagogie, RH | Sans droit du domaine : absent des choix |
| Écoles | Oui | Consenties au domaine | Retirée entre aperçu et export : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Colonnes | Oui | Celles du domaine, jamais individuelles | Colonne interdite proposée acceptée par erreur : refus avant génération |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre exact | Droit de lecture du domaine |
| Exporter CSV | Périmètre recalculé, lignes confirmées, téléchargement | Droit d’export du domaine ; aucun fichier partiel en échec |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; l’en-tête nomme domaine, période, écoles incluses et exclues avec motifs, auteur et date.

Habilitation • Droit d’export par domaine détenu par R03 dans son mandat.

Destinataires • Aucun envoi automatique ; export journalisé.

## Permissions, cumul et délégations

Exports bornés aux consentements. Le cumul local n’ajoute aucun domaine de groupe.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page sur le récapitulatif.

## Variantes selon la taille

École unique : fichier de cette école. Grand groupe : en-tête d’exclusions détaillé par école.

## Exemple de travail

Export finance T1 2026-2027 : DEMO1 seule en MAD, DEMO2 exclue (domaine non consenti) nommée dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé, jamais de fichier vide déguisé. Échec : aucun téléchargement, trace au journal. Mobile : formulaire empilé.

## Contrôles de recette

1. Changement de périmètre entre aperçu et export : fichier conforme au nouveau récapitulatif.
2. Domaine sans droit : absent et refus par URL.
3. Fichier témoin sans données individuelles.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-004 · Finance groupe
