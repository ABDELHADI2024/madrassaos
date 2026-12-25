# Responsable pédagogique du groupe

R04 · group_pedagogy · Espace groupe scolaire · Version 3 pour examen

Le responsable pédagogique du groupe consolide les résultats publiés des écoles, compare les cycles et les matières à barèmes compatibles, propose des plans de soutien aux directions pédagogiques locales et gère les dérogations pédagogiques. Il ne note aucun élève, ne publie aucun bulletin et n’accède à aucune donnée financière : la pédagogie individuelle reste dans les écoles.

## Identité du rôle

| Élément | Définition pour R04 |
|---|---|
| Numéro et identifiant | R04 · `group_pedagogy` |
| Espace | Groupe scolaire (`/group/pedagogy`) |
| Objectif principal | Piloter la pédagogie consolidée : indicateurs publiés par école, cycle et matière ; plans d’amélioration ; dérogations pédagogiques ; annonces pédagogiques |
| Supérieur éventuel | Propriétaire du groupe (R02) ; coordination avec le directeur du groupe (R03) |
| Collaborateurs | Directeurs pédagogiques des écoles (R11), directeur du groupe (R03), secrétaire (R08) |
| Personnes supervisées | Aucun mandat de groupe ; animation fonctionnelle des R11 des écoles sur les plans convenus |
| Relations externes | Directions pédagogiques locales, enseignants via leurs directions |

## Responsabilités

- **Principales** : lire les indicateurs pédagogiques publiés (moyennes, réussites, assiduité pédagogique) par école, cycle, matière et période, avec leurs bases de calcul ; signaler les barèmes incompatibles avant toute comparaison ; proposer un plan de soutien daté au directeur pédagogique local et suivre son indicateur ; préparer les dérogations pédagogiques et les projets de politiques pédagogiques transmis à R02 ; publier les annonces pédagogiques de groupe ; exporter les indicateurs consentis.
- **Secondaires** : synthèse trimestrielle des difficultés récurrentes pour R02/R03 ; coordination des contenus partagés validés entre écoles.
- **Cumulable** avec un rôle local (R11 ou enseignant) : contextes séparés, aucune note locale visible en contexte groupe au-delà des publications.
- **Interdits** : gérer les mandats, publier une politique commune, demander un rattachement, accéder aux données financières, consulter une donnée individuelle d’élève (note non publiée, appréciation nominative), modifier une évaluation d’école.

## Cycle de vie du rôle

Attribution par R02 sur les écoles consenties au domaine pédagogie ; activation directe ou email selon la politique ; modification de portée par nouvelle version confirmée par R02 ; suspension et révocation par R02 avec réaffectation des plans en cours ; les champs obligatoires (cycles couverts, matières, dates de revue) restent exigés à chaque version. En fin de mandat, les plans d’amélioration suivis sont transmis avec leur historique.

## Première connexion

Arrivée sur `/group` restreinte au domaine pédagogie : alertes de baisse, bases insuffisantes, demandes de dérogation pédagogique en attente. « Mes rôles » distingue le contexte groupe des contextes locaux ; un brouillon d’annonce ouvert est proposé à l’enregistrement avant tout changement de contexte.

## Navigation complète

Tableau de bord groupe (vues pédagogiques), Pédagogie groupe, Communication groupe (annonces pédagogiques), Politiques communes (lecture et dérogations pédagogiques), Export CSV groupe (domaine pédagogie). Aucun accès Finance, RH détaillée, mandats ou rattachements au-delà de la lecture des portées utiles à la pédagogie.

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : suivi des cycles de l’école sur ses périodes ; le plan de soutien est convenu avec son R11, souvent la même personne cumulant les deux contextes — les traces restent distinctes.
- **Groupe moyen** : comparaison de deux ou trois écoles à barèmes alignés ; harmonisation des référentiels proposée à R02.
- **Grand groupe** : synthèse par cycle et alertes par seuil ; les plans sont instruits école par école avec les R11.

## Le cas filé Horizon Démonstration

En mathématiques du cycle collège, DEMO1 publie 12,4/20 sur 312 évaluations au T1, DEMO2 11,8/20 sur 240. R04 vérifie la compatibilité des barèmes, propose à la direction pédagogique de DEMO2 un plan de soutien (séances ciblées, indicateur : moyenne du T2 sur base d’au moins 200 évaluations publiées), puis compare au T2 : 12,1/20 sur 255 évaluations. La synthèse part à Karim et au directeur du groupe ; aucun bulletin n’a été touché par le groupe.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues pédagogiques) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (domaine pédagogie, via Export) |
| Admissions groupe | AUTORISÉ (capacités utiles aux cycles) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Communication groupe | AUTORISÉ | AUTORISÉ (annonces pédagogiques) | CONDITIONNEL (brouillon) | Publier : AUTORISÉ après récapitulatif | Archiver ses brouillons : AUTORISÉ | NON APPLICABLE |
| Finance groupe | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Pédagogie groupe | AUTORISÉ (publications) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (consenti) |
| Politiques communes | AUTORISÉ | Projets : AUTORISÉ | CONDITIONNEL (projet non publié) | INTERDIT (publication : R02) | INTERDIT | NON APPLICABLE |
| Dérogations pédagogiques | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL (bornes déléguées) | Accorder : CONDITIONNEL (borne R02) | Retirer dans la borne : CONDITIONNEL | NON APPLICABLE |
| Mandats et rattachements | INTERDIT (mandats) ; portées pédagogiques lues via les écrans domaines | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Accord de dérogation hors borne (transmis à R02), publication d’annonce soumise à visa éventuel : canaux email/directe selon la configuration du groupe, une seule décision valable, aucune modification de portée sans nouvelle version. Consultation et export confirmé dans la page : hors validation.

## Décision, exécution et notification

Référence et version par demande ; revérification des droits à l’action ; Approuvé / À exécuter / Exécuté distincts ; reprise sans doublon ; journal auteur, rôle, école, cycle, matière, motif, destinataires.

## Comparabilité des barèmes

Avant toute comparaison entre écoles, R04 vérifie : même référentiel de cycle, même échelle de notation, publications seulement, bases suffisantes. Un écart de barème est signalé dans l’écran et bloque la comparaison, jamais corrigé par un coefficient inventé par le groupe.

---

# Règles de lecture et de recette

Contrat commun et cinq essais transversaux : voir le dossier R02, article « Règles de lecture et de recette » (mêmes règles, appliquées aux écrans de R04).

## Arbitrages propres à R04

- `group.pedagogy.policies` lu comme préparation et gestion des dérogations pédagogiques ; la publication d’une politique pédagogique commune reste à R02 (même tranche que R03).
- Le seuil de base minimale d’une moyenne comparable est configurable par le groupe ; valeur proposée de départ à confirmer par le propriétaire.

## Origine et suivi

Blueprint §05-R04, §09 ; V2 fiche « Responsable pédagogique du groupe ». Suivi V3 : R04 produit pour examen après R03.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation des fiches |
| 04 Prérequis | Règle de décision des fiches |
| 05 Exemple | Exemple de travail ; cas filé |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 6 fiches BP-GRP suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-006 ; informations affichées |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre des fiches |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Modales par action |
| 19 Calculs | Règle de comparabilité et pondération |
| 20 Permissions | Matrice ; rubrique Permissions |
| 21 Cumul | Rubrique Permissions des fiches |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires des fiches |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal ; historique des fiches |
| 28 Exports | BP-GRP-011 (domaine pédagogie) |
| 29 Mobile | Rubrique mobile des fiches |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels indicateurs pédagogiques publiés méritent un plan de soutien, et sur quelles bases ?

## Définition et objectif

Vue de pilotage restreinte aux volets pédagogiques utiles à R04 : réussites et moyennes publiées par école et cycle, alertes de baisse, bases insuffisantes, demandes de dérogation pédagogique.

## Parcours et présentation

Cartes pédagogiques, tableau par école et cycle, file des baisses signalées avec bases.

Recherche et ordre • Baisse décroissante, base visible.

Informations à afficher • Réussite consolidée publiée, assiduité pédagogique, effectifs par cycle, alertes.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publiée uniquement | Période sans publication : « Aucune publication » |
| Cycle | Non | Référentiels comparables | Barèmes incompatibles : comparaison bloquée |
| École | Non | Consentement pédagogie | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la pédagogie | Détail filtré même période et école | Publications seulement |
| Créer une annonce pédagogique | Formulaire de communication | Récapitulatif destinations avant envoi |
| Exporter | Export pédagogie | Droit du domaine à l’écran d’export |

## Règle de décision

Aucune moyenne sans base publiée suffisante ; les barèmes incompatibles sont signalés avant comparaison.

Habilitation • Lecture des publications consenties.

Destinataires • Interne ; alertes selon la politique configurée.

## Permissions, cumul et délégations

Lecture seule des consolidations ; les notes locales restent en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation.

## Variantes selon la taille

École unique : évolution de ses cycles. Grand groupe : alertes par seuil et cycles comparés uniquement.

## Exemple de travail

T1 collège : DEMO1 12,4/20 (312 évaluations), DEMO2 11,8/20 (240). Base suffisante des deux côtés : comparaison autorisée.

## Erreurs, notifications, historique et mobile

Base insuffisante : moyenne masquée avec motif. Aucune notification à la consultation. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Barème différent sur une école : comparaison bloquée avec le motif.
2. Publication ajoutée après lecture : nouvelle date, ancien export inchangé.
3. École hors domaine par URL : refus sans indicateur.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
- BP-GRP-007 · Politiques communes

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quelles capacités par niveau les écoles déclarent-elles pour préparer les plans de structure ?

## Définition et objectif

Lecture des capacités et tensions d’admission utiles aux décisions de structure (ouverture de classes, cycles) côté groupe. Aucune candidature individuelle n’est lisible.

## Parcours et présentation

Tableau école × niveau : capacité, candidatures, admis, places.

Recherche et ordre • Places croissantes.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions | Hors domaine : absente |
| Niveau | Non | Déclaré | Non enseigné : cellule dédiée |
| Campagne | Oui | En cours par défaut | Close : lecture seule |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Aucun dossier nominatif |
| Filtrer par statut | Filtre du tableau | Pagination réinitialisée |
| Exporter CSV | INTERDIT pour R04 sur ce domaine | Bouton absent ; refus par URL |

## Règle de décision

Les totaux excluent les écoles sans consentement admissions et nomment le nombre d’exclusions.

Habilitation • Lecture seule (`group.admissions.read` de son périmètre) ; export : INTERDIT.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

R04 lit les capacités ; il ne décide aucune admission et n’exporte pas ce domaine.

## Validation directe et par email

NON APPLICABLE — consultation.

## Variantes selon la taille

École unique : ses niveaux. Grand groupe : tensions comparées par niveau commun.

## Exemple de travail

DEMO1 6e : 96 places, 141 candidatures. DEMO2 sans campagne : « Campagne non ouverte ».

## Erreurs, notifications, historique et mobile

Filtre sans résultat distinct de l’état vide. Aucune notification automatique. Mobile : cartes.

## Contrôles de recette

1. Export tenté par R04 : refus, aucun fichier.
2. École hors domaine : absente des totaux, exclusion nommée.
3. Détail sans donnée nominative.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce pédagogique publier aux écoles, avec quels destinataires vérifiés par école ?

## Définition et objectif

Annonces pédagogiques du groupe : consignes de rentrée pédagogique, campagnes d’évaluation communes, ressources partagées. Le contenu engageant une politique nouvelle est transmis à R02 avant publication.

## Parcours et présentation

Liste, formulaire, récapitulatif des destinataires par école, détail d’acheminement.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Destinataires par école | Calculé | Affiché avant publication | École retirée : blocage, récapitulatif rouvert |
| Date / priorité | Oui | Futur ou aujourd’hui ; énumération | Valeurs invalides refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création pédagogique |
| Publier | Récapitulatif lu puis émission | Droit de publication ; cible retirée = blocage |
| Brouillon | Conserve sans publier | Jamais visible des destinataires |
| Voir annonce | Détail et acheminement | Lecture seule |

## Règle de décision

Publier fige le texte et les écoles. Un correctif utile donne une nouvelle annonce liée.

Habilitation • Créer et publier des annonces pédagogiques ; archiver ses brouillons.

Destinataires • Directions et enseignants ciblés des écoles ; auteur en échec partiel.

## Permissions, cumul et délégations

Annonces pédagogiques seulement ; une consigne financière ou de gouvernance part à R02/R03/R05 selon le domaine.

## Validation directe et par email

Publication directe après récapitulatif ; visa éventuel selon la politique du groupe pour les priorités urgentes.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

« Évaluations communes de mathématiques du 12 au 16/01/2027 » : DEMO1 et DEMO2 destinataires comptés avant envoi.

## Erreurs, notifications, historique et mobile

Échec par école visible, relance sans doublon. Notifications aux écoles cibles. Historique conservé. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Cible retirée pendant la rédaction : blocage sans perte du texte.
2. Double clic Publier : un seul envoi.
3. Annonce hors domaine pédagogie transmise à R02.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Quelles baisses publiées traiter par un plan de soutien, à barèmes compatibles et bases suffisantes ?

## Définition et objectif

Indicateurs pédagogiques publiés par école, cycle et matière avec bases, pour instruire les plans de soutien avec les R11 locaux. Le groupe ne crée, ne modifie et ne valide aucune évaluation.

## Parcours et présentation

Filtres école, cycle, matière, période ; lignes avec moyenne, réussite, base et date de publication ; comparaison seulement à référentiels comparables.

Recherche et ordre • Baisse décroissante.

Informations à afficher • École, cycle, matière, période, moyenne, base de calcul.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications incluses | Non publié exclu |
| Cycle et matière | Non | Référentiels déclarés | Non comparable : comparaison refusée |
| Seuil de base | Configurable | Minimum d’évaluations publiées | Sous le seuil : « Base insuffisante » |
| Barème | Contrôlé | Échelle déclarée par école | Barèmes incompatibles signalés avant comparaison |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Indicateurs et bases filtrés | Droit d’export pédagogie ; consentement par école |
| Comparer | Écoles comparables seulement | Refus hors comparabilité |
| Proposer un plan | Ouvre le plan de soutien daté vers le R11 local | Aucune modification des données d’école |

## Règle de décision

Moyenne groupe pondérée par les bases publiées seulement. Un plan de soutien nomme l’indicateur visé, la base de référence, l’action convenue datée et la date de relecture.

Habilitation • Lire, exporter, proposer ; valider une évaluation d’école : INTERDIT.

Destinataires • Direction pédagogique concernée sur le plan ; R02/R03 en synthèse.

## Permissions, cumul et délégations

Préparation des politiques pédagogiques et dérogations dans les bornes ; publication des politiques à R02.

## Validation directe et par email

NON APPLICABLE — consultation de publications ; les plans sont convenus avec les directions, pas validés par email de groupe.

## Variantes selon la taille

École unique : suivi de ses cycles. Grand groupe : pondération par bases, cycles comparables uniquement.

## Exemple de travail

Plan DEMO2 mathématiques : base T1 240 évaluations à 11,8/20 ; objectif T2 : moyenne sur au moins 200 évaluations publiées, relecture le 20/03/2027. Résultat T2 : 12,1/20 sur 255.

## Erreurs, notifications, historique et mobile

Aucune publication : ligne exclue nommée. Barèmes incompatibles : motif affiché. Notifications aux directions sur les plans. Historique des exports et plans conservé. Mobile : cartes.

## Contrôles de recette

1. Brouillon local exclu de toutes les moyennes.
2. Base sous le seuil : moyenne masquée.
3. Barèmes différents : comparaison bloquée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles politiques pédagogiques lire, quelles dérogations préparer, et que transmettre à R02 ?

## Définition et objectif

Lecture des politiques communes et gestion des dérogations pédagogiques par école dans les bornes déléguées. R04 prépare les projets de politiques pédagogiques ; R02 les publie.

## Parcours et présentation

Liste des politiques et versions, demandes de dérogation pédagogique, projets transmis à R02.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Politique, version, portée, dates, état des demandes.

Téléphone • Cartes politique/demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Projet de politique | Pour préparation | Titre, règle, portée, effet proposé | Publication directe impossible pour R04 |
| École | Oui (dérogation) | École de la portée pédagogie | Hors portée refusé |
| Dates | Oui | Incluses, dans la borne déléguée | Hors borne : transmission à R02 |
| Motif | Oui | 10 à 1 000 caractères | Motif manquant refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions en lecture | Publication réservée à R02 |
| Préparer une dérogation | Demande datée complète | Droit de préparation |
| Accorder (borne) | Accord dans la délégation R02 | Hors borne : transmission |
| Transmettre un projet | Envoie le projet de politique à R02 | Aucun effet tant que R02 n’a pas publié |
| Refuser | Refus motivé dans la borne | Notification à l’école |

## Règle de décision

La politique en vigueur gouverne hors dérogation datée. Un projet transmis ne s’applique jamais avant sa publication par R02 à sa date d’effet.

Habilitation • Lire, préparer, accorder dans la borne ; publier : INTERDIT.

Destinataires • École concernée ; R02 sur les transmissions et accords de borne.

## Permissions, cumul et délégations

Bornes affichées avant chaque accord. Le cumul avec R11 local ne donne aucun droit de publication de groupe.

## Validation directe et par email

Accord de borne : directe confirmée. Hors borne et projets de politique : visa de R02 selon le canal configuré.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : file unique des transmissions pour R02.

## Exemple de travail

Dérogation pédagogique DEMO1 du 01/10 au 15/10/2026 accordée dans une borne de 30 jours ; demande de 45 jours transmise à Karim.

## Erreurs, notifications, historique et mobile

Hors portée : refus au champ. Échéance atteinte : règle commune automatique. Notifications aux écoles et à R02. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Projet transmis : aucune application avant publication R02.
2. Borne dépassée : transmission obligatoire.
3. Expiration de dérogation : retour automatique à la règle.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel export pédagogique téléchargé, avec quelles bases et quelles écoles exclues ?

## Définition et objectif

Export des indicateurs pédagogiques publiés du domaine pédagogie, avec aperçu, bases et en-tête de périmètre. Aucun autre domaine n’est exportable par R04 depuis cet écran.

## Parcours et présentation

Domaine pédagogie pré-sélectionné et verrouillé aux droits de R04, écoles consenties, période, colonnes avec bases, aperçu puis récapitulatif.

Recherche et ordre • Période, cycle / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, bases, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Pédagogie pour R04 | Autre domaine : absent des choix |
| Écoles | Oui | Consentement pédagogie | Retirée : exclue au récapitulatif |
| Période | Oui | Publications incluses | Bornes incohérentes refusées |
| Colonnes | Oui | Indicateurs + bases | Colonne individuelle refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre | Droit de lecture pédagogie |
| Exporter CSV | Périmètre recalculé puis téléchargement | Droit d’export pédagogie ; lignes confirmées |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu, bases comprises ; les écoles exclues sont nommées dans l’en-tête.

Habilitation • `group.pedagogy.export` seulement.

Destinataires • Aucun envoi ; export journalisé.

## Permissions, cumul et délégations

Domaine unique. Le cumul local n’élargit pas l’export de groupe.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son fichier. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Export T1 collège : DEMO1 et DEMO2 avec bases 312 et 240 ; école sans pédagogie consentie nommée exclue.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance choisi par URL : absent et refusé.
2. Bases présentes sur chaque ligne exportée.
3. Périmètre changé entre aperçu et export : fichier corrigé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-006 · Pédagogie groupe
