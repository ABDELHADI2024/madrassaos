# Propriétaire d’établissement

R09 · owner · Espace établissement · Version 3 pour examen

Le propriétaire de l’établissement pilote son école seul, en partageant progressivement le travail. Avec un seul compte, il peut exercer lui-même les fonctions professionnelles des modules activés — direction, administration, secrétariat, finance, admissions, gestion du personnel — puis nommer des responsables et leur déléguer des décisions bornées. Il reste responsable des mandats, des accès, des validations et du suivi des résultats, sans jamais pouvoir usurper l’identité d’un parent ou d’un élève.

## Identité du rôle

| Élément | Définition pour R09 |
|---|---|
| Numéro et identifiant | R09 · `owner` |
| Nom affiché | Propriétaire d’établissement |
| Espace | Établissement (`/school/dashboard`) |
| Objectif principal | Gouverner son école : confirmer l’ouverture, exercer ou déléguer chaque fonction, nommer les responsables, définir les autorisations, contrôler l’usage des délégations |
| Place dans l’organisation | Sommet de l’école ; relève du Super Admin plateforme et, si l’école est rattachée, du propriétaire du groupe pour les seules portées consenties |
| Supérieur éventuel | Aucun dans l’école |
| Collaborateurs | Directeur (R10), directeur pédagogique (R11), finance (R12), administrateur scolaire (R13), secrétaire (R14), admissions (R15), RH (R16) et tous les responsables de service |
| Personnes supervisées | Tous les titulaires de fonctions de l’école, dans leurs nominations et délégations |
| Relations externes | Super Admin (ouverture, modules, abonnement), propriétaire du groupe (rattachement et consentements), familles indirectement |

## Responsabilités

### Principales

- Confirmer l’ouverture de l’école après les contrôles de préparation et choisir le mode de gestion : seul, partagé ou délégué.
- Exercer soi-même les fonctions des modules activés quand l’effectif est réduit ; créer des postes vacants, nommer des titulaires identifiés, définir leurs autorisations par personne, module et action.
- Déléguer des décisions bornées (montant, dates, périmètre) et révoquer sans supprimer ni le poste ni le compte du collaborateur.
- Configurer les validations obligatoires (canaux email/directe, seuils, valideurs, suppléants) et veiller à ce qu’une séparation obligatoire ne soit jamais contournée par un cumul.
- Suivre pilotage financier et pédagogique, documents officiels, communication de l’école et historique de sécurité.

### Secondaires

- Consentir ou refuser un rattachement au groupe et ses portées par domaine.
- Demander une extension de modules au Super Admin et suivre la réponse.
- Arbitrer les conflits d’habilitation entre rôles cumulés.

### Cumul, délégation, interdits

- **Cumulables sur le même compte** : direction, secrétariat, finance, admissions, RH, administration scolaire — selon les modules activés et les habilitations sensibles. L’Owner seul est le cas normal de la petite école.
- **Délégables** : décisions bornées et datées avec plafond éventuel ; jamais le transfert de propriété, jamais une délégation qui dépasserait les droits transmissibles du délégant.
- **Non délégables** : céder la propriété (transfert contrôlé par la plateforme), s’auto-valider une opération soumise à séparation, consentir un rattachement au titre du seul rôle d’Owner sans décision tracée comme telle.
- **Interdits** : se connecter comme un parent ou un élève, lire un dossier de santé nominatif sans l’habilitation de santé requise, accéder à une autre école, obtenir les droits Super Admin, effacer une trace.

## Cycle de vie du rôle

1. **Création** : le Super Admin crée l’école en préparation et désigne ou active le premier Owner (activation directe ou email selon la politique plateforme) ; aucune donnée scolaire n’existe encore.
2. **Prise en charge** : l’Owner confirme la prise en charge sans ouvrir les portails des familles ; la confirmation de prise en charge et le visa d’ouverture de la plateforme sont deux décisions distinctes.
3. **Exercice solitaire** : l’école fonctionne avec lui seul ; « Mes rôles » ouvre les fonctions professionnelles des modules actifs.
4. **Nomination progressive** : postes créés (vacants possibles), personnes retrouvées ou comptes créés, affectations, nominations datées, autorisations définies et comparées avant application.
5. **Délégations** : décisions bornées soumises au visa configuré, exercées, contrôlées, suspendues ou révoquées ; la nomination survit à la révocation de la délégation.
6. **Modification** : changement de titulaire avec transfert daté ; l’ancien titulaire sortant ne perd que les droits de cette nomination.
7. **Suspension** : compte ou école suspendus par la plateforme ou selon les règles du groupe ; les sessions ouvertes cessent d’écrire.
8. **Remplacement et transfert de propriété** : successeur désigné, confirmé, activé en une seule opération avec l’ancien ; jamais d’école sans responsable.
9. **Fin et archivage** : les décisions et délégations passées restent au journal avec le rôle exercé à l’époque.

## Première connexion et démarrage seul

1. Arrivée sur `/school/dashboard` : étapes de démarrage (identité de l’école à compléter, année à ouvrir, modules actifs, règle de validation à choisir), alertes et actions prioritaires selon l’état réel — jamais de chiffres inventés.
2. Sans collaborateur, le menu Délégations affiche « Aucun collaborateur actif » avec les accès vers Personnel et Comptes ; le formulaire de délégation le répète et propose « Affecter un collaborateur » ou « Exercer moi-même ».
3. L’Owner peut créer un poste vacant ou s’attribuer une tâche immédiatement ; travailler seul n’est jamais un état d’erreur.
4. Les portails des familles restent fermés tant que l’ouverture aux familles n’est pas confirmée séparément, même si la gestion interne est prête.

## Navigation complète

Menu de l’Owner : Tableau de bord, Mon établissement, Modules et abonnement, Organisation scolaire, Organigramme et nominations, Recrutement, Personnel, Comptes utilisateurs, Rôles et autorisations, Délégations, Validations, Tâches et échéances, Pilotage financier, Pilotage pédagogique, Documents, Communication, Groupe scolaire, Rapports et statistiques, Historique et sécurité, Paramètres. Barre supérieure : nom et code de l’école, année scolaire, sélecteur « Mes rôles », notifications, profil, déconnexion.

## Organisation selon la taille de l’école

- **Petite école** : l’Owner exerce direction, secrétariat, admissions, finance et RH selon les modules. Les validations obligatoires restent configurées : quand le valideur distinct n’existe pas encore, la demande reste en attente avec l’indication de qui peut désigner un suppléant — jamais de double signature de la même personne sous deux rôles.
- **École moyenne** : l’Owner conserve les décisions structurantes (ouvertures, mandats, seuils) et délègue l’opérationnel par nominations et délégations datées.
- **Grande école** : chaque service a titulaire, collaborateurs et suppléants ; l’Owner ne lit que les synthèses, les validations réservées et le journal, et révoque les délégations devenues injustifiées.

## Le cas filé DEMO1

Le Super Admin ouvre DEMO1 en préparation et active Admissions, Pédagogie et Finance. Ahmed, Owner, confirme la prise en charge, gère seul une première candidature, puis nomme une directrice et affecte une secrétaire : la secrétaire prépare le dossier suivant, la directrice reçoit la demande de décision. Ahmed délègue ensuite les admissions courantes à la directrice dans une borne datée ; la révocation de cette délégation laisse son poste et ses autres droits intacts. Une seconde école est rattachée au groupe après son consentement, avec des portées distinctes.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Établissement et organisation | AUTORISÉ | AUTORISÉ | AUTORISÉ | CONFIRMER l’ouverture : AUTORISÉ | Archiver : CONDITIONNEL (sans dépendance) | AUTORISÉ |
| Postes, nominations, comptes | AUTORISÉ | AUTORISÉ | AUTORISÉ | CONDITIONNEL (visa configuré pour les mandats sensibles) | Suspendre/révoquer un mandat : AUTORISÉ avec motif | NON APPLICABLE (aucun secret) |
| Rôles et autorisations | AUTORISÉ (détail par source) | Exceptions : CONDITIONNEL (justification obligatoire) | CONDITIONNEL (comparaison avant application) | SUR VALIDATION selon la règle | Retirer une exception : AUTORISÉ | NON APPLICABLE |
| Délégations | AUTORISÉ | AUTORISÉ | Élargir : CONDITIONNEL (nouvelle validation) | SUR VALIDATION | Révoquer : AUTORISÉ | NON APPLICABLE |
| Validations et seuils | AUTORISÉ | Règles : AUTORISÉ | CONDITIONNEL (au moins un canal si visa obligatoire) | Décider ses demandes : CONDITIONNEL (jamais sa propre demande sensible) | NON APPLICABLE | NON APPLICABLE |
| Tâches | AUTORISÉ | AUTORISÉ | AUTORISÉ | Accepter le résultat : AUTORISÉ | Clore : AUTORISÉ | NON APPLICABLE |
| Pilotage financier | AUTORISÉ | Via la fonction finance exercée | Via la fonction exercée | Via la fonction exercée (séparation respectée) | Via la fonction exercée | CONDITIONNEL (habilitation financière) |
| Pilotage pédagogique | AUTORISÉ | Via la fonction exercée | Via la fonction exercée | Via la fonction exercée | Via la fonction exercée | CONDITIONNEL (habilitation) |
| Santé et paie individuelles | CONDITIONNEL (habilitation sensible distincte) | INTERDIT sans l’habilitation | INTERDIT sans l’habilitation | INTERDIT sans l’habilitation | INTERDIT | CONDITIONNEL (habilitation + motif) |
| Documents officiels | AUTORISÉ | AUTORISÉ | CONDITIONNEL (nouvelle version) | Signer selon la règle : AUTORISÉ | Archiver : AUTORISÉ | AUTORISÉ |
| Communication | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Publier après destinataires vérifiés : AUTORISÉ | Archiver : AUTORISÉ | NON APPLICABLE |
| Groupe scolaire (rattachement) | AUTORISÉ | Consentir : AUTORISÉ | Modifier la portée : CONDITIONNEL (nouvelle version consentie) | Refuser/retirer : AUTORISÉ | Révoquer le consentement : AUTORISÉ | NON APPLICABLE |
| Historique et sécurité | AUTORISÉ (lecture seule) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (extrait masqué) |

## Deux interrupteurs par opération

Chaque opération soumise à visa possède deux interrupteurs indépendants (email, directe), configurables par l’Owner dans son périmètre sous réserve des règles imposées par la plateforme. Les quatre combinaisons sont décrites dans le dossier R02 ; les deux désactivés ensemble sont refusés pour une validation obligatoire. Le canal ne change ni le décideur ni la séparation : une personne ne signe jamais deux fois sous deux rôles différents, et la validation directe ne contourne ni plafond ni séparation.

## Nommer, autoriser, déléguer : l’atelier Owner

Les trois fiches de référence du V2 fixent la profondeur attendue et sont reprises ici en substance :

- **Nommer** : le poste peut être vacant ; la nomination exige une personne identifiable (jamais un nom libre seul). Le registre affiche Poste · Service · Titulaire · Rôle · Début · Fin · État · Actions. Ahmed nommé directeur de DEMO1 le 01/09/2026 conserve son affectation d’enseignant et voit les deux responsabilités dans « Mes rôles ».
- **Autoriser** : chaque droit affiche sa source (poste, rôle, exception, délégation). La matrice d’exemple d’Ahmed distingue Consulter/Créer/Modifier/Valider/Supprimer/Exporter par domaine ; un droit retiré sur un rôle mais conservé par un autre mandat affiche la source restante ; un blocage explicite prime sur une autorisation générale ; un module coupé reste bloqué.
- **Déléguer** : le délégant conserve ses droits ; la délégation est bornée (domaine, actions transmissibles, dates inclusives ou fin exclusive explicite, plafond avec opérateur strict ou inclusif, devise, sous-délégation désactivée par défaut). Exemple borné : délégation financière strictement inférieure à 10 000 MAD du 01/10 au 15/10/2026 inclus (fin exclusive le 16/10 à 00 h locale) — 9 999 MAD passe si le délégataire est habilité et indépendant du demandeur ; 10 000 MAD exactement remonte à l’Owner ; une dépense avant le début ou après la fin est impossible au titre de la délégation ; une demande soumise par le délégataire lui-même ne peut pas être validée par lui ; une révocation le 08/10 pendant sa consultation fait échouer sa tentative de validation et rend la demande à l’Owner, Ahmed restant directeur.

## Cumul des rôles côté école

L’Owner peut cumuler les fonctions professionnelles de son école. Restrictions dures : jamais deux signatures de la même personne prise en deux rôles ; jamais l’accès parent/élève par procuration de rôle ; les habilitations sensibles (santé, paie) restent distinctes de la propriété ; en cas de conflit entre deux sources de droits sur le même objet, le blocage le plus restrictif gagne jusqu’à décision de l’Owner lui-même — tracée comme telle.

---

# Règles de lecture et de recette

Contrat commun et cinq essais transversaux : dossier R02, article « Règles de lecture et de recette », appliqués aux écrans de l’école avec le contexte école/année toujours visible.

## Arbitrages propres à R09

- Le contrat source décrit l’Owner en « accès total » : V3 le précise — étendu dans son école et les modules actifs, mais les habilitations sensibles, la séparation des validations et l’interdiction d’usurpation parent/élève restent applicables. Décision propriétaire souhaitée sur le périmètre exact des données de santé lisibles par l’Owner sans habilitation distincte.
- Les 60 écrans d’établissement sont partagés entre Owner et les autres rôles : fiche canonique unique en phase 4 (`02-ECRANS/ETABLISSEMENT/`), différences par rôle décrites dans les dossiers de rôle et dans l’annexe ci-dessous.

## Origine et suivi

Blueprint §05-R09, §09 (BP-SCH-001 à 060), §14 ; V2 fiche « Propriétaire d’établissement » (20 pages), fiches atelier Owner (Nommer / Autoriser / Déléguer) ; décisions mission §06. Suivi V3 : R09 produit pour examen après R08.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation des pages |
| 04 Prérequis | Règle de décision des pages |
| 05 Exemple | Exemple de travail par page ; cas filé DEMO1 |
| 06 Petite école | Organisation selon la taille ; Variantes |
| 07 Grande école | Organisation selon la taille ; Variantes |
| 08 Groupe | Page Groupe scolaire ; consentements |
| 09 Menu | Navigation complète |
| 10 Pages | Les 20 pages OW-01 à OW-20 + Mes rôles |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau de bord (formules) |
| 13 Colonnes | Tableaux de champs et de l’annexe |
| 14 Recherche | Recherche et ordre des pages |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Modales et confirmations |
| 19 Calculs | Plafonds bornés ; indicateurs |
| 20 Permissions | Matrice ; rubrique Permissions |
| 21 Cumul | Rubrique Cumul ; page Mes rôles |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires des pages |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Page Historique et sécurité |
| 28 Exports | Boutons Exporter conditionnels |
| 29 Mobile | Rubrique mobile des pages |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Mes rôles

<!--ID:OW-MES-ROLES-->
<!--NAV:Pages du propriétaire-->

`/school/dashboard` (accès par le sélecteur permanent)

Comment passer d’une fonction à l’autre sans déconnexion, sans perdre un brouillon et sans jamais mélanger les périmètres ?

## Définition et objectif

« Mes rôles » est le sélecteur permanent des contextes valides d’une même personne : fonctions professionnelles de son école, contexte de groupe éventuel, portails famille si le lien personnel vérifié existe. Il rend visible ce qui est actif, ce qui est indisponible et pourquoi, et il journalise chaque changement de contexte.

## Parcours et présentation

Liste des contextes avec école ou groupe, rôle, état (actif, suspendu, module désactivé, habilitation manquante) et motif d’indisponibilité lisible. Le contexte actif est toujours affiché en barre supérieure avec l’année scolaire.

Recherche et ordre • Contexte actif en tête, puis ordre des espaces.

Informations à afficher • Rôles visibles, rôles indisponibles et motifs, modules inactifs, délégations en cours avec échéances.

Téléphone • Liste en cartes, changement en deux touches maximum.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contexte choisi | Oui | Parmi les contextes valides de la personne | Contexte suspendu ou révoqué : choix refusé avec le motif |
| Brouillon en cours | À la proposition | Enregistré, abandonné ou conservé pour reprise selon la page | Perte silencieuse interdite : confirmation exigée |
| Motif de retour | Non | Retour au contexte précédent après une action | Aucun effet sur les droits |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Changer de contexte | Propose de sauver le brouillon, puis recharge listes, indicateurs, boutons et notifications du nouveau périmètre | Refusé si le contexte cible vient d’être révoqué ; confirmation affichée |
| Voir les délégations actives | Liste bornée avec dates et plafonds | Lecture seule depuis le sélecteur |
| Retour | Revient au contexte précédent | Les brouillons du contexte quitté restent conservés selon leur page |

## Règle de décision

Changer de rôle ne crée aucun droit : il active seulement un contexte déjà attribué, avec ses limites propres. La révocation d’un rôle pendant une session retire immédiatement ses boutons et ses exports et fait échouer l’envoi d’un brouillon ouvert à ce titre ; les autres contextes valides sont conservés. Les notifications du nouveau contexte remplacent celles de l’ancien ; les non-lues de l’ancien contexte restent comptées dans leur propre espace.

Habilitation • Chaque contexte revérifié au changement et à chaque action sensible.

Destinataires • Aucun envoi au simple changement ; le changement est journalisé.

## Permissions, cumul et délégations

L’Owner seul voit ses fonctions professionnelles dans le même sélecteur, sans second compte. Un cumul n’additionne jamais les périmètres : la trace cite le contexte exercé. Les délégations reçues apparaissent avec leur délégant, leur borne et leur échéance.

## Validation directe et par email

NON APPLICABLE — le sélecteur ne valide rien ; il active des contextes déjà accordés.

## Variantes selon la taille

Petite école : fonctions de l’Owner seul listées comme contexte unique. Grande école : contextes par service avec suppléances. Groupe : contextes groupe et école séparés même pour la même personne.

## Exemple de travail

Ahmed, Owner de DEMO1 et directeur nommé, ouvre « Mes rôles » : contexte Owner (décisions structurantes), contexte Directeur (opérationnel). Il passe en Directeur avec un brouillon de délégation enregistré ; revenu en Owner, il retrouve le brouillon à l’identique.

## Erreurs, notifications, historique et mobile

Contexte révoqué pendant l’affichage : la liste se rafraîchit avec le motif. Historique des changements de contexte au journal. Mobile : cartes.

## Contrôles de recette

1. Changer de contexte avec un formulaire modifié non enregistré : proposition de sauvegarde, aucune perte silencieuse.
2. Révoquer un rôle pendant la session : boutons et liens refusés sans donnée du rôle retiré.
3. Retour par le lien précédent après changement : contexte revérifié avant affichage.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord

---

# Tableau de bord

<!--ID:OW-01-->
<!--NAV:Pages du propriétaire-->

`/school/dashboard`

Quels sont les effectifs, les alertes et les décisions en attente de mon école aujourd’hui ?

## Définition et objectif

Page d’atterrissage de l’Owner : effectifs, admissions, résultats publiés, finances, présences, alertes, demandes en attente et tâches urgentes — chaque chiffre ouvrant la liste qui l’explique. En démarrage seul, elle présente les étapes et les données à compléter au lieu de zéros trompeurs.

## Parcours et présentation

Étapes de démarrage en premier si l’école n’est pas ouverte aux familles, puis cartes de synthèse, files décisions/tâches/alertes et tableau des classes.

Recherche et ordre • Année, période / décisions et alertes en tête.

Informations à afficher • Élèves inscrits, personnel actif, admissions, réussite publiée, facturé/encaissé, présences, échéances.

Téléphone • Cartes empilées datées par indicateur.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année scolaire | Oui | Année ouverte ou en préparation signalée | Année absente : étapes de démarrage affichées |
| Période des indicateurs | Oui | Bornes incluses | Incohérente refusée |
| Devise des totaux financiers | Oui | Une par total | Multi-devises sans règle refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une carte | Liste filtrée expliquant le chiffre | Même période, même périmètre |
| Valider l’ouverture | Décide l’ouverture interne puis séparément aux familles | Prérequis revérifiés ; confirmation du périmètre |
| Désigner le directeur | Page Organigramme pré-remplie poste directeur | Personne identifiée exigée |
| Gérer l’abonnement | Modules et échéances | Lecture ; extension demandée au Super Admin |

## Règle de décision

Effectifs = élèves inscrits à la date choisie ; personnel = collaborateurs actifs ; réussite = taux publiés des classes sur la période ; facturé/encaissé par devise. Une source indisponible garde son dernier horodatage et se nomme.

Habilitation • Lecture du pilotage de son école ; les exports suivent les droits des domaines.

Destinataires • Interne ; aucune notification à la consultation.

## Permissions, cumul et délégations

Vue transversale de son école ; l’accès nominatif aux données sensibles reste soumis aux habilitations distinctes. En exercice solitaire, l’Owner décide avec ses fonctions professionnelles dans « Mes rôles », jamais en doublant sa signature.

## Validation directe et par email

NON APPLICABLE — consultation ; l’ouverture et les décisions liées suivent leurs canaux.

## Variantes selon la taille

Petite école : étapes de démarrage et fonctions de l’Owner seul. Grande école : files par service et délégations de l’Owner.

## Exemple de travail

DEMO1 au 05/09/2026 : 412 élèves, 38 personnel actif, 24 admissions en cours, facturé septembre 210 000 MAD dont 160 000 MAD encaissés. La carte cliquée ouvre la liste des factures du mois.

## Erreurs, notifications, historique et mobile

Données absentes distinguées des zéros. Alertes d’effectif en baisse, d’impayés et de sécurité selon seuils configurés. Historique des ouvertures de listes sensibles journalisé selon la politique. Mobile : cartes empilées.

## Contrôles de recette

1. Cliquer chaque carte : liste concordante à période égale.
2. Source en panne : horodatage conservé, reste de la page utilisable.
3. Première utilisation sans année : étapes proposées, aucun zéro affiché comme réel.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-11 · Validations
- OW-13 · Pilotage financier

---

# Mon établissement

<!--ID:OW-02-->
<!--NAV:Pages du propriétaire-->

`/school/governance` (fiche d’identité) · ROUTE CIBLE PROPOSÉE pour l’identité commerciale détaillée

Quelle est l’identité officielle et commerciale de mon école, ses sites et ses capacités ?

## Définition et objectif

Fiche d’identité de l’école : nom officiel et commercial, code stable, contacts, sites et bâtiments, logo, capacités. Les changements de propriété et d’identifiant relèvent de la plateforme ; les changements ordinaires sont proposés puis appliqués selon la règle configurée.

## Parcours et présentation

Sections identité, contacts, sites/locaux, capacités ; historique des modifications avec auteur et motifs.

Recherche et ordre • Sections fixes / modifications en attente en tête.

Informations à afficher • Nom officiel, nom commercial, code, ville, contacts, sites, capacités, fuseau, devise.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel | Oui | 2 à 120 caractères | « Le nom officiel est requis (2 à 120 caractères) » |
| Nom commercial | Non | 2 à 120 caractères | Nom commercial invalide refusé |
| Code école | Lecture | Stable après création | Modification par la page : interdite |
| Ville / adresse | Ville oui si site déclaré | Formats contrôlés | Adresse invalide refusée |
| Fuseau / devise | Oui à l’ouverture | Listes de la plateforme | Valeur indisponible refusée |
| Logo | Non | Image selon la politique de l’école | Format non accepté signalé avant envoi |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Modifier l’identité | Propose une nouvelle version datée | Changement de propriété : renvoi plateforme |
| Enregistrer | Applique après comparaison avant/après | Motif pour les champs structurants |
| Gérer les sites | Sites et bâtiments de l’écran Organisation | Capacités revérifiées avant ouverture d’année |

## Règle de décision

Le code et l’identifiant interne ne changent pas avec le nom. Une modification touchant les portails ouverts est annoncée aux familles concernées avant effet.

Habilitation • Identité modifiable par l’Owner ; propriété et code par la plateforme.

Destinataires • Équipe de l’école sur les changements effectifs ; familles si l’affichage public change.

## Permissions, cumul et délégations

L’Owner modifie l’identité ; il peut déléguer la saisie à l’administrateur scolaire sans lui donner la propriété.

## Validation directe et par email

Changements structurants : visa selon la configuration de l’école. Corrections ordinaires : confirmation directe dans la page.

## Variantes selon la taille

École unique mono-site : fiche simple. Multi-sites : capacités par site revérifiées avant chaque rentrée.

## Exemple de travail

DEMO1 corrige son nom commercial et ajoute un second site de primaire : les capacités du nouveau site sont vérifiées avant l’ouverture de l’année suivante.

## Erreurs, notifications, historique et mobile

Doublon de code impossible par construction. Historique des versions conservé. Mobile : sections empilées.

## Contrôles de recette

1. Tenter de modifier le code : refus, champ en lecture.
2. Changement après ouverture : notification aux portails concernés avant effet.
3. Comparaison avant/après exacte au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-04 · Organisation scolaire
- OW-20 · Paramètres

---

# Modules et abonnement

<!--ID:OW-03-->
<!--NAV:Pages du propriétaire-->

`/school/subscriptions` · ROUTE CIBLE PROPOSÉE (lecture de l’abonnement côté école)

Quels modules sont actifs, couverts par quel contrat et jusqu’à quand puis-je les utiliser ?

## Définition et objectif

Lecture par l’Owner de la couverture commerciale de son école : modules fonctionnels activés, échéances, alertes d’abonnement. L’activation relève du Super Admin dans la limite du contrat ; l’écran école demande et suit, il ne s’active pas lui-même.

## Parcours et présentation

Résumé de couverture par domaine avec état contractuel, sélection demandée et disponibilité effective ; échéance et alertes ; bouton de demande d’extension.

Recherche et ordre • Échéance croissante, modules désactivés en tête.

Informations à afficher • Module, couverture, activation, dépendances, échéance.

Téléphone • Cartes par domaine avec cause de blocage.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Module demandé | Pour une demande | Catalogue des modules activables | Module inconnu refusé |
| Motif de la demande | Oui pour une extension | 10 à 1 000 caractères | Motif requis |
| Date souhaitée | Non | JJ/MM/AAAA future | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander une extension | Transmet la demande motivée au Super Admin | Aucune activation automatique |
| Voir le détail | Dépendances et impacts sur les rôles | Lecture seule |
| Suivre la demande | État de la demande et réponse | Historique conservé |

## Règle de décision

Un module actif ouvre la possibilité d’usage, jamais un droit individuel automatique. Un module désactivé bloque les nouvelles opérations sans supprimer les données historiques. La couverture se lit école par école, jamais déduite du groupe.

Habilitation • Lecture et demande par l’Owner ; activation par le Super Admin dans le contrat.

Destinataires • Super Admin à la demande ; Owner et responsables touchés à l’application.

## Permissions, cumul et délégations

L’Owner seul ou le directeur par délégation peut demander ; l’activation ne suit jamais une délégation école.

## Validation directe et par email

La demande est directe et tracée ; la décision commerciale suit les canaux de la plateforme, hors périmètre de cette fiche.

## Variantes selon la taille

Petite école : modules essentiels seuls, zéro module superflu imposé. Grande école : dépendances vérifiées avant chaque rentrée.

## Exemple de travail

DEMO1 demande le module Admissions déjà couvert : le Super Admin l’active, l’Owner et le responsable admissions sont informés, les fonctions apparaissent dans « Mes rôles ».

## Erreurs, notifications, historique et mobile

Prestation non couverte : renvoi commercial proposé, rien n’est appliqué partiellement. Historique des demandes conservé. Mobile : cartes avec motifs de blocage.

## Contrôles de recette

1. Module retiré : usage bloqué, données historiques lisibles selon les règles de conservation.
2. Demande hors couverture : aucune activation silencieuse.
3. École témoin inchangée après une demande sur DEMO1.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-20 · Paramètres

---

# Organisation scolaire

<!--ID:OW-04-->
<!--NAV:Pages du propriétaire-->

`/school/academics` (années, classes, salles)

Comment préparer l’année — cycles, niveaux, classes, salles, calendrier — sans conflit avant ouverture ?

## Définition et objectif

Préparation de la structure scolaire : année en cours ou en préparation, cycles et niveaux, classes et capacités, salles, calendrier. Les conflits (capacité dépassée, salle double) sont signalés avant l’ouverture de l’année.

## Parcours et présentation

Assistant de rentrée par étapes : année, cycles/niveaux, classes, salles, calendrier ; contrôles de conflits en continu.

Recherche et ordre • Étapes par dépendance / anomalies en tête.

Informations à afficher • Année, cycles, classes, effectifs prévus, capacités, salles, conflits.

Téléphone • Étapes empilées, anomalies toujours visibles.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année scolaire | Oui | Libellé et dates de début/fin | Dates incohérentes refusées |
| Cycle / niveau | Oui | Référentiel de l’école | Doublon de niveau refusé |
| Classe | Oui | Nom, niveau, capacité > 0 | Capacité nulle refusée |
| Salle | Non | Sites de l’école | Salle d’un autre site signalée |
| Calendrier | Oui pour ouvrir | Périodes et vacances déclarées | Chevauchement de périodes refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer l’année suivante | Copie la structure en brouillon daté | L’année en cours n’est jamais réécrite |
| Vérifier les conflits | Liste capacités, salles et chevauchements | Bloquant ou avertissement nommé |
| Ouvrir l’année | Rend la structure opposable | Conflits bloquants levés exigés |

## Règle de décision

Une année ouverte ne se modifie qu’en nouvelle version datée ; les affectations d’élèves déjà réalisées ne sont pas déplacées silencieusement.

Habilitation • Préparer et ouvrir par l’Owner ou le directeur pédagogique selon les mandats ; l’ouverture annuelle est un visa structurant.

Destinataires • Équipe pédagogique à l’ouverture ; familles sur les changements qui les concernent.

## Permissions, cumul et délégations

L’Owner peut tout préparer seul ; la préparation déléguée au R11 reste sans ouverture automatique.

## Validation directe et par email

Ouverture d’année : confirmation directe avec récapitulatif des conflits levés ; visa email seulement si la politique de l’école l’impose.

## Variantes selon la taille

Petite école : une année, peu de classes, préparation par l’Owner. Grande école : cycles et sites multiples, conflits vérifiés par site.

## Exemple de travail

Rentrée 2027-2028 préparée à partir de 2026-2027 : la 6e A affiche 32 élèves prévus pour une capacité de 30 — conflit bloquant nommé avant ouverture.

## Erreurs, notifications, historique et mobile

Capacité dépassée et salle en double nommées ligne par ligne. Historique des ouvertures conservé. Mobile : anomalies en tête sur chaque étape.

## Contrôles de recette

1. Ouvrir avec un conflit bloquant : refus avec la ligne fautive.
2. Copie d’année : l’année source inchangée.
3. Modification après ouverture : nouvelle version datée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-05 · Organigramme et nominations
- OW-14 · Pilotage pédagogique

---

# Organigramme et nominations

<!--ID:OW-05-->
<!--NAV:Pages du propriétaire-->

`/school/governance` (organigramme)

Qui occupe quel poste, depuis quand, sous l’autorité de qui — et qui peut prendre le relais ?

## Définition et objectif

Registre des services et postes, vacants compris, avec titulaires, dates et historiques. La nomination lie une personne identifiée à un poste ; elle est distincte du compte, de l’affectation, du rôle et de la délégation.

## Parcours et présentation

Arborescence services/postes, registre des titulaires actuels et passés, panneau de nomination avec vérification des droits.

Recherche et ordre • Service, poste / postes vacants en tête.

Informations à afficher • Poste, service, titulaire, rôle lié, début, fin, état.

Téléphone • Cartes par service.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Service | Oui | Services actifs de l’école | Service inconnu refusé |
| Poste | Oui | Filtré par service, places affichées | Poste à titulaire unique déjà occupé sur les dates : conflit proposé en remplacement daté |
| Titulaire | Oui pour nommer | Personne identifiée, jamais du texte libre | Compte introuvable : proposer création ou rattachement |
| Début / fin | Début oui | JJ/MM/AAAA, fin postérieure ou indéterminée | Fin avant début refusée |
| Supérieur | Non | Dans l’organigramme | Cycle de rattachement refusé |
| Rôle lié | À confirmer séparément | Proposition du poste | Aucune activation automatique d’un compte suspendu |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer un poste vacant | Enregistre la vacance sans compte | Toujours possible, même seul |
| Nommer | Vérifie les droits ajoutés puis soumet au visa prévu | Conflit de titulaire unique affiché |
| Remplacer | Fixe le dernier jour du sortant et le début du suivant | Chaîne datée sans recouvrement indu |
| Terminer | Retire les seuls droits de cette nomination | Tâches réaffectées, trace conservée |

## Règle de décision

Vacant → Proposition → En attente de visa → Planifiée ou active → Terminée ; refus → brouillon à corriger. Une nomination approuvée ne rend pas utilisable un compte suspendu.

Habilitation • Nommer et terminer : Owner ; préparer : administrateur scolaire selon mandat.

Destinataires • Titulaire (fonction, école, dates), secrétariat, journal des droits recalculés.

## Permissions, cumul et délégations

L’Owner se nomme lui-même (« Moi-même ») pour travailler seul ; il nomme ensuite les collaborateurs. Le cumul est visible avec les autres affectations de la personne.

## Validation directe et par email

Nomination sensible : visa selon la configuration (directe ou email). Préparation d’un poste vacant : aucune validation.

## Variantes selon la taille

Petite école : postes vacants et nominations de l’Owner sur lui-même. Grande école : titulaires, suppléants et historiques par service.

## Exemple de travail

Ahmed est nommé directeur de DEMO1 le 01/09/2026 sans date de fin, en conservant son affectation d’enseignant : « Mes rôles » montre les deux contextes.

## Erreurs, notifications, historique et mobile

Second titulaire sur un poste unique aux mêmes dates : conflit affiché, nomination actuelle conservée jusqu’à confirmation. Notifications aux titulaires sortant et entrant. Mobile : cartes par service.

## Contrôles de recette

1. Nommer une personne sans compte : création ou rattachement proposé, poste et dates conservés.
2. Remplacement daté sans trou ni doublon de titulaire unique.
3. Terminer une nomination : seuls ses droits disparaissent.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-08 · Comptes utilisateurs
- OW-10 · Délégations

---

# Recrutement

<!--ID:OW-06-->
<!--NAV:Pages du propriétaire-->

`/school/hr/recruitment`

Quels besoins sont ouverts, où en sont les candidatures et qui passe en entretien ?

## Définition et objectif

Suivi des recrutements de l’école : besoins déclarés, candidatures, entretiens, offres. La candidature acceptée devient un dossier salarié sans double saisie ; le recrutement ne crée aucun accès tant que l’embauche et la nomination ne sont pas décidées.

## Parcours et présentation

Besoins ouverts, pipeline par étape, entretiens datés, offres émises.

Recherche et ordre • Étape, échéance / besoins urgents en tête.

Informations à afficher • Besoin, poste, candidatures, entretiens, offre, étape.

Téléphone • Cartes par besoin.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Besoin | Oui | Poste ou fonction, service | Besoin sans poste refusé ou poste vacant créé |
| Candidat | Oui | Personne identifiée, jamais un simple nom libre pour un accès | Compte créé seulement à l’embauche décidée |
| Étape | Calculé | Déclaré → présélection → entretien → offre → accepté/refusé | Transition interdite refusée |
| Entretien | Si programmer | Date et participants | Date passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Déclarer un besoin | Ouvre le recrutement rattaché au poste | Poste vacant proposé |
| Programmer un entretien | Invite les participants nommés | Aucun accès créé par l’invitation |
| Émettre une offre | Fige les conditions proposées | Visa selon la règle de l’école |
| Convertir en dossier salarié | Crée le dossier sans ressaisie | Décision d’embauche exigée |

## Règle de décision

Recruter, enregistrer le collaborateur, créer son compte, l’affecter, le nommer : cinq décisions distinctes, jamais fusionnées en un clic.

Habilitation • Déclarer et suivre : RH (R16) ou Owner exerçant la fonction ; embaucher : visa configuré.

Destinataires • Candidats sur leurs étapes ; service demandeur sur les décisions.

## Permissions, cumul et délégations

L’Owner seul peut mener un recrutement de bout en bout dans la petite école ; la conversion en accès passe par les pages Comptes et nominations.

## Validation directe et par email

Offre et embauche : visa selon la configuration. Suivi courant : directe dans la page.

## Variantes selon la taille

Petite école : Owner-RH unique. Grande école : RH dédiée, entretiens par service.

## Exemple de travail

Besoin « enseignant de mathématiques » : 9 candidatures, 3 entretiens programmés, 1 offre émise le 12/01/2027 ; l’acceptation crée le dossier salarié, pas encore l’accès.

## Erreurs, notifications, historique et mobile

Candidat sans dossier complet : étape bloquée nommée. Notifications aux candidats et au service. Historique des étapes conservé. Mobile : cartes par besoin.

## Contrôles de recette

1. Accepter une candidature : dossier créé, aucun compte activé automatiquement.
2. Entretien sans participant : refus.
3. Besoin urgent en tête de liste après rechargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-07 · Personnel
- OW-08 · Comptes utilisateurs

---

# Personnel

<!--ID:OW-07-->
<!--NAV:Pages du propriétaire-->

`/school/hr/employees`

Qui est employé, sous quel contrat, jusqu’à quand — et que faut-il réaffecter avant un départ ?

## Définition et objectif

Dossiers du personnel : identité et pièces RH, contrats et avenants, qualifications, affectations, absences liées, départs préparés. Les éléments de paie suivent leur habilitation distincte.

## Parcours et présentation

Registre du personnel par service, échéances de contrats et de pièces, préparation des départs avec liste de réaffectation.

Recherche et ordre • Échéance croissante, service.

Informations à afficher • Personne, fonction, contrat, début/fin, pièces, état.

Téléphone • Cartes par personne (données non sensibles en liste).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Dossier existant ou converti du recrutement | Doublon proposé en rapprochement, jamais fusionné en silence |
| Contrat | Oui pour un salarié actif | Type, dates, avenants versionnés | Dates incohérentes refusées |
| Pièces RH | Selon le contrat | Documents datés | Pièce expirée signalée à l’échéance |
| Fin de contrat / départ | Si départ | Date, motif, réaffectations | Départ sans réaffectation des responsabilités bloqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau dossier | Crée le dossier salarié | Aucun accès automatique |
| Ajouter un avenant | Nouvelle version datée | L’ancienne version reste consultable |
| Préparer un départ | Liste responsabilités, tâches et accès à fermer | Validation de la chaîne de départ exigée |
| Fermer les accès | Termine les affectations visées | Comptes personnels conservés hors école |

## Règle de décision

Le départ suit la chaîne complète : fin de contrat → réaffectation des responsabilités → fermeture des accès de l’école → conservation de l’historique. Un avenant ne réécrit jamais le contrat passé.

Habilitation • Dossiers RH par R16 ou Owner exerçant la fonction ; paie : habilitation distincte.

Destinataires • Personne concernée sur son dossier ; direction sur les échéances.

## Permissions, cumul et délégations

La fonction RH peut être exercée par l’Owner seul dans la petite école ; les pièces sensibles restent bornées par habilitation.

## Validation directe et par email

Embauche et départ : visa selon la configuration ; suivi courant : directe.

## Variantes selon la taille

Petite école : dossiers tenus par l’Owner. Grande école : RH dédiée avec échéanciers par service.

## Exemple de travail

Départ d’une enseignante le 31/08/2027 : ses classes, sa délégation et son accès école sont listés, réaffectés, puis fermés à la date ; son historique de décisions subsiste au journal.

## Erreurs, notifications, historique et mobile

Pièce expirée et contrat arrivant à échéance en alertes datées. Notifications à la personne et à la direction. Mobile : cartes sans données sensibles en clair sur la liste.

## Contrôles de recette

1. Départ sans réaffectation : blocage nommé.
2. Avenant : ancienne version retrouvée à l’identique.
3. Fermeture d’accès : poste et compte personnels inchangés hors école.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-08 · Comptes utilisateurs
- OW-06 · Recrutement

---

# Comptes utilisateurs

<!--ID:OW-08-->
<!--NAV:Pages du propriétaire-->

`/school/members`

Comment retrouver ou créer le compte d’une personne, l’activer et le suspendre sans jamais créer de doublon d’identité ?

## Définition et objectif

Comptes et adhésions de l’école : une personne, un compte ; plusieurs affectations possibles. L’écran distingue le compte personnel (connexion), l’affectation à l’école (où elle travaille) et le rôle exercé.

## Parcours et présentation

Recherche de personnes, fiches compte avec affectations listées, activation directe ou par email, suspension et rétablissement bornés à l’école.

Recherche et ordre • Nom, référence interne / comptes sans affectation en tête.

Informations à afficher • Personne, contact vérifié, affectations, états, dernières décisions d’accès.

Téléphone • Cartes par personne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Recherche par nom ou référence ; sélection obligatoire | Texte libre seul refusé |
| Email de contact | Si activation email | Format email vérifié | « L\'email de contact est invalide » |
| Mode d’activation | Oui | Directe après vérification, ou email personnel à usage unique | Canal désactivé par la règle : refus avec la règle applicable |
| Motif de suspension | Oui si suspension | 10 à 1 000 caractères | Motif requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer ou rattacher un compte | Crée ou retrouve l’identité unique | Correspondance proposée, jamais de fusion automatique |
| Activer directement | Attribue l’affectation après vérification d’identité | Aucun email d’invitation émis |
| Inviter par email | Lien personnel limité et à usage unique | Renvoi = nouveau lien, ancien caduc |
| Suspendre / rétablir | Coupe ou rétablit les contextes de l’école | Confirmation avec résumé d’impact |
| Révoquer une invitation | Ferme le lien non utilisé | Aucun compte supprimé |

## Règle de décision

Une invitation en attente n’attribue aucun rôle. L’activation ne crée les droits qu’après l’affectation et les autorisations correspondantes. La suspension école ne touche ni le compte personnel ni les autres affectations valides.

Habilitation • Gestion des comptes de l’école par l’Owner ou l’administrateur scolaire selon mandat ; jamais de secret exporté.

Destinataires • La personne sur son activation ; l’Owner sur les suspensions.

## Permissions, cumul et délégations

L’Owner seul peut créer ses premiers comptes puis déléguer la gestion courante à R13. Les liens parent/élève vérifiés relèvent des admissions, jamais de cet écran seul.

## Validation directe et par email

Remise d’accès : directe ou email selon la politique configurée ; les deux canaux ne se cumulent jamais en deux activations.

## Variantes selon la taille

Petite école : comptes créés par l’Owner au fil des nominations. Grande école : gestion déléguée avec revue des comptes sans affectation.

## Exemple de travail

Ahmed possède déjà un compte enseignant ; il reçoit l’affectation Owner d’une seconde école sur le même compte : les deux contextes coexistent dans « Mes rôles », cloisonnés.

## Erreurs, notifications, historique et mobile

Email échoué : état « Envoi échoué », jamais de bascule automatique en directe. Lien consommé : refus d’une seconde activation. Historique des remises sans secret. Mobile : cartes par personne.

## Contrôles de recette

1. Activer directement : aucun email d’invitation ne part.
2. Renvoyer un lien : l’ancien ne fonctionne plus.
3. Suspendre l’école : les autres contextes restent utilisables.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-05 · Organigramme et nominations
- OW-09 · Rôles et autorisations

---

# Rôles et autorisations

<!--ID:OW-09-->
<!--NAV:Pages du propriétaire-->

`/school/permissions` · ROUTE CIBLE PROPOSÉE (détail par personne)

Quels droits effectifs chaque personne détient-elle, de quelle source, et que changerait une modification ?

## Définition et objectif

Lecture et modification des autorisations par personne et par fonction : chaque action (consulter, créer, modifier, valider, supprimer, exporter, publier, encaisser…) possède sa case, son périmètre et sa source. La comparaison avant/après est obligatoire avant application.

## Parcours et présentation

Sélection d’une personne et d’une affectation, matrice des droits par domaine avec provenance, exceptions séparées, simulation d’impact.

Recherche et ordre • Personne, fonction / droits sans source valable en tête.

Informations à afficher • Module, action, périmètre, source, restriction, dates, décision.

Téléphone • Matrice en cartes par domaine.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne / fonction | Oui | Affectation sélectionnée | Sans affectation : droits vides expliqués |
| Actions | Au moins une case lue | Par action, jamais en bloc | Export déduit de la lecture : refus de conception signalé |
| Périmètre | Selon l’action | École, site, classe, service, dossier | Périmètre hors mandat refusé |
| Plafond | Si financier | Montant, devise, opérateur strict/inclusif | Sans devise : refus |
| Justification | Oui pour une exception | 10 à 1 000 caractères | Exception non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Afficher les droits effectifs | Explique chaque case par sa source | Lecture seule |
| Comparer | Gains et pertes avant validation | Aucune écriture |
| Soumettre | Envoie les changements au décideur prévu | Modification concurrente = relecture exigée |
| Appliquer | Recalcule les accès après accord | Visa selon la règle ; notification à la personne |
| Retirer une exception | Revient aux autres sources valides | Le rôle lui-même est conservé |

## Règle de décision

Un blocage explicite dans le même périmètre prime sur une autorisation générale. Un module désactivé reste bloqué même si la case est cochée. Consulter ne donne jamais modifier, exporter ou supprimer par implication.

Habilitation • Définir les autorisations : Owner ; exercer : la personne selon ses sources effectives.

Destinataires • La personne reçoit le résumé de ses changements, sans données d’autres collaborateurs.

## Permissions, cumul et délégations

Les droits de plusieurs rôles cumulés se composent par source affichée ; la séparation des validations prime sur le cumul. Déléguer ne remplace pas une autorisation durable : la délégation est bornée et datée.

## Validation directe et par email

Attribution ou élargissement sensible : visa selon la configuration. Restriction urgente : effet immédiat après confirmation, notification ensuite.

## Variantes selon la taille

Petite école : l’Owner définit ses propres fonctions exercées sans se créer de comptes. Grande école : exceptions rares et revues datées.

## Exemple de travail

Matrice d’Ahmed sur DEMO1 (ordre Consulter, Créer, Modifier, Valider, Supprimer, Exporter) : Admissions Oui/Oui/Oui/Oui/Non/Oui ; Élèves Oui/Oui/Oui/Non/Non/Oui ; Finance Oui/Non/Non/Oui/Non/Non — exemple local sans effet sur les autres écoles.

## Erreurs, notifications, historique et mobile

Droit indisponible : motif affiché (module coupé, hors mandat, séparation). Historique avant/après conservé. Mobile : matrice en cartes par domaine.

## Contrôles de recette

1. Retirer un droit sur un rôle alors qu’un autre mandat le donne : source restante expliquée à l’écran.
2. Comparer puis annuler : aucun droit modifié.
3. Module coupé : usage refusé malgré la case cochée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-10 · Délégations
- OW-08 · Comptes utilisateurs

---

# Délégations

<!--ID:OW-10-->
<!--NAV:Pages du propriétaire-->

`/school/governance/delegations` · ROUTE CIBLE PROPOSÉE (registre délégué)

Quelle décision bornée confier, à qui, jusqu’à quand, avec quel plafond — et comment la reprendre ?

## Définition et objectif

Registre des délégations de l’école : délégant, bénéficiaire actif distinct, domaine et actions transmissibles, périmètre, dates, plafond éventuel, sous-délégation, suppléant, motif et décisions. La délégation ajoute un droit délimité ; le délégant conserve les siens et la nomination du bénéficiaire reste indépendante.

## Parcours et présentation

Registre avec statuts (brouillon, soumise, approuvée, planifiée, active, suspendue, expirée, révoquée), création guidée avec simulation sur un cas concret.

Recherche et ordre • Échéance croissante / délégations actives en tête.

Informations à afficher • Collaborateur, délégant, domaine, actions, plafond, dates, statut, dernière décision.

Téléphone • Cartes par délégation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Délégant | Lecture seule | Personne connectée et fonction exercée | Non modifiable |
| Bénéficiaire | Oui | Collaborateur actif de l’école, distinct du délégant | Sans collaborateur : « Aucun collaborateur actif », proposer affectation ou exercice par soi-même |
| Domaine et actions | Oui | Transmissibles seulement | Action non transmissible listée et refusée |
| Début / fin | Oui | Fuseau de l’école, fin exclusive explicite | Fin avant début refusée |
| Plafond | Si financier | Montant par opération, devise, opérateur strict ou inclusif | Sans opérateur explicite : refus |
| Sous-délégation | Non | Désactivée par défaut, jamais plus large | Extension refusée |
| Motif | Oui | Raison et référence éventuelle | Motif requis |
| Suppléant | Non | Personne habilitée compatible | Identique au bénéficiaire refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Vérifier | Simule le droit sur un cas concret chiffré | Aucune écriture |
| Soumettre | Crée une seule demande dans Validations | Visa selon la règle ; lien personnel si canal email |
| Approuver / refuser | Décide avec motif de refus obligatoire | Notification des deux côtés |
| Suspendre / reprendre | Recalcule immédiatement les accès | Dates revérifiées |
| Révoquer | Retire le mandat et ses sous-délégations | La nomination du bénéficiaire est conservée |

## Règle de décision

Brouillon → Soumise → Validation → Approuvée → Planifiée ou active → Expirée ou révoquée. Une suspension bloque les droits sans effacer le mandat. Un élargissement crée une nouvelle version à valider.

Habilitation • Déléguer et révoquer : détenteur du droit délégable ; exercer : le bénéficiaire dans la borne seulement.

Destinataires • Bénéficiaire, délégant et responsables des dossiers transférés, sur les seuls changements utiles.

## Permissions, cumul et délégations

Exemple borné du § « Nommer, autoriser, déléguer » : 9 999 MAD passe sous un plafond strict < 10 000 MAD ; 10 000 MAD remonte ; la révocation en session ouverte fait échouer la validation en cours.

## Validation directe et par email

Selon la configuration de l’école pour cette opération ; une seule décision valable ; modification significative = nouvelle version.

## Variantes selon la taille

Petite école : « Exercer moi-même » ou poste vacant ; aucune délégation fictive. Grande école : suppléances et revues par service.

## Exemple de travail

Délégation admissions à la directrice du 01/09 au 31/12/2026 : préparation et décision des admissions courantes ; la décision d’exception tarifaire reste à l’Owner.

## Erreurs, notifications, historique et mobile

Bénéficiaire désactivé en cours de mandat : droits suspendus au recalcul. Historique des versions et décisions conservé. Mobile : cartes, révocation en panneau de confirmation.

## Contrôles de recette

1. Simuler 9 999 / 10 000 / 10 001 MAD sous plafond strict : passe, remonte, refuse hors délégation.
2. Révoquer pendant la consultation du bénéficiaire : sa validation échoue, sa nomination subsiste.
3. Sans collaborateur actif : message dédié et chemin « Exercer moi-même ».
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-09 · Rôles et autorisations
- OW-11 · Validations

---

# Validations

<!--ID:OW-11-->
<!--NAV:Pages du propriétaire-->

`/school/approvals` · ROUTE CIBLE PROPOSÉE (file des demandes de l’école)

Quelles demandes attendent une décision, qui doit signer, et par quel canal ?

## Définition et objectif

File unique des demandes soumises à visa dans l’école : à examiner, à compléter, refusées, approuvées, à exécuter, exécutées. La page configure aussi, par opération, les deux canaux, les seuils, le décideur et le suppléant.

## Parcours et présentation

Onglets par état, détail de demande avec version et pièces, panneau de configuration des règles par opération.

Recherche et ordre • Échéance de décision croissante / en attente en tête.

Informations à afficher • Demande, demandeur, objet, version, montant le cas échéant, décideur, canal, délais.

Téléphone • Cartes par demande avec action principale visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Opération | Oui (configuration) | Liste des opérations soumises à visa | Opération inconnue refusée |
| Email activé / directe activée | Au moins un si visa obligatoire | Deux interrupteurs indépendants | Les deux désactivés : « Une validation obligatoire conserve au moins un canal » |
| Décideur et suppléant | Oui | Personnes habilitées distinctes du demandeur quand la séparation l’exige | Même personne des deux côtés d’une séparation : refus |
| Seuil | Configurable | Montant strict/inclusif et devise si financier | Seuil sans devise refusé |
| Motif de refus / complément | Oui pour ces décisions | Texte daté | Décision non motivée impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Examiner | Ouvre la version exacte soumise | Pièces et historique joints |
| Approuver | Fait passer la demande à « À exécuter » | Droits revérifiés au clic, y compris depuis un lien |
| Refuser | Renvoie au demandeur avec motif | Aucune exécution |
| Demander un complément | Liste les points attendus avec échéance | La version reste figée |
| Exécuter / reprendre | Applique la décision une seule fois | Échec = « À exécuter », reprise sans doublon |
| Configurer un canal | Prévisualise les demandes touchées puis enregistre | Bascule les deux canaux d’une opération obligatoire : refus |

## Règle de décision

Approuvé ne signifie pas exécuté : les trois états restent distincts. Une modification significative invalide la demande précédente et ses liens. Si aucun suppléant n’est disponible pour une séparation obligatoire, la demande reste en attente avec l’indication de qui peut désigner le suppléant.

Habilitation • Décider : le décideur configuré de l’opération ; configurer : l’Owner.

Destinataires • Demandeur à chaque décision ; décideur et suppléant à la soumission ; responsables touchés à l’exécution.

## Permissions, cumul et délégations

L’Owner décide ses demandes réservées ; il ne valide jamais sa propre demande sensible en cumulant les rôles. Une délégation de décision est bornée comme à la page Délégations.

## Validation directe et par email

Cœur de la page : directe dans l’écran ou lien personnel par email selon les interrupteurs de l’opération ; première décision valable seule ; lien ouvert ≠ accord.

## Variantes selon la taille

Petite école : file courte, décideur souvent l’Owner, suppléant désigné dès que quelqu’un est nommé. Grande école : seuils par service et files par domaine.

## Exemple de travail

Dépense de 9 999 MAD sous délégation < 10 000 MAD : validée par la délégataire. Dépense de 10 000 MAD : file de l’Owner, canal directe choisi, décision rendue sans email.

## Erreurs, notifications, historique et mobile

Lien expiré, déjà utilisé ou périmé par une nouvelle version : refus expliqué avec la version en vigueur. Notifications à chaque transition. Historique complet des versions. Mobile : cartes avec décision en panneau.

## Contrôles de recette

1. Désactiver les deux canaux d’une opération obligatoire : refus, configuration précédente conservée.
2. Approuver puis simuler un échec d’exécution : reprise sans doublon de la pièce créée.
3. Double validation sur deux appareils : une seule décision, l’autre rend le même résultat.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-10 · Délégations
- OW-12 · Tâches et échéances

---

# Tâches et échéances

<!--ID:OW-12-->
<!--NAV:Pages du propriétaire-->

`/school/tasks`

Quel travail est attribué, à qui, pour quand — et qu’est-ce qui bloque ?

## Définition et objectif

Tâches manuelles et automatiques de l’école avec responsable, échéance, pièces et réception du résultat. Une tâche attribue un travail ; elle ne modifie aucun droit. Si le responsable ne peut pas l’exécuter, il signale le blocage au demandeur.

## Parcours et présentation

Listes par état (à faire, en cours, bloquée, à réceptionner, terminée), échéances visibles, escalades datées.

Recherche et ordre • Échéance croissante / urgentes en tête.

Informations à afficher • Titre, responsable, échéance, état, pièces, demandeur.

Téléphone • Cartes par tâche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 200 caractères | Titre requis |
| Responsable | Oui | Personne identifiée ou soi-même | Texte libre refusé |
| Échéance | Oui | JJ/MM/AAAA, future pour une création | Passée refusée hors rattrapage motivé |
| Pièces | Non | Documents autorisés au responsable | Pièce hors périmètre refusée |
| Compte rendu | À la clôture | Texte et résultat | Clôture sans rendu refusée si exigée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une tâche | Attribue sans aucun droit nouveau | Responsable identifié exigé |
| Signaler un blocage | Renvoie au demandeur avec motif | La tâche reste ouverte et datée |
| Réaffecter | Change le responsable avec motif | Historique conservé |
| Réceptionner | Valide le compte rendu ou le renvoie | Seul le demandeur réceptionne |

## Règle de décision

Une tâche échue sans réception reste en tête des files avec son ancien responsable nommé ; l’escalade ne change ni l’échéance initiale ni l’historique.

Habilitation • Créer pour soi ou autrui selon le mandat ; réceptionner : le demandeur.

Destinataires • Responsable à l’attribution, demandeur aux blocages et clôtures.

## Permissions, cumul et délégations

L’Owner se désigne lui-même en école solitaire. Déléguer une tâche ne délègue aucun droit métier.

## Validation directe et par email

NON APPLICABLE — travail attribué, pas un visa. Les décisions liées restent dans leurs écrans.

## Variantes selon la taille

Petite école : tâches de l’Owner seul. Grande école : files par service avec escalades.

## Exemple de travail

« Préparer la visite de rentrée » attribuée à la secrétaire pour le 28/08/2027 avec pièces jointes ; blocage signalé le 25/08, réaffecté à l’administrateur scolaire, réceptionné par l’Owner.

## Erreurs, notifications, historique et mobile

Échéance dépassée visible, jamais masquée. Notifications à l’attribution, au blocage et à la clôture. Historique complet. Mobile : cartes par tâche.

## Contrôles de recette

1. Attribution à une personne sans compte : refus avec proposition de rattachement.
2. Blocage puis réaffectation : historique enchaîné sans perte.
3. Tâche terminée sans compte rendu exigé : refus de clôture.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-05 · Organigramme et nominations

---

# Pilotage financier

<!--ID:OW-13-->
<!--NAV:Pages du propriétaire-->

`/school/finance`

Quels sont les soldes, les impayés et les écarts de mon école — et qui doit agir ?

## Définition et objectif

Synthèse financière de l’Owner : créances, encaissements, dépenses, trésorerie et écarts, avec ouverture vers le détail autorisé de la fonction finance. La synthèse ne remplace ni la caisse ni la comptabilité de l’école.

## Parcours et présentation

Cartes par devise (facturé, encaissé, impayé, dépenses du mois), écarts signalés, échéances de relance et de budgets.

Recherche et ordre • Écart décroissant, période.

Informations à afficher • Devise, facturé, encaissé, impayé, dépenses, budgets, écarts.

Téléphone • Cartes par devise.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total | Multi-devises refusé sans règle |
| Seuil d’écart | Configurable | Montant ou pourcentage | Sans seuil : écarts tous signalés |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le détail | Vue de la fonction finance même période | Habilitation financière exigée |
| Demander une justification | Transmet l’écart au responsable finance | Réponse datée versée |
| Exporter | État daté filtré | Droit d’export financier distinct |

## Règle de décision

Les montants de synthèse sont ceux des pièces confirmées de l’école, par devise ; une période non arrêtée est marquée provisoire.

Habilitation • Lire la synthèse : Owner ; exporter et détail nominatif famille : habilitation finance.

Destinataires • Responsable finance sur les écarts ; Owner sur les seuils dépassés.

## Permissions, cumul et délégations

L’Owner exerçant la finance cumule la lecture et l’exécution dans des contextes tracés séparément ; la séparation des validations reste applicable.

## Validation directe et par email

NON APPLICABLE — pilotage en lecture ; les validations financières vivent dans la fonction finance.

## Variantes selon la taille

Petite école : l’Owner tient la synthèse depuis ses écritures. Grande école : synthèse relue, détail délégué au R12.

## Exemple de travail

Septembre 2026 : facturé 210 000 MAD, encaissé 160 000 MAD, impayé 50 000 MAD ; écart de trésorerie signalé avec les 12 familles concernées en volume, détail ouvert en contexte finance.

## Erreurs, notifications, historique et mobile

Source indisponible : dernier arrêté horodaté. Alertes selon seuils. Exports journalisés. Mobile : cartes par devise.

## Contrôles de recette

1. Total multi-devises refusé sans règle.
2. Détail sans habilitation finance : refus sans montant nominatif.
3. Écart égal au seuil : signalé selon l’opérateur configuré (strict ou inclusif affiché).
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-01 · Tableau de bord
- OW-18 · Rapports et statistiques

---

# Pilotage pédagogique

<!--ID:OW-14-->
<!--NAV:Pages du propriétaire-->

`/school/academics` (indicateurs)

Quels cycles, classes ou matières demandent un plan d’action — et avec quel indicateur de suivi ?

## Définition et objectif

Synthèse pédagogique de l’Owner : assiduité, résultats publiés, alertes par cycle. Elle sert à demander à la direction pédagogique un plan daté ; elle ne modifie aucune note.

## Parcours et présentation

Indicateurs par cycle et période avec bases publiées, baisses signalées, plans en cours avec échéances.

Recherche et ordre • Baisse décroissante, cycle.

Informations à afficher • Cycle, classe, matière, moyenne publiée, base, assiduité, plans.

Téléphone • Cartes par cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications incluses | Non publié exclu |
| Seuil de base | Configurable | Minimum de publications | Sous le seuil : « Base insuffisante » |
| Plan demandé | Pour un plan | Indicateur visé, échéance, responsable R11 | Sans échéance : refus |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Demander un plan d’action | Transmet la commande datée au R11 | Aucune note modifiée |
| Ouvrir le détail | Indicateurs de la fonction pédagogie | Publications seulement |
| Exporter | Synthèse datée filtrée | Droit d’export pédagogique |

## Règle de décision

Les moyennes sont calculées sur les publications avec bases affichées. Un plan se suit aux périodes suivantes sur le même indicateur.

Habilitation • Lire la synthèse : Owner ; détail et exports : habilitations des domaines.

Destinataires • Directeur pédagogique sur les plans ; équipe de direction sur les synthèses.

## Permissions, cumul et délégations

L’Owner peut exercer la fonction pédagogique dans la petite école ; en grande école il demande et suit, le R11 instruit.

## Validation directe et par email

NON APPLICABLE — pilotage ; les publications restent décidées dans la fonction pédagogie.

## Variantes selon la taille

Petite école : l’Owner suit directement ses cycles. Grande école : plans par cycle avec R11.

## Exemple de travail

Mathématiques collège T1 en baisse de 0,6 point sur base suffisante : plan demandé au R11 avec relecture T2 ; T2 stable puis en hausse, base affichée.

## Erreurs, notifications, historique et mobile

Base insuffisante masquée avec motif. Plans suivis datés. Mobile : cartes par cycle.

## Contrôles de recette

1. Brouillon exclu des moyennes de synthèse.
2. Plan sans échéance refusé.
3. Suivi à période suivante sur le même indicateur.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-04 · Organisation scolaire
- OW-18 · Rapports et statistiques

---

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

# Communication

<!--ID:OW-16-->
<!--NAV:Pages du propriétaire-->

`/school/communication`

Quels messages partirent, à qui, avec quel résultat — sans jamais exposer une donnée individuelle à une liste collective ?

## Définition et objectif

Messagerie et annonces de l’école : destinataires nommés ou groupes autorisés, canaux configurés, suivi des envois et des échecs, respect des consentements.

## Parcours et présentation

Conversations et annonces, composition avec aperçu des destinataires par groupe, suivi d’envoi par canal.

Recherche et ordre • Date décroissante, état d’envoi.

Informations à afficher • Objet, destinataires comptés, canal, date, résultat, consentements.

Téléphone • Cartes par envoi ; composition en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet / contenu | Oui | Longueurs contrôlées par canal | Trop court ou trop long refusé au champ |
| Destinataires | Oui | Groupes nommés, jamais d’adresses libres en masse | Groupe incluant un destinataire sans consentement au canal : signalé avant envoi |
| Canal | Oui | Portail, email, SMS selon configuration | Canal désactivé pour un groupe : envoi bloqué pour ce groupe |
| Pièces | Non | Documents partagés selon droits | Pièce hors droit du destinataire refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Composer | Prépare sans envoyer | Aperçu des destinataires obligatoire |
| Envoyer | Émet après récapitulatif lu | Échec par destinataire visible, relance ciblée |
| Programmer | Envoi à date choisie | Révocable avant l’heure |
| Modérer / archiver | Retire des fils courants | Historique conservé |

## Règle de décision

Aucune donnée individuelle (note, solde, santé) ne part vers une liste collective : ces contenus restent dans les conversations ou documents nominatifs autorisés.

Habilitation • Envoyer selon le domaine et le canal ; modérer : fonction communication ou Owner.

Destinataires • Groupes nommés affichés avant envoi ; auteur sur les échecs.

## Permissions, cumul et délégations

L’Owner publie seul en petite école ; il délègue la communication courante à R17 sans lui donner les dossiers nominatifs.

## Validation directe et par email

Envoi direct après récapitulatif ; visa seulement si la politique de l’école l’impose pour certains canaux ou priorités.

## Variantes selon la taille

Petite école : annonces de l’Owner. Grande école : campagnes par R17 avec suivi d’échecs.

## Exemple de travail

Annonce de rentrée aux familles des classes de 6e : 96 destinataires comptés, 2 échecs email relancés sans republier, aucun bulletin joint.

## Erreurs, notifications, historique et mobile

Échec par destinataire nommé. Consentement absent au canal : destinataire exclu avec motif visible avant envoi. Historique complet. Mobile : composition empilée.

## Contrôles de recette

1. Joindre un bulletin à une liste collective : refus avec l’alternative nominative.
2. Groupe sans consentement email : envoi bloqué pour les concernés, motif affiché.
3. Relance ciblée sans doublon pour les autres destinataires.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-15 · Documents
- OW-12 · Tâches et échéances

---

# Groupe scolaire

<!--ID:OW-17-->
<!--NAV:Pages du propriétaire-->

`/school/group` · ROUTE CIBLE PROPOSÉE

Suis-je rattaché, à quelle portée ai-je consenti, et que reçoit exactement le groupe ?

## Définition et objectif

Page de consentement de l’école : propositions de rattachement du groupe, portées par domaine, durée, personnes destinataires des consolidations, retrait et historique. Le rattachement ne transfère ni la propriété ni la gestion locale.

## Parcours et présentation

État courant du rattachement, demandes en attente avec portée détaillée, historique des consentements et retraits.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Groupe, domaines consentis/refusés, durée, destinataires, état.

Téléphone • Cartes par demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaines | Oui pour consentir | Acceptés et refusés nommés | Consentement global flou refusé : domaine par domaine |
| Durée | Oui | Dates incluses ou reconduction explicite | Sans échéance ni revue : refus |
| Motif de refus/retrait | Oui | 10 à 1 000 caractères | Motif requis |
| Destinataires | Lu | Fonctions de groupe couvertes | Fonction nouvelle : nouveau consentement requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Consulter la demande | Portée complète avant décision | Aucun effet |
| Consenter (total ou partiel) | Active la remontée des seuls domaines acceptés | Visa selon la configuration (directe ou email) |
| Refuser | Clôt avec motif | L’école reste indépendante |
| Retirer un domaine | Arrête sa remontée immédiatement | Confirmation ; historique conservé |
| Quitter le groupe | Termine le rattachement | Motif ; effet immédiat sur les consolidations futures |

## Règle de décision

Sans consentement explicite versionné, rien ne remonte. Un retrait arrête les remontées futures et les diffusions programmées ; les données déjà consolidées ne sont pas réécrites mais leur origine reste traçable.

Habilitation • Consenter et retirer : l’Owner dans son contexte école ; lire : direction informée selon les règles de l’école.

Destinataires • Propriétaire du groupe à chaque décision ; équipe de l’école sur les portées actives.

## Permissions, cumul et délégations

Si la même personne est Owner et propriétaire du groupe, demande et consentement sont deux décisions tracées dans leurs contextes respectifs. La préparation peut être déléguée ; le consentement ne se délègue pas sans délégation expresse bornée.

## Validation directe et par email

Consentement selon les interrupteurs configurés pour cette opération côté école ; première décision valable sur la version présentée.

## Variantes selon la taille

École indépendante : aucune demande, état « Non rattachée » simple. École rattachée multi-domaines : portées par domaine suivies séparément.

## Exemple de travail

Atlas consent les effectifs et refuse les finances : la page affiche « Effectifs : consentis jusqu’au 31/08/2027 — Finances : refusés le … (motif) ». Aucun montant d’Atlas n’apparaît côté groupe.

## Erreurs, notifications, historique et mobile

Demande expirée : nouvelle version requise. Historique complet des consentements. Mobile : cartes par demande.

## Contrôles de recette

1. Consentir partiellement : seul le domaine accepté remonte côté groupe.
2. Retirer un domaine : disparition immédiate des consolidations suivantes.
3. Demande sur ancienne portée après modification : refus, nouvelle version exigée.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-02 · Mon établissement
- OW-19 · Historique et sécurité

---

# Rapports et statistiques

<!--ID:OW-18-->
<!--NAV:Pages du propriétaire-->

`/school/reports` · ROUTE CIBLE PROPOSÉE

Quels états datés produire, avec quels filtres écrits en en-tête, sans jamais contourner une habilitation ?

## Définition et objectif

Production d’états de gestion de l’école : synthèses datées, exports autorisés avec filtres et périmètre en en-tête, diffusions programmées vers des destinataires figés.

## Parcours et présentation

Catalogue de rapports, constructeur filtré avec aperçu, historique des générations et diffusions.

Recherche et ordre • Date de génération décroissante.

Informations à afficher • Rapport, période, filtres, périmètre, auteur, date, destinataires.

Téléphone • Cartes par rapport.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Rapport | Oui | Catalogue de l’école | Rapport inconnu refusé |
| Filtres | Selon le rapport | Périodes et périmètres bornés | Source hors habilitation : rapport refusé en bloc |
| Destinataires programmés | Si diffusion | Personnes nommées figées | Modification de liste = nouvelle diffusion à valider |
| Format | Oui | PDF ou CSV selon le rapport | Format non défini refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu | Premières lignes du périmètre exact | Aucun fichier créé |
| Générer | Produit le fichier daté avec en-tête | Droits de chaque source vérifiés |
| Exporter | Télécharge le fichier généré | Journalisé avec périmètre et lignes |
| Programmer une diffusion | Envoie aux destinataires figés aux dates choisies | Liste modifiée = nouvelle programmation |

## Règle de décision

Un rapport croisant plusieurs sources hérite de l’habilitation de chacune : une source interdite refuse le rapport entier, jamais un résultat tronqué en silence.

Habilitation • Générer et exporter selon les droits des sources ; PDFs officiels selon leurs règles.

Destinataires • Destinataires nommés des diffusions ; auteur sur les échecs.

## Permissions, cumul et délégations

L’Owner génère les états de son école ; il délègue la préparation sans élargir les sources accessibles au délégué.

## Validation directe et par email

NON APPLICABLE — génération confirmée dans la page ; les diffusions programmées sont tracées.

## Variantes selon la taille

Petite école : états simples de l’Owner. Grande école : diffusions programmées aux directions de service.

## Exemple de travail

État mensuel de novembre généré avec en-tête « DEMO1 · novembre 2026 · filtres… · 48 lignes » ; la source santé est absente car hors habilitation du demandeur — le rapport est refusé en bloc, pas amputé.

## Erreurs, notifications, historique et mobile

Source indisponible : génération refusée avec la source nommée. Historique des générations conservé. Mobile : aperçu en cartes.

## Contrôles de recette

1. Rapport multi-sources avec une source interdite : refus global expliqué.
2. Diffusion programmée puis changement de destinataire : nouvelle validation exigée.
3. Fichier égal à l’aperçu relu, en-tête présent.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-13 · Pilotage financier
- OW-14 · Pilotage pédagogique

---

# Historique et sécurité

<!--ID:OW-19-->
<!--NAV:Pages du propriétaire-->

`/school/audit`

Qui a fait quoi dans mon école, avec quel rôle, quel résultat — et quelle anomalie signaler ?

## Définition et objectif

Journal de l’école en lecture seule : actions sensibles et courantes tracées (auteur réel, fonction exercée, délégation, objet, version, motif, résultat), signaux de sécurité et exports d’audit masqués.

## Parcours et présentation

Filtres période, personne, fonction, domaine, type ; chronologie récente ; détail d’une entrée avec avant/après autorisés.

Recherche et ordre • Date décroissante.

Informations à afficher • Auteur, rôle, mandat/délégation, heure, objet, résultat, canal.

Téléphone • Chronologie en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Incohérente refusée |
| Personne / fonction | Non | Acteurs de l’école | Hors périmètre absent |
| Domaine / type | Non | Familles d’événements | Valeur invalide refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la preuve | Détail en lecture seule | Secrets jamais affichés |
| Signaler une anomalie | Transmet à la plateforme ou au groupe selon le périmètre | Aucune correction ici |
| Exporter un extrait | CSV masqué du filtre | Droit distinct ; lignes confirmées |
| Filtrer | Reconstitue la chronologie | Aucune écriture |

## Règle de décision

Le journal prouve et ne se réécrit pas. Une correction se fait par une nouvelle décision tracée sur l’écran métier. L’identité de l’auteur subsiste après son départ.

Habilitation • Lire : Owner ; exporter : droit distinct tracé.

Destinataires • Plateforme ou groupe uniquement sur signalement explicite ; aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture de son école seulement. La trace distingue le contexte exercé en cas de cumul.

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

Petite école : journal court relu par l’Owner. Grande école : filtres par service et revues périodiques.

## Exemple de travail

Revue du 10/01/2027 : restriction d’une délégation à 09:14 retrouvée avec auteur, rôle, motif et résultat ; export masqué généré sans aucun secret.

## Erreurs, notifications, historique et mobile

Période vide distincte d’un refus. Tentatives d’écriture au journal refusées et signalées. L’export crée sa propre trace. Mobile : chronologie en cartes.

## Contrôles de recette

1. Modifier une entrée par URL : refus.
2. Action d’un collaborateur parti : preuve lisible avec rôle d’époque.
3. Export témoin sans secret ni lien.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-09 · Rôles et autorisations
- OW-20 · Paramètres

---

# Paramètres

<!--ID:OW-20-->
<!--NAV:Pages du propriétaire-->

`/school/settings`

Quelles règles de l’école appliquer — validations, notifications, remplacements — avec quel aperçu d’impact ?

## Définition et objectif

Configuration de l’école : politiques de validation par opération (canaux, seuils, décideurs), notifications et préférences, suppléances, confidentialité. Tout changement est prévisualisé (demandes et personnes touchées) avant enregistrement versionné.

## Parcours et présentation

Rubriques par domaine avec valeur en vigueur, valeur proposée et impact ; comparaison avant/après en pied de page.

Recherche et ordre • Rubrique / changements non enregistrés en tête.

Informations à afficher • Paramètre, périmètre, valeur en vigueur, auteur, date, impact.

Téléphone • Sections empilées, résumé d’impact avant confirmation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Canal email / directe par opération | Au moins un si visa obligatoire | Deux interrupteurs | Les deux désactivés : refus avec l’opération concernée |
| Seuil par opération | Configurable | Montant strict/inclusif + devise si financier | Sans devise refusé |
| Décideur / suppléant | Oui si visa | Personnes habilitées | Séparation impossible nommée |
| Préférences de notification | Non | Par type d’événement | Canal indisponible signalé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prévisualiser | Liste demandes et personnes touchées | Aucune écriture |
| Enregistrer | Applique la nouvelle version datée | Confirmation du résumé d’impact |
| Annuler | Conserve la configuration en vigueur | Brouillon perdu seulement après confirmation |
| Restaurer une version | Prépare une copie d’une ancienne configuration | Nouvelle validation si applicable |

## Règle de décision

Une configuration globale ne se propage pas silencieusement : l’aperçu nomme l’école et les opérations touchées. Une valeur par défaut de la plateforme s’applique aux nouvelles configurations, pas rétroactivement sans décision.

Habilitation • Configurer : l’Owner ; paramètres imposés par la plateforme : lecture et motif affichés.

Destinataires • Responsables touchés par un changement effectif de règle.

## Permissions, cumul et délégations

La configuration peut être préparée par l’administrateur scolaire ; l’enregistrement des règles structurantes reste à l’Owner ou à son délégué borné.

## Validation directe et par email

Les changements de règles suivent eux-mêmes la configuration en vigueur pour les opérations sensibles ; l’aperçu et la confirmation sont directs dans la page.

## Variantes selon la taille

Petite école : règles simples portées par l’Owner. Grande école : seuils et suppléances par service.

## Exemple de travail

Activer le canal direct pour les validations de dépenses < 10 000 MAD : l’aperçu liste 3 demandes en attente qui basculeront ; l’enregistrement conserve l’historique des décisions déjà rendues par email.

## Erreurs, notifications, historique et mobile

Impact mal compris : l’aperçu est obligatoire avant Enregistrer. Historique des versions de configuration consultable. Mobile : résumé d’impact avant confirmation.

## Contrôles de recette

1. Désactiver les deux canaux d’un visa obligatoire : refus, version précédente conservée.
2. Aperçu puis annulation : aucune règle modifiée.
3. Restauration : nouvelle version datée, anciennes décisions inchangées.
4. Rejouer les cinq essais communs.

## Continuer vers

- OW-11 · Validations
- OW-19 · Historique et sécurité

---

# Annexe — Les 60 écrans d’établissement et le point de vue Owner

<!--ID:OW-ANNEXE-->
<!--NAV:Pages du propriétaire-->

La fiche canonique de chaque écran BP-SCH est produite une seule fois en phase transverse (`02-ECRANS/ETABLISSEMENT/`) et partagée par tous les rôles de l’école. Le tableau ci-dessous donne, pour chaque écran, la spécificité du point de vue Owner (lecture transversale, exercice solitaire, validation réservée) afin d’éviter toute copie contradictoire. Les rôles R10 à R25 décrivent leurs différences dans leurs dossiers.

| Code | Écran | Point de vue Owner |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page OW-01 ci-dessus ; lecture transversale et décisions structurantes |
| BP-SCH-002 | Classes | Structure relue ; préparation déléguée au directeur pédagogique |
| BP-SCH-003 | Matières | Référentiels relus ; coefficients validés selon la règle |
| BP-SCH-004 | Programmes scolaires | Suivi par les indicateurs publiés |
| BP-SCH-005 | Évaluations | Lecture des publications ; aucune saisie au titre de propriétaire |
| BP-SCH-006 | Examens | Calendrier (OW-04) et résultats publiés suivis |
| BP-SCH-007 | Emplois du temps | Conflits relus avant ouverture d’année |
| BP-SCH-008 | Années scolaires | Page OW-04 ; ouverture structurante |
| BP-SCH-009 | Compétences | Indicateurs de synthèse seulement |
| BP-SCH-010 | Admissions | Exercée seul en petite école ; sinon demande de décision réservée |
| BP-SCH-011 | Réinscriptions | Campagnes relues ; volumes et exceptions |
| BP-SCH-012 | Présences et absences | Synthèses et escalades ; appel aux rôles de vie scolaire |
| BP-SCH-013 | Catalogue des services et articles | Tarifs des services relus avant publication |
| BP-SCH-014 | Communication et annonces | Page OW-16 ; publication de l’Owner |
| BP-SCH-015 | Messagerie interne | Conversations de l’Owner seulement |
| BP-SCH-016 | Centre de notifications | Alertes de l’école et de ses délégations |
| BP-SCH-017 | Tâches de communication | Suivi des campagnes de l’école |
| BP-SCH-018 | Discipline et vie scolaire | Escalades relues ; sanctions aux rôles compétents |
| BP-SCH-019 | Documents et attestations | Page OW-15 |
| BP-SCH-020 | Tarifs et frais scolaires | Grilles relues et validées selon les seuils |
| BP-SCH-021 | Factures scolaires | Exercée en fonction finance ; jamais en usurpation familiale |
| BP-SCH-022 | Paiements et encaissements | Encaissements de l’école ; séparation respectée |
| BP-SCH-023 | Caisses | Ouvertures/clôtures relues ; écarts suivis en OW-13 |
| BP-SCH-024 | Dépenses | Validations selon seuils et délégations |
| BP-SCH-025 | Budgets | Enveloppes relues ; écarts arbitrés |
| BP-SCH-026 | Comptabilité générale | États arrêtés relus ; exports comptables habilités |
| BP-SCH-027 | Gouvernance | Page OW-05 ; organigramme et nominations |
| BP-SCH-028 | Approbations | Page OW-11 |
| BP-SCH-029 | Audit établissement | Page OW-19 |
| BP-SCH-030 | Délégations | Page OW-10 |
| BP-SCH-031 | Fonctionnalités (Modules actifs) | Page OW-03 ; lecture et demandes |
| BP-SCH-032 | Membres | Page OW-08 |
| BP-SCH-033 | Organisation | Page OW-04 |
| BP-SCH-034 | Permissions et attribution des responsabilités | Page OW-09 |
| BP-SCH-035 | Privacy et confidentialité | Classifications relues ; habilitations sensibles |
| BP-SCH-036 | Rôles de l’établissement | Catalogue lu ; attributions via OW-09 |
| BP-SCH-037 | Sécurité | Page OW-19 et paramètres OW-20 |
| BP-SCH-038 | Workflows de validation | Page OW-11 ; configuration des canaux |
| BP-SCH-039 | Notes et bulletins | Publications relues ; saisie aux enseignants |
| BP-SCH-040 | Devoirs | Suivi par les rôles pédagogiques |
| BP-SCH-041 | Tableau de bord RH | Synthèse OW-07 |
| BP-SCH-042 | Carrière et évolutions | Dossiers RH ; habilitation requise |
| BP-SCH-043 | Dossiers du personnel | Page OW-07 |
| BP-SCH-044 | Congés et absences RH | Validations selon les règles RH |
| BP-SCH-045 | Paie du personnel | Habilitation paie distincte, même pour l’Owner |
| BP-SCH-046 | Qualifications et diplômes | Pièces RH relues par échéance |
| BP-SCH-047 | Recrutement | Page OW-06 |
| BP-SCH-048 | Logistique et équipements | Inventaire relu ; incidents suivis |
| BP-SCH-049 | Activités parascolaires | Inscriptions et tarifs relus |
| BP-SCH-050 | Cantine scolaire | Consommation et facturation relues |
| BP-SCH-051 | Installations et salles | Capacités et réservations relues |
| BP-SCH-052 | Infirmerie et santé scolaire | Habilitation santé distincte ; aucun accès nominatif par défaut |
| BP-SCH-053 | Bibliothèque et CDI | Prêts et retards en volumes relus |
| BP-SCH-054 | Transport scolaire | Lignes et affectations relues |
| BP-SCH-055 | Import/Export Massar | Imports validés ; exports selon habilitation |
| BP-SCH-056 | Identité visuelle (Branding) | Page OW-02 |
| BP-SCH-057 | Élèves | Registre relu ; dossiers nominatifs selon les fonctions exercées |
| BP-SCH-058 | Tâches de l’établissement | Page OW-12 |
| BP-SCH-059 | Espace de travail (Workspace) | Tâches et missions des collaborateurs suivies |
| BP-SCH-060 | Rentrée et passage d’année | Assistant OW-04 ; passage validé avec contrôles |

## Règle de l’annexe

Si une fiche canonique BP-SCH et le présent point de vue divergent sur un comportement, la fiche canonique fait foi pour l’écran et le présent dossier est corrigé en conséquence ; la divergence est consignée au registre des contradictions du pilotage.
