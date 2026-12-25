# Administrateur scolaire

R13 · school_admin · Espace établissement · Version 3 pour examen

L’administrateur scolaire tient la mécanique des accès de l’école : comptes, membres, rôles et permissions, modules activés dans la couverture, délégations préparées, workflows de validation, sécurité et confidentialité. Il prépare et applique dans les limites de son propre mandat ; il ne peut jamais s’accorder des droits supérieurs aux siens, ni toucher aux notes, présences nominatives ou finances complètes. L’Owner (R09) reste l’autorité des mandats structurants.

## Identité du rôle

| Élément | Définition pour R13 |
|---|---|
| Numéro et identifiant | R13 · `school_admin` |
| Espace | Établissement (`/school/workspace`) |
| Objectif principal | Des accès exacts, traçables et bornés : utilisateurs, rôles, permissions, modules, validations, sécurité |
| Supérieur éventuel | Owner (R09) ; nomination par le directeur selon la règle de l’école |
| Collaborateurs | Secrétaire (R14), directeurs (R10/R11), responsables de domaine |
| Relations externes | Aucune directe hors l’école, sauf signalements de sécurité à la plateforme selon les règles |

## Responsabilités

- **Principales** : gérer les membres et leurs affectations dans son mandat ; attribuer rôles et permissions par comparaison avant/après avec sources affichées ; préparer les délégations et les remplacements bornés soumis à l’autorité compétente ; configurer les workflows de validation dans les règles imposées ; surveiller modules activés, demandes en attente, alertes de sécurité et confidentialité ; tenir l’espace de travail et les imports/exports techniques autorisés.
- **Secondaires** : organisation des locaux et du catalogue pour les besoins techniques, tâches d’établissement.
- **Cumulable** avec un rôle local opérationnel : les droits techniques ne donnent aucun accès métier supplémentaire.
- **Interdits** : accorder des droits supérieurs à son mandat, modifier l’abonnement SaaS, accéder aux notes et présences individuelles, gérer les finances complètes, créer un compte parent/élève sans lien vérifié, effacer une trace d’audit.

## Cycle de vie du rôle

Nomination par l’Owner/directeur avec périmètre technique daté ; activation du contexte ; suspension et révocation par l’autorité de nomination — les prévisualisations en cours expirent au recalcul ; les champs obligatoires (motifs, dates, comparaisons) restent exigés.

## Première connexion

Arrivée sur `/school/workspace` : utilisateurs sans rôle, demandes en attente, modules expirants ou désactivés, alertes de sécurité, délégations arrivant à échéance.

## Navigation complète

Tableau de bord, Gouvernance, Approbations, Audit (lecture), Délégations, Fonctionnalités, Membres, Organisation, Privacy, Rôles, Permissions, Sécurité, Workflows, Espace de travail. Les écrans métier (admissions détaillées, notes, finances) n’apparaissent qu’en lecture des volumes techniques prévus à l’annexe.

## Organisation selon la taille de l’école

- **Petite école** : souvent l’Owner lui-même exerce cette fonction ; sinon un secrétaire-admin unique avec un mandat étroit.
- **École moyenne** : administrateur dédié, Owner gardant les mandats structurants.
- **Grande école** : administrateurs par site avec périmètres disjoints et revues croisées à l’audit.

## Le cas filé DEMO1

Remplacement d’une secrétaire absente 15 jours : R13 lit son mandat et ses accès, prépare une affectation limitée avec fin datée, la soumet au visa de l’Owner, vérifie les droits effectifs à l’activation (admissions et communication seulement, sans finance ni notes) puis leur retrait automatique à l’échéance. Toute tentative d’ajouter un droit supérieur à son propre mandat est refusée avant soumission.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Membres et comptes | AUTORISÉ | AUTORISÉ (dans son mandat) | AUTORISÉ | SUR VALIDATION (mandats sensibles) | Suspendre : AUTORISÉ | CONDITIONNEL (registres techniques) |
| Rôles et permissions | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL (comparaison, ≤ son mandat) | SUR VALIDATION | Retirer une exception : CONDITIONNEL | CONDITIONNEL |
| Modules activés | AUTORISÉ | Demandes : AUTORISÉ | CONDITIONNEL (couverture vérifiée) | INTERDIT (Super Admin/Owner selon la règle) | Désactiver : INTERDIT sans l’accord requis | NON APPLICABLE |
| Gouvernance et organisation | AUTORISÉ | AUTORISÉ | AUTORISÉ | CONDITIONNEL | INTERDIT | CONDITIONNEL |
| Délégations (préparation) | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Décider : INTERDIT (autorité compétente) | Révoquer : SUR VALIDATION | NON APPLICABLE |
| Approbations et workflows | AUTORISÉ | Configurer dans les règles : CONDITIONNEL | CONDITIONNEL | Traiter les demandes de son périmètre technique : CONDITIONNEL | INTERDIT | NON APPLICABLE |
| Audit et sécurité | AUTORISÉ (lecture) | Signalements : AUTORISÉ | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (extraits masqués) |
| Privacy et confidentialité | AUTORISÉ | Classifications : CONDITIONNEL | CONDITIONNEL | SUR VALIDATION | INTERDIT | NON APPLICABLE |
| Données métier individuelles | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Attributions sensibles et remplacements : visa de l’autorité compétente selon les canaux configurés (directe ou email). Préparations courantes et lectures : directes et tracées. R13 ne peut jamais contourner un refus en changeant de canal.

## Décision, exécution et notification

Comparaison avant/après obligatoire avant soumission ; recalcul immédiat après accord ; échéances appliquées automatiquement aux délégations et remplacements ; journal complet des accès.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R13

- La frontière Owner / R13 sur les mandats structurants suit la règle de l’école écrite en page Membres : toute attribution au-delà du mandat technique de R13 part en visa à l’Owner.
- Les exports de membres/rôles sont limités aux métadonnées techniques (jamais de secrets, jamais de données métier).

## Origine et suivi

Blueprint §05-R13, §09 ; V2 fiche « Administrateur d’établissement ». Suivi V3 : R13 produit pour examen après R12.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé remplacement |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Périmètre strictement école |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ADM ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Gouvernance technique |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Comparaisons avant/après |
| 19 Calculs | Bornes de mandat et échéances |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Page Audit et sécurité |
| 28 Exports | Exports techniques bornés |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Gouvernance technique

<!--ID:ADM-01-->
<!--NAV:Pages administrateur-->

`/school/workspace`

Quels utilisateurs sont sans rôle, quelles demandes attendent, quels modules ou mandats expirent ?

## Définition et objectif

Tableau de bord technique : comptes sans affectation complète, demandes en attente de visa, délégations proches de l’échéance, alertes de sécurité, modules désactivés bloquant des usages.

## Parcours et présentation

Files datées par urgence, compteurs techniques, accès directs aux registres.

Recherche et ordre • Échéance croissante.

Informations à afficher • Utilisateurs, rôles actifs, modules, demandes, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Périmètre | Lecture seule | Mandat technique de R13 | Au-delà : files absentes, jamais estimées |
| Échéance | Calculé | Fin de mandat ou de module | Expiré nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une file | Registre filtré correspondant | Même périmètre |
| Préparer un remplacement | Affectation bornée datée | Soumise à l’autorité compétente |
| Exporter un registre | Métadonnées techniques filtrées | Aucun secret, aucune donnée métier |

## Règle de décision

Une file technique ne présente jamais un accès métier comme réparable ici : le renvoi vers le rôle compétent est explicite.

Habilitation • Lire et préparer dans son mandat technique.

Destinataires • Autorité de nomination sur les soumissions ; personnes concernées après application.

## Permissions, cumul et délégations

Le plancher de mandat est affiché : aucune action proposée ne dépasse les droits de R13.

## Validation directe et par email

Les soumissions sensibles suivent les canaux configurés ; la consultation n’en connaît pas.

## Variantes selon la taille

Petite école : files courtes tenues par l’Owner-admin. Grande école : files par site.

## Exemple de travail

2 comptes sans rôle, 1 délégation expire dans 3 jours, 1 module désactivé bloquant les admissions : files ouvertes dans cet ordre.

## Erreurs, notifications, historique et mobile

Sources indisponibles datées. Alertes aux autorités de nomination. Mobile : cartes.

## Contrôles de recette

1. File hors périmètre de mandat : absente, jamais devinée.
2. Remplacement préparé : aucune activation avant visa.
3. Export sans secret ni donnée métier (fichier témoin).
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-02 · Membres, rôles et permissions
- ADM-03 · Modules, workflows et sécurité

---

# Membres, rôles et permissions

<!--ID:ADM-02-->
<!--NAV:Pages administrateur-->

`/school/governance/memberships` · `/school/governance/permissions`

Qui peut quoi, de quelle source — sans jamais accorder plus que mon propre mandat ?

## Définition et objectif

Gestion des membres, affectations, rôles et permissions granulaires : recherche de personne unique, comparaison avant/après, sources de chaque droit, restrictions par école/site/service et échéances.

## Parcours et présentation

Registre des membres, fiche personne avec affectations, matrice des permissions par fonction, panneau de comparaison.

Recherche et ordre • Personne, fonction / droits sans source en tête.

Informations à afficher • Membre, affectations, rôles, permissions et sources, limites, dates.

Téléphone • Cartes par personne et domaine.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Compte existant sélectionné | Création via l’écran comptes de l’Owner si introuvable |
| Affectation | Oui | École, site ou service du mandat de R13 | Hors mandat technique refusé |
| Actions | Au moins une lue | Par action, jamais inférées | Export sans droit distinct refusé |
| Plafond / restriction | Si applicable | Montant, devise, opérateur, dates | Incomplet refusé |
| Justification | Oui pour exception | Texte daté | Exception non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Comparer | Gains/pertes avant soumission | Aucune écriture |
| Soumettre | Envoie à l’autorité compétente | Droit au-delà du mandat de R13 : refus immédiat |
| Appliquer | Recalcule après accord | Notification à la personne |
| Suspendre un accès | Coupe le contexte visé | Motif et confirmation |

## Règle de décision

Impossible d’accorder des droits supérieurs à son mandat : la comparaison bloque avant soumission et nomme la borne. Un droit retiré sur un rôle mais conservé par une autre source affiche la source restante.

Habilitation • Préparer et appliquer dans son mandat ; mandats structurants : visa de l’Owner.

Destinataires • Personne concernée sur ses changements ; autorité de nomination sur differences.

## Permissions, cumul et délégations

Les remplacements préparés sont des affectations bornées datées, jamais des délégations autonomes de R13.

## Validation directe et par email

Attribution sensible : visa configuré. Restriction urgente de sécurité : effet immédiat confirmé, notification ensuite.

## Variantes selon la taille

Petite école : mandat technique de l’Owner-secrétaire. Grande école : périmètres par site, revues croisées.

## Exemple de travail

Remplacement de la secrétaire 15 jours : comparaison limitée à Admissions + Communication + Tâches, fin datée ; la tentative d’y ajouter la Finance est bloquée dès la comparaison (« au-delà de votre mandat »).

## Erreurs, notifications, historique et mobile

Droit sans source signalé. Notifications à la personne et à l’autorité. Historique avant/après. Mobile : matrice en cartes.

## Contrôles de recette

1. Tenter d’accorder un droit au-delà du mandat de R13 : refus à la comparaison.
2. Comparer puis annuler : aucun droit modifié.
3. Échéance de remplacement atteinte : droits retirés automatiquement, trace conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-01 · Gouvernance technique
- ADM-03 · Modules, workflows et sécurité

---

# Modules, workflows et sécurité

<!--ID:ADM-03-->
<!--NAV:Pages administrateur-->

`/school/governance/features` · `/school/governance/workflows` · `/school/governance/security`

Quels modules sont actifs dans la couverture, quels workflows gouvernent les visas, et quelles alertes de sécurité suivre ?

## Définition et objectif

Configuration technique dans les limites imposées : lecture des modules activés et de leurs dépendances, configuration des workflows de validation (canaux, seuils, décideurs) sans jamais désactiver les deux canaux d’un visa obligatoire, lecture de l’audit et des alertes, classifications de confidentialité.

## Parcours et présentation

Sections modules, workflows par opération, sécurité/confidentialité avec aperçus d’impact avant enregistrement.

Recherche et ordre • Changements non enregistrés en tête, impact.

Informations à afficher • Module, couverture, dépendances ; opération, canaux, seuil, décideur ; alerte, date, état.

Téléphone • Sections empilées, impact avant confirmation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Module demandé | Pour une demande | Catalogue activable | Hors couverture : demande transmise, jamais activé |
| Canaux d’un visa | Au moins un | Email / directe indépendants | Les deux désactivés refusés |
| Décideur / suppléant | Oui si visa | Personnes habilitées | Séparation impossible nommée |
| Classification | Selon l’objet | Publique, interne, sensible, santé/paie | Déclassement d’une donnée sensible refusé sans visa |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prévisualiser l’impact | Demandes et personnes touchées | Aucune écriture |
| Enregistrer la configuration | Nouvelle version datée | Visa selon la règle pour les structurants |
| Demander un module | Transmet à l’Owner/plateforme | Aucune activation directe hors couverture |
| Accuser une alerte | Traite l’alerte technique dans sa file | Correction métier renvoyée au rôle compétent |

## Règle de décision

Un module désactivé bloque l’usage sans supprimer l’historique ; l’activer ne donne aucun droit individuel automatique. La configuration ne peut jamais rendre un visa obligatoire impossible (deux canaux coupés) ni supprimer une séparation imposée.

Habilitation • Configurer dans les règles imposées ; structures au-delà : visa de l’Owner.

Destinataires • Personnes touchées par les changements effectifs ; autorité de nomination sur les alertes.

## Permissions, cumul et délégations

R13 prépare les workflows ; les seuils structurants et les habilitations sensibles restent validés par l’Owner.

## Validation directe et par email

Changements de workflows sensibles : visa configuré. Alertes courantes : traitement direct tracé.

## Variantes selon la taille

Petite école : configuration courte de l’Owner-admin. Grande école : workflows par service, revues de sécurité périodiques.

## Exemple de travail

Activer le canal direct pour les validations < seuil : l’aperçu liste les demandes en attente concernées ; l’enregistrement conserve les décisions déjà rendues par email.

## Erreurs, notifications, historique et mobile

Impact toujours prévisualisé. Historique des versions de configuration. Mobile : sections empilées, aperçu avant confirmation.

## Contrôles de recette

1. Couper les deux canaux d’un visa obligatoire : refus.
2. Activer un module hors couverture par l’écran : impossible, demande transmise.
3. Alerte de sécurité accusée : trace avec auteur et date.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-01 · Gouvernance technique

---

# Annexe — Accès techniques de l’administrateur par écran

<!--ID:ADM-ANNEXE-->
<!--NAV:Pages administrateur-->

| Code | Écran | Accès R13 |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page ADM-01 ; vues techniques seulement |
| BP-SCH-002 | Classes | Volumes techniques (capacités) sans dossiers nominatifs |
| BP-SCH-003 | Matières | Référentiels techniques en lecture |
| BP-SCH-007 | Emplois du temps | Volumes et conflits techniques |
| BP-SCH-010 | Admissions | Compteurs et états de dossiers, jamais nominatif |
| BP-SCH-011 | Réinscriptions | Compteurs seulement |
| BP-SCH-013 | Catalogue des services et articles | Catalogue technique pour les modules |
| BP-SCH-019 | Documents et attestations | Métadonnées et partages techniques |
| BP-SCH-027 | Gouvernance | Page ADM-01 |
| BP-SCH-029 | Audit établissement | Lecture et extraits masqués |
| BP-SCH-031 | Fonctionnalités (Modules actifs) | Page ADM-03 |
| BP-SCH-032 | Membres | Page ADM-02 |
| BP-SCH-033 | Organisation | Structure technique (sites, services) |
| BP-SCH-035 | Privacy et confidentialité | Page ADM-03 |
| BP-SCH-036 | Rôles de l’établissement | Page ADM-02 |
| BP-SCH-048 | Logistique et équipements | Inventaire technique |
| BP-SCH-049 | Activités parascolaires | Volumes techniques |
| BP-SCH-051 | Installations et salles | Capacités techniques |
| BP-SCH-055 | Import/Export Massar | Préparation technique ; confirmation au R11 |
| BP-SCH-057 | Élèves | Registre technique sans dossiers nominatifs |
| BP-SCH-058 | Tâches de l’établissement | Tâches techniques et remplacements |
| BP-SCH-059 | Espace de travail (Workspace) | Page d’accueil technique |
| BP-SCH-060 | Rentrée et passage d’année | Préparation technique des bascules |

Les écrans hors de cette liste sont interdits à R13, y compris par URL directe.
