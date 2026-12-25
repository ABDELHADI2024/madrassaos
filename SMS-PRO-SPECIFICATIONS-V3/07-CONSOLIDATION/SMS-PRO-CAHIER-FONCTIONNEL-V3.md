# SMS PRO — Cahier fonctionnel V3 consolidé

Assemblage des contenus rédigés : guide et atelier, R01 (intact), R02–R27, modules et circuits. Le HTML consolidé porte la navigation globale ; les fichiers de rôle restent les références par rôle.


---

# Guide commun et atelier Owner

# Guide commun — Fonctionnement attendu de SMS PRO

<!--ID:GUIDE-COMMUN-->
<!--NAV:Repères-->

Version 3 pour examen · Complète le cahier fonctionnel V2 sans le remplacer

Une seule question guide chaque fiche. Quand une personne ouvre SMS PRO, que doit-elle pouvoir faire, pour qui, avec quelle autorisation et quel résultat vérifiable ? Ce guide pose les règles transversales que les 27 dossiers de rôle appliquent ; chaque dossier les répète à son périmètre sans les contredire.

## Un compte et plusieurs responsabilités

- La personne se connecte une fois. Avec un seul contexte, elle rejoint directement son tableau de bord ; sinon elle choisit son organisation et retrouve « Mes rôles » sans deuxième connexion.
- Avant un changement de contexte, le système propose d’enregistrer le brouillon, puis recharge listes, indicateurs, actions et notifications du nouveau périmètre. L’école, l’année, le rôle actif et toute délégation utilisée restent affichés en permanence.
- Une petite école fonctionne avec son seul Owner, qui exerce les fonctions professionnelles des modules activés sans comptes supplémentaires ; il nomme et délègue ensuite progressivement.
- Un groupe dispose de mandats distincts : le rattachement et son consentement déterminent les données partagées. Le propriétaire du groupe ne devient jamais automatiquement propriétaire d’une école.
- Les portails Parent et Élève exigent un lien personnel vérifié ; l’accès Enseignant exige une affectation active aux classes et matières. Aucun rôle ne permet d’usurper une identité parent ou élève.

## Qui peut faire quoi

Pour chaque action : session, affectation active, organisation, module activé, droit du rôle ou du mandat, objet concerné, conditions de validation. En cas de refus, le motif est expliqué sans divulguer de données protégées. Le même contrôle s’applique à la page, au lien direct, à la recherche et à l’export.

- Consulter ne donne ni modifier, ni exporter, ni supprimer. Publier, encaisser, annuler, déléguer et valider sont des autorisations distinctes.
- Poste, nomination, compte, affectation, rôle, permission, délégation, tâche et validation sont des concepts distincts (dossiers R02 et R09).
- Une délégation ne peut pas dépasser les droits transmissibles du délégant ; une tâche n’ouvre aucun droit.
- Expiration, suspension ou révocation recalculent les droits immédiatement, y compris dans les sessions ouvertes ; les autres affectations valides sont conservées.

## Validation par email et validation directe

Chaque opération soumise à accord possède deux interrupteurs indépendants (email, directe) dans le périmètre de l’autorité qui la configure.

- Directe seule : la personne habilitée décide dans SMS PRO sans attendre d’email.
- Email seul : lien personnel limité dans le temps et à usage unique ; après contrôle d’identité, lecture de la version puis décision. Ouvrir le lien ne vaut jamais accord.
- Les deux actifs : le décideur choisit son canal ; la première décision valable clôture la demande et rend l’autre canal caduc.
- Les deux désactivés : refus d’enregistrement pour une validation obligatoire.

La validation directe ne contourne ni les plafonds ni une séparation obligatoire. Si aucun second responsable n’est disponible, la demande reste en attente avec l’indication de qui peut désigner un suppléant. Activation d’un compte, validation métier, consentement, confirmation sensible et authentification sont cinq actes distincts.

## De la demande au résultat

1. Brouillon vérifié en pièces, puis soumission avec référence unique et responsable désigné.
2. Approbation, refus motivé ou demande de complément ; après modification importante, liens et accords antérieurs deviennent caducs.
3. Au moment d’exécuter, revérification du droit, des dates et de la version. Une demande approuvée dont le traitement échoue reste « À exécuter » ; la reprise ne produit aucun doublon.
4. Journal : auteur réel, rôle, mandat, organisation, école, date, canal, motif, changements, résultat. Destinataires informés, pages mises à jour.

## Règles communes aux pages

Recherche, filtres utiles, état vide avec la prochaine action autorisée, erreurs compréhensibles près des champs, confirmation pour les actions sensibles, saisie conservée après erreur, valeurs absentes distinguées des zéros, documents et exports dans le périmètre, historique des versions corrigées conservées. Les cinq essais transversaux (dossier R02) sont rejoués sur chaque écran.

## Comment trancher les cas sensibles

Montants, organisations et durées des exemples sont paramétrables. Les précisions des fiches atelier priment sur les libellés génériques. Moindre privilège : un profil cité sur une page ne reçoit pas toutes ses actions. Une attribution proposée doit être approuvée par le responsable du périmètre ; en cas de conflit, le droit litigieux est bloqué jusqu’à décision.

## Origine et portée

Référence : cahier des charges maître MadrassaOS (Blueprint GitHub, sections 3 à 5, 9, 11, 12, 14 à 20), cahier fonctionnel V2, dossier R01 V3, matrice des 27 rôles, et décisions du propriétaire dans la mission V3 (§06). Les fiches décrivent la cible ; les permissions indiquées restent soumises au périmètre, aux restrictions et aux 24 arbitrages du registre de pilotage.

---

# Atelier Owner — Nommer un responsable

<!--ID:ATELIER-01-->
<!--NAV:Repères-->

Le poste peut être créé vacant. Une nomination exige une personne identifiable ; la sélection d’un compte existant réutilise son identité et conserve ses autres affectations.

## Point de départ

Dans Organigramme et nominations, ouvrir le poste puis « Nommer ». L’Owner choisit « Moi-même » pour travailler seul ou « Un collaborateur ». Si la liste est vide, proposer « Créer ou rattacher un compte » et revenir au formulaire avec poste et dates conservés.

## Colonnes du registre

Poste · Service · Titulaire · Rôle · Début · Fin · État · Actions

## Formulaire

- Établissement • fixé par le contexte, en lecture seule.
- Service • liste des services actifs de l’école.
- Poste • liste filtrée selon le service, avec nombre de places et titulaire actuel.
- Titulaire • recherche par nom ou référence interne, sélection obligatoire, jamais du texte libre.
- Rôle • proposition liée au poste, à confirmer séparément.
- Début • date obligatoire, affichée JJ/MM/AAAA.
- Durée • indéterminée ou date de fin incluse, jamais antérieure au début.
- Responsable hiérarchique • facultatif, refuser un cycle de rattachement.
- Activation du compte • directe ou par email selon la politique si un accès doit être ouvert.

## Boutons et conséquences

- Enregistrer le poste • conserver une vacance sans créer de compte.
- Vérifier les droits • afficher les droits existants, ajoutés et exclus par la nomination.
- Soumettre • obtenir le visa prévu ou la confirmation directe selon la configuration.
- Remplacer • fixer le dernier jour du titulaire sortant et le début du suivant.
- Terminer • retirer uniquement les droits issus de cette nomination, réattribuer les tâches, conserver la trace.

## Décision et enchaînement

Vacant → Proposition → En attente de visa → Planifiée ou active → Terminée. Refus → Brouillon à corriger. Une nomination approuvée ne rend pas utilisable un compte suspendu.

## Exemple dans DEMO1

Ahmed est nommé directeur général de DEMO1 le 01/09/2026 sans date de fin. Son compte possède déjà une affectation d’enseignant. À la prise de fonction, Ahmed voit les deux responsabilités dans « Mes rôles » et conserve ses classes.

## Refus et contrôle après rechargement

Un deuxième directeur est proposé pour un poste à titulaire unique sur les mêmes dates : afficher le conflit, proposer un remplacement daté et conserver la nomination d’Ahmed jusqu’à confirmation.

## Destinataires et preuve

Le titulaire reçoit sa fonction, son école et ses dates. Le secrétariat voit le poste pourvu. Le journal indique qui a nommé, qui a accepté et les droits recalculés.

---

# Atelier Owner — Définir les autorisations

<!--ID:ATELIER-02-->
<!--NAV:Repères-->

Une autorisation répond à une question précise : Ahmed peut-il valider une dépense de cette école, à cette date, pour ce montant et dans le cadre de son mandat ?

## Point de départ

Ouvrir Comptes → Ahmed → Autorisations. Afficher la provenance de chaque droit. Séparer les droits issus du poste, ceux des autres rôles, les exceptions et les délégations. Un droit indisponible affiche sa raison.

## Colonnes du registre

Module · Action · Périmètre · Source · Restriction · Début · Fin · Décision

## Formulaire

- Personne • identité et école en lecture seule.
- Fonction • affectation à examiner.
- Module et sous-module • options autorisées par le contrat de l’école.
- Actions • consulter, créer, modifier, valider, supprimer, exporter, chacune avec sa propre case.
- Périmètre • école, site, classe, matière, dossier ou service selon la fonction.
- Plafond • montant, devise, opérateur strict ou inclusif pour une opération financière.
- Durée • date d’effet et échéance si temporaire.
- Justification • obligatoire pour toute exception.

## Boutons et conséquences

- Afficher les droits effectifs • expliquer la source de chaque case.
- Comparer • présenter gains et pertes avant validation.
- Soumettre • envoyer les changements au décideur désigné.
- Appliquer • recalculer les accès après accord.
- Retirer une exception • revenir aux autres sources valides sans supprimer le rôle.

## Décision et enchaînement

Proposition → Comparaison → Visa si requis → Application → Contrôle des droits effectifs. Une modification concurrente impose de relire les droits avant soumission.

## Exemple dans DEMO1

Matrice d’Ahmed (ordre Consulter, Créer, Modifier, Valider, Supprimer, Exporter ; O = autorisé, N = refusé ; exemple local sans effet sur les autres écoles) :

| Domaine | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Admissions | Oui | Oui | Oui | Oui | Non | Oui |
| Élèves | Oui | Oui | Oui | Non | Non | Oui |
| Finance | Oui | Non | Non | Oui | Non | Non |
| Personnel | Oui | Oui | Non | Non | Non | Non |
| Notes | Oui | Non | Non | Oui | Non | Oui |

## Refus et contrôle après rechargement

Si la modification est retirée sur un rôle alors qu’un autre mandat la donne encore, expliquer la source restante. Un blocage explicite dans le même périmètre prime sur une autorisation générale. Un module coupé reste bloqué.

## Destinataires et preuve

La personne reçoit le résumé des changements, sans données d’autres collaborateurs. L’Owner peut relire l’état avant/après, l’auteur, le motif et la date.

---

# Atelier Owner — Déléguer et reprendre une responsabilité

<!--ID:ATELIER-03-->
<!--NAV:Repères-->

Une délégation ajoute un droit délimité à une personne déjà affectée. Le délégant conserve ses droits ; la fonction du délégataire est indépendante du mandat supplémentaire.

## Point de départ

Ouvrir Délégations → Nouvelle délégation. Avec un seul Owner, afficher « Aucun collaborateur actif » uniquement ici. Proposer « Affecter un collaborateur » ou « Exercer moi-même ». Une tâche ou un poste vacant restent possibles.

## Colonnes du registre

Collaborateur · Délégant · Domaine · Actions · Plafond · Dates · Statut · Dernière décision · Actions

## Formulaire

- Délégant • identité connectée et fonction, non modifiables.
- Bénéficiaire • collaborateur actif de l’école, distinct du délégant.
- Périmètre • domaine, sous-module, classes ou service et actions transmissibles.
- Début et fin • fuseau de l’école, fin exclusive explicite.
- Durée • temporaire ou durable si autorisée, avec date de revue pour une durée ouverte.
- Plafond • montant par opération, devise et règle de comparaison explicite.
- Sous-délégation • désactivée par défaut, sans extension de périmètre ni de dates.
- Motif • raison et référence éventuelle de l’absence.
- Validateur • personne habilitée selon la règle, avec suppléant si nécessaire.

## Boutons et conséquences

- Vérifier • simuler le droit sur un cas concret.
- Soumettre • créer une seule demande dans Validations.
- Envoyer le lien • adresser le lien personnel au valideur, sans approuver.
- Approuver ou refuser • exiger un motif de refus, puis notifier.
- Modifier • nouvelle version à valider avant élargissement.
- Suspendre ou reprendre • recalculer immédiatement les accès et contrôler les dates.
- Révoquer • confirmer l’impact, retirer mandat et sous-délégations, garder la nomination.

## Décision et enchaînement

Brouillon → Soumise → Validation directe ou email → Approuvée → Planifiée ou active → Expirée ou révoquée. Refus → Motif et retour au demandeur. Une suspension bloque les droits sans effacer le mandat.

## Exemple dans DEMO1

Ahmed peut valider des dépenses strictement inférieures à 10 000 MAD du 01/10 au 15/10/2026 inclus (fin exclusive le 16/10 à 00 h locale). Une dépense de 9 999 MAD passe si Ahmed est habilité et indépendant du demandeur ; 10 000 MAD exactement remonte à l’Owner ; 10 001 MAD est hors délégation. Une dépense soumise par Ahmed lui-même ne peut pas être validée par lui.

## Cinq exemples de périmètres

- Notes et bulletins : vérifier les séries des classes désignées ; la publication requiert son propre droit.
- Finance : autoriser une dépense dans la limite du mandat ; payer ou annuler exige un autre droit.
- Intérim de direction : traiter les dossiers inclus, sans transfert de propriété.
- Admissions et réinscriptions : traiter une campagne précise, distinguer contrôle des pièces et décision finale.
- Présences et discipline : examiner les absences et incidents attribués ; les sanctions suivent leur propre circuit.

## Refus et contrôle après rechargement

Révoquer le 08/10 pendant qu’Ahmed consulte une demande : sa tentative de validation doit être refusée, la demande revient au responsable compétent, Ahmed reste directeur, et une approbation déjà exécutée reste au journal.

## Destinataires et preuve

Le bénéficiaire, le délégant et les responsables des dossiers transférés reçoivent uniquement les changements utiles. Le journal relie chaque décision au mandat et à sa version.


---

# R01 — Super Admin (version livrée, intégrée sans altération)

# Super Admin


R01 · super_admin · Espace plateforme · Version 3 pour examen

Une personne pilote deux interfaces. INT1 suit la relation commerciale et l’argent versé à SMS PRO. INT2 transforme les engagements en services et en accès pour une école identifiée. Le responsable peut passer de l’une à l’autre en gardant le contexte du client.

## Première connexion

1. Vérifier l’identité, le mandat plateforme et les contrôles de connexion exigés. Un rôle Owner, même sur plusieurs écoles, ne donne aucun droit plateforme.
2. Ouvrir /platform. Afficher la période, la devise, les anomalies, les renouvellements et les tickets. Une plateforme vide propose « Créer un prospect » ou « Créer une école » selon les droits.
3. Le sélecteur INT1 / INT2 conserve le client choisi et signale l’école active. Si le client possède plusieurs écoles, faire choisir le code exact. À défaut, ouvrir la liste filtrée, jamais une école au hasard.
4. « Mes rôles » ne présente que les mandats personnels valides. Quitter la plateforme pour agir comme Owner impose une affectation distincte et un changement de contexte journalisé. Retour ou déconnexion ne doit pas réafficher les données de la session précédente.

## Le cas DEMO1 à suivre dans les 27 écrans

1. INT1 · Créer le prospect, préparer l’offre et identifier le payeur. Si le contrat exige une école, créer sa fiche en préparation dans INT2 puis revenir à l’accord par sa référence.
2. INT1 · Faire accepter la version de 12 000 MAD, programmer la période, émettre une facture et imputer 4 000 MAD. Le reste dû est de 8 000 MAD. Après un avoir de 1 000 MAD, le solde est de 7 000 MAD. Ces montants fictifs ne définissent aucun tarif.
3. INT2 · Vérifier l’école, son Owner, les modules inclus et la couverture. Choisir la remise directe ou par email. Donner au titulaire la possibilité de confirmer la prise en charge sans ouvrir les portails des familles.
4. INT2 · Contrôler les prérequis internes puis ouvrir séparément les portails. L’Owner organise les postes, les nominations et les délégations dans son établissement. Le Super Admin ne nomme pas le comptable ou les enseignants à sa place.
5. Support · Retrouver une invitation échouée dans INT2, traiter le ticket dans INT1, réémettre un lien autorisé dans INT2 et confirmer la résolution dans INT1. Le journal réunit les références des opérations sans contenir le lien.

## Trois tailles d’organisation

- Petite école. Le même Owner peut être contact commercial, payeur et responsable opérationnel. Réutiliser son identité et distinguer ses responsabilités. Ne pas imposer un recrutement pour ouvrir la gestion interne.
- Grande école. Le signataire, le payeur, le titulaire et le demandeur du support peuvent être quatre personnes. Avant chaque transmission, afficher le destinataire et la raison de son accès.
- Groupe scolaire. Distinguer le client payeur du groupe et les écoles bénéficiaires. Ne pas compter une facture commune plusieurs fois. Vérifier la couverture école par école. Le rattachement et le consentement au partage restent séparés du contrat commercial.

## Ce que le Super Admin ne peut pas faire

- Consulter les dossiers médicaux, modifier les notes, enregistrer la présence des élèves ou décider une admission au seul titre du mandat plateforme.
- Se connecter en tant que titulaire en utilisant ses secrets. Une intervention autorisée reste attribuée à son auteur réel, limitée à l’objet et à la durée accordés.
- Déléguer son accès global à un Owner, se donner une seconde signature sous un autre rôle, effacer une trace ou valider une opération après le retrait de ses droits.
- Confondre l’ajout d’une offre, la décision d’activer un module et la permission individuelle d’en faire usage.

## Entrée et sortie de fonction


L’attribution du mandat plateforme est une décision réservée à l’autorité de la plateforme. Documenter le titulaire, l’autorité qui décide, les capacités et les dates. Lors du départ, désigner un responsable de reprise, transférer les demandes ouvertes, couper les sessions visées et préserver l’historique. Interdire de retirer le dernier accès d’administration sans solution de relève validée.

## Menus et repères permanents


INT1 • Tableau de bord, Prospects, Accords, Abonnements, Factures, Encaissements, Offres, Support, Paramètres.

INT2 • Établissements, Création, Groupes, Modules, Utilisateurs et accès, Historique, Paramètres. La fiche école réunit Vue d’ensemble, Propriétaire, Ouverture, Modules, Facturation et Support. Les entrées transversales donnent accès aux vues filtrées et aux onglets concernés. Aucun chemin supplémentaire n’est présumé.

Barre supérieure • sélecteur d’interface, contexte, recherche limitée aux droits, notifications, profil et déconnexion. Les indicateurs et les dates précisent leur période. Le taux de départ proposé est le nombre de clients actifs au début perdus sur la période divisé par le nombre actif au début. Si la base est nulle, afficher « Non calculable ».

---

# Droits et décisions


Les capacités ci-dessous sont des règles proposées pour R01. « Selon droit » signifie que le rôle actif doit posséder la permission précise sur l’objet. Aucune case ne donne implicitement accès aux données scolaires individuelles.

## Matrice des opérations

| Objet | Lire | Créer ou modifier | Décider | Supprimer ou retirer | Exporter |
|---|---|---|---|---|---|
| Prospects | Portefeuille | Avant conversion | Convertir | Brouillon isolé | CSV filtré |
| Accords | Versions | Brouillon, avenant | Selon mandat et signature | Résilier avec preuve | Version autorisée |
| Abonnements | Périodes | Nouveau terme | Confirmer la couverture | Suspendre avec motif | Liste filtrée |
| Factures | Pièces SaaS | Avant émission | Émettre, approuver un avoir | Avoir lié après émission | PDF ou CSV |
| Encaissements | Journal | Saisir et rapprocher | Confirmer selon mandat | Contrepasser | Journal filtré |
| Offres | Catalogue | Nouvelle version | Publier | Retirer de la vente | Selon droit |
| Support | Tickets habilités | Réponse et note | Résoudre | Clôturer sans effacer | Métadonnées |
| Écoles | Fiche plateforme | Identité, préparation | Ouvrir ou suspendre | Aucune purge ordinaire | Liste filtrée |
| Owner | Mandat et remise | Désigner ou remplacer | Activer selon politique | Révoquer le mandat visé | Aucun secret |
| Modules | Droits et dépendances | Préparer la sélection | Appliquer si couvert | Désactiver avec contrôle | Comparatif autorisé |
| Paramètres | Valeurs non secrètes | Version proposée | Confirmer la portée | Restaurer par version | Selon droit |
| Journal | Preuves filtrées | Aucune réécriture | Aucune décision | Interdit | Extrait masqué |

## Deux interrupteurs par opération

| Email | Directe | Conséquence |
|---|---|---|
| Oui | Oui | Le décideur choisit un canal. Une seule décision est acceptée. |
| Oui | Non | Le destinataire vérifie son identité puis confirme la version reçue. |
| Non | Oui | La personne habilitée confirme dans SMS PRO sans attendre un email. |
| Non | Non | Refuser la règle si le visa est obligatoire. |

Un clic sur un email ne vaut jamais décision. Montrer l’objet, sa version, la portée et les conséquences. Le valideur choisit Approuver, Refuser avec motif ou Demander un complément. Un nouveau lien remplace l’ancien. Toute modification significative invalide la demande précédente.

Le choix du canal ne change ni le décideur ni la séparation des responsabilités. Si une seconde signature est obligatoire, un opérateur seul conserve le dossier en attente. Un suppléant doit être habilité sur le même périmètre.

## Décision, exécution et notification

1. Enregistrer une référence unique et une version. Contrôler à nouveau les droits au moment de l’action, y compris depuis un lien direct.
2. Après accord, distinguer « Approuvé », « À exécuter » et « Exécuté ». En cas de panne, reprendre la même opération sans dupliquer pièce, compte, mandat ou paiement.
3. L’envoi est suivi séparément. Si la décision réussit et que le message échoue, réessayer la notification uniquement. Si le contenu change, demander un nouveau visa.
4. Journaliser acteur, fonction, établissement, heure, origine, avant et après autorisés, motif, canal, version, décision et résultat. Conserver l’identité de l’auteur même si son mandat prend fin.

## Exemple de délégation limitée au support


Un opérateur habilité doit traiter le ticket de DEMO1 avant vendredi. Le mandat précise l’école, le ticket, les actions de lecture et de réponse, l’heure de fin et le motif. Il exclut le transfert de propriété, l’encaissement et l’export. Le mandat ne crée pas de nouveau rôle permanent.
- Avant validation, vérifier que l’opérateur ne peut rien faire au titre du mandat en attente.
- Après accord, contrôler la réponse au ticket autorisé, puis refuser la fiche de facturation et le ticket d’une autre école.
- À l’échéance ou à la révocation, faire échouer l’envoi d’un brouillon encore ouvert. Conserver les réponses déjà envoyées et réaffecter le travail restant.

---

# Règles de lecture et de recette


Ce dossier décrit uniquement le fonctionnement attendu. Les écrans reprennent les identifiants et chemins du cahier maître. Les exemples, arbitrages de cohérence, exigences d’ergonomie et scénarios précisent la conception proposée. Les essais sont à exécuter lors de la recette du produit.

## Contrat commun aux 27 écrans

- Contexte. Garder le nom et le code visibles. Un retour de fiche retrouve recherche, tri et page. Une recherche réinitialise la pagination. Départager les égalités par référence stable.
- Listes. Filtrer avant de paginer. Préciser le nombre de résultats, permettre Suivant et Précédent. Un export reprend tout le filtre autorisé et affiche le nombre de lignes avant confirmation. Une vue sans export explicite n’en propose aucun.
- État vide. Distinguer première utilisation, filtre sans correspondance, accès refusé et erreur technique. Proposer respectivement l’action autorisée, Réinitialiser, le contact compétent ou Réessayer.
- Formulaires. Afficher les champs requis et les formats près des contrôles. Contrôler à la saisie puis à la confirmation. En cas d’erreur, conserver les données non sensibles, indiquer le premier champ fautif et permettre la correction. Fermer un panneau modifié demande confirmation.
- Accessibilité. Parcours clavier, focus ramené au bouton d’origine, libellés lisibles, états exprimés par texte et pas uniquement par couleur. Sur téléphone, basculer les lignes en cartes et maintenir visibles le retour et l’action principale sans masquer les erreurs.
- Préservation des données. Les champs calculés ou verrouillés sont contrôlés par le système. Un identifiant de facture ou d’école ne se modifie pas en changeant le lien. Une opération sensible nécessite un récapitulatif et un motif lorsque prévu.

## Cinq essais transversaux à rejouer sur chaque écran

1. Depuis une session sans le droit requis, tenter la consultation ou l’action directe. Attendre un refus sans divulgation ni écriture.
2. Changer d’école ou de mandat avec un panneau ouvert. Revenir par le lien précédent. Vérifier le contexte et les permissions avant affichage ou sauvegarde.
3. Tester double clic, panne puis reprise. Vérifier une seule écriture ou, en lecture, une seule liste cohérente.
4. Essayer une liste vide puis un filtre sans résultat, ou une fiche inexistante. Le message doit permettre une reprise et ne pas afficher les données du dossier précédent.
5. Sur téléphone puis au clavier, ouvrir la fiche, provoquer une erreur, la corriger et revenir. Contrôler le focus, les libellés, la trace utile et les destinataires.

## Arbitrages proposés pour R01

- Autoriser la fiche école en préparation avant signature pour éviter une dépendance circulaire entre accord et établissement. Cette fiche ne donne aucun droit opérationnel.
- Permettre zéro module en préparation. Avant ouverture, exiger les modules nécessaires au service convenu. Distinguer les 14 lots d’activation du référentiel et les 56 modules fonctionnels. Ne pas déduire de correspondance automatique.
- Créer les factures et les règlements dans INT1. L’onglet INT2 renvoie à ces pièces. Une facture définitive se corrige par une pièce liée.
- Séparer la décision d’ouvrir l’école, l’activation du titulaire et les accès aux familles. Aucun canal de remise ne peut contourner une approbation obligatoire.
- Les modalités exactes du double contrôle, le délai des liens et la politique de grâce sont à confirmer avant mise en œuvre. Les 24 arbitrages du catalogue global restent suivis séparément.

## Origine et suivi


Référentiel du projet ABDELHADI2024/madrassaos • docs/MADRASSAOS-MASTER-BLUEPRINT.md, sections 03, 05 et 09. Références BP-SA1-001 à 015 et BP-SA2-001 à 012. Les précisions proposées dans R01 sont soumises à l’examen du propriétaire du projet.

Suivi V3 • R01 et 27 écrans livrés pour examen, soit 28 fiches sur 262. Les pages de méthode ne sont pas comptées à nouveau. Aucune validation définitive présumée. Les 26 rôles suivants restent à reprendre.



## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Mission et question en tête de fiche |
| 02 Utilité | Décision attendue et risque évité |
| 03 Acteurs | Matrice R01 et habilitation de chaque écran |
| 04 Prérequis | Mandat valide, contexte et règle de décision |
| 05 Exemple | Cas de travail par écran |
| 06 Petite école | Mission, scénario du titulaire unique |
| 07 Grande école | Mission, séparation des contacts et décideurs |
| 08 Groupe | Mission et consentement INT2-03 |
| 09 Menu | Chemin et rubrique de chaque fiche |
| 10 Pages | 27 références et destinations de sortie |
| 11 Présentation | Organisation de la vue et des panneaux |
| 12 Indicateurs | Pilotage et règles de calcul par domaine |
| 13 Colonnes | Informations à afficher, y compris sur les fiches de détail |
| 14 Recherche | Filtres et ordre propres à chaque écran, pagination commune aux listes |
| 15 Formulaires | Champs, formats et sources. Une vue de consultation ne crée pas de formulaire d’écriture |
| 16 Obligations | Colonne Requis, champs conditionnels et valeurs calculées |
| 17 Boutons | Commande et résultat attendu |
| 18 Panneaux | Ouverture, validation, abandon et gestion de saisie |
| 19 Calculs | Règles de décision et cas chiffrés si montant applicable |
| 20 Permissions | Matrice des opérations, portée et refus |
| 21 Cumul | Changement de mandat et interdiction de double signature |
| 22 Validation | Deux canaux, absence de validation pour une lecture simple |
| 23 Circuit | Chronologie DEMO1 et enchaînements par écran |
| 24 Relations | Passage de la plateforme à l’Owner et au groupe |
| 25 Notifications | Destinataires par écran, envoi et reprise |
| 26 Erreurs | Message par champ et cas de refus ou de reprise |
| 27 Historique | Règles communes et historique INT2-08 |
| 28 Exports | Matrice et contrôles avant export. Aucun export implicite |
| 29 Mobile | Présentation spécifique et essais au clavier |
| 30 Recette | Trois contrôles propres par écran et cinq essais communs |

---

# Tableau de bord SaaS


BP-SA1-001  ·  INT1  /  Pilotage

/platform

Où faut-il intervenir aujourd’hui ?

## Parcours et présentation


Période, devise et portefeuille en haut. Cartes de synthèse, puis deux files distinctes pour les renouvellements et les incidents.

Recherche et ordre • Période, devise, offre / urgences en tête.

Informations à afficher • Période, clients, contrats, revenus, renouvellements.

Téléphone • Cartes empilées, variation et date de mesure visibles.

## Champs et contrôles


Période / intervalle inclusif selon le fuseau de la plateforme. Comparaison avec un intervalle de même longueur.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Du / au | La fin doit suivre ou égaler le début |
| Devise | Oui | Sélection unique par total | Séparer les montants de devises différentes |
| Portefeuille | Non | Client ou école | Vérifier le périmètre |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Actualiser | Conserver les filtres et indiquer la dernière lecture réussie. |
| Filtrer | Appliquer à toutes les cartes. |
| Ouvrir | Transmettre les filtres à la liste. |
| Voir tous | Lever seulement la limite de lignes. |
| Précédent et Suivant | Conserver le tri. |

## Règle de décision


Écoles actives = écoles distinctes actives à la date de fin. Revenus encaissés = paiements confirmés de la période moins remboursements confirmés de la période, par devise. Afficher « Non renseigné » si une source ne répond pas.

Habilitation • Lecture consolidée, export séparé sans pièces.

Destinataires • Interne. Aucun email à la simple consultation.

## Exemple de travail


DEMO1 a une facture de 12 000 MAD et un encaissement de 4 000 MAD. La carte Encaissements indique 4 000, la créance ouverte 8 000.

## Contrôles de recette

1. Cliquer sur les 8 000 ouvre la liste correspondante. Un paiement annulé ne gonfle pas les recettes.
2. Une source indisponible garde son dernier horodatage. Aucune relance automatique ne part sur ce constat.
3. Distinguer les encaissements SaaS des frais payés par les familles.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-008 · Liste des factures SaaS
- BP-SA1-010 · Liste des encaissements SaaS
- BP-SA1-013 · Tickets support
- BP-SA2-001 · Liste des établissements

---

# Liste des prospects


BP-SA1-002  ·  INT1  /  Commercial

/platform/prospects

Quel prospect contacter et qui assure la prochaine relance ?

## Parcours et présentation


Compteurs par étape, recherche, liste avec prochaine action puis tiroir de création.

Recherche et ordre • Nom, ville, origine, étape / relance la plus proche.

Informations à afficher • Organisation, contact, origine, étape, prochaine relance.

Téléphone • Nom, contact et rappel, bouton d’appel si permis.

## Champs et contrôles


Ajouter une source de contact, un responsable et une date de relance. Afficher « Non attribué » si aucun responsable n’est choisi.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de l'établissement | Oui | 2-120 caractères | « Le nom de l'établissement est requis (2 à 120 caractères) » / « Cet établissement existe déjà » |
| Email du contact principal | Oui | format email | « L'email de contact est invalide » / « Cet email est déjà utilisé par un autre prospect » |
| Téléphone de l'établissement | Non | numéro international avec indicatif | « Le numéro de téléphone est invalide » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Statut du prospect | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer un prospect | Ouvrir sans écrire. |
| Vérifier | Présenter les correspondances possibles. |
| Enregistrer | Attribuer une référence. |
| Voir la fiche | Conserver la liste. |
| Exporter CSV | Reprendre le filtre, hors notes privées. |

## Règle de décision


Comparer les noms normalisés, l’email et le téléphone. Une adresse partagée par deux campus déclenche une vérification, jamais une fusion automatique.

Habilitation • Création commerciale, export des contacts selon droit.

Destinataires • Responsable commercial lors de l’attribution.

## Exemple de travail


Une école de Casablanca souhaite une démonstration. L’opérateur consigne le contact, la ville et la prochaine relance.

## Contrôles de recette

1. Retrouver le prospect par email après rechargement et dans la file du responsable.
2. Sur homonymie, proposer « Ouvrir le dossier » ou « Créer séparément » avec justification. Aucun compte Owner n’est envoyé.
3. Proposer une correspondance en cas de prospect déjà connu.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-003 · Fiche prospect
- BP-SA1-004 · Liste des accords commerciaux

---

# Fiche prospect


BP-SA1-003  ·  INT1  /  Commercial

/platform/prospects/[id]

Faut-il poursuivre, convertir ou classer cette opportunité ?

## Parcours et présentation


Identité et statut, historique des échanges, prochaine action, accords et lien école.

Recherche et ordre • Journal par date, auteur et type / plus récent en tête.

Informations à afficher • Identité, interlocuteurs, besoins, échanges, offre.

Téléphone • Identité et prochaine action avant la chronologie.

## Champs et contrôles


Notes internes invisibles au client. Lors du classement, demander une raison. Pour une conversion, indiquer l’école existante ou le code proposé.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom établissement | Oui | Input texte · Texte | « Nom d'établissement invalide » |
| Contact | Oui | Input texte · Texte | « Nom du contact invalide » |
| Email | Oui | Input email · Email | « Email invalide » |
| Téléphone | Non | Input téléphone · Téléphone | « Téléphone invalide » |
| Ville | Non | Input texte · Texte | « Ville invalide » |
| Pays | Non | Select · Énuméré | « Code pays invalide » |
| Valeur estimée | Non | Input numérique · Décimal (MAD) | « Valeur estimée invalide » |
| Statut | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Notes | Non | Textarea · Texte | « Notes invalides » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Ouvrir la version en cours. |
| Convertir en école | Rechercher un établissement avant INT2. |
| Créer un accord | Transmettre le prospect. |
| Classer | Conserver l’historique. |
| Supprimer | Seulement un brouillon sans dépendance avec confirmation. |

## Règle de décision


Nouveau → Qualifié → Proposition → Converti ou Perdu. La conversion conserve la référence commerciale. L’ouverture et l’invitation se traitent ensuite dans INT2.

Habilitation • Conversion commerciale, droit de création INT2 contrôlé séparément.

Destinataires • Responsable du prospect et opérateur chargé de créer l’école.

## Exemple de travail


Le prospect Atlas possède déjà une école en préparation. Choisir son code pour rattacher le dossier.

## Contrôles de recette

1. Deux clics sur Convertir aboutissent à une seule fiche école. Le retour montre le lien et la date de conversion.
2. Si le code correspond à un autre client, interrompre et laisser le prospect intact. Interdire la suppression d’un accord lié.
3. Convertir sans perdre la chronologie des échanges.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-002 · Liste des prospects
- BP-SA1-004 · Liste des accords commerciaux
- BP-SA2-009 · Créer une école

---

# Liste des accords commerciaux


BP-SA1-004  ·  INT1  /  Commercial

/platform/agreements

Quels accords restent à valider ou à renouveler ?

## Parcours et présentation


Volumes par statut, échéances, liste et création latérale. Séparer accords expirés et échéances proches.

Recherche et ordre • Client, échéance, offre, état / terme croissant.

Informations à afficher • Référence, client, offre, montant, début, fin, état.

Téléphone • Client, fin, montant et état sur une carte.

## Champs et contrôles


Filtrer par client, offre, état et fin de contrat. Sélectionner une école en préparation si l’offre exige un établissement identifié.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé de l'accord | Oui | 2-120 caractères | « Le libellé de l'accord est requis (2 à 120 caractères) » / « Cet accord existe déjà pour cet établissement » |
| Établissement | Oui | référence sélectionnée dans la liste autorisée | Choisir une école identifiée, y compris en préparation |
| Offre commerciale | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » / « La date de début ne peut pas être antérieure à aujourd'hui » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant annuel | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'accord » / « Le montant doit être positif » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer un accord | Préparer les parties et l’offre. |
| Prévisualiser | Montrer prix et durée. |
| Enregistrer | Produire un brouillon. |
| Ouvrir | Afficher la version. |
| Exporter | Séparer les devises. |

## Règle de décision


Une proposition n’ouvre aucun service. Vérifier le chevauchement des contrats couvrant la même école, le même produit et la même période.

Habilitation • Préparation commerciale, extraction des accords autorisés.

Destinataires • Gestionnaire du contrat à la soumission.

## Exemple de travail


DEMO1 choisit une formule annuelle à 12 000 MAD pour la rentrée. L’accord reste en brouillon avant acceptation.

## Contrôles de recette

1. L’accord est visible dans la liste des brouillons et absent des contrats signés et des encaissements.
2. En cas de chevauchement, proposer la fiche existante ou un avenant. Conserver les champs saisis.
3. Isoler les accords arrivant à expiration sur la période choisie.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-003 · Fiche prospect
- BP-SA1-005 · Fiche accord
- BP-SA1-011 · Catalogue des offres

---

# Fiche accord


BP-SA1-005  ·  INT1  /  Commercial

/platform/agreements/[id]

Quelle version engage le client et la plateforme ?

## Parcours et présentation


Résumé des parties, conditions, pièces, visas, versions et abonnements rattachés.

Recherche et ordre • Versions et pièces par date / version active d’abord.

Informations à afficher • Client, version, services, engagement, signature.

Téléphone • Résumé des différences au-dessus de la confirmation.

## Champs et contrôles


Joindre la preuve d’accord, sa date et le représentant habilité. Pour un avenant, préciser le motif, la date d’effet et les valeurs modifiées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Libellé de l'accord | Oui | 2-120 caractères | « Le libellé de l'accord est requis » / « Cet accord existe déjà » |
| Statut de l'accord | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre liée » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Limiter au brouillon. |
| Soumettre | Figer la version. |
| Accepter ou refuser | Vérifier le signataire. |
| Créer un avenant | Copier sans écraser. |
| Résilier | Afficher l’impact. |
| Supprimer | Brouillon isolé uniquement. |

## Règle de décision


Brouillon → Soumis → Accepté → En vigueur → Échu ou Résilié. Un avenant en attente n’altère ni la période signée ni une facture émise.

Habilitation • Visa de contrat, export de la version autorisée.

Destinataires • Signataire désigné et gestionnaire à chaque décision.

## Exemple de travail


Le contrat de DEMO1 est signé à 12 000 MAD. Un ajout de 2 000 MAD est proposé pour la période suivante.

## Contrôles de recette

1. Consulter séparément la version signée et la proposition. Une acceptation crée une nouvelle référence de version.
2. Une réponse sur une version remplacée est refusée. Proposer au signataire le nouveau document et tracer le refus.
3. Conserver la version signée lors d’un avenant.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-004 · Liste des accords commerciaux
- BP-SA1-006 · Liste des abonnements
- BP-SA1-007 · Fiche abonnement

---

# Liste des abonnements


BP-SA1-006  ·  INT1  /  Abonnements

/platform/subscriptions

Quelles écoles ont un droit de service à la date choisie ?

## Parcours et présentation


Filtres établissement, offre, état et renouvellement. Liste puis panneau de création.

Recherche et ordre • École, état, période / renouvellement croissant.

Informations à afficher • Client, formule, fréquence, renouvellement, état.

Téléphone • Formule, date de fin, statut et prochain terme.

## Champs et contrôles


Renseigner l’accord source ou le cadre de l’essai. Afficher la date de fin, le tarif et les conditions héritées avant confirmation.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Offre d'abonnement | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible pour cet établissement » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant de l'abonnement (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre » |
| Statut de l'abonnement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer | Préremplir depuis l’accord. |
| Enregistrer | Vérifier l’unicité. |
| Annuler | Fermer sans création. |
| Voir | Ouvrir la fiche. |
| Réinitialiser | Retirer les filtres. |
| Exporter | Conserver la date de référence. |

## Règle de décision


Distinguer essai, programmé, actif, suspendu et expiré. Une école peut avoir plusieurs périodes successives. Une même couverture ne doit pas être active deux fois.

Habilitation • Gestion d’abonnement, aucun droit automatique de suspension scolaire.

Destinataires • Gestionnaire d’abonnement avant échéance selon règle.

## Exemple de travail


Une école en essai signe un contrat qui commence à la fin de l’essai. La nouvelle période est programmée.

## Contrôles de recette

1. À la date de bascule, une seule couverture s’applique. L’ancienne période reste consultable.
2. S’il manque un accord ou une autorisation d’essai, préciser le prérequis. Ne pas forcer l’ouverture de l’école.
3. Éviter deux abonnements actifs sur le même contrat et la même période.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-005 · Fiche accord
- BP-SA1-007 · Fiche abonnement
- BP-SA2-007 · Onglet Abonnement et factures

---

# Fiche abonnement


BP-SA1-007  ·  INT1  /  Abonnements

/platform/subscriptions/[id]

Comment renouveler sans interrompre ni doubler le service ?

## Parcours et présentation


Période active, prochain terme, offre, droits inclus, historique et factures.

Recherche et ordre • Périodes par date / prochaine puis en vigueur.

Informations à afficher • Accord, modules inclus, montant, prochaine facture.

Téléphone • Prix ancien et nouveau sur deux lignes.

## Champs et contrôles


Choisir la nouvelle période et la version d’offre. Exiger une date et une justification pour toute interruption anticipée.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Offre d'abonnement | Oui | référence sélectionnée dans la liste autorisée | « L'offre sélectionnée est indisponible pour cet établissement » |
| Date de début | Oui | JJ/MM/AAAA | « La date de début est invalide » |
| Date de fin | Non | JJ/MM/AAAA | « La date de fin précède le début » |
| Montant de l'abonnement (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'offre » |
| Statut de l'abonnement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Corriger un brouillon. |
| Renouveler | Prévisualiser la période suivante. |
| Confirmer | Créer le nouveau terme. |
| Suspendre ou reprendre | Vérifier les conditions. |
| Supprimer | Brouillon non facturé uniquement. |

## Règle de décision


Une période close reste inchangée. L’extension des droits contractuels est distincte de l’activation des modules par école. Un renouvellement ne lève pas une suspension administrative.

Habilitation • Renouvellement et avenant avec visa si écart tarifaire.

Destinataires • Contact de facturation une fois la décision confirmée.

## Exemple de travail


Un abonnement se termine le 31 août. Le suivant débute le 1er septembre. L’opérateur compare les prix et les modules.

## Contrôles de recette

1. Réessayer la confirmation restitue la période déjà créée, avec une seule demande de facturation.
2. Si le tarif de l’offre change entre aperçu et décision, redemander confirmation sur la nouvelle version.
3. Prévisualiser les changements à la prochaine échéance.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-006 · Liste des abonnements
- BP-SA1-008 · Liste des factures SaaS
- BP-SA2-006 · Onglet Modules

---

# Liste des factures SaaS


BP-SA1-008  ·  INT1  /  Facturation SaaS

/platform/invoices

Que doit payer le client de la plateforme ?

## Parcours et présentation


Échéances, impayés, montant restant par devise, liste, aperçu de facture.

Recherche et ordre • Client, échéance, devise, statut / retard décroissant.

Informations à afficher • Numéro, client, date, échéance, total, solde.

Téléphone • N° de pièce, solde et échéance prioritaires.

## Champs et contrôles


Lignes avec prestation, période, quantité, prix unitaire, remise et taxe applicable selon le paramétrage retenu. Déterminer l’échéance à partir de l’accord.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la facture | Lecture | FACT-AAAA-NNNN | Valeur fournie par le système |
| Établissement facturé | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Abonnement lié | Oui | référence sélectionnée dans la liste autorisée | « L'abonnement n'appartient pas à cet établissement » |
| Date d'émission | Oui | JJ/MM/AAAA | « La date d'émission est invalide » |
| Date d'échéance | Oui | JJ/MM/AAAA | « La date d'échéance précède l'émission » |
| Montant HT | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec l'abonnement » |
| Statut de la facture | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer | Reprendre l’abonnement. |
| Calculer | Détailler les lignes. |
| Enregistrer | Conserver le brouillon. |
| Émettre | Figer la pièce. |
| Voir | Ouvrir la facture. |
| Exporter | Restituer les totaux filtrés. |

## Règle de décision


Total par ligne = quantité × prix unitaire − remise + taxe calculée. Somme des lignes arrondies à la précision de la devise. Une période déjà facturée appelle une correction liée.

Habilitation • Émission SaaS et export distincts.

Destinataires • Contact de facturation à l’émission si diffusion demandée.

## Exemple de travail


Un contrat annuel de DEMO1 prévoit 12 000 MAD au total. L’opérateur émet une facture pour cette période.

## Contrôles de recette

1. La référence apparaît une seule fois dans INT1 et dans l’onglet facturation de DEMO1. Aucune facture famille n’est produite.
2. Si l’échéance précède l’émission ou si l’abonnement relève d’une autre école, empêcher l’émission.
3. Montrer séparément factures émises, échues et annulées.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-007 · Fiche abonnement
- BP-SA1-009 · Fiche facture SaaS
- BP-SA2-007 · Onglet Abonnement et factures

---

# Fiche facture SaaS


BP-SA1-009  ·  INT1  /  Facturation SaaS

/platform/invoices/[id]

Quel est le montant encore exigible ?

## Parcours et présentation


Entête, lignes, paiements imputés, avoirs, versions PDF et historique.

Recherche et ordre • Lignes puis imputations par date / plus récente d’abord.

Informations à afficher • Lignes, quantité, tarif, taxes, avoirs, paiements.

Téléphone • Solde et PDF en premier, confirmation du montant en bas.

## Champs et contrôles


Les données émises sont figées. Le panneau de règlement reprend le solde et demande montant, mode, date et référence.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de la facture | Lecture | FACT-AAAA-NNNN | Pièce figée après émission |
| Établissement facturé | Lecture | référence sélectionnée dans la liste autorisée | Pièce figée après émission |
| Abonnement lié | Lecture | référence sélectionnée dans la liste autorisée | Pièce figée après émission |
| Date d'émission | Lecture | JJ/MM/AAAA | Pièce figée après émission |
| Date d'échéance | Lecture | JJ/MM/AAAA | Pièce figée après émission |
| Montant HT (MAD) | Lecture | MAD, 2 décimales, ≥ 0 | Pièce figée après émission |
| Statut de la facture | Lecture | Déduit des décisions et événements | Pièce figée après émission |
| Montant déjà payé | Lecture | MAD, 2 décimales, ≥ 0 | Valeur fournie par le système |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| PDF | Restituer la version émise. |
| Enregistrer paiement | Ouvrir le règlement prérempli. |
| Créer un avoir | Demander motif et lignes. |
| Envoyer | Vérifier le destinataire et la version. |

## Règle de décision


Solde = total émis − avoirs validés − encaissements nets imputés. Distinguer état de règlement et retard. Un remboursement ne doit pas corriger deux fois le même montant.

Habilitation • PDF autorisé, correction par avoir, paiement soumis à droit séparé.

Destinataires • Contact facturation sur envoi explicite ou avoir validé.

## Exemple de travail


12 000 MAD émis, 4 000 MAD reçus puis 1 000 MAD d’avoir. Le solde est de 7 000 MAD.

## Contrôles de recette

1. Un versement de 7 000 clôture la créance. Le PDF d’origine et l’avoir restent consultables.
2. Un trop-perçu ne devient pas un solde négatif silencieux. Bloquer l’imputation excédentaire et demander un traitement séparé.
3. Rapprocher le solde du détail des lignes après correction.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-008 · Liste des factures SaaS
- BP-SA1-010 · Liste des encaissements SaaS
- BP-SA2-007 · Onglet Abonnement et factures

---

# Liste des encaissements SaaS


BP-SA1-010  ·  INT1  /  Encaissements

/platform/payments

Comment rapprocher un versement de sa facture ?

## Parcours et présentation


Journal, filtres de date et de moyen, état de rapprochement et fiche de saisie.

Recherche et ordre • Date, référence, école, moyen / récent en tête.

Informations à afficher • Référence, client, moyen, date, montant, imputation.

Téléphone • Montant et référence visibles avant la confirmation.

## Champs et contrôles


Afficher le payeur, la devise, le solde avant et après, l’origine du versement et la référence externe. Exiger un motif pour toute contre-opération.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de l'encaissement | Lecture | préfixe PAY + séquence | Valeur fournie par le système |
| Établissement payeur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Facture concernée | Si imputation | référence sélectionnée dans la liste autorisée | « La facture n'appartient pas à cet établissement ou est déjà soldée » |
| Date de l'encaissement | Oui | JJ/MM/AAAA | « La date de l'encaissement est invalide » |
| Montant encaissé | Oui | MAD, 2 décimales, > 0 | « Le montant dépasse le reste dû de la facture » / « Le montant doit être positif » |
| Mode de paiement | Oui | liste · Virement, Chèque, Espèces, Carte bancaire, Prélèvement | « Le mode de paiement sélectionné n'est pas valide » |
| Statut de l'encaissement | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Enregistrer un paiement | Choisir la facture. |
| Confirmer | Enregistrer et imputer ensemble. |
| Annuler la saisie | Aucun mouvement. |
| Contrepasser | Créer une écriture inverse autorisée. |
| Voir facture | Ouvrir le détail. |
| Exporter | Totaux par moyen. |

## Règle de décision


Un versement en attente ne réduit pas la créance. Rapprocher par organisme, moyen et référence. Une confirmation reçue deux fois conserve le même identifiant.

Habilitation • Encaissement ou contrepassation selon habilitation, journal exportable.

Destinataires • Payeur après confirmation et opérateur de rapprochement en cas d’écart.

## Exemple de travail


Un virement de 4 000 MAD est importé alors que l’opérateur vient de le saisir manuellement.

## Contrôles de recette

1. La recherche propose le mouvement existant. Un seul reçu est produit. Les indicateurs et le solde concordent.
2. Si le payeur et l’école facturée diffèrent, exiger la justification du tiers payeur ou laisser en rapprochement.
3. Empêcher la réutilisation d’une référence déjà rapprochée.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-009 · Fiche facture SaaS
- BP-SA1-001 · Tableau de bord SaaS

---

# Catalogue des offres


BP-SA1-011  ·  INT1  /  Offres

/platform/plans

Quelles formules peut-on proposer aux nouveaux clients ?

## Parcours et présentation


Catalogue filtré par catégorie, disponibilité, modules et devise. Afficher les contrats liés par formule.

Recherche et ordre • Catégorie, état, devise / nom croissant.

Informations à afficher • Offre, cible, modules, prix, devise, validité.

Téléphone • Cartes par offre avec statut et tarif.

## Champs et contrôles


Le code identifie l’offre. Rendre visible l’écart entre les options incluses et les options payantes. Prévoir une date de commercialisation.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code de l'offre | Oui | 3-20 caractères alphanumériques | « Ce code d'offre existe déjà » / « Le code doit contenir 3 à 20 caractères alphanumériques » |
| Libellé de l'offre | Oui | 2-120 caractères | « Le libellé de l'offre est requis » |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec la catégorie de l'offre » |
| Catégorie de l'offre | Oui | liste · Découverte, Standard, Premium, Entreprise | « La catégorie sélectionnée n'est pas valide » |
| Modules inclus | À la publication | sélection multiple | « Sélectionnez au moins un module » |
| Offre active | Oui | Oui ou non | Choisir explicitement le statut de commercialisation |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Nouvelle offre | Créer un brouillon. |
| Enregistrer | Contrôler le code. |
| Voir | Ouvrir la version. |
| Activer | Rendre sélectionnable. |
| Désactiver | Retirer des ventes futures après aperçu. |

## Règle de décision


Une désactivation commerciale ne coupe aucun module déjà couvert par un contrat. Les anciennes versions gardent leur identité.

Habilitation • Catalogue, activation sensible, aucune migration automatique.

Destinataires • Équipe commerciale à la publication.

## Exemple de travail


La formule Essentiel est remplacée par Essentiel Plus. Deux clients sont encore sous l’ancienne formule.

## Contrôles de recette

1. Un nouveau devis propose uniquement les offres commercialisables. Les deux anciens contrats conservent leurs conditions.
2. En cas de code déjà pris, proposer d’ouvrir l’offre existante ou de choisir un autre code.
3. Retirer une offre à la vente sans casser les contrats existants.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-012 · Fiche offre
- BP-SA1-004 · Liste des accords commerciaux

---

# Fiche offre


BP-SA1-012  ·  INT1  /  Offres

/platform/plans/[id]

Quel sera l’impact d’un nouveau prix ou d’une option retirée ?

## Parcours et présentation


Version publiée à gauche, proposition à droite, liste des contrats concernés en dessous.

Recherche et ordre • Version, date, engagement / prochaine version en tête.

Informations à afficher • Nom, version, fréquence, limites, options, tarif.

Téléphone • Résumé des écarts de prix et options.

## Champs et contrôles


Préciser le début d’effet, les prestations, les plafonds et la fréquence. Une nouvelle version doit conserver la référence du produit.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code de l'offre | Oui | 3-20 caractères alphanumériques | « Ce code d'offre existe déjà » / « Le code doit contenir 3 à 20 caractères alphanumériques » |
| Libellé de l'offre | Oui | 2-120 caractères | « Le libellé de l'offre est requis » |
| Montant annuel (MAD) | Oui | MAD, 2 décimales, ≥ 0 | « Montant incompatible avec la catégorie de l'offre » |
| Catégorie de l'offre | Oui | liste · Découverte, Standard, Premium, Entreprise | « La catégorie sélectionnée n'est pas valide » |
| Modules inclus | À la publication | sélection multiple | « Sélectionnez au moins un module » |
| Offre active | Oui | Oui ou non | Choisir explicitement le statut de commercialisation |
| Description de l'offre | Non | 0-500 caractères | « La description dépasse 500 caractères » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Modifier | Préparer un brouillon de version. |
| Comparer | Isoler les ajouts et retraits. |
| Activer | Publier à la date annoncée. |
| Désactiver | Confirmer la portée. |
| Voir contrats | Reprendre le filtre de version. |

## Règle de décision


Un changement d’offre ne réécrit pas les prix signés. Une migration d’abonnements requiert un accord et une date propres.

Habilitation • Versionnement de l’offre, comparaison imprimable.

Destinataires • Gestionnaires des contrats touchés en cas de migration proposée.

## Exemple de travail


Le tarif passe de 12 000 à 14 000 MAD pour les futurs contrats. DEMO1 conserve ses 12 000 jusqu’au renouvellement convenu.

## Contrôles de recette

1. Comparer l’ancien abonnement et une nouvelle proposition le même jour. Vérifier les deux montants distincts.
2. Si une option obligatoire manque, signaler la dépendance et préserver la dernière version publiée.
3. Vérifier le prix proposé sur un client fictif avant publication.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-011 · Catalogue des offres
- BP-SA1-005 · Fiche accord
- BP-SA1-007 · Fiche abonnement

---

# Tickets support


BP-SA1-013  ·  INT1  /  Support

/platform/support

Quelle demande doit être traitée en premier et par qui ?

## Parcours et présentation


Files non attribuées, urgentes, en attente de réponse et résolues. Afficher priorité, dernier échange et responsable.

Recherche et ordre • Urgence, école, agent, état / urgence puis ancienneté.

Informations à afficher • Référence, client, urgence, responsable, délai, statut.

Téléphone • Priorité et responsable avant aperçu de l’objet.

## Champs et contrôles


Objet synthétique, école, catégorie, urgence, impact et coordonnées professionnelles. Demander le minimum de données utiles.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Établissement émetteur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Objet du ticket | Oui | 4-160 caractères | « L'objet du ticket est requis (4 à 160 caractères) » |
| Description du problème | Oui | 10-4000 caractères | « La description est requise (10 à 4000 caractères) » |
| Priorité | Oui | liste · Basse, Normale, Haute, Urgente | « La priorité sélectionnée n'est pas valide » |
| Catégorie du ticket | Oui | liste · Question, Incident, Demande d'évolution, Facturation, Autre | « La catégorie sélectionnée n'est pas valide » |
| Statut du ticket | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Ouvrir | Lire le fil. |
| Prendre en charge | Réserver le ticket au répondant. |
| Réaffecter | Indiquer la raison. |
| Filtrer | Isoler les attentes client. |
| Exporter | Exclure pièces et texte confidentiel. |

## Règle de décision


L’ordre privilégie l’urgence puis l’ancienneté dans la même priorité. Un ticket ne donne jamais un accès général aux dossiers scolaires.

Habilitation • Support, extraction limitée aux métadonnées autorisées.

Destinataires • Agent assigné lors de la prise en charge, demandeur après réponse.

## Exemple de travail


L’Owner signale une invitation non reçue. L’opérateur vérifie le statut, sans lire de mot de passe.

## Contrôles de recette

1. Le ticket figure dans la file du responsable et dans l’historique de la bonne école.
2. Deux agents prennent le ticket ensemble. Le second voit le premier titulaire et doit demander une réaffectation.
3. Affecter les tickets non attribués sans changer leur date initiale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-014 · Fiche ticket
- BP-SA2-008 · Onglet Support et historique

---

# Fiche ticket


BP-SA1-014  ·  INT1  /  Support

/platform/support/[id]

Comment résoudre l’incident et informer le client sans exposer les notes internes ?

## Parcours et présentation


Chronologie avec réponses client et notes privées visuellement séparées. Panneau d’impact et de résolution.

Recherche et ordre • Auteur, visibilité, période / dernier échange visible.

Informations à afficher • Objet, historique, pièces, autorisation, solution.

Téléphone • Séparer clairement « Note interne » et « Réponse au client ».

## Champs et contrôles


Le texte de réponse est distinct de la note technique. Préciser le destinataire, la preuve de résolution et la durée d’un éventuel accès autorisé.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence du ticket | Lecture | préfixe SUP + séquence | Valeur fournie par le système |
| Établissement émetteur | Oui | référence sélectionnée dans la liste autorisée | « Sélectionnez un établissement valide » |
| Objet du ticket | Oui | 4-160 caractères | « L'objet du ticket est requis (4 à 160 caractères) » |
| Description du problème | Oui | 10-4000 caractères | « La description est requise (10 à 4000 caractères) » |
| Priorité | Oui | liste · Basse, Normale, Haute, Urgente | « La priorité sélectionnée n'est pas valide » |
| Catégorie du ticket | Oui | liste · Question, Incident, Demande d'évolution, Facturation, Autre | « La catégorie sélectionnée n'est pas valide » |
| Statut du ticket | Calculé | Déduit des décisions et événements | Transition non autorisée |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Mettre à jour | Conserver l’historique. |
| Envoyer la réponse | Prévisualiser le contenu visible. |
| Marquer résolu | Retirer l’accès temporaire. |
| Rouvrir | Rattacher le nouvel incident au précédent. |

## Règle de décision


Ouvert → En traitement → Attente du client → Résolu → Clos. L’accès temporaire prend fin dès résolution ou à échéance. La réouverture n’accorde aucun nouveau mandat.

Habilitation • Réponse publique et note interne séparées, aucun export intégral par défaut.

Destinataires • Demandeur pour réponse publique, agent pour note interne.

## Exemple de travail


Après correction du contact, un nouveau lien est envoyé depuis INT2. Le ticket contient la référence de l’envoi, jamais son secret.

## Contrôles de recette

1. L’Owner reçoit uniquement la réponse publique. La note interne est absente de son fil et de ses pièces.
2. Si la livraison échoue, garder le message en échec, proposer une relance ciblée et éviter une fausse confirmation.
3. Fermer l’accès temporaire au support à la fin de l’intervention.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-013 · Tickets support
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-008 · Onglet Support et historique

---

# Paramètres plateforme


BP-SA1-015  ·  INT1  /  Paramètres

/platform/settings

Quelles valeurs la plateforme propose-t-elle aux nouvelles écoles ?

## Parcours et présentation


Rubriques identité, langue, devise, notifications, accès et validation. Comparaison avant et après en bas de page.

Recherche et ordre • Rubrique et portée / changements non enregistrés en premier.

Informations à afficher • Paramètre, périmètre, valeur, auteur, date.

Téléphone • Résumé des impacts et liste des valeurs modifiées avant confirmation.

## Champs et contrôles


Par opération, définir si un accord est requis, les deux canaux disponibles, le décideur et le suppléant. Séparer valeurs initiales et règles imposées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom de la plateforme | Oui | 2-120 caractères | « Le nom de la plateforme est requis » |
| Email de contact plateforme | Oui | format email | « L'email de contact est invalide » |
| Téléphone de contact plateforme | Non | format E.164 | « Le numéro de téléphone est invalide » |
| Locale par défaut | Oui | liste · fr, ar, en | « La locale sélectionnée n'est pas disponible » |
| Devise par défaut | Oui | liste · MAD, EUR, USD | « La devise sélectionnée n'est pas valide » |
| Modules activés par défaut | Non | sélection multiple | Vérifier la cohérence de la sélection |
| Durée d'essai (jours) | Si email | 1 à 90 jours, 7 proposés, à confirmer | « La durée d'essai doit être comprise entre 0 et 365 jours » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Prévisualiser | Lister les écoles touchées. |
| Enregistrer | Valider le périmètre et la version. |
| Annuler | Conserver la configuration en vigueur. |
| Restaurer | Préparer une nouvelle version à partir d’une ancienne. |

## Règle de décision


Une valeur par défaut s’applique aux nouvelles configurations. Toute propagation à des écoles ouvertes exige une sélection explicite. Une validation obligatoire conserve au moins un canal.

Habilitation • Configuration globale réservée, aucune valeur secrète exportée.

Destinataires • Responsables concernés si leur politique change.

## Exemple de travail


Le Super Admin active le choix direct ou email pour les nouvelles invitations. Une école existante garde sa règle locale autorisée.

## Contrôles de recette

1. Créer un brouillon école, vérifier ses valeurs, puis confirmer que l’école témoin n’a pas changé.
2. Refuser de désactiver les deux canaux si l’accord est obligatoire. Afficher l’opération concernée et conserver la configuration précédente.
3. Confirmer l’impact avant d’appliquer une règle globale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA1-011 · Catalogue des offres
- BP-SA2-009 · Créer une école
- BP-SA2-011 · Invitation propriétaire

---

# Liste des établissements


BP-SA2-001  ·  INT2  /  Établissements

/platform/schools

Quelle école nécessite une intervention et sur quel point ?

## Parcours et présentation


Barre de recherche, filtres indépendants puis liste. Badges distincts pour l’école, le propriétaire, l’ouverture des portails et le contrat.

Recherche et ordre • Code, groupe, statut, ville / nom puis code.

Informations à afficher • Code, établissement, ville, Owner, état, offre.

Téléphone • Nom, code et statuts dépliables.

## Champs et contrôles


Combiner ville, groupe et états. Les filtres actifs sont visibles et supprimables un par un. Le code distingue les homonymes.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Recherche (nom, code, ville) | Non | 2-120 caractères | « La recherche doit contenir entre 2 et 120 caractères » |
| Statut établissement | Non | Liste filtrée par état | « Ce statut n'est pas valide » |
| Statut invitation propriétaire | Non | Liste filtrée par état | « Ce statut d'invitation n'est pas valide » |
| Statut ouverture | Non | Liste filtrée par état | « Ce statut d'ouverture n'est pas valide » |
| Statut abonnement | Non | Liste filtrée par état | « Ce statut d'abonnement n'est pas valide » |
| Groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Créer une école | Choisir le formulaire court ou guidé. |
| Ouvrir | Transmettre l’identifiant de l’école. |
| Exporter CSV | Contrôler le périmètre. |
| Réinitialiser | Revenir à toutes les écoles autorisées. |

## Règle de décision


Une école active peut avoir ses portails fermés et une invitation en attente. Les statuts doivent rester séparés. La liste ne révèle aucune donnée d’élève.

Habilitation • Lecture du périmètre plateforme, export écoles sans élèves.

Destinataires • Aucun message à la recherche.

## Exemple de travail


Deux écoles nommées Atlas existent dans deux villes. Rechercher par code puis limiter aux invitations expirées.

## Contrôles de recette

1. Ouvrir la bonne fiche, revenir à la même ligne avec les filtres conservés et vérifier le nombre exporté.
2. Si aucun résultat, distinguer « Aucune école créée » de « Aucun résultat pour ces filtres ». Proposer l’action utile.
3. Rendre le motif obligatoire en cas de suspension.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA2-009 · Créer une école
- BP-SA2-010 · Assistant création école

---

# Fiche établissement


BP-SA2-002  ·  INT2  /  Établissements

/platform/schools/[id]

Peut-on suspendre ou rétablir l’école sans perdre son historique ?

## Parcours et présentation


Bandeau permanent avec nom, code, statut et actions sensibles. Six onglets partagent le même identifiant d’école.

Recherche et ordre • Onglets et chronologie / dernier changement d’état.

Informations à afficher • Identité, contrat, contacts, accès, ouverture.

Téléphone • Bandeau école fixe, action sensible dans un panneau dédié.

## Champs et contrôles


Motif obligatoire, portée, date d’effet, conséquences sur les sessions et confirmation explicite. Présenter les obstacles à la reprise.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Motif de suspension | Selon action | 10-2000 caractères | « Le motif de suspension est requis (10 à 2000 caractères) » |
| Motif de réactivation | Selon action | 10-2000 caractères | « Le motif de réactivation est requis (10 à 2000 caractères) » |
| Confirmation de suspension | Selon action | case à cocher | « Vous devez confirmer la suspension de l'établissement » |
| Confirmation de réactivation | Selon action | case à cocher | « Vous devez confirmer la réactivation de l'établissement » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Suspendre | Afficher l’impact puis demander le visa applicable. |
| Réactiver | Revérifier contrat, décision et accès. |
| Annuler | Fermer sans écriture. |
| Historique | Ouvrir la preuve. |

## Règle de décision


La suspension coupe les opérations et les accès visés sans supprimer le dossier. La reprise restaure uniquement les droits encore valides. Un paiement ne lève pas une suspension administrative.

Habilitation • Suspension et reprise sous autorisation spécifique.

Destinataires • Owner et support à la suspension ou reprise effective.

## Exemple de travail


DEMO1 est suspendue alors qu’une invitation et un mandat temporaire sont en cours.

## Contrôles de recette

1. L’ancien lien ne permet plus l’ouverture. Une session déjà ouverte ne peut plus écrire. Après reprise, le mandat expiré reste retiré.
2. Si le statut a changé depuis la consultation, présenter le nouvel état et faire confirmer de nouveau. Ne pas notifier deux fois.
3. Vérifier la cohérence des onglets sur une seule école.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-001 · Liste des établissements
- BP-SA2-003 · Onglet Vue d'ensemble
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-006 · Onglet Modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Vue d'ensemble


BP-SA2-003  ·  INT2  /  Vue d’ensemble

/platform/schools/[id]?tab=overview

Quelle entité est administrée et à quel groupe peut-elle transmettre ses données ?

## Parcours et présentation


Identité officielle, coordonnées, sites, Owner et éventuel rattachement. Aperçu de ce que le groupe recevra.

Recherche et ordre • Identité, sites, groupe / établissements liés par nom.

Informations à afficher • Statut, modules, prochaine échéance, alertes.

Téléphone • Portée partagée lisible avant consentement.

## Champs et contrôles


Séparer raison sociale et nom affiché. Le code reste stable après création. Pour un groupe, préciser les domaines, la durée et la personne qui consent.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'établissement | Oui | 2-120 caractères | « Le nom officiel de l'établissement est requis (2 à 120 caractères) » |
| Nom commercial | Non | 2-120 caractères | « Le nom commercial est invalide » |
| Code établissement | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » / « Le slug doit contenir 3 à 60 caractères alphanumériques et tirets » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Adresse | Non | 0-200 caractères | « L'adresse est invalide » |
| Email de contact | Non | format email | « L'email de contact est invalide » |
| Téléphone | Non | format E.164 | « Le numéro de téléphone est invalide » |
| Rattachement au groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » / « L'établissement est déjà rattaché à ce groupe » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Enregistrer | Montrer les champs modifiés. |
| Rattacher au groupe | Créer une proposition. |
| Retirer la proposition | Invalider l’ancien lien. |
| Consulter l’accord | Afficher sa portée. |

## Règle de décision


L’école reste indépendante jusqu’au consentement prévu. Le groupe ne reçoit que les données agrégées prévues par le mandat. Retrait et modification donnent lieu à une nouvelle trace.

Habilitation • Identité modifiable, mandat du groupe distinct.

Destinataires • Owner et propriétaire du groupe pour acceptation ou refus.

## Exemple de travail


Le groupe souhaite les effectifs et les finances. L’Owner accepte uniquement les effectifs. Faire confirmer cette nouvelle portée.

## Contrôles de recette

1. Une fois l’accord finalisé, les effectifs apparaissent dans le groupe. Aucun compte local ni donnée financière ne doit être ajouté.
2. Si l’Owner refuse, conserver la réponse et laisser l’école indépendante. Un changement de nom ne recrée pas l’école.
3. Accéder à la cause de chaque blocage.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Propriétaire et accès


BP-SA2-004  ·  INT2  /  Propriétaire et accès

/platform/schools/[id]?tab=owner

Qui représente l’établissement et comment lui remettre l’accès ?

## Parcours et présentation


Titulaire en vigueur, candidat, état de l’identité, historique des remises et bloc des actions sensibles.

Recherche et ordre • Titulaire, invitation, échéance / opération récente.

Informations à afficher • Titulaire, contact vérifié, mode, dates, état.

Téléphone • Distinguer titulaire en place et bénéficiaire proposé.

## Champs et contrôles


Afficher l’identité vérifiée, le mode de remise, l’état et l’échéance. Pour remplacer le titulaire, exiger la décision, la preuve et la date de prise d’effet.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Email du propriétaire | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Statut de l'invitation | Calculé | Déduit des décisions et événements | Transition non autorisée |
| Date d'expiration de l'invitation | Lecture | JJ/MM/AAAA | Valeur fournie par le système |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Préparer | Rechercher le compte existant. |
| Activer directement | Contrôler le mandat puis rattacher l’identité vérifiée. |
| Envoyer ou renvoyer | Produire un lien personnel. |
| Révoquer | Annuler l’invitation visée. |
| Transférer | Confirmer les deux titulaires. |

## Règle de décision


Une invitation en attente n’attribue pas la propriété. Au transfert, activer le nouveau mandat et retirer l’ancien en une seule opération. Préserver les autres fonctions autorisées.

Habilitation • Attribution sensible, jamais d’export de lien ou de secret.

Destinataires • Nouveau titulaire et sortant selon la décision du transfert.

## Exemple de travail


Ahmed possède déjà un compte Enseignant. Il devient propriétaire d’une autre école. Son compte existant reçoit uniquement le mandat de la nouvelle école.

## Contrôles de recette

1. Un compte unique présente les deux contextes. Les élèves de la première école restent invisibles dans la seconde.
2. Si le nouveau titulaire ne confirme pas à temps, l’ancien reste en place. Révoquer une invitation ne supprime aucun compte.
3. Prévoir le transfert du titulaire sans abandonner une école sans responsable.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-011 · Invitation propriétaire
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Préparation et ouverture


BP-SA2-005  ·  INT2  /  Préparation et ouverture

/platform/schools/[id]?tab=opening

Que manque-t-il avant l’accès du personnel puis des familles ?

## Parcours et présentation


Deux listes de contrôle distinctes. Pour chaque ligne, afficher l’état, le responsable, la preuve datée et le lien de correction.

Recherche et ordre • Étape, responsable, blocage / obligations non satisfaites en premier.

Informations à afficher • Prérequis, responsable, preuve, résultat, blocage.

Téléphone • Deux boutons séparés pour personnel et familles.

## Champs et contrôles


Contrôles internes proposés • identité, Owner habilité, couverture commerciale ou essai et modules cohérents. Côté familles • année ouverte, liens familiaux contrôlés, portails activés et personnes concernées.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contrôle | Oui | État et responsable | Prérequis non satisfait |
| Preuve | Selon règle | Référence datée | Pièce manquante ou périmée |
| Complément | Si retour | Texte et échéance | Préciser ce qui doit être corrigé |
| Population | Si portails | Classes et types de liens | Lien familial non vérifié |
| Confirmation | Oui | Résumé des accès ouverts | Confirmer le périmètre |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Demander un complément | Sélectionner les points et leur destinataire. |
| Recontrôler | Lire les justificatifs. |
| Approuver et activer | Ouvrir la gestion interne. |
| Ouvrir aux familles | Confirmer la population et les portails séparément. |

## Règle de décision


Préparation → Complément éventuel → Prête → Ouverte en interne → Portails ouverts selon habilitations. La confirmation de prise en charge de l’Owner et le visa de plateforme sont distincts.

Habilitation • Ouverture interne et ouverture des portails autorisées séparément.

Destinataires • Owner pour les compléments et décisions, familles seulement à la remise de leurs accès.

## Exemple de travail


L’école est prête mais deux élèves n’ont aucun parent vérifié. Demander le complément. Si la politique permet un lot partiel, n’activer que les liens validés.

## Contrôles de recette

1. Le personnel habilité peut préparer l’année avant l’accès familial. Le parent sans lien reste refusé même avec une adresse directe.
2. Si le contrat ou un module nécessaire change pendant la confirmation, annuler l’ouverture et indiquer le contrôle à reprendre.
3. Interdire l’ouverture tant qu’un contrôle obligatoire échoue.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-003 · Onglet Vue d'ensemble
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-006 · Onglet Modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-008 · Onglet Support et historique

---

# Onglet Modules


BP-SA2-006  ·  INT2  /  Modules de l’école

/platform/schools/[id]?tab=modules

Que pourra utiliser cette école après la modification ?

## Parcours et présentation


Liste par domaine avec trois valeurs distinctes pour le droit contractuel, la sélection demandée et la disponibilité effective.

Recherche et ordre • Domaine, contrat, état / changements demandés en premier.

Informations à afficher • Module, droit contractuel, activation, dépendance.

Téléphone • Interrupteurs avec cause du blocage sous chaque ligne.

## Champs et contrôles


Afficher la dépendance de chaque option, son impact sur les rôles et sa justification. Ne pas ajouter silencieusement de prestation facturable.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Modules activés (M01-M14) | Selon étape | Lots M01 à M14 du référentiel | Vérifier les prérequis et la couverture avant ouverture |
| Confirmation de la sélection | Oui | case à cocher | « Vous devez confirmer la sélection des modules » |
| Justification de la modification | Si modification | Libre (255 caractères) | « Justification requise pour la modification des modules » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Cocher | Calculer les prérequis. |
| Décocher | Lister les fonctions dépendantes. |
| Comparer | Montrer le changement net. |
| Enregistrer | Vérifier le contrat et appliquer ensemble. |
| Gérer en détail | Ouvrir la page complète. |

## Règle de décision


Le contrat pose la limite. Le module actif ouvre la possibilité d’un usage, jamais un droit individuel automatique. Un module désactivé conserve ses données et bloque les nouvelles opérations.

Habilitation • Activation technique limitée à la couverture, comparaison exportable sur droit.

Destinataires • Owner et responsables des modules touchés à l’application.

## Exemple de travail


Un Owner demande Admissions. La prestation est incluse dans son offre. Le Super Admin active le module et avertit l’Owner.

## Contrôles de recette

1. Le choix Admissions devient disponible pour les personnes autorisées de DEMO1. L’école témoin reste inchangée.
2. Si la prestation est exclue, proposer un changement commercial. Si une dépendance manque, montrer laquelle et ne rien appliquer partiellement.
3. Avertir avant de couper un module dont dépend un autre.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-012 · Gestion modules
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA1-012 · Fiche offre

---

# Onglet Abonnement et factures


BP-SA2-007  ·  INT2  /  Abonnement et factures

/platform/schools/[id]?tab=billing

Pourquoi le service est-il couvert, bientôt échu ou bloqué ?

## Parcours et présentation


Résumé de couverture puis factures de la seule école sélectionnée. Liens vers INT1 et retour à l’onglet.

Recherche et ordre • Période, devise, statut / échéance croissante.

Informations à afficher • Abonnement, échéance, numéro, solde, lien.

Téléphone • Solde et lien vers la facture avant le détail.

## Champs et contrôles


Choisir la période, la devise et le statut. Dates personnalisées obligatoires uniquement pour un intervalle libre. Montants en lecture seule.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Statut de la facture | Non | liste · Tous, Émise, Envoyée, Payée, Partiellement payée, En retard, Annulée | « Ce statut de facture n'est pas valide » |
| Période de facturation | Non | liste · Toutes, Mois courant, Trimestre courant, Année courante, Personnalisée | « Cette période n'est pas valide » |
| Début de période personnalisée | Si période libre | JJ/MM/AAAA | « La date de début de période est invalide » |
| Fin de période personnalisée | Si période libre | JJ/MM/AAAA | « La date de fin précède le début de période » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Voir l’abonnement | Ouvrir le bon terme en INT1. |
| Voir la facture | Conserver le contexte école. |
| Filtrer | Recalculer le total visible. |
| Retour | Retrouver la même période. |

## Règle de décision


L’onglet lit les données commerciales de référence. Il ne crée ni avoir ni encaissement. Afficher « Couverture à vérifier » si la source est indisponible.

Habilitation • Lecture financière uniquement, PDF contrôlé dans INT1.

Destinataires • Aucune notification à la consultation.

## Exemple de travail


Sur 12 000 MAD facturés, 4 000 sont encaissés et 1 000 crédités. L’onglet montre 7 000 de reste à payer.

## Contrôles de recette

1. Après un paiement dans INT1, rafraîchir INT2 et retrouver le même solde. Aucune facture de parent ne doit apparaître.
2. Si une facture appartient à une autre école, refuser l’accès contextualisé et ne divulguer ni titulaire ni montant.
3. Rapprocher le montant avec la facture de l’interface commerciale.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA1-007 · Fiche abonnement
- BP-SA1-009 · Fiche facture SaaS

---

# Onglet Support et historique


BP-SA2-008  ·  INT2  /  Support et historique

/platform/schools/[id]?tab=support

Quelle action explique le changement et qui l’a autorisée ?

## Parcours et présentation


Deux vues distinctes pour tickets et journal. Filtrer par période, objet, opérateur et type d’événement.

Recherche et ordre • Auteur, date, type / récent en premier.

Informations à afficher • Ticket, action, opérateur, mandat, date, fin.

Téléphone • Chronologie verticale avec motif et résultat.

## Champs et contrôles


Afficher la référence, l’heure avec fuseau, le rôle actif, la décision, la version et les valeurs avant et après autorisées. Masquer les secrets.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Deux dates | Vérifier les bornes |
| Acteur | Non | Liste habilitée | Auteur hors périmètre |
| Objet | Non | Référence ou type | Référence inaccessible |
| Événement | Non | Décision, accès, envoi, incident | Type invalide |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Voir ticket | Ouvrir le dossier dans INT1. |
| Voir preuve | Déplier l’événement sans l’éditer. |
| Filtrer | Reconstituer une chronologie. |
| Exporter | Uniquement sur droit distinct, avec masquage. |

## Règle de décision


Un ticket décrit une demande. Le journal prouve l’action. La clôture du ticket ne supprime pas la preuve ni ne vaut validation de la modification demandée.

Habilitation • Journal en lecture seule, extraction filtrée et tracée.

Destinataires • Aucun envoi au client à l’ouverture d’une preuve.

## Exemple de travail


L’Owner signale une perte d’accès. La chronologie montre une suspension et son motif. Le support explique la cause sans réactiver seul.

## Contrôles de recette

1. Relier demande, décision et action par leur référence, puis vérifier l’absence de lien secret dans l’export.
2. Si la personne ne peut pas lire une preuve, afficher la restriction sans contenu sensible. Une note interne reste interne.
3. Vérifier la fermeture d’un mandat de support expiré.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-002 · Fiche établissement
- BP-SA1-013 · Tickets support
- BP-SA1-014 · Fiche ticket

---

# Créer une école


BP-SA2-009  ·  INT2  /  Création rapide

/platform/schools/create

Comment réserver une identité d’école sans ouvrir ses accès trop tôt ?

## Parcours et présentation


Formulaire court. Afficher en haut le prospect ou l’accord d’origine. Présenter en bas les étapes qui resteront à accomplir.

Recherche et ordre • Code, nom, ville / correspondances exactes en premier.

Informations à afficher • Nom, code, ville, pays, fuseau, devise.

Téléphone • Une colonne, récapitulatif avant création.

## Champs et contrôles


Nom officiel et code uniques dans leur contexte, adresse courte vérifiée, ville et contact. Compléter pays, devise et fuseau avant ouverture. Groupe facultatif sous réserve de consentement.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'école | Oui | 2-120 caractères | « Le nom officiel de l'école est requis (2 à 120 caractères) » |
| Code établissement | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » / « Le slug doit contenir 3 à 60 caractères alphanumériques et tirets » |
| Ville | Non | 2-80 caractères | « La ville est invalide » |
| Email de contact | Non | format email | « L'email de contact est invalide » |
| Rattachement au groupe | Non | référence sélectionnée dans la liste autorisée | « Ce groupe n'existe pas » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Vérifier les doublons | Rechercher les codes et identités proches. |
| Créer l’école | Enregistrer en préparation. |
| Annuler | Revenir au point d’entrée. |
| Passer en mode guidé | Reprendre les saisies. |

## Règle de décision


L’identifiant interne reste stable si le nom change. Créer la fiche ne valide ni l’abonnement ni les portails. Les informations héritées ont une source visible.

Habilitation • Création autorisée, invitation jamais implicite.

Destinataires • Opérateur interne si l’école reste à compléter.

## Exemple de travail


Le prospect DEMO1 est converti avec le code DEMO1-CASA. L’opérateur ne connaît pas encore le titulaire.

## Contrôles de recette

1. La fiche existe une seule fois en préparation. Le bloc Owner affiche « À désigner ». Aucun email ni compte d’élève n’est généré.
2. Si la connexion tombe après confirmation, rechercher la demande par sa référence avant de proposer de recommencer.
3. Refuser un code déjà utilisé sans perdre la saisie.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-010 · Assistant création école
- BP-SA2-002 · Fiche établissement
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA1-003 · Fiche prospect

---

# Assistant création école


BP-SA2-010  ·  INT2  /  Assistant de création

/platform/schools/create/wizard

Comment préparer une école en plusieurs séances ?

## Parcours et présentation


Étapes numérotées pour identité, couverture et modules, Owner, puis récapitulatif. Afficher le dernier enregistrement et les éléments non validés.

Recherche et ordre • Étapes par ordre de dépendance / anomalies d’abord.

Informations à afficher • Étape, données saisies, anomalies, récapitulatif.

Téléphone • Progression, retour et sauvegarde du brouillon toujours accessibles.

## Champs et contrôles


Reporter les données du brouillon, marquer les changements depuis la dernière visite et réévaluer les étapes dépendantes après toute modification.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Nom officiel de l'école (étape 1) | Oui | 2-120 caractères | « Le nom officiel de l'école est requis (2 à 120 caractères) » |
| Code établissement (étape 1) | Oui | Majuscules, chiffres, tirets, 3-20 | Code unique de 3 à 20 caractères, tirets autorisés |
| Adresse courte (étape 1) | Oui | minuscules, chiffres, tirets, 3-60 | « Cette adresse courte est déjà utilisée » |
| Ville (étape 1) | Non | 2-80 caractères | « La ville est invalide » |
| Modules activés (étape 2) | Non | sélection multiple · M01, M02, M03, M04, M05, M06, M07, M08, M09, M10, M11, M12, M13, M14 | Vérifier les dépendances de la sélection |
| Email du propriétaire (étape 3) | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire (étape 3) | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Confirmation de la création (étape 4) | Oui | case à cocher | « Vous devez confirmer la création de l'école » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Suivant | Contrôler l’étape. |
| Précédent | Garder les champs. |
| Enregistrer et quitter | Reprendre par référence. |
| Finaliser | Créer ou compléter la même école. |
| Abandonner | Confirmer la suppression du seul brouillon isolé. |

## Règle de décision


Les modes court et guidé partagent une référence. Une étape terminée peut redevenir à vérifier si l’offre, le propriétaire ou les modules changent.

Habilitation • Même droit de création que le formulaire court.

Destinataires • Responsable de la prochaine étape après finalisation.

## Exemple de travail


Le Super Admin quitte à l’étape Owner. L’offre change pendant son absence. À la reprise, les options devenues indisponibles sont signalées.

## Contrôles de recette

1. Le résumé montre les valeurs définitives et les points bloquants. Le double clic ne crée ni école ni invitation en double.
2. En cas de modification concurrente, demander une comparaison. Revenir à l’étape fautive sans effacer les autres champs.
3. Reprendre le brouillon au bon écran sans créer une seconde école.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-009 · Créer une école
- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-012 · Gestion modules

---

# Invitation propriétaire


BP-SA2-011  ·  INT2  /  Remise de l’accès Owner

/platform/schools/[id]/invite

Faut-il envoyer une invitation ou activer directement ?

## Parcours et présentation


Rappel de l’école et du destinataire, choix du canal, aperçu des conséquences et historique de remise.

Recherche et ordre • Historique par émission / lien en vigueur en tête.

Informations à afficher • Owner, adresse, activation, validité, état.

Téléphone • Canal et adresse masquée au-dessus du bouton de confirmation.

## Champs et contrôles


En email, préciser l’adresse vérifiée et la validité. En direct, enregistrer la vérification d’identité et le motif du mode choisi. Ne jamais demander le mot de passe d’un compte existant.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Email du propriétaire | Si email | format email | Vérifier le destinataire avant envoi |
| Nom du propriétaire | Oui | 2-120 caractères | « Le nom du propriétaire est requis (2 à 120 caractères) » |
| Durée d'expiration (jours) | Si email | 1 à 90 jours, 7 proposés, à confirmer | « La durée d'expiration doit être comprise entre 1 et 90 jours » |
| Lien sécurisé de l'invitation | Email | Lien individuel transmis au destinataire | Lien expiré ou déjà utilisé |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Envoyer | Produire une invitation unique. |
| Renvoyer | Invalider la précédente. |
| Révoquer | Fermer le lien non utilisé. |
| Activer directement | Attribuer le mandat après contrôle. |
| Retour | Retrouver la fiche Owner. |

## Règle de décision


Email • le bénéficiaire s’identifie et accepte la bonne école. Direct • aucune boîte mail obligatoire pour la remise, accès initial sécurisé et personnel. Si un visa est requis, choisir le canal ne le remplace pas.

Habilitation • Droit de remise, aucune copie durable du lien dans le journal.

Destinataires • Destinataire désigné en mode email, accusé interne en mode direct.

## Exemple de travail


Ahmed dispose d’un compte vérifié. L’opérateur choisit Direct. Ahmed retrouve DEMO1 après actualisation. Dans un dossier distinct, tester Email avec un lien expiré.

## Contrôles de recette

1. Vérifier qu’une activation directe n’émet pas d’invitation et qu’un lien consommé une fois ne permet aucune nouvelle affectation.
2. Si l’email échoue, conserver l’état « Envoi échoué ». Ne jamais basculer automatiquement en activation directe. Une invitation expirée exige une nouvelle émission.
3. Permettre le choix direct ou email et invalider les anciens liens après renvoi.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-004 · Onglet Propriétaire et accès
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-008 · Onglet Support et historique

---

# Gestion modules


BP-SA2-012  ·  INT2  /  Configuration détaillée

/platform/schools/[id]/modules

Comment modifier plusieurs options sans introduire une incohérence ?

## Parcours et présentation


Catalogue filtrable, détail de la sélection, dépendances, impacts et synthèse avant confirmation. Afficher le nom de l’école sur chaque étape.

Recherche et ordre • Module, inclus ou exclu, prérequis / conflits d’abord.

Informations à afficher • École, module, plan, dépendance, état effectif.

Téléphone • Liste des ajouts et retraits en deux groupes avant validation.

## Champs et contrôles


Pour chaque ligne, afficher code, intitulé, couverture, état demandé, état effectif et motif de blocage. Distinguer les lots commerciaux des fonctions du catalogue.
| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Modules activés (M01-M14) | Selon étape | Lots M01 à M14 du référentiel | Vérifier les prérequis et la couverture avant ouverture |
| Confirmation de la sélection | Oui | case à cocher | « Vous devez confirmer la sélection des modules » |
| Justification de la modification | Si modification | Libre (255 caractères) | « Justification requise pour la modification des modules » |

## Boutons et effets

| Commande | Résultat attendu |
|---|---|
| Simuler | Calculer les dépendances. |
| Ajouter les prérequis | Demander confirmation du lot. |
| Restaurer la sélection | Annuler les changements locaux. |
| Enregistrer | Appliquer la version contrôlée. |
| Retour | Ouvrir l’onglet Modules. |

## Règle de décision


La page et l’onglet modifient une même sélection. Une école en préparation peut rester sans module. La politique d’ouverture définit les exigences de mise en service. Une désactivation bloque l’usage sans effacement.

Habilitation • Même droit que l’onglet Modules, aucun contournement par le lien direct.

Destinataires • Owner après enregistrement effectif du lot.

## Exemple de travail


Un lot B requiert A. Sélectionner B seul signale A. Retirer A alors que B reste demandé doit bloquer la confirmation. Les lettres illustrent la règle.

## Contrôles de recette

1. Après accord sur A et B, recharger la page puis l’onglet. Les deux affichent les mêmes options et une seule trace de modification.
2. Si le contrat change après la simulation, refuser la sauvegarde devenue obsolète. Montrer le nouvel écart et conserver les choix encore possibles.
3. Vérifier le refus dans les sessions déjà ouvertes après retrait.
4. Rejouer les cinq essais communs de la fiche « Règles et arbitrages ».

## Continuer vers

- BP-SA2-006 · Onglet Modules
- BP-SA2-005 · Onglet Préparation et ouverture
- BP-SA2-007 · Onglet Abonnement et factures
- BP-SA1-012 · Fiche offre


---

# R02 — Propriétaire du groupe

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


---

# R03 — Directeur du groupe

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


---

# R04 — Responsable pédagogique du groupe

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


---

# R05 — Responsable financier du groupe

# Responsable financier du groupe

R05 · group_finance · Espace groupe scolaire · Version 3 pour examen

Le responsable financier du groupe consolide les encaissements des écoles consenties, rapproche les totaux transmis avec les soldes, demande la justification des écarts aux finances locales et valide les écritures de consolidation du groupe. Il ne facture ni n’encaisse pour une école, ne consulte aucun dossier de famille et ne mélange jamais les devises sans règle de conversion.

## Identité du rôle

| Élément | Définition pour R05 |
|---|---|
| Numéro et identifiant | R05 · `group_finance` |
| Espace | Groupe scolaire (`/group/finance`) |
| Objectif principal | Consolidation financière fiable : facturé, encaissé, impayé et recouvrement par école et par devise ; validation des écritures de consolidation ; dérogations financières bornées |
| Supérieur éventuel | Propriétaire du groupe (R02) |
| Collaborateurs | Responsables financiers des écoles (R12), directeur du groupe (R03), auditeur (R07) |
| Personnes supervisées | Aucun mandat de groupe ; coordination fonctionnelle des R12 sur les rapprochements demandés |
| Relations externes | Owners et R12 des écoles consenties |

## Responsabilités

- **Principales** : lire les consolidations financières consenties par école, période et devise ; rapprocher les totaux transmis avec les soldes déclarés ; exiger la justification des écarts ; valider les écritures de consolidation du groupe qui ne sont pas les siennes ; préparer les dérogations financières dans les bornes déléguées ; exporter les états financiers du domaine.
- **Secondaires** : état daté distinguant montants confirmés et montants à vérifier ; signalement des périodes non clôturées comme provisoires.
- **Cumulable** avec R12 local d’une école : les validations de consolidation de groupe et les écritures d’école restent deux contextes et deux traces distincts.
- **Interdits** : gérer les mandats, publier une politique commune, demander un rattachement, gérer les admissions et la RH, consulter une donnée pédagogique individuelle, valider sa propre écriture, additionner des devises sans règle de conversion.

## Cycle de vie du rôle

Attribution par R02 (écoles et devise ou devises couvertes, dates, plafond de consolidation validable) ; activation directe ou email selon la politique ; suspension et révocation par R02 — les écritures en attente de validation par le titulaire sont réaffectées, jamais validées automatiquement ; les champs obligatoires (période, devise, motif d’écart) restent exigés à chaque consolidation.

## Première connexion

Arrivée sur `/group` restreinte aux finances : facturé, encaissé, impayés, taux de recouvrement, écritures en attente de sa validation, alertes d’impayés. « Mes rôles » distingue le contexte groupe des contextes d’école ; changer de contexte avec un rapprochement en cours propose l’enregistrement du brouillon de travail.

## Navigation complète

Tableau de bord groupe (vues financières), Finance groupe, Politiques communes (lecture et dérogations financières), Export CSV groupe (domaine finance). Aucun écran Admissions, RH, Comunicación ni mandats.

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : consolidation de l’école unique ; la validation de consolidation reste distincte des écritures d’école même si la même personne cumule R05 et R12.
- **Groupe moyen** : rapprochement école par école, écarts instruits avec les R12.
- **Grand groupe** : états par devise et par école, seuils d’écart configurés, validations déléguées bornées en montant.

## Le cas filé Horizon Démonstration

Trimestre clos le 31/12/2026, DEMO1 en MAD : facturé 1 240 000 MAD, encaissé 1 050 000 MAD, impayé 190 000 MAD. Salma (R05) rapproche ces totaux avec le solde déclaré par la finance de DEMO1 : écart de 0 MAD, état confirmé. DEMO2 n’a pas consenti les finances : exclue nommément. Une écriture de consolidation de 190 000 MAD préparée par le directeur du groupe est validée par Salma ; sa propre écriture de régularisation, elle, est validée par Karim.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues financières) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (domaine finance) |
| Finance groupe | AUTORISÉ (consenti) | Écritures de consolidation : préparer | CONDITIONNEL (brouillon de consolidation) | Valider : CONDITIONNEL (hors demande propre, plafond du mandat) | INTERDIT | AUTORISÉ (consenti) |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Dérogations financières | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL (bornes) | Accorder : CONDITIONNEL (borne R02) | Retirer dans la borne : CONDITIONNEL | NON APPLICABLE |
| Admissions, RH, pédagogie individuelle | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Mandats et rattachements | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Validation d’écriture de consolidation et accord de dérogation hors borne : canaux email/directe selon la politique du groupe, une seule décision valable, revérification des droits et du plafond au moment de l’action. Lecture et export confirmé dans la page : hors validation.

## Décision, exécution et notification

Référence unique par écriture de consolidation ; états Préparée → En validation → Validée ou Refusée → Publiée au tableau de bord ; un échec d’exécution laisse l’écriture « À exécuter » sans doublon ; journal avec auteur, rôle, école, devise, montants avant/après, motif et destinataires.

## Règles monétaires

Un total par devise uniquement. Une consolidation multi-devises exige une règle de conversion configurée (taux, source, date) validée par R02 ; à défaut, refus explicite. Une période non clôturée est marquée provisoire dans chaque état qui l’utilise.

---

# Règles de lecture et de recette

Contrat commun et cinq essais transversaux : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R05

- La validation de consolidation par R05 est bornée par un plafond configurable du mandat (montant et devise) : au-delà, transmission à R02. La valeur du plafond est une décision du propriétaire du groupe, pas un tarif du produit.
- R02 et R05 partagent `group.finance.validate` avec la même règle de séparation : jamais sur sa propre demande.

## Origine et suivi

Blueprint §05-R05, §09 ; V2 fiche « Responsable financier du groupe ». Suivi V3 : R05 produit pour examen après R04.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé chiffré |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 4 fiches BP-GRP suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-004 ; taux de recouvrement |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de validation |
| 19 Calculs | Règles monétaires et impayé |
| 20 Permissions | Matrice ; rubrique Permissions |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal ; écritures validées |
| 28 Exports | BP-GRP-011 (domaine finance) |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels sont le facturé, l’encaissé et l’impayé par école et par devise, et quelles écritures attendent ma validation ?

## Définition et objectif

Vue financière du pilotage pour R05 : indicateurs par école consentie, écritures de consolidation en attente, écarts à instruire. Aucune écriture d’école ne se valide ici.

## Parcours et présentation

Cartes facturé/encaissé/impayé par devise, tableau par école, file des écritures en attente et des écarts.

Recherche et ordre • Écart décroissant, échéance de validation.

Informations à afficher • Facturé total, encaissé total, impayés, taux de recouvrement, rattachements financiers.

Téléphone • Cartes par devise et école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Clôturée ou provisoire signalée | Non clôturée : mention provisoire obligatoire |
| Devise | Oui | Une par total | Multi-devises sans règle : refus |
| École | Non | Consentement finance | Hors domaine : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la finance | Détail même période et devise | Consentement requis |
| Valider une écriture | File des consolidations en attente | Hors demande propre ; plafond du mandat |
| Exporter | Export finance | Droit du domaine |

## Règle de décision

Taux de recouvrement = encaissé confirmé / facturé confirmé sur la période, par école et devise ; base nulle : « Non calculable ».

Habilitation • Lecture financière consentie ; validation bornée en file dédiée.

Destinataires • Interne ; alertes d’impayés selon la politique.

## Permissions, cumul et délégations

Le cumul R12 local ne rend aucune écriture d’école validable en contexte groupe.

## Validation directe et par email

Consultation hors validation ; les validations ouvertes suivent la politique du groupe.

## Variantes selon la taille

École unique : ses devises et périodes. Grand groupe : écarts triés et écoles exclues nommées.

## Exemple de travail

DEMO1 T1 : 1 240 000 MAD facturés, 1 050 000 MAD encaissés, recouvrement 84,7 %. DEMO2 exclue (non consenti).

## Erreurs, notifications, historique et mobile

Période provisoire marquée partout. Notifications d’écarts selon seuils. Historique des validations. Mobile : cartes.

## Contrôles de recette

1. Base de facturé nulle : « Non calculable », jamais 0 %.
2. Période non clôturée : mention provisoire sur cartes et exports.
3. Sa propre écriture en file : validation refusée avec le motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe
- BP-GRP-011 · Export CSV groupe

---

# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Comment rapprocher les totaux de chaque école, instruire les écarts et valider les consolidations dans le plafond de mon mandat ?

## Définition et objectif

Écran de travail de R05 : consolidations par école, période et devise ; rapprochement avec les soldes déclarés ; justification des écarts avec les R12 ; préparation et validation des écritures de consolidation du groupe.

## Parcours et présentation

Tableau des consolidations avec statut confirmé/provisoire, écart avec le solde déclaré et justification attendue ; file des écritures de consolidation préparées, en validation, validées.

Recherche et ordre • Écart décroissant, statut.

Informations à afficher • École, devise, facturé, encaissé, impayé, écart, statut de période.

Téléphone • Cartes par école, écart en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | JJ/MM/AAAA bornes incluses | Fin avant début refusée |
| Devise | Oui | Une par consolidation | Multi-devises sans règle de conversion refusée |
| Écriture de consolidation : libellé | Oui | 4 à 160 caractères | Libellé requis |
| Montant de consolidation | Oui | Décimal > 0 dans la devise, ≤ plafond du mandat pour valider | Au-delà du plafond : transmission à R02 |
| Justification d’écart | Oui si écart | 10 à 1 000 caractères | « La justification de l’écart est requise » |
| Motif de refus | Oui si refus | 10 à 1 000 caractères | Refus non motivé impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer une consolidation | Crée l’écriture en brouillon référencée | Aucun effet sur les totaux tant qu’elle n’est pas validée |
| Valider écriture | Valide et publie la consolidation au tableau de bord | Hors demande propre ; ≤ plafond ; confirmation avec motif si écart |
| Refuser | Renvoie l’écriture avec motif au préparateur | L’écriture reste consultable, jamais supprimée |
| Demander une justification | Transmet l’écart au R12 de l’école | Réponse versée au rapprochement, datée |
| Exporter CSV | États confirmés et provisoires distingués | Droit d’export finance ; périmètre confirmé |

## Règle de décision

Impayé = facturé confirmé − encaissements confirmés − avoirs validés, par école et devise, période provisoire signalée. Valider une consolidation fige le chiffre de groupe ; elle ne corrige aucune écriture d’école, qui se corrige dans l’école par R12.

Habilitation • Lire et exporter ; préparer et valider les consolidations dans le plafond, hors demande propre.

Destinataires • R12 de l’école sur les écarts demandés ; R02 au-delà du plafond et sur les refus ; Owner touché après validation publiée.

## Permissions, cumul et délégations

R05 valide les consolidations d’autrui dans son plafond. R02 valide les siennes et celles au-delà du plafond de R05. Le cumul R12 ne change ni le plafond ni la séparation.

## Validation directe et par email

Validation selon la configuration du groupe (directe ou email). Préparer et exporter sont des actions confirmées dans la page, pas des visas.

## Variantes selon la taille

École unique : consolidation d’une devise et d’une école. Grand groupe : rapprochements par école, seuils d’écart et plafonds par mandat.

## Exemple de travail

Écart de 12 500 MAD entre encaissé transmis (1 050 000 MAD) et solde déclaré (1 037 500 MAD) : Salma demande la justification au R12, reçoit « chèque en attente de compensation, référence … », verse la réponse au rapprochement et valide la consolidation à 1 050 000 MAD confirmés avec l’écart justifié joint.

## Erreurs, notifications, historique et mobile

École sans remontée : ligne « Données indisponibles » exclue des totaux. Double validation : second clic = même résultat. Notifications : R12 sur écarts, préparateur sur refus, R02 au-delà du plafond. Historique complet des écritures. Mobile : cartes, validation en panneau avec motif.

## Contrôles de recette

1. Valider au montant égal au plafond et un centime au-dessus : le premier passe, le second part à R02.
2. Valider sa propre écriture : refus de séparation.
3. Période non clôturée : état provisoire sur l’écriture, le tableau et l’export.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-007 · Politiques communes
- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles financières communes lire, et quelles dérogations bornées traiter ?

## Définition et objectif

Lecture des politiques communes (dont financières) et gestion des dérogations financières locales dans les bornes déléguées par R02. R05 ne publie aucune politique.

## Parcours et présentation

Politiques en vigueur et versions, demandes de dérogation financière par école avec montants bornés.

Recherche et ordre • Demandes en attente en tête.

Informations à afficher • Politique, version, portée, dates, demandes.

Téléphone • Cartes politique/demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Oui (dérogation) | Portée de la politique | Hors portée refusé |
| Montant concerné | Oui si financier | Décimal dans la devise de l’école, ≤ borne déléguée | Au-delà : transmission à R02 |
| Dates | Oui | Incluses | Incohérentes refusées |
| Motif | Oui | 10 à 1 000 caractères | Motif requis |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions | Lecture seule |
| Préparer / accorder une dérogation | Décision dans la borne déléguée | Hors borne : transmission à R02 |
| Refuser | Refus motivé | Notification à l’école |
| Transmettre un projet financier | Projet à R02 | Aucun effet avant publication |

## Règle de décision

La dérogation ne vaut que pour l’école, le montant maximal et les dates nommés ; au-delà du montant ou de la date, la règle commune reprend.

Habilitation • Lire ; dérogations financières bornées ; publier : INTERDIT.

Destinataires • École concernée ; R02 sur les transmissions.

## Permissions, cumul et délégations

Borne (montant, devise, durée) affichée avant chaque accord ; le cumul local ne modifie pas la borne de groupe.

## Validation directe et par email

Accord de borne : directe confirmée. Hors borne : visa R02 selon le canal configuré.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : bornes par devise et file de transmissions.

## Exemple de travail

Borne : 50 000 MAD maximum, 30 jours. Une dérogation de 45 000 MAD sur 20 jours est accordée ; une de 80 000 MAD part à Karim.

## Erreurs, notifications, historique et mobile

Montant hors borne nommé au refus de l’accord local. Expiration automatique. Notifications aux écoles et à R02. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Dérogation égale à la borne : accordée ; au-dessus : transmission.
2. Dépassement de montant en cours de dérogation : retour à la règle commune signalé, jamais d’extension silencieuse.
3. Publication tentée par R05 : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état financier télécharger, confirmé ou provisoire, sur quel périmètre relu ?

## Définition et objectif

Export des consolidations financières par école et devise, avec statuts confirmé/provisoire et en-tête de périmètre. Domaine finance uniquement pour R05.

## Parcours et présentation

Domaine finance, écoles consenties, période, colonnes facturé/encaissé/impayé/écart/statut, aperçu, récapitulatif.

Recherche et ordre • Période, devise / aperçus prêts.

Informations à afficher • Période, écoles, devise, colonnes, lignes, statuts.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Finance pour R05 | Autre domaine absent des choix |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par fichier de totaux | Mixte sans règle refusé |
| Écoles | Oui | Consentement finance | Retirée : exclue au récapitulatif |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Lignes du périmètre exact avec statuts | Droit de lecture finance |
| Exporter CSV | Périmètre recalculé, lignes confirmées, téléchargement | Droit d’export finance |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; chaque ligne porte son statut confirmé ou provisoire ; l’en-tête nomme les exclusions.

Habilitation • `group.finance.export` seulement.

Destinataires • Aucun envoi ; export journalisé.

## Permissions, cumul et délégations

Aucun autre domaine. Le cumul R12 relève du contexte école pour les exports d’école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions par école et par devise nommées.

## Exemple de travail

Export T1 MAD : DEMO1 confirmé 1 240 000 / 1 050 000 / 190 000 ; DEMO2 exclue (non consenti) dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Statut provisoire présent sur les lignes non clôturées du fichier.
2. Retrait de consentement entre aperçu et export : exclusion récitée avant téléchargement.
3. Autre domaine par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-004 · Finance groupe


---

# R06 — Responsable administratif du groupe

# Responsable administratif du groupe

R06 · group_administration · Espace groupe scolaire · Version 3 pour examen

Le responsable administratif du groupe prépare la rentrée à l’échelle du groupe : il recense les capacités, les dossiers incomplets et les besoins en personnel, fait compléter les manques par les services locaux, et transmet à la direction une liste datée des points bloquants avec responsables. Il publie les annonces administratives et exporte les états d’admissions et de RH consentis ; il ne décide aucune admission nominative et n’accède à aucune donnée financière.

## Identité du rôle

| Élément | Définition pour R06 |
|---|---|
| Numéro et identifiant | R06 · `group_administration` |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Consolider l’administration : admissions agrégées, RH agrégée, communication administrative, points bloquants de rentrée suivis avec les écoles |
| Supérieur éventuel | Propriétaire du groupe (R02) ; coordination avec R03 |
| Collaborateurs | Responsables admissions (R15) et RH (R16) des écoles, secrétaire du groupe (R08), directeurs locaux |
| Relations externes | Families via les secrétariats des écoles (aucun contact direct hors mandat) |

## Responsabilités

- **Principales** : lire admissions et RH agrégés consentis ; recenser capacités, dossiers incomplets et besoins en personnel par école ; relancer les services locaux pour compléter les manques avec échéances ; transmettre la liste des points bloquants (responsable, date) à R03/R02 ; publier les annonces administratives de groupe ; exporter admissions et RH agrégés.
- **Secondaires** : suivi des échéances de contrats en agrégats, préparation des rentrées et passages d’année à l’échelle du groupe.
- **Cumulable** avec un rôle local administratif (R13–R16) : contextes séparés ; un transfert de candidature entre écoles conserve son origine et exige l’accord prévu côté école destinataire.
- **Interdits** : gérer les mandats, publier une politique commune, demander ou décider un rattachement, accéder aux finances, consulter une fiche salariale ou un dossier nominatif d’admission au titre du groupe.

## Cycle de vie du rôle

Attribution par R02 sur les domaines admissions et RH consentis ; activation directe ou email ; suspension/révocation par R02 — les relances en cours sont réaffectées à R08 ou au successeur ; champs obligatoires (école, échéance, responsable local) exigés pour chaque point bloquant créé.

## Première connexion

Arrivée sur le tableau de bord restreint à l’administratif : admissions en cours, dossiers incomplets signalés, annonces récentes, échéances de contrats en agrégats. Les écoles sans remontée sont nommées « non renseignées ».

## Navigation complète

Tableau de bord groupe, Admissions groupe, RH groupe, Communication groupe, Politiques communes (lecture), Export CSV groupe (admissions, RH). Aucun accès Finance, mandats, rattachements en décision, pédagogie détaillée.

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : préparation de sa rentrée, souvent en cumul avec le rôle local correspondant — traces distinctes.
- **Groupe moyen** : recensement comparé des capacités et des manques.
- **Grand groupe** : liste de points bloquants priorisée par échéance, instruite avec R08.

## Le cas filé Horizon Démonstration

Préparation de la rentrée 2027-2028 : DEMO1 déclare 96 places en 6e pour 141 candidatures et 18 dossiers incomplets ; DEMO2 déclare 2 postes enseignants vacants. R06 relance les admissions de DEMO1 (échéance 20/01/2027) et la RH de DEMO2, puis transmet à Karim et au directeur du groupe la liste des points bloquants avec responsables et dates. Aucune candidature n’a été transférée sans accord de l’école d’origine.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues administratives) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (admissions/RH) |
| Admissions groupe | AUTORISÉ (agrégats) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (consenti) |
| RH groupe | AUTORISÉ (agrégats) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (sans données individuelles) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Publier : AUTORISÉ après récapitulatif | Archiver ses brouillons : AUTORISÉ | NON APPLICABLE |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Finance groupe | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Mandats et rattachements | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Journal d’audit | AUTORISÉ (ses actions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Aucune validation métier propre à R06 (pas de politique, pas de mandat, pas de rattachement). Les transmissions à R02/R03 (points bloquants) sont des demandes tracées, pas des visas au sens des deux canaux ; l’export est confirmé dans la page.

## Décision, exécution et notification

Chaque point bloquant reçoit une référence, un responsable local nommé, une échéance et un état (ouvert, en réponse, résolu, transmis à la direction). Les relances sont journalisées ; une réponse locale ne modifie la consolidation qu’après sa propre validation côté école.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R06

Aucun arbitrage nouveau ; les transferts de candidatures entre écoles restent soumis à l’accord de l’école d’origine et de destination (circuit admissions côté école).

## Origine et suivi

Blueprint §05-R06, §09 ; V2 fiche « Responsable administratif du groupe ». Suivi V3 : R06 produit pour examen après R05.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 6 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 vues administratives |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations par action |
| 19 Calculs | Règles de rentrée et d’agrégation |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation des fiches |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Journal et points bloquants |
| 28 Exports | BP-GRP-011 admissions/RH |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers incomplets, quelles capacités et quelles échéances administratives bloquent la rentrée ?

## Définition et objectif

Vue administrative du pilotage : admissions en cours, dossiers incomplets par école, besoins en personnel, annonces récentes, points bloquants datés.

## Parcours et présentation

Cartes admissions/RH, tableau des écoles, file des points bloquants avec responsable local et échéance.

Recherche et ordre • Échéance croissante des points bloquants.

Informations à afficher • Établissements, admissions en cours, effectif personnel, annonces récentes.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions/RH | Hors domaine : absente |
| Période de rentrée | Oui | Campagne en cours | Close : lecture seule signalée |
| Responsable local | Pour un point bloquant | Personne identifiée côté école | Sans responsable : point non transmissible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les admissions | Détail agrégé même période | Aucun dossier nominatif |
| Créer un point bloquant | Demande datée au service local | Référence créée, notification au service |
| Exporter | États admissions/RH | Droit du domaine à l’écran d’export |

## Règle de décision

Un point bloquant sans responsable local nommé ni échéance n’est pas transmis : il reste en préparation chez R06.

Habilitation • Lecture et préparation administratives ; aucune validation métier.

Destinataires • Services locaux sur leurs points ; R03/R02 sur la liste transmise.

## Permissions, cumul et délégations

Périmètre administratif consenti seulement ; le cumul local ne rend aucun dossier individuel visible en contexte groupe.

## Validation directe et par email

NON APPLICABLE — préparation et consultation ; les réponses locales sont validées côté école.

## Variantes selon la taille

École unique : sa préparation de rentrée. Grand groupe : points bloquants priorisés et transmis en liste unique.

## Exemple de travail

18 dossiers incomplets à DEMO1 (pièces manquantes) : point bloquant daté au 20/01/2027 vers les admissions de DEMO1, transmis à la direction dans la liste de rentrée.

## Erreurs, notifications, historique et mobile

École non renseignée nommée, jamais zéro. Notifications aux services locaux et à la direction. Historique des points conservé. Mobile : cartes.

## Contrôles de recette

1. Point sans responsable : transmission impossible, préparation conservée.
2. Réponse locale reçue : consolidation mise à jour à sa validation côté école.
3. Export égal au filtre affiché.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quelles capacités, candidatures et pièces manquantes par école pour boucler la rentrée ?

## Définition et objectif

Agrégats d’admissions consentis pour la préparation des rentrées : capacités, candidatures, admis, dossiers incomplets en volume. Les dossiers nominatifs et les décisions restent dans les écoles.

## Parcours et présentation

Tableau école × niveau avec volumes de dossiers incomplets, filtres statut et campagne.

Recherche et ordre • Dossiers incomplets décroissants.

Informations à afficher • École, niveau, capacité, candidatures, admis, places, incomplets.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement admissions | Hors domaine absente |
| Niveau | Non | Déclaré | Non enseigné signalé |
| Statut / complétude | Non | Volumes par statut, incomplets comptés | Statut invalide refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Aucun nom de candidat |
| Exporter CSV | Volumes filtrés | Droit d’export admissions ; lignes confirmées |
| Filtrer par statut | Volumes du statut | Pagination réinitialisée |

## Règle de décision

Un transfert de candidature entre écoles conserve l’école d’origine dans le volume et exige l’accord des deux écoles avant tout comptage côté destination.

Habilitation • Lire et exporter les agrégats consentis.

Destinataires • Services admissions locaux sur les relances ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucune décision d’admission au titre du groupe ; le cumul local s’exerce en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : sa campagne. Grand groupe : incomplets et tensions comparés par niveau commun.

## Exemple de travail

DEMO1 6e : 96 places, 141 candidatures, 18 dossiers incomplets en volume. Aucun nom n’apparaît à l’écran de groupe.

## Erreurs, notifications, historique et mobile

Campagne non ouverte : mention dédiée. Relances tracées vers les services. Exports journalisés. Mobile : cartes.

## Contrôles de recette

1. Export sans aucun nom ni identifiant de candidat (fichier témoin).
2. Transfert sans accord : volume inchangé côté destination.
3. École hors domaine : exclue et nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce administrative de rentrée publier, à quelles écoles et à quels destinataires comptés ?

## Définition et objectif

Annonces administratives du groupe (calendriers de rentrée, campagnes de dossiers, échéances communes) avec récapitulatif des destinataires par école.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |
| Date / priorité | Oui | Futur ou aujourd’hui | Valeurs invalides refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Droit de publication |
| Brouillon | Conserve sans publier | Jamais visible |
| Voir annonce | Détail et résultats | Lecture seule |

## Règle de décision

Publier fige texte, écoles et nombres ; un correctif donne une nouvelle annonce liée.

Habilitation • Créer et publier les annonces administratives.

Destinataires • Écoles cibles ; auteur en échec partiel.

## Permissions, cumul et délégations

Annonces administratives seulement ; le reste suit les domaines compétents.

## Validation directe et par email

Publication directe après récapitulatif ; visa éventuel selon la politique du groupe.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

« Dossiers de réinscription à compléter avant le 28/02/2027 » : destinataires comptés par école avant envoi.

## Erreurs, notifications, historique et mobile

Échec par école visible. Double clic sans doublon. Notifications aux cibles. Historique conservé. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Cible retirée pendant la rédaction : blocage, texte conservé.
2. Publication avec récapitulatif non lu : impossible, la confirmation exige l’affichage des nombres.
3. Échec partiel relancé sans republier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Quels besoins en personnel et échéances agrégées suivre pour la rentrée, sans aucune fiche individuelle ?

## Définition et objectif

Agrégats RH consentis : effectifs, postes vacants, besoins déclarés, échéances de contrats en volumes. Aucun dossier salarié, contrat ou élément de paie n’est lisible au groupe.

## Parcours et présentation

Tableau par école et service avec vacants et échéances en volumes.

Recherche et ordre • Vacants et échéances proches en tête.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Consentement RH | Hors domaine absente |
| Service | Non | Déclaré | Inconnu : message dédié |
| Période | Oui | Date de référence | Bornes refusées si incohérentes |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Exporter CSV | Agrégats filtrés | Droit d’export RH ; sans noms ni salaires |
| Filtrer | Recalcule vacants et besoins | Conserve la référence |
| Détail école | Agrégats de l’école | Aucun dossier individuel |

## Règle de décision

Les besoins se lisent à date de référence commune ; sinon les dates restent affichées par école et le total instantané est refusé.

Habilitation • Lire et exporter les agrégats.

Destinataires • Services RH locaux sur les besoins relancés ; direction sur la liste de rentrée.

## Permissions, cumul et délégations

Aucun accès aux dossiers ; le cumul RH local reste en contexte école.

## Validation directe et par email

NON APPLICABLE — consultation et export confirmé dans la page.

## Variantes selon la taille

École unique : ses besoins. Grand groupe : comparaison à date commune seulement.

## Exemple de travail

DEMO2 : 2 postes enseignants vacants déclarés en volume, échéance de réponse au 20/01/2027 vers sa RH locale.

## Erreurs, notifications, historique et mobile

École non renseignée exclue et nommée. Exports sans données individuelles vérifiés en recette. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin : aucun nom, salaire ou identifiant.
2. Dates différentes : total instantané refusé.
3. Besoin transmis avec responsable et date ou pas du tout.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-011 · Export CSV groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles administratives communes lire pour instruire les points bloquants ?

## Définition et objectif

Lecture des politiques communes applicables à l’administration (calendriers, dossiers, documents). R06 ne publie ni ne déroge : ses points bloquants signalent les frictions à R02/R03.

## Parcours et présentation

Liste des politiques et versions avec portées et effets.

Recherche et ordre • Effet croissant.

Informations à afficher • Politique, version, portée, date d’effet.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique | Oui | Version en vigueur à la date | Future marquée « à venir » |
| Portée | Lu | Écoles et domaines | Hors consentement : école exclue nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et historique | Lecture seule |
| Signaler une friction | Transmet le point bloquant lié à R02/R03 | Aucune dérogation créée par R06 |

## Règle de décision

La version en vigueur à la date choisie gouverne l’instruction ; une version future ne s’applique pas avant son effet.

Habilitation • Lecture seule des politiques.

Destinataires • R02/R03 sur les frictions signalées.

## Permissions, cumul et délégations

Aucun droit de gestion des politiques ni des dérogations pour R06 dans le contrat de référence ; la correction passe par R02.

## Validation directe et par email

NON APPLICABLE — lecture et signalement tracé.

## Variantes selon la taille

École unique : ses politiques applicables. Grand groupe : portées comparées par domaine.

## Exemple de travail

Politique « pièces de réinscription avant le 28/02 » : les incomplets de DEMO1 sont instruits sous cette version, friction signalée si le délai bloque une classe.

## Erreurs, notifications, historique et mobile

Version future distinguée. Signalements journalisés. Mobile : cartes.

## Contrôles de recette

1. Tentative de publier ou déroger : refus.
2. Version future non appliquée aux volumes lus.
3. Friction transmise avec référence de politique.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état administratif télécharger — admissions ou RH — sur quel périmètre relu ?

## Définition et objectif

Exports des agrégats admissions et RH consentis, avec aperçus, volumes et en-têtes de périmètre. Aucun autre domaine, aucune donnée individuelle.

## Parcours et présentation

Choix du domaine (admissions ou RH), écoles, période, colonnes du domaine, aperçu, récapitulatif.

Recherche et ordre • Domaine, période / aperçus prêts.

Informations à afficher • Période, écoles, colonnes, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions ou RH pour R06 | Autre domaine absent |
| Écoles | Oui | Consentement du domaine | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Colonnes | Oui | Celles du domaine | Individuelle refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes exactes | Droit de lecture du domaine |
| Exporter CSV | Périmètre recalculé puis téléchargement | Droit d’export du domaine |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; l’en-tête nomme inclusions et exclusions.

Habilitation • `group.admissions.export`, `group.hr.export` selon le domaine.

Destinataires • Aucun envoi ; exports journalisés.

## Permissions, cumul et délégations

Domaines admissions et RH seulement, dans les consentements.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : son état. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Export admissions de rentrée : DEMO1 volumes par niveau, DEMO2 exclue (campagne non ouverte) nommée dans l’en-tête.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance par URL : refus.
2. Fichier témoin sans données individuelles.
3. Périmètre changé entre aperçu et export relu avant téléchargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-005 · RH groupe


---

# R07 — Auditeur du groupe

# Auditeur du groupe

R07 · group_auditor · Espace groupe scolaire · Version 3 pour examen

L’auditeur du groupe lit tout, ne modifie rien et n’exporte que le journal d’audit. Il vérifie qu’une action enregistrée correspond au mandat valable à sa date, signale les anomalies au propriétaire du groupe et conserve les preuves sans jamais pouvoir les réécrire. Toute tentative de modification d’une pièce auditée est refusée, y compris la sienne.

## Identité du rôle

| Élément | Définition pour R07 |
|---|---|
| Numéro et identifiant | R07 · `group_auditor` |
| Espace | Groupe scolaire (`/group/audit`) |
| Objectif principal | Contrôler la conformité des actions du groupe : journaux, mandats à date, consentements, exports ; rapporter les anomalies sans décider à la place des responsables |
| Supérieur éventuel | Propriétaire du groupe (R02) pour le mandat ; indépendance fonctionnelle dans les constats |
| Collaborateurs | Propriétaire du groupe, directeur du groupe, responsables de domaines |
| Personnes supervisées | Aucune |
| Relations externes | Contrôleurs externes uniquement via les exports d’audit autorisés par R02 |

## Responsabilités

- **Principales** : lire le journal d’audit du groupe et les consolidations des domaines dans le périmètre consenti ; comparer chaque action au mandat et au consentement valables à sa date ; qualifier les anomalies (hors mandat, consentement expiré, export injustifié, escalade tentée) ; transmettre le constat au propriétaire du groupe avec les références de preuve ; exporter les extraits d’audit autorisés.
- **Secondaires** : vérifier la présence des traces obligatoires sur les opérations sensibles échantillonnées.
- **Cumulable** avec un rôle local d’audit ? Non recommandé : le cumul avec un rôle opérationnel du même périmètre crée un conflit juge et partie ; s’il est accordé par R02, les zones contrôlées par la personne sont exclues de son périmètre d’audit. Décision à arbitrer par le propriétaire (voir arbitrages).
- **Interdits** : toute écriture (créer, modifier, valider, publier, supprimer, déléguer), gérer un mandat, exporter un domaine métier autre que l’audit, modifier ou purger une preuve, alerter directement une école au lieu de R02 quand le constat engage une sanction.

## Cycle de vie du rôle

Attribution par R02 avec périmètre d’écoles et de domaines explicités ; activation directe ou email ; suspension immédiate par R02 — les constats en cours restent transmis tels quels ; révocation par R02. Les champs obligatoires d’un constat (références, période, mandat de référence) restent exigés même en urgence.

## Première connexion

Arrivée sur le tableau de bord en lecture : actions auditées sur la période, anomalies ouvertes, exports récents, alertes de conformité. Aucun bouton d’écriture métier n’est visible ; les liens directs vers des actions refusent avec le motif du droit manquant.

## Navigation complète

Tableau de bord groupe (lecture), Admissions, Communication, Finance, RH, Pédagogie (lecture des agrégats consentis), Politiques communes (lecture), Rattachements écoles (lecture), Journal d’audit groupe, Export CSV groupe (domaine audit uniquement).

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : audit des mêmes décisions, échantillons complets possibles.
- **Groupe moyen** : contrôles par sondage documenté (période, écoles, types d’actions).
- **Grand groupe** : plan de contrôle par domaine et par école, constats transmis sans modification des pièces.

## Le cas filé Horizon Démonstration

R07 vérifie le mandat de Salma (R05) au 10/01/2027 : le journal montre la restriction de DEMO2 le 10/01/2027 à 09:14 par Karim, et un export de Salma le 09/01/2027 incluant encore DEMO2 — conforme, le consentement était alors en vigueur. Un second export du 11/01/2027 incluant DEMO2 aurait été une anomalie ; le fichier du 11/01 ne contient que DEMO1. Le constat « conforme » est transmis à Karim avec les deux références d’export.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tous les domaines du groupe (agrégats consentis) | AUTORISÉ (lecture) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Journal d’audit | AUTORISÉ | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | AUTORISÉ (extrait masqué, droit distinct) |
| Mandats et rattachements (lecture) | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Constats d’audit | Créer un constat : AUTORISÉ | Modifier son constat non transmis : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | Via l’export d’audit seulement |

## Deux interrupteurs par opération

Aucune opération de R07 n’est soumise à visa : il ne décide rien. La transmission d’un constat à R02 est un dépôt tracé, pas une demande de validation. L’export d’audit est confirmé dans la page et journalisé.

## Décision, exécution et notification

Un constat cite : action auditée et sa référence, mandat valable à la date de l’action, consentement applicable, résultat (conforme ou anomalie qualifiée), pièces consultées. R02 décide des suites ; R07 ne corrige rien et ne sanctionne personne.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ». Pour R07, l’essai 1 (refus sans droit) inclut systématiquement la tentative d’écriture par URL directe sur chaque domaine.

## Arbitrages propres à R07

- Cumul avec un rôle opérationnel : proposition d’interdiction sur le même périmètre (voir identité) ; décision propriétaire requise.
- Les fiches sources citent R07 parmi les acteurs d’exports de domaines : V3 tranche — seul l’export d’audit est ouvert à R07 ; les exports métiers restent aux responsables de domaine.

## Origine et suivi

Blueprint §05-R07, §09 ; V2 fiche « Auditeur du groupe ». Suivi V3 : R07 produit pour examen après R06.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Contrôle attendu par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé mandat |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 10 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 lecture audit |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Vues lecture seule signalées |
| 16 Obligations | Champs de filtre et de constat |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Détail d’entrée en lecture seule |
| 19 Calculs | Comparaison mandat à date |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation (aucun visa) |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires des constats |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | BP-GRP-010 cœur du rôle |
| 28 Exports | BP-GRP-011 domaine audit uniquement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quelles anomalies, quels exports récents et quelles alertes de conformité suivre sans rien modifier ?

## Définition et objectif

Vue de lecture pour l’audit : indicateurs consolidés en contexte, file des anomalies ouvertes et exports récents à contrôler. Aucun bouton métier n’y est actif pour R07.

## Parcours et présentation

Indicateurs en lecture, tableau des écoles, file des anomalies et des alertes de conformité.

Recherche et ordre • Anomalie d’abord, période.

Informations à afficher • Établissements, actions auditées, anomalies, exports récents.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Rattachements du périmètre d’audit | Hors périmètre : absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le journal | Ouvre BP-GRP-010 filtré | Lecture seule |
| Ouvrir une anomalie | Détail de l’action et du mandat à date | Aucune correction proposée |
| Exporter | Ouvre l’export audit | Domaine métier : refus |

## Règle de décision

Le tableau de bord de groupe n’est pour R07 qu’un contexte ; la preuve se lit au journal.

Habilitation • Lecture seule de tous les domaines consentis.

Destinataires • R02 sur les constats transmis depuis le journal.

## Permissions, cumul et délégations

Aucune écriture ; le cumul opérationnel éventuel est exclu du périmètre contrôlé par la personne (arbitrage).

## Validation directe et par email

NON APPLICABLE — lecture seule.

## Variantes selon la taille

École unique : contrôle exhaustif possible. Grand groupe : sondages documentés.

## Exemple de travail

Alerte « export incluant une école retirée » : le détail montre l’export du 11/01/2027 limité à DEMO1 ; anomalie non retenue, constat transmis.

## Erreurs, notifications, historique et mobile

Accès refusés journalisés. Aucune modification possible. Mobile : cartes.

## Contrôles de recette

1. Bouton métier tenté par URL : refus explicite.
2. Anomalie liée à sa preuve en un clic.
3. Export métier refusé, export audit ouvert.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Les volumes d’admissions lus correspondent-ils aux extractions journalisées des écoles consenties ?

## Définition et objectif

Lecture des agrégats d’admissions pour rapprocher les volumes affichés des exports et décisions journalisés. Aucun dossier nominatif n’est consultable.

## Parcours et présentation

Tableau école × niveau en lecture, filtres période et statut.

Recherche et ordre • Écart avec les exports en tête.

Informations à afficher • École, niveau, capacité, candidatures, admis, places.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Périmètre d’audit | Hors périmètre absente |
| Période | Oui | Bornes incluses | Incohérente refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Ouvre les entrées d’export correspondantes | Aucun export de domaine pour R07 |
| Filtrer | Recalcule les volumes lus | Aucune écriture |

## Règle de décision

Un écart entre volume lu et export journalisé est qualifié par ses références ; R07 ne corrige pas le volume.

Habilitation • Lecture seule ; export admissions : INTERDIT pour R07.

Destinataires • R02 sur les anomalies qualifiées.

## Permissions, cumul et délégations

Lecture seule stricte.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : rapprochement complet. Grand groupe : sondage par école et période documenté.

## Exemple de travail

Volumes DEMO1 de décembre rapprochés de l’export du 05/01/2027 : concordance, constat « conforme » transmis.

## Erreurs, notifications, historique et mobile

École sans consentement : absente, exclusion nommée au constat. Mobile : cartes.

## Contrôles de recette

1. Export admissions par URL : refus.
2. Écart volume/export : référence des deux pièces au constat.
3. Aucun nom de candidat accessible.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Les annonces publiées correspondent-elles aux droits de publication et aux destinataires affichés ?

## Définition et objectif

Lecture des annonces du groupe pour contrôler auteur, droit de publication, écoles cibles et résultats d’envoi journalisés. R07 ne crée, ne publie et n’archive rien.

## Parcours et présentation

Liste des annonces en lecture, détail avec destinataires par école et acteur.

Recherche et ordre • Date décroissante.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat, auteur.

Téléphone • Cartes titre/état.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Non | Bornes incluses | Incohérente refusée |
| Auteur | Non | Personnes du groupe | Hors périmètre absent |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir annonce | Détail et acheminement | Lecture seule |
| Rapprocher du journal | Entrées de publication correspondantes | Aucune republication possible |
| Filtrer | Restreint la liste | Aucune écriture |

## Règle de décision

Une annonce dont l’auteur ne détenait pas le droit de publication à la date d’envoi est une anomalie qualifiée transmise à R02.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune publication ni archivage pour R07.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses annonces. Grand groupe : sondage par auteur et période.

## Exemple de travail

Annonce du 08/01/2027 publiée par R03 avec droit détenu ; destinataires par école conformes au journal.

## Erreurs, notifications, historique et mobile

Annonce sans trace au journal : anomalie. Mobile : cartes.

## Contrôles de recette

1. Publier une annonce par URL : refus.
2. Auteur sans droit : anomalie référencée.
3. Destinataires affichés = journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Finance groupe

BP-GRP-004 · Espace groupe / Finance

`/group/finance`

Les consolidations publiées respectent-elles consentements, devises et séparations de validation ?

## Définition et objectif

Lecture des agrégats financiers consentis pour contrôler : école exclue respectée, devise unique par total, écritures validées hors demande propre, périodes provisoires signalées.

## Parcours et présentation

Tableau école/devise en lecture, statuts confirmé/provisoire, file des validations récentes.

Recherche et ordre • Validation récente, écart.

Informations à afficher • École, devise, facturé, encaissé, impayé, statut.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total lu | Mixte sans règle signalé |
| École | Non | Périmètre d’audit | Hors consentement : absente, exclusion vérifiée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consolidation de l’école en lecture | Aucune validation possible |
| Rapprocher du journal | Validations et exports correspondants | Lecture seule |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Une écriture validée par son auteur, ou incluant une école sans consentement financier à sa date, est une anomalie ; R07 la transmet, il ne l’annule pas.

Habilitation • Lecture seule ; valider et exporter un domaine : INTERDIT.

Destinataires • R02 sur les anomalies financières qualifiées.

## Permissions, cumul et délégations

Aucun droit d’écriture ; conflit de cumul traité selon l’arbitrage du rôle.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : contrôle exhaustif des validations. Grand groupe : sondage par période et devise.

## Exemple de travail

Validation du 12/01/2027 par Salma d’une consolidation préparée par R03, DEMO1 seule en MAD : conforme aux deux règles.

## Erreurs, notifications, historique et mobile

Période provisoire non signalée dans un export : anomalie. Mobile : cartes.

## Contrôles de recette

1. Validation propre auteur retrouvée au journal : anomalie qualifiée.
2. École exclue présente dans un total : anomalie avec les deux références.
3. Bouton Valider par URL : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# RH groupe

BP-GRP-005 · Espace groupe / RH

`/group/hr`

Les agrégats RH lus respectent-ils l’absence de données individuelles et les consentements ?

## Définition et objectif

Lecture des volumes RH pour vérifier qu’aucun export de groupe ne contient de donnée individuelle et que les écoles exclues sont respectées.

## Parcours et présentation

Tableau école/service en lecture avec dates de référence.

Recherche et ordre • École, date.

Informations à afficher • École, effectif, service, poste vacant, période.

Téléphone • Cartes par école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Référence commune ou par école | Total instantané comparé aux dates |
| École | Non | Périmètre d’audit | Hors consentement absente |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir détail | Agrégats de l’école | Lecture seule |
| Rapprocher du journal | Exports RH correspondants | Aucun export RH pour R07 |
| Filtrer | Recalcule les lectures | Aucune écriture |

## Règle de décision

Tout nom, salaire ou identifiant dans un fichier de groupe est une anomalie majeure transmise immédiatement à R02.

Habilitation • Lecture seule des agrégats.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export RH.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son fichier témoin. Grand groupe : sondage des exports par période.

## Exemple de travail

Export RH du 05/01/2027 contrôlé : volumes seuls, aucune donnée individuelle ; conforme.

## Erreurs, notifications, historique et mobile

Dates différentes non signalées : anomalie de présentation. Mobile : cartes.

## Contrôles de recette

1. Fichier témoin avec un nom : anomalie majeure rédigée.
2. Export RH par URL : refus.
3. Exclusion d’école respectée dans les totaux lus.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Pédagogie groupe

BP-GRP-006 · Espace groupe / Pédagogie

`/group/pedagogy`

Les indicateurs publiés excluent-ils bien le non publié, avec des bases suffisantes ?

## Définition et objectif

Lecture des indicateurs publiés et de leurs bases pour contrôler l’exclusion des brouillons, le respect des seuils et la compatibilité des comparaisons.

## Parcours et présentation

Tableau école/cycle/matière en lecture avec bases et dates.

Recherche et ordre • Période, cycle.

Informations à afficher • École, cycle, matière, période, moyenne, base.

Téléphone • Cartes école/cycle.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Publications datées | Non publié présent : anomalie |
| Seuil de base | Lu | Configuration du groupe | Moyenne sous le seuil publiée : anomalie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Indicateurs et bases | Lecture seule |
| Rapprocher du journal | Publications et exports | Aucun export pédagogie |
| Filtrer | Lectures restreintes | Aucune écriture |

## Règle de décision

Une moyenne incluant du non publié ou sous le seuil sans mention est une anomalie qualifiée.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies.

## Permissions, cumul et délégations

Aucune écriture ni export du domaine.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses publications. Grand groupe : sondage par cycle et période.

## Exemple de travail

Moyenne DEMO2 T1 recalculée sur publications seulement : conforme à la base affichée de 240 évaluations.

## Erreurs, notifications, historique et mobile

Comparaison de barèmes incompatibles publiée : anomalie. Mobile : cartes.

## Contrôles de recette

1. Brouillon compté dans une moyenne : anomalie avec preuve.
2. Export pédagogie par URL : refus.
3. Seuil non respecté signalé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Les versions appliquées et dérogations respectent-elles dates d’effet, portées et bornes ?

## Définition et objectif

Lecture des politiques, versions, dérogations et accords journalisés pour vérifier dates d’effet, écoles de portée, bornes déléguées et expirations appliquées.

## Parcours et présentation

Liste des politiques et demandes en lecture, historique daté.

Recherche et ordre • Effet, école.

Informations à afficher • Politique, version, portée, exceptions, dates.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de contrôle | Oui | Bornes incluses | Incohérente refusée |
| École | Non | Périmètre d’audit | Hors portée lue comme anomalie potentielle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte, versions, dérogations | Lecture seule |
| Rapprocher du journal | Accords et publications | Aucune décision possible |
| Filtrer | Restreint la lecture | Aucune écriture |

## Règle de décision

Une dérogation accordée hors borne déléguée ou appliquée après son échéance est une anomalie ; R07 la transmet à R02 sans la corriger.

Habilitation • Lecture seule.

Destinataires • R02 sur les anomalies de gouvernance.

## Permissions, cumul et délégations

Aucun droit de publication ni de dérogation.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses dérogations. Grand groupe : sondage des accords par délégataire.

## Exemple de travail

Dérogation DEMO1 du 01/10 au 15/10/2026, retour à la règle le 16/10 : conforme au journal.

## Erreurs, notifications, historique et mobile

Version future appliquée par anticipation : anomalie. Mobile : cartes.

## Contrôles de recette

1. Accord hors borne retrouvé : anomalie qualifiée.
2. Publication par un non-titulaire : anomalie.
3. Aucune écriture possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

# Rattachements écoles

BP-GRP-009 · Espace groupe / Rattachements

`/group/links`

Chaque rattachement actif repose-t-il sur un consentement en vigueur de la portée exacte ?

## Définition et objectif

Lecture des rattachements, portées consenties, refus et révocations pour vérifier la correspondance entre consentement, activation et remontées réelles.

## Parcours et présentation

Registre en lecture avec détail des consentements datés et des domaines.

Recherche et ordre • État, échéance, école.

Informations à afficher • École, propriétaire, portée, consentement, état.

Téléphone • Cartes école.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| École | Non | Registre du périmètre | Jamais rattachée : aucun résultat |
| Période | Non | Effets des rattachements | Bornes incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir le détail | Consentements, portée, historique | Lecture seule |
| Rapprocher du journal | Décisions d’activation et de retrait | Aucune décision possible |
| Filtrer | Restreint le registre | Aucune écriture |

## Règle de décision

Une remontée sur un domaine refusé ou après retrait du consentement est une anomalie majeure ; la preuve cite le consentement et la remontée datés.

Habilitation • Lecture seule.

Destinataires • R02 immédiatement sur les anomalies de consentement.

## Permissions, cumul et délégations

Aucun droit de demande ni de décision.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : son consentement. Grand groupe : contrôle par école et domaine.

## Exemple de travail

Atlas : effectifs consentis, finances refusées ; aucune ligne financière d’Atlas dans les consolidations contrôlées : conforme.

## Erreurs, notifications, historique et mobile

Consentement expiré activé : anomalie. Historique conservé. Mobile : cartes.

## Contrôles de recette

1. Activation sans consentement en vigueur : anomalie majeure.
2. Retrait non appliqué aux exports suivants : anomalie datée.
3. Aucune action de rattachement possible par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe

---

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

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel extrait d’audit télécharger, masqué, sur quel filtre relu à l’instant ?

## Définition et objectif

Seul domaine exportable par R07 : le journal d’audit, en extrait masqué du filtre choisi, avec en-tête de périmètre. Les exports de domaines métiers restent interdits à l’auditeur.

## Parcours et présentation

Domaine « Audit » verrouillé pour R07, filtres du journal repris, aperçu des premières entrées, récapitulatif des masquages.

Recherche et ordre • Filtre du journal / aperçus prêts.

Informations à afficher • Période, filtres, colonnes masquées, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Audit pour R07 | Autre domaine absent des choix et refusé par URL |
| Filtres | Non | Ceux du journal | Incohérents refusés |
| Colonnes | Oui | Métadonnées et valeurs autorisées, secrets exclus | Colonne secrète impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières entrées du filtre exact | Droit de lecture d’audit |
| Exporter CSV | Extrait masqué téléchargé | Droit d’export d’audit ; aucun fichier partiel en échec |
| Réinitialiser | Filtre par défaut | Aucune écriture |

## Règle de décision

Le fichier égale le filtre relu ; l’en-tête liste filtres, masquages, auteur et date ; l’export lui-même entre au journal.

Habilitation • `group.audit.export` seulement.

Destinataires • Aucun envoi automatique ; usage externe uniquement sur décision de R02 hors produit.

## Permissions, cumul et délégations

Aucun export métier ; le journal reste la seule sortie de contrôle.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : extrait complet possible. Grand groupe : filtres par école, auteur et période exigés pour les gros volumes.

## Exemple de travail

Extrait « restrictions de mandats, janvier 2027 » : 4 entrées, aucun secret, en-tête avec filtres et masquages.

## Erreurs, notifications, historique et mobile

Filtre vide : refus motivé, jamais de fichier vide. Échec : trace au journal. Mobile : aperçu en cartes.

## Contrôles de recette

1. Domaine finance choisi par URL : absent et refusé.
2. Fichier témoin : aucun secret ni donnée individuelle.
3. Entrée de l’export retrouvée au journal suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-010 · Journal d’audit groupe


---

# R08 — Secrétaire du groupe

# Secrétaire du groupe

R08 · group_secretary · Espace groupe scolaire · Version 3 pour examen

Le secrétaire du groupe tient la correspondance et la coordination administrative : il enregistre les demandes familiales et leurs écoles concernées, les achemine vers les services locaux, suit les réponses, prépare les dossiers de rattachement transmis au propriétaire et publie les annonces courantes après vérification des destinataires. Il ne décide ni un rattachement, ni une admission, ni une politique ; il prépare, transmet et archive avec références.

## Identité du rôle

| Élément | Définition pour R08 |
|---|---|
| Numéro et identifiant | R08 · `group_secretary` |
| Espace | Groupe scolaire (`/group`) |
| Objectif principal | Coordination et traçabilité des échanges entre le groupe, les écoles et les familles : dossiers suivis, correspondances archivées, rendez-vous et transmissions sans perte ni doublon |
| Supérieur éventuel | Propriétaire du groupe (R02) ; coordination quotidienne avec R03 |
| Collaborateurs | Secrétaires et admissions des écoles (R14, R15), directeur du groupe (R03), responsable administratif (R06) |
| Relations externes | Familles pour les demandes coordonnées (réponse transmise par l’école concernée) |

## Responsabilités

- **Principales** : enregistrer chaque demande reçue au groupe avec sa référence, les écoles concernées et le demandeur ; acheminer vers les admissions locales et suivre leur réponse jusqu’à information de la famille par l’école ; préparer les demandes de rattachement (motif, portée proposée) transmises à R02 pour décision ; publier les annonces courantes après récapitulatif des destinataires ; archiver les correspondances avec leurs références.
- **Secondaires** : rendez-vous de coordination entre écoles transmis aux agendas concernés ; rappels d’échéances (rattachements expirants, dossiers en attente).
- **Cumulable** avec un secrétariat local (R14) : contextes séparés ; un dossier de groupe ne donne aucun accès aux dossiers locaux au-delà de la correspondance transmise.
- **Interdits** : décider un rattachement (droits `group.links.request/decide` réservés à R02 dans ce dossier — voir arbitrages), accéder aux finances, gérer les mandats, publier une politique commune, décider une admission, modifier une donnée d’école.

## Cycle de vie du rôle

Attribution par R02 ; activation directe ou email ; suspension et révocation par R02 — les dossiers en cours sont réaffectés avec leur référence et leur historique de transmission ; les champs obligatoires (référence du dossier, écoles concernées, destinataire de transmission) restent exigés à chaque acheminement.

## Première connexion

Arrivée sur le tableau de bord administratif : dossiers en attente de réponse locale, rattachements en attente de décision de R02, annonces à publier, correspondances non archivées. « Mes rôles » distingue le contexte groupe des contextes locaux.

## Navigation complète

Tableau de bord groupe, Admissions groupe (suivi des dossiers coordonnés), Communication groupe, Politiques communes (lecture), Export CSV groupe (admissions agrégées, voir arbitrages).

## Organisation selon la taille du groupe

- **Groupe d’une seule école** : coordination entre le groupe et cette école, souvent en cumul avec son secrétariat local — deux contextes, deux traces.
- **Groupe moyen** : dossiers multi-écoles coordonnés avec R06.
- **Grand groupe** : file unique des demandes avec échéances, préparation des rattachements en série pour R02.

## Le cas filé Horizon Démonstration

Une famille candidate à DEMO1 et DEMO2 pour deux enfants écrit au groupe. Nadia (R08) enregistre la référence DEMANDE-2027-0142 avec les deux écoles, transmet à chaque admissions locale, rapproche un doublon de pièce jointe sur le dossier initial, suit les deux réponses et archive la correspondance complète. Les décisions d’admission restent aux écoles ; Nadia n’a rien décidé.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord groupe | AUTORISÉ (vues administratives) | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (admissions agrégées) |
| Admissions groupe | AUTORISÉ (suivi coordonné) | Dossiers de coordination : enregistrer | CONDITIONNEL (suivi, jamais la décision locale) | INTERDIT | INTERDIT | CONDITIONNEL (agrégats consentis, sans nominatif) |
| Communication groupe | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Publier : CONDITIONNEL (annonces courantes, destinataires vérifiés) | Archiver ses brouillons : AUTORISÉ | NON APPLICABLE |
| Politiques communes | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Rattachements écoles | AUTORISÉ (lecture) | Préparer les demandes : AUTORISÉ | CONDITIONNEL (préparation non transmise) | INTERDIT (décision : R02) | INTERDIT | NON APPLICABLE |
| Finance, RH détaillée, mandats | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Journal d’audit | AUTORISÉ (ses transmissions) | INTERDIT | INTERDIT | NON APPLICABLE | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

R08 ne reçoit aucun visa métier : les décisions préparées (rattachement, politique) sont transmises à R02 qui décide selon le canal configuré. La publication d’une annonce courante est directe après récapitulatif ; une annonce engageant une décision est transmise au décideur compétent.

## Décision, exécution et notification

Chaque dossier coordonné garde une référence unique du groupe rattachée aux références locales ; un doublon est rapproché du dossier initial, jamais créé en second dossier silencieux. Les transmissions, réponses et archivages sont journalisés avec destinataires et dates.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R08

- La fiche source mentionne « décider un rattachement » parmi les raccourcis de R08 tout en excluant les droits `links.request/decide` : V3 tranche pour la préparation et la transmission, décision réservée à R02 après consentement de l’Owner. Décision propriétaire souhaitée si une délégation de demande est voulue.
- L’export admissions de R08 n’apparaît pas dans sa liste de droits de référence mais figure parmi les acteurs de l’écran source : V3 l’accorde en CONDITIONNEL sur les agrégats consentis sans nominatif, tracé comme proposition à confirmer.

## Origine et suivi

Blueprint §05-R08, §09 ; V2 fiche « Secrétaire du groupe ». Suivi V3 : R08 produit pour examen après R07 ; clôture de l’espace groupe (R02–R08).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de fiche |
| 02 Utilité | Décision attendue par fiche |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé |
| 06 Petite école | Variantes des fiches |
| 07 Grande école | Variantes des fiches |
| 08 Groupe | Tout le dossier |
| 09 Menu | Navigation complète |
| 10 Pages | Les 5 fiches suivantes |
| 11 Présentation | Parcours des fiches |
| 12 Indicateurs | BP-GRP-001 vues administratives |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations par action |
| 19 Calculs | Rapprochement des doublons |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Correspondances archivées |
| 28 Exports | BP-GRP-011 admissions agrégées |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau de bord groupe

BP-GRP-001 · Espace groupe / Pilotage

`/group`

Quels dossiers attendent une réponse locale, quelles demandes attendent R02 et quelles annonces restent à publier ?

## Définition et objectif

Vue de coordination de R08 : dossiers transmis en attente, rattachements préparés en attente de décision, annonces courantes, correspondances à archiver.

## Parcours et présentation

Files par état (à transmettre, en attente de réponse, à archiver, à publier), indicateurs d’admissions agrégés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Établissements, admissions en cours, annonces récentes, rattachements en attente.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Oui pour enregistrer | Référence groupe unique | Doublon rapproché, jamais second dossier |
| Écoles concernées | Oui | Rattachements actifs | École inconnue refusée |
| Échéance de suivi | Oui | Date future ou aujourd’hui | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer une demande | Crée la référence et prépare la transmission | Écoles nommées obligatoires |
| Transmettre | Achemine au service local compétent avec la référence | Aucune décision attachée |
| Préparer un rattachement | Dossier complet pour R02 | Aucun effet tant que R02 n’a pas décidé |
| Publier une annonce | Formulaire de communication | Récapitulatif des destinataires |

## Règle de décision

Une demande sans école concernée nommée ou sans destinataire local identifiable reste en préparation, jamais transmise au hasard.

Habilitation • Enregistrer, transmettre, préparer, publier les annonces courantes ; décider : INTERDIT.

Destinataires • Services locaux à la transmission ; R02 aux dossiers préparés ; famille via l’école répondante.

## Permissions, cumul et délégations

Coordination seule ; le cumul local ne donne aucun accès supplémentaire au groupe.

## Validation directe et par email

NON APPLICABLE — les décisions préparées sont prises par leurs titulaires selon leurs canaux.

## Variantes selon la taille

École unique : coordination groupe-école. Grand groupe : file unique priorisée par échéance.

## Exemple de travail

DEMANDE-2027-0142 : deux écoles, deux transmissions, une pièce en doublon rapprochée, réponses suivies jusqu’à archivage.

## Erreurs, notifications, historique et mobile

Transmission en échec : dossier conservé avec motif et relance possible. Notifications aux services et à R02. Historique complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Demande sans école : enregistrement refusé.
2. Doublon : rapprochement sur la référence initiale visible.
3. Transmission échouée relancée sans second dossier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe
- BP-GRP-003 · Communication groupe

---

# Admissions groupe

BP-GRP-002 · Espace groupe / Admissions

`/group/admissions`

Quels dossiers coordonnés attendent quelle école, avec quelle référence et quelle échéance de réponse ?

## Définition et objectif

Suivi des demandes familiales coordonnées par le groupe : volumes par école et références de coordination, sans accès aux dossiers nominatifs des écoles ni à leurs décisions.

## Parcours et présentation

Tableau des dossiers coordonnés par école concernée avec état de transmission et de réponse, volumes d’admissions agrégés.

Recherche et ordre • Échéance de réponse croissante.

Informations à afficher • École, référence groupe, état, échéance, volumes.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence groupe | Oui | Unique, rapprochée des références locales | Doublon signalé avant création |
| Écoles concernées | Oui | Au moins une école rattachée | Inconnue refusée |
| Pièces transmises | Selon demande | Liste des pièces, jamais le dossier complet de l’école | Pièce d’une autre famille refusée en rapprochement |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Transmettre / relancer | Achemine ou relance vers le service local | Référence conservée ; relance sans doublon |
| Voir les volumes | Agrégats de l’école | Aucun nominatif |
| Exporter CSV | Agrégats consentis sans nominatif | CONDITIONNEL (voir arbitrages) ; lignes confirmées |
| Archiver la correspondance | Classe demande, transmission et réponse | Décision locale jointe par référence seulement |

## Règle de décision

La réponse d’une école est transcrite par sa référence et sa date ; R08 ne la modifie pas et n’annonce jamais une décision que l’école n’a pas rendue.

Habilitation • Enregistrer, transmettre, relancer, archiver les correspondances ; décider une admission : INTERDIT.

Destinataires • Services admissions locaux ; famille via l’école ; R02/R06 sur les blocages.

## Permissions, cumul et délégations

Coordination sans accès nominatif ; le cumul local R15 s’exerce en contexte école.

## Validation directe et par email

NON APPLICABLE — transmission tracée ; les décisions locales suivent leurs circuits.

## Variantes selon la taille

École unique : ses dossiers coordonnés. Grand groupe : multi-écoles rapprochés par famille sans fusion des dossiers locaux.

## Exemple de travail

DEMANDE-2027-0142 transmise à DEMO1 le 05/01 et à DEMO2 le 06/01 ; réponse DEMO1 le 09/01 transcrite par référence, DEMO2 relancée le 12/01.

## Erreurs, notifications, historique et mobile

Réponse absente à l’échéance : relance tracée, jamais décision supposée. Pièce en doublon rapprochée. Notifications aux services et archivage complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Doublon de demande : même référence rendue, aucun second dossier.
2. Réponse locale transcrite sans modification du libellé de décision.
3. Export sans nom de candidat ni pièce nominative.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe
- BP-GRP-011 · Export CSV groupe

---

# Communication groupe

BP-GRP-003 · Espace groupe / Communication

`/group/communication`

Quelle annonce courante publier après vérification des écoles et des destinataires ?

## Définition et objectif

Publication des annonces courantes du groupe (coordination, échéances, informations pratiques) après récapitulatif des destinataires par école. Les annonces engageant une décision sont transmises au décideur compétent.

## Parcours et présentation

Liste, formulaire, récapitulatif, détail d’acheminement et archivage des correspondances liées.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Annonce, écoles cibles, canal, date, résultat.

Téléphone • Cartes ; formulaire en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre | Oui | 4 à 160 caractères | « Le titre de l’annonce est requis (4 à 160 caractères) » |
| Contenu | Oui | 10 à 5 000 caractères | « Le contenu de l’annonce est requis (10 à 5 000 caractères) » |
| Écoles cibles | Oui | Rattachements actifs | Aucune cible refusée |
| Rendez-vous lié | Non | Date/heure du fuseau du groupe si applicable | Passé refusé |
| Destinataires | Calculé | Par école avant envoi | Cible retirée : blocage |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle annonce | Formulaire sans écrire | Droit de création |
| Publier | Récapitulatif lu puis émission | Annonces courantes seulement |
| Transmettre au décideur | Envoie le dossier à R02/R03 selon le domaine | Aucune publication |
| Archiver | Classe l’annonce et sa correspondance | Historique conservé |

## Règle de décision

Publier fige le texte et les destinataires ; une annonce qui annonce une décision non rendue est transmise, jamais publiée.

Habilitation • Créer et publier les annonces courantes ; archiver ses brouillons et correspondances.

Destinataires • Écoles cibles ; décideur compétent sur les transmissions.

## Permissions, cumul et délégations

Coordination et diffusion courante ; aucune gouvernance.

## Validation directe et par email

Publication directe après récapitulatif ; les décisions transmises suivent les canaux de leurs titulaires.

## Variantes selon la taille

École unique : ses destinataires. Grand groupe : contrôle par école et relances ciblées.

## Exemple de travail

Annonce « Réunion de coordination des secrétariats le 20/01/2027 » publiée aux écoles rattachées avec rendez-vous lié ; accusés archivés.

## Erreurs, notifications, historique et mobile

Échec partiel visible par école. Double clic sans doublon. Correspondances archivées avec l’annonce. Mobile : récapitulatif avant Publier.

## Contrôles de recette

1. Annonce annonçant une décision non rendue : transmission forcée, publication impossible.
2. Cible retirée pendant la rédaction : blocage, texte conservé.
3. Rendez-vous passé refusé.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Politiques communes

BP-GRP-007 · Espace groupe / Politiques

`/group/policies`

Quelles règles communes appliquer aux correspondances en cours, en lecture ?

## Définition et objectif

Lecture des politiques pour instruire les dossiers coordonnés (délais, documents, circuits) sous la version en vigueur. R08 ne publie, ne déroge et ne décide rien.

## Parcours et présentation

Liste des politiques et versions applicables aux échanges.

Recherche et ordre • Effet croissant.

Informations à afficher • Politique, version, portée, date d’effet.

Téléphone • Cartes politique.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Politique | Oui | Version à la date du dossier | Future marquée « à venir » |
| Dossier lié | Pour signaler | Référence de coordination | Sans référence : signalement impossible |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Voir la politique | Texte et versions | Lecture seule |
| Signaler au décideur | Transmet la friction avec référence | Aucune dérogation créée |

## Règle de décision

La version en vigueur à la date de la demande gouverne son instruction ; une version future ne s’applique pas rétroactivement.

Habilitation • Lecture seule.

Destinataires • Décideur compétent sur les frictions signalées.

## Permissions, cumul et délégations

Aucun droit de gestion des politiques.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

École unique : ses politiques. Grand groupe : portées par domaine comparées.

## Exemple de travail

Dossier instruit sous la politique « pièces avant le 28/02 » v2 entrée en vigueur le 01/01/2027 ; une demande de décembre reste sous la v1, friction signalée si blocage.

## Erreurs, notifications, historique et mobile

Version future distinguée. Signalements journalisés. Mobile : cartes.

## Contrôles de recette

1. Version future jamais appliquée à un dossier ancien.
2. Tentative de dérogation par R08 : refus.
3. Signalement lié à la référence du dossier.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-001 · Tableau de bord groupe

---

# Export CSV groupe

BP-GRP-011 · Espace groupe / Exports

`/group/export`

Quel état de coordination télécharger, en agrégats sans aucun nominatif ?

## Définition et objectif

Export des volumes de coordination et d’admissions agrégées consenties pour les listes de suivi (échéances, écoles, états). Aucun document nominatif, aucun autre domaine.

## Parcours et présentation

Domaine admissions agrégées, écoles, période, état des dossiers coordonnés, aperçu, récapitulatif.

Recherche et ordre • Échéance, état / aperçus prêts.

Informations à afficher • Période, écoles, états, lignes.

Téléphone • Sections empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Domaine | Oui | Admissions agrégées pour R08 | Autre domaine absent |
| Écoles | Oui | Rattachements actifs | Retirée : exclue au récapitulatif |
| Période | Oui | Bornes incluses | Incohérente refusée |
| Contenu | Contrôlé | Volumes et références de coordination | Nom ou pièce nominative impossible par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Aperçu données | Premières lignes du périmètre | Droit de lecture |
| Exporter CSV | Périmètre relu puis téléchargement | CONDITIONNEL (voir arbitrages) ; lignes confirmées |
| Réinitialiser | Valeurs par défaut | Aucune écriture |

## Règle de décision

Le fichier égale l’aperçu relu ; les correspondances nominatives restent dans les dossiers, jamais dans l’export de groupe.

Habilitation • Export conditionnel des agrégats consentis, sans nominatif.

Destinataires • Aucun envoi automatique ; export journalisé.

## Permissions, cumul et délégations

Agrégats seulement ; les dossiers locaux restent en contexte école.

## Validation directe et par email

NON APPLICABLE — confirmation dans la page.

## Variantes selon la taille

École unique : sa liste de suivi. Grand groupe : exclusions détaillées par école.

## Exemple de travail

Liste des dossiers en attente au 15/01/2027 : références de coordination et échéances par école, aucun nom de famille.

## Erreurs, notifications, historique et mobile

Périmètre vide : refus motivé. Échec : aucun fichier partiel. Journal des exports. Mobile : aperçu en cartes.

## Contrôles de recette

1. Fichier témoin : aucune donnée nominative.
2. Domaine finance par URL : refus.
3. Références de coordination égales à l’aperçu relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- BP-GRP-002 · Admissions groupe


---

# R09 — Propriétaire d’établissement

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


---

# R10 — Directeur d’établissement

# Directeur d’établissement

R10 · director · Espace établissement · Version 3 pour examen

Le directeur pilote l’école au quotidien sous l’autorité de l’Owner : organisation, personnel, admissions décidées, élèves et classes, vie scolaire, relations avec les familles, pilotage pédagogique suivi avec le directeur pédagogique et responsabilités financières autorisées. Il décide dans son périmètre nommé ; il ne transfère pas la propriété, ne modifie pas l’abonnement SaaS et ne s’attribue aucun mandat.

## Identité du rôle

| Élément | Définition pour R10 |
|---|---|
| Numéro et identifiant | R10 · `director` |
| Espace | Établissement (`/school/dashboard`) |
| Objectif principal | Faire fonctionner l’école chaque jour : décider les admissions complètes, superviser résultats et présences, coordonner les services, gérer le budget autorisé |
| Supérieur éventuel | Propriétaire de l’établissement (R09) |
| Collaborateurs | Directeur pédagogique (R11), finance (R12), administrateur scolaire (R13), secrétaire (R14), admissions (R15), RH (R16), communication (R17), surveillant général (R18) |
| Personnes supervisées | Responsables de service de l’école dans leurs fonctions nommées |
| Relations externes | Familles (décisions et réunions), Owner du groupe pour les consolidations consenties via l’Owner |

## Responsabilités

- **Principales** : piloter l’opérationnel (emplois du temps publiés, remplacements, incidents) ; décider les admissions sur dossiers complets (accepter, refuser motivé, liste d’attente) ; valider les résultats publiés et les décisions de présence escaladées ; superviser la vie scolaire et la discipline dans les circuits prévus ; relayer et suivre les plans financiers autorisés (budget de l’école dans les enveloppes) ; représenter la direction auprès des familles.
- **Secondaires** : synthèse d’activité pour l’Owner, arbitrages de première ligne entre services.
- **Cumulable** avec une fonction professionnelle (enseignant, finance, secrétaire) : contextes séparés ; jamais valideur de sa propre demande sensible.
- **Interdits** : modifier l’abonnement SaaS, transférer la propriété, décider une admission sur dossier incomplet, attribuer la dernière place à deux dossiers simultanément, accéder aux éléments de paie nominatifs sans habilitation, contourner une séparation par un second rôle.

## Cycle de vie du rôle

Nomination par l’Owner à un poste identifié (dates, supérieur) ; activation du contexte selon la politique de l’école ; modification par nouvelle version du mandat ; suspension/révocation par l’Owner avec réaffectation des décisions en attente ; fin ordinaire à l’échéance avec transmission des dossiers ouverts. Les champs obligatoires (motif de refus, dates de décision) restent exigés en toute circonstance.

## Première connexion

Arrivée sur le tableau de bord opérationnel : effectifs, admissions à décider, alertes de résultat et d’assiduité, impayés en volume, tâches urgentes. Sans délégation ni nomination complète, les files vides nomment les services concernés au lieu d’afficher des zéros.

## Navigation complète

Tableau de bord, Classes, Matières, Évaluations, Notes, Présences, Admissions, Élèves, Communication, Finance (lecture et budget autorisé), RH (lecture agrégée et dossiers selon habilitation), Logistique, Gouvernance (lecture de son organigramme). Les modules désactivés masquent leurs entrées avec le motif.

## Organisation selon la taille de l’école

- **Petite école** : le directeur est souvent l’Owner lui-même en contexte distinct, ou un collaborateur unique secondant l’Owner-secrétaire-financier.
- **École moyenne** : le directeur décide les admissions et supervise R11/R12/R18.
- **Grande école** : décision par délégation bornée des services ; le directeur arbitre les escalades et lit les synthèses.

## Le cas filé DEMO1

La directrice nommée par Ahmed reçoit les dossiers complets des admissions de septembre : 141 candidatures pour 96 places en 6e. Elle accepte 88 dossiers, place 12 en liste d’attente dans l’ordre daté et refuse 11 dossiers incomplets avec motifs de pièces manquantes transmis aux admissions pour complément. La dernière place de 6e B n’est attribuée qu’une seule fois malgré deux décisions simultanées ouvertes : la seconde tentative affiche la place déjà pourvue et propose la liste d’attente.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Tableau de bord et pilotage | AUTORISÉ | NON APPLICABLE | INTERDIT | NON APPLICABLE | INTERDIT | CONDITIONNEL (exports d’activité habilités) |
| Classes, matières, organisation | AUTORISÉ | CONDITIONNEL (propositions au R11/Owner) | CONDITIONNEL | Valider la structure : CONDITIONNEL (seuils de l’école) | INTERDIT | AUTORISÉ (listes) |
| Admissions et réinscriptions | AUTORISÉ | INTERDIT | INTERDIT | Décider : AUTORISÉ sur dossier complet | INTERDIT | CONDITIONNEL (décisions datées) |
| Élèves et dossiers | AUTORISÉ | CONDITIONNEL (créations préparées par admissions) | CONDITIONNEL (corrections tracées) | Valider l’inscription après décision : AUTORISÉ | INTERDIT une inscription confirmée | CONDITIONNEL (registres habilités) |
| Résultats et bulletins | AUTORISÉ | INTERDIT | INTERDIT | Valider la publication : AUTORISÉ | INTERDIT | AUTORISÉ (états publiés) |
| Présences et discipline | AUTORISÉ | Signalements : AUTORISÉ | CONDITIONNEL (décisions escaladées) | Sanctions selon le circuit : CONDITIONNEL | INTERDIT | CONDITIONNEL (registres) |
| Finance et budget | AUTORISÉ | Dépenses préparées : CONDITIONNEL | CONDITIONNEL (enveloppes) | Valider dans les enveloppes déléguées : CONDITIONNEL | INTERDIT | CONDITIONNEL (états, jamais détail familial hors finance) |
| RH | AUTORISÉ (agrégats + dossiers selon habilitation) | Besoins : AUTORISÉ | CONDITIONNEL | Congés selon la règle : CONDITIONNEL | INTERDIT | INTERDIT (paie nominative) |
| Communication familles | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Publier : AUTORISÉ après destinataires vérifiés | Archiver : AUTORISÉ | NON APPLICABLE |
| Gouvernance, mandats, abonnement | AUTORISÉ (son périmètre) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |

## Deux interrupteurs par opération

Décisions d’admission, validation de résultats, sanctions escaladées et dépenses hors enveloppe courante suivent les canaux configurés par l’Owner (directe ou email) ; une seule décision valable par version. Consultation et exports confirmés dans la page : hors validation.

## Décision, exécution et notification

Référence et version par décision ; revérification des places, droits et dates au clic ; Approuvé / À exécuter / Exécuté distincts ; refus et liste d’attente motivés ; notifications à la famille via l’école, aux admissions, à la finance et à la classe concernée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R10

- La dernière place : l’attribution est atomique par référence de place ; deux décisions simultanées ne peuvent pas la pourvoir deux fois (contrôle V2 repris comme règle).
- Le périmètre financier du directeur est celui des enveloppes déléguées par l’Owner ; au-delà, transmission avec préparation complète.

## Origine et suivi

Blueprint §05-R10, §09 ; V2 fiche « Directeur d’établissement ». Suivi V3 : R10 produit pour examen après R09.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de chaque page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé admissions |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Relations groupe via l’Owner ; consolidations |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages DIR ci-dessous + annexe écrans |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Pilotage quotidien (formules) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de décision |
| 19 Calculs | Places, taux et enveloppes |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Décisions datées au journal |
| 28 Exports | Boutons Exporter conditionnels |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage quotidien

<!--ID:DIR-01-->
<!--NAV:Pages du directeur-->

`/school/dashboard`

Qu’est-ce qui demande une décision aujourd’hui — places, résultats, présences, budget, incidents ?

## Définition et objectif

Tableau de bord opérationnel du directeur : files d’admissions à décider, résultats en attente de validation, absences répétées escaladées, enveloppes budgétaires, incidents ouverts. Chaque carte ouvre la liste qui l’explique à période égale.

## Parcours et présentation

Files par urgence datée, cartes effectifs/admissions/résultats/présences/finances en volumes, incidents en cours.

Recherche et ordre • Échéance décroissante / files en tête.

Informations à afficher • Effectifs, admissions à décider, résultats à valider, alertes d’assiduité, impayés en volume, incidents.

Téléphone • Cartes empilées datées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Classe / cycle | Non | Classes de l’école | Classe close signalée |
| Seuil d’alerte | Configurable | Pourcentage ou volume | Seuil absent : toutes les alertes visibles |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une file | Liste datée même période | Décisions revérifiées au clic |
| Valider une inscription | Confirme après décision | Place revérifiée à l’instant |
| Escalader à l’Owner | Transmet avec préparation complète | Motif obligatoire |
| Exporter l’activité | État daté filtré | Droit d’export du domaine |

## Règle de décision

Aucune file ne présente un zéro pour une donnée non remontée : la source est nommée « non renseignée » avec son service responsable.

Habilitation • Lire et décider dans son périmètre nommé.

Destinataires • Services concernés à chaque décision ; Owner sur les escalades.

## Permissions, cumul et délégations

Le directeur décide ; il ne valide jamais sa propre demande sensible en cumul.

## Validation directe et par email

Les décisions de la file suivent leurs canaux configurés ; la consultation n’en connaît pas.

## Variantes selon la taille

Petite école : files courtes, cumul fréquent avec un service. Grande école : synthèse et escalades seulement.

## Exemple de travail

Au 08/09/2026 : 3 admissions à décider dont 1 place restante en 6e B, 2 classes en attente de validation de résultats, 1 incident ouvert. La double décision sur la dernière place est arbitrée par la référence de place.

## Erreurs, notifications, historique et mobile

Source en panne : file datée du dernier calcul. Notifications aux services à chaque décision. Historique des arbitrages. Mobile : cartes par file.

## Contrôles de recette

1. Deux décisions simultanées sur la dernière place : une seule attribution.
2. Carte cliquée = liste concordante à période égale.
3. Service sans remontée nommé, jamais à zéro.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-03 · Résultats et bulletins

---

# Admissions

<!--ID:DIR-02-->
<!--NAV:Pages du propriétaire-->

`/school/admissions`

Le dossier est-il complet, la place existe-t-elle encore, et quelle décision datée rendre à la famille ?

## Définition et objectif

Décision des candidatures complètes transmises par les admissions (R15) et le secrétariat (R14) : accepter, refuser avec motif, inscrire en liste d’attente ordonnée. La décision déclenche l’inscription, l’information de la finance et l’accueil en classe.

## Parcours et présentation

File des dossiers complets avec places restantes par classe en temps réel, détail du dossier et de ses pièces, historique des demandes de complément.

Recherche et ordre • Date de complétude croissante, équité de file.

Informations à afficher • Candidat (selon habilitation), classe demandée, pièces, places, décisions antérieures de fratrie.

Téléphone • Cartes dossier avec place et décision principales.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision | Oui | Acceptée, refusée, liste d’attente | Décision hors liste refusée |
| Classe d’affectation | Oui si acceptée | Classe avec place revérifiée au clic | Place pourvue entre-temps : refus avec la place suivante proposée |
| Motif de refus | Oui si refus | 10 à 1 000 caractères | Refus non motivé impossible |
| Rang de liste d’attente | Calculé | Ordre de complétude daté | Jamais réordonné en silence |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Accepter | Attribue la place et déclenche l’inscription | Place revérifiée ; double clic = même attribution |
| Refuser | Clôt avec motif transmis à la famille via l’école | Notification aux admissions |
| Mettre en attente | Classe dans la liste datée | Rang affiché à la famille selon la règle de l’école |
| Demander un complément | Renvoie au service émetteur avec les pièces manquantes nommées | Le dossier sort de la file de décision |

## Règle de décision

Seul un dossier complet est décidable. L’attribution d’une place est atomique : deux décisions simultanées ne pourvoient jamais la même dernière place. Une fratrie n’ouvre aucun droit automatique hors la règle configurée de l’école.

Habilitation • Décider : le directeur (ou l’Owner exerçant) ; préparer : R15/R14.

Destinataires • Famille via l’école, admissions, finance (frais à facturer), classe d’accueil.

## Permissions, cumul et délégations

La décision peut être déléguée par l’Owner dans une borne datée ; le délégataire ne décide jamais ses propres dossiers familiaux en conflit déclaré selon la règle de l’école.

## Validation directe et par email

Décision selon le canal configuré de l’école ; première décision valable par version du dossier.

## Variantes selon la taille

Petite école : le directeur-enseignant décide peu de dossiers. Grande école : file par cycle, délégations par campagne.

## Exemple de travail

141 candidatures pour 96 places : 88 acceptations jusqu’à la dernière place de 6e B, 12 en attente numérotée, 11 refus pour pièces manquantes après un complément resté sans réponse à l’échéance.

## Erreurs, notifications, historique et mobile

Place pourvue entre l’ouverture et le clic : refus expliqué, proposition de la classe suivante ou de la liste d’attente, saisie conservée. Notifications à la famille et aux services. Historique complet des décisions. Mobile : décision en panneau avec place revérifiée affichée.

## Contrôles de recette

1. Double acceptation simultanée sur la dernière place : une seule attribution.
2. Décision sur dossier incomplet : refus avec les pièces manquantes nommées.
3. Refus sans motif : impossible à enregistrer.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-04 · Élèves et classes
- DIR-05 · Vie scolaire et discipline

---

# Résultats et bulletins

<!--ID:DIR-03-->
<!--NAV:Pages du propriétaire-->

`/school/grades`

Quelles séries sont prêtes à valider et publier — sans jamais toucher une note saisie par l’enseignant ?

## Définition et objectif

Validation des séries de notes et de la publication des bulletins préparés par la direction pédagogique : complétude, coefficients appliqués, conseils de classe tenus, puis publication aux portails autorisés.

## Parcours et présentation

Files par classe et période : séries incomplètes nommées, anomalies de calcul signalées, publication après validation.

Recherche et ordre • Période, classe / anomalies en tête.

Informations à afficher • Classe, période, complétude, anomalies, base de calcul, état de publication.

Téléphone • Cartes par classe et période.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Série | Oui | Classe et période publiables | Série incomplète nommée ligne par ligne |
| Motif de retour | Oui si retour | Texte au directeur pédagogique | Retour non motivé impossible |
| Publication | Décision | Aux portails des élèves et parents concernés | Classe non validée : publication refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider la série | Marque la série validée pour publication | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend les bulletins visibles aux destinataires habilités | Périmètre de classes confirmé au récapitulatif |
| Renvoyer en correction | Retour daté au R11 avec motifs | Aucune note modifiée par le directeur |
| Exporter les états publiés | États datés filtrés | Droit d’export, publications seulement |

## Règle de décision

Le directeur valide la publication, jamais il ne saisit ni ne corrige une note : toute correction passe par l’enseignant et revalide la série.

Habilitation • Valider et publier : le directeur dans son périmètre ; préparer : R11.

Destinataires • Familles et élèves concernés à la publication ; R11 sur les retours.

## Permissions, cumul et délégations

En petite école, le directeur peut cumuler la direction pédagogique : validation et préparation restent deux étapes tracées distinctement.

## Validation directe et par email

Publication selon le canal configuré de l’école pour cette opération ; une seule publication par version.

## Variantes selon la taille

Petite école : validation directe par le directeur. Grande école : séries par cycle déléguées au R11, arbitrage du directeur sur les anomalies.

## Exemple de travail

Série de 6e A incomplète (2 évaluations manquantes nommées) : retour au R11 ; série de 6e B complète validée et publiée le 20/12/2026 aux portails concernés.

## Erreurs, notifications, historique et mobile

Anomalie de coefficient bloquante tant qu’elle n’est pas corrigée côté pédagogie. Notifications aux familles à la publication seulement. Historique des validations. Mobile : cartes par classe.

## Contrôles de recette

1. Publier une série incomplète : refus avec les manques nommés.
2. Correction d’une note après validation : revalidation exigée avant republication.
3. Publication limitée aux classes confirmées au récapitulatif.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-07 · Finance

---

# Élèves et classes

<!--ID:DIR-04-->
<!--NAV:Pages du propriétaire-->

`/school/students`

Quel est l’effectif réel par classe, et quelles inscriptions confirmer ou corriger ?

## Définition et objectif

Registre des élèves inscrits et des classes : inscriptions confirmées après décision d’admission, affectations, changements de classe tracés, passages et redoublements préparés par la pédagogie et validés selon les règles.

## Parcours et présentation

Registre par classe avec effectifs et capacités, fiches élèves selon habilitation, mouvements datés.

Recherche et ordre • Classe, nom (selon habilitation).

Informations à afficher • Classe, effectif, capacité, mouvements, états d’inscription.

Téléphone • Cartes par classe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe d’affectation | Oui | Classe avec capacité | Capacité dépassée : refus ou dérogation motivée selon la règle |
| Motif de mouvement | Oui | Changement, passage, redoublement | Mouvement non motivé impossible |
| Date d’effet | Oui | JJ/MM/AAAA | Rétroactivité silencieuse refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Confirmer l’inscription | Inscrit l’élève accepté dans sa classe | Décision d’admission exigée |
| Changer de classe | Déplace avec motif daté | Capacité revérifiée des deux côtés |
| Valider passages et redoublements | Applique les décisions préparées | Listes confirmées au récapitulatif |
| Exporter le registre | État daté filtré | Droit d’export, périmètre confirmé |

## Règle de décision

Un élève accepté n’est inscrit qu’à la confirmation ; un mouvement ne réécrit jamais l’historique d’affectation passé.

Habilitation • Confirmer et mouvoir : le directeur ; préparer : admissions et R11.

Destinataires • Élève et famille concernés via l’école ; finance sur les effets tarifaires ; enseignants des classes touchées.

## Permissions, cumul et délégations

Les dossiers nominatifs suivent les habilitations des fonctions exercées ; la vue de groupe ne donne aucun accès individuel (voir R02).

## Validation directe et par email

Mouvements structurants selon la configuration de l’école ; inscription courante directe après décision.

## Variantes selon la taille

Petite école : mouvements directs par le directeur. Grande école : passages préparés par cycle, validés en lot récapitulé.

## Exemple de travail

Changement de classe motivé pour 2 élèves entre 6e A (32/30, dérogation) et 6e B (27/30) : capacités revérifiées, historique conservé des deux côtés.

## Erreurs, notifications, historique et mobile

Capacité dépassée sans règle de dérogation : refus. Notifications aux classes et familles concernées. Mobile : cartes par classe.

## Contrôles de recette

1. Inscrire sans décision d’admission : refus.
2. Mouvement avec capacité pleine des deux côtés : blocage nommé.
3. Passage en lot : récapitulatif relu avant application.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

# Vie scolaire et discipline

<!--ID:DIR-05-->
<!--NAV:Pages du propriétaire-->

`/school/attendance` (escalades)

Quelles absences répétées et quels incidents demandent une décision de direction ?

## Définition et objectif

Escalades de vie scolaire : absences répétées, retards chroniques, incidents et sanctions relevant de la direction après instruction par le surveillant général (R18). Le directeur décide dans le circuit prévu, avec recours tracé.

## Parcours et présentation

File des escalades avec historique de l’élève selon habilitation, rapports des surveillants, décisions antérieures et recours en cours.

Recherche et ordre • Gravité, date / escalades ouvertes en tête.

Informations à afficher • Élève concerné (habilité), faits instruits, pièces, décisions antérieures, délais de recours.

Téléphone • Cartes par escalade.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision | Oui | Mesure prévue au règlement de l’école | Mesure hors référentiel refusée |
| Motif | Oui | Faits et pièces cités | Décision non motivée impossible |
| Notification famille | Oui si sanction | Via les canaux autorisés de l’école | Famille non jointe : relance tracée, jamais de décision fictive |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire l’escalade | Complète le dossier avec les services | Pièces manquantes nommées |
| Décider | Rend la mesure datée et motivée | Recours ouvert selon le délai configuré |
| Recevoir un recours | Réexamine avec le dossier complet | Décision révisée versionnée, jamais réécrite |
| Transmettre à l’Owner | Escalade structurante hors compétence | Historique joint |

## Règle de décision

Le directeur décide sur dossier instruit ; les signalements de terrain (R19/R18) ne sont jamais des décisions. Un recours rouvre l’instruction, pas la sanction en silence.

Habilitation • Décider les escalades dans son périmètre ; sanctionner selon le référentiel de l’école.

Destinataires • Famille et élève concernés, surveillant général, Owner sur les cas structurants.

## Permissions, cumul et délégations

Le directeur ne statue pas sur un incident qu’il a lui-même signalé comme témoin sans l’avis du surveillant général joint au dossier.

## Validation directe et par email

Décision directe dans l’écran avec notification ; recours selon les canaux de l’école.

## Variantes selon la taille

Petite école : le directeur instruit souvent seul avec le surveillant. Grande école : file instruite par R18, décisions du directeur.

## Exemple de travail

Absences répétées d’un élève sur 3 semaines : justificatifs incomplets, entretien famille tracé, mesure décidée avec suivi daté ; recours reçu et instruction révisée versionnée.

## Erreurs, notifications, historique et mobile

Dossier sans pièces d’instruction : décision impossible. Recours dans le délai : réexamen obligatoire tracé. Mobile : cartes par escalade.

## Contrôles de recette

1. Décider sans instruction jointe : refus.
2. Recours dans le délai : dossier rouvert, sanction antérieure conservée au journal.
3. Mesure hors référentiel refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-06 · Présences et discipline
- DIR-08 · Familles et communication

---

# Présences et discipline

<!--ID:DIR-06-->
<!--NAV:Pages du propriétaire-->

`/school/attendance`

Quelles absences et retards répétés suivre, et quelles décisions de présence valider ?

## Définition et objectif

Supervision des présences : volumes et répétitions par classe, justificatifs escaladés, décisions d’excuse ou de non-excuse relevant de la direction. L’appel quotidien reste aux enseignants et surveillants.

## Parcours et présentation

Synthèses par classe et période, répétitions nominatives selon habilitation, file des justificatifs contestés.

Recherche et ordre • Répétition décroissante, période.

Informations à afficher • Classe, volume d’absences/retards, répétitions, justificatifs, décisions.

Téléphone • Cartes par classe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle éhoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Seuil de répétition | Configurable | Nombre d’événements sur la période | Sans seuil : tout est signalé |
| Décision de justificatif | Oui si contesté | Excusé, non excusé, complément demandé | Décision sans motif refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider un justificatif contesté | Tranche avec motif | Historique de l’élève consulté selon habilitation |
| Demander un complément | Renvoie à la famille via l’école | Échéance datée |
| Exporter les registres | États datés par classe | Droit d’export présences |

## Règle de décision

Une absence répétée sans justificatif suit la chaîne école (enseignant/surveillant → surveillant général → famille → décision de direction) ; le directeur ne reconstitue jamais un appel à posteriori.

Habilitation • Décider les contestations escaladées ; lire les synthèses.

Destinataires • Surveillant général et famille concernés selon les décisions.

## Permissions, cumul et délégations

La chaîne de présence reste aux rôles de terrain ; le directeur tranche les escalades.

## Validation directe et par email

NON APPLICABLE — décisions directes tracées dans l’écran ; les notifications aux familles suivent les canaux de l’école.

## Variantes selon la taille

Petite école : le directeur suit lui-même les répétitions. Grande école : synthèses et contestations seulement.

## Exemple de travail

Retards répétés d’un élève (7 en 15 jours) : justificatif demandé, réponse incomplète, non-excuse motivée transmise au surveillant général pour suivi.

## Erreurs, notifications, historique et mobile

Justificatif vague : complément nommé au lieu d’une décision hâtive. Historique complet par élève selon habilitation. Mobile : cartes.

## Contrôles de recette

1. Décider sans motif : impossible.
2. Reconstitution d’appel par la direction : refus, renvoi au circuit.
3. Seuil de répétition appliqué à la période affichée.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-05 · Vie scolaire et discipline

---

# Finance

<!--ID:DIR-07-->
<!--NAV:Pages du propriétaire-->

`/school/finance` (budget du directeur)

Quelles enveloppes puis-je engager, quels écarts suivre, et que transmettre à l’Owner ou au responsable financier ?

## Définition et objectif

Pilotage budgétaire du directeur dans les enveloppes déléguées par l’Owner : budgets de l’école, dépenses préparées et validées dans les bornes, écarts suivis avec R12. La facturation des familles et la caisse restent à la fonction finance.

## Parcours et présentation

Budgets par enveloppe avec consommé et restant, dépenses en attente dans la borne, écarts datés.

Recherche et ordre • Écart décroissant, échéance.

Informations à afficher • Enveloppe, budget, consommé, restant, dépenses, écarts.

Téléphone • Cartes par enveloppe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle éhoue |
|---|---|---|---|
| Enveloppe | Oui | Budgets ouverts de l’école | Enveloppe close refusée |
| Montant | Oui | ≤ restant de l’enveloppe dans la borne déléguée | Dépassement : transmission à l’Owner |
| Justification | Oui | Objet et pièces | Dépense non justifiée refusée |
| Devise | Lecture | Celle de l’enveloppe | Mélange refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer une dépense | Crée la demande dans l’enveloppe | Pièces jointes exigées selon le seuil |
| Valider dans la borne | Engage l’enveloppe si la séparation l’autorise | Jamais sa propre demande sensible |
| Transmettre à l’Owner | Dossier complet au-delà de la borne | Aucun engagement |
| Exporter le budget | État daté par enveloppe | Droit d’export financier |

## Règle de décision

Le directeur engage dans les enveloppes et bornes nommées par l’Owner ; tout dépassement est une transmission, jamais un dépassement silencieux. Les écritures restent celles de la fonction finance.

Habilitation • Budgets et dépenses bornées ; facturation et encaissement : R12 ou Owner exerçant.

Destinataires • R12 sur les engagements ; Owner sur les dépassements et écarts majeurs.

## Permissions, cumul et délégations

Les bornes sont affichées avant chaque validation ; le cumul finance ne supprime pas la séparation demandeur/valideur.

## Validation directe et par email

Validation dans la borne selon le canal configuré de l’école ; au-delà, visa de l’Owner.

## Variantes selon la taille

Petite école : budget tenu avec l’Owner. Grande école : enveloppes par service, directeur arbitre les écarts.

## Exemple de travail

Enveloppe « sorties scolaires » : budget 60 000 MAD, consommé 41 500 MAD, dépense de 12 000 MAD validée dans la borne ; une seconde de 9 000 MAD dépasserait le restant utile et part à l’Owner.

## Erreurs, notifications, historique et mobile

Enveloppe épuisée : blocage nommé avec le restant. Notifications au R12 et à l’Owner selon les seuils. Historique des engagements. Mobile : cartes par enveloppe.

## Contrôles de recette

1. Dépasser l’enveloppe : transmission obligatoire, aucun engagement.
2. Valider sa propre dépense sensible : refus de séparation.
3. Reste d’enveloppe égal au relu après validation.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-01 · Pilotage quotidien
- DIR-08 · Familles et communication

---

# Familles et communication

<!--ID:DIR-08-->
<!--NAV:Pages du propriétaire-->

`/school/communication`

Quelles décisions et informations les familles reçoivent-elles, par quel canal, avec quelle preuve d’envoi ?

## Définition et objectif

Communication de direction aux familles : décisions d’admission et de résultats, réunions, incidents suivis. Les envois nominatifs sensibles restent dans les conversations autorisées, jamais en liste collective.

## Parcours et présentation

Files de messages et annonces de direction, aperçu des destinataires comptés, suivi des échecs.

Recherche et ordre • Date, priorité, état d’envoi.

Informations à afficher • Objet, destinataires comptés, canal, date, résultat.

Téléphone • Cartes par envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet / contenu | Oui | Longueurs par canal | Refus au champ |
| Destinataires | Oui | Groupes nommés ou familles concernées nommément | Liste incluant une donnée individuelle collective refusée |
| Canal | Oui | Portail, email, SMS configurés | Consentement canal absent signalé avant envoi |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Composer | Prépare avec aperçu des destinataires | Aucun envoi |
| Envoyer | Émet après récapitulatif lu | Échec par destinataire visible |
| Relancer un échec | Réessaie les seuls échecs | Aucun doublon chez les déjà joints |
| Archiver | Classe l’envoi et ses accusés | Historique conservé |

## Règle de décision

La preuve d’envoi vaut par destinataire, pas par campagne globale. Une information nominative (décision, résultat, solde) part uniquement au destinataire nommé.

Habilitation • Communiquer au nom de la direction dans son périmètre.

Destinataires • Familles concernées nommément ou groupes affichés au récapitulatif.

## Permissions, cumul et délégations

La communication courante peut être déléguée à R17 ; les décisions de direction restent signées par le directeur.

## Validation directe et par email

Envoi direct après récapitulatif ; les décisions jointes suivent leurs circuits propres.

## Variantes selon la taille

Petite école : le directeur écrit lui-même. Grande école : campagnes préparées par R17, signées par le directeur.

## Exemple de travail

Lettre de rentrée aux familles de 6e : 96 destinataires comptés, 1 échec email relancé, accusé portail complet archivé.

## Erreurs, notifications, historique et mobile

Échec nominatif relançable sans doublon. Consentements canal vérifiés avant envoi. Historique complet. Mobile : récapitulatif avant envoi.

## Contrôles de recette

1. Joindre un relevé individuel à une annonce collective : refus avec l’alternative nominative.
2. Échec email : relance ciblée seulement.
3. Destinataires comptés égaux au récapitulatif relu.
4. Rejouer les cinq essais communs.

## Continuer vers

- DIR-02 · Admissions
- DIR-05 · Vie scolaire et discipline

---

# Annexe — Les 59 écrans d’établissement et le point de vue Directeur

<!--ID:DIR-ANNEXE-->
<!--NAV:Pages du propriétaire-->

La fiche canonique de chaque écran BP-SCH est produite une seule fois en phase transverse et partagée par tous les rôles de l’école. Le point de vue directeur ci-dessous complète le dossier R09 sans le copier.

| Code | Écran | Point de vue Directeur |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page DIR-01 ; files de décision opérationnelles |
| BP-SCH-002 | Classes | Effectifs et capacités suivis ; structure avec R11 |
| BP-SCH-003 | Matières | Référentiels relus ; arbitrages d’organisation |
| BP-SCH-004 | Programmes scolaires | Suivi des progressions par les indicateurs |
| BP-SCH-005 | Évaluations | Complétude des séries avant validation |
| BP-SCH-006 | Examens | Calendrier relu ; incidents escaladés |
| BP-SCH-007 | Emplois du temps | Publication relue ; remplacements arbitrés |
| BP-SCH-008 | Années scolaires | Ouverture suivie avec l’Owner |
| BP-SCH-009 | Compétences | Synthèses par cycle seulement |
| BP-SCH-010 | Admissions | Page DIR-02 ; décision sur dossier complet |
| BP-SCH-011 | Réinscriptions | Décisions et exceptions suivies |
| BP-SCH-012 | Présences et absences | Page DIR-06 ; contestations escaladées |
| BP-SCH-013 | Catalogue des services et articles | Tarifs relus avec R12 |
| BP-SCH-014 | Communication et annonces | Page DIR-08 |
| BP-SCH-015 | Messagerie interne | Conversations de direction |
| BP-SCH-016 | Centre de notifications | Alertes opérationnelles de l’école |
| BP-SCH-017 | Tâches de communication | Campagnes de direction suivies |
| BP-SCH-018 | Discipline et vie scolaire | Page DIR-05 ; escalades décidées |
| BP-SCH-019 | Documents et attestations | Documents officiels de direction relus |
| BP-SCH-020 | Tarifs et frais scolaires | Grilles relues ; validation selon seuils |
| BP-SCH-021 | Factures scolaires | Volumes et impayés par les synthèses |
| BP-SCH-022 | Paiements et encaissements | Recouvrement suivi, détail à la finance |
| BP-SCH-023 | Caisses | Écarts relus ; ouverture/fermeture à la finance |
| BP-SCH-024 | Dépenses | Enveloppes de la page DIR-07 |
| BP-SCH-025 | Budgets | Arbitrages d’enveloppes avec l’Owner |
| BP-SCH-026 | Comptabilité générale | États lus ; écritures à la finance |
| BP-SCH-027 | Gouvernance | Organigramme lu ; nomination réservée à l’Owner |
| BP-SCH-028 | Approbations | File du directeur selon les règles |
| BP-SCH-029 | Audit établissement | Propres décisions relues ; journal à l’Owner en synthèse |
| BP-SCH-030 | Délégations | Délégations reçues exercées dans leurs bornes |
| BP-SCH-031 | Fonctionnalités (Modules actifs) | Lecture seule ; demandes via l’Owner |
| BP-SCH-032 | Membres | Registre lu ; gestion à l’Owner/R13 |
| BP-SCH-033 | Organisation | Structure préparée avec R11 |
| BP-SCH-034 | Permissions et attribution des responsabilités | Ses droits effectifs relus ; attribution à l’Owner |
| BP-SCH-035 | Privacy et confidentialité | Règles relues ; habilitations respectées |
| BP-SCH-036 | Rôles de l’établissement | Catalogue lu |
| BP-SCH-037 | Sécurité | Alertes relues ; configuration à l’Owner |
| BP-SCH-038 | Workflows de validation | Règles appliquées ; configuration à l’Owner |
| BP-SCH-039 | Notes et bulletins | Page DIR-03 |
| BP-SCH-040 | Devoirs | Suivi par les indicateurs |
| BP-SCH-041 | Tableau de bord RH | Effectifs et échéances en volumes |
| BP-SCH-042 | Carrière et évolutions | Dossiers selon habilitation |
| BP-SCH-043 | Dossiers du personnel | Lecture selon habilitation |
| BP-SCH-044 | Congés et absences RH | Validations selon la règle de l’école |
| BP-SCH-046 | Qualifications et diplômes | Pièces relues par échéance |
| BP-SCH-047 | Recrutement | Besoins déclarés ; embauche selon R16/Owner |
| BP-SCH-048 | Logistique et équipements | Incidents et besoins arbitrés |
| BP-SCH-049 | Activités parascolaires | Inscriptions relues |
| BP-SCH-050 | Cantine scolaire | Volumes relus |
| BP-SCH-051 | Installations et salles | Capacités et conflits arbitrés |
| BP-SCH-052 | Infirmerie et santé scolaire | Escalades non médicales seulement ; aucun dossier nominatif sans habilitation |
| BP-SCH-053 | Bibliothèque et CDI | Volumes relus |
| BP-SCH-054 | Transport scolaire | Lignes relues ; incidents arbitrés |
| BP-SCH-055 | Import/Export Massar | Imports relus avant validation |
| BP-SCH-056 | Identité visuelle (Branding) | Lecture ; changements via l’Owner |
| BP-SCH-057 | Élèves | Page DIR-04 |
| BP-SCH-058 | Tâches de l’établissement | Tâches de direction suivies |
| BP-SCH-059 | Espace de travail (Workspace) | Missions des services suivies |
| BP-SCH-060 | Rentrée et passage d’année | Passage validé avec l’Owner et R11 |

BP-SCH-045 (Paie du personnel) est absent du périmètre directeur : aucun accès nominatif de paie au titre de ce rôle.


---

# R11 — Directeur pédagogique

# Directeur pédagogique

R11 · pedagogic_director · Espace établissement · Version 3 pour examen

Le directeur pédagogique construit la structure d’apprentissage de l’école : années, cycles, niveaux, filières, classes, matières et coefficients, programmes, affectation des enseignants, emplois du temps sans conflit, évaluations, examens, notes et compétences, bulletins validés puis publiés aux portails concernés. Il ne touche ni aux finances complètes ni aux dossiers RH.

## Identité du rôle

| Élément | Définition pour R11 |
|---|---|
| Numéro et identifiant | R11 · `pedagogic_director` |
| Espace | Établissement (`/school/academics`) |
| Objectif principal | Garantir une organisation pédagogique cohérente et des résultats publiés fiables, du programme à la délibération |
| Supérieur éventuel | Directeur d’établissement (R10) ; nomination par l’Owner |
| Collaborateurs | Enseignants (R20), surveillant général (R18), secrétaire (R14), admissions (R15) |
| Personnes supervisées | Enseignants dans leurs affectations et séries publiées |
| Relations externes | Familles via les bulletins publiés ; responsable pédagogique du groupe (R04) pour les plans |

## Responsabilités

- **Principales** : maintenir années, cycles, niveaux, filières, classes et capacités ; définir matières, coefficients et programmes ; affecter les enseignants aux classes et matières ; valider les emplois du temps sans conflit (enseignant, classe, salle) ; superviser évaluations, examens et notes ; vérifier complétude et calculs, renvoyer les écarts aux enseignants, faire valider la version consolidée selon le circuit et publier ; préparer conseils de classe, passages et redoublements avec R10.
- **Secondaires** : suivi des devoirs et du cahier de texte en synthèse, compétences par cycle.
- **Cumulable** avec enseignant : ses propres classes restent en contexte enseignant ; il ne valide pas ses propres séries en double casquette sans la trace des deux contextes.
- **Interdits** : accéder aux données financières complètes, gérer les dossiers RH nominatifs, publier une série incomplète, modifier une note d’enseignant à sa place (renvoi avec motif), dépasser les seuils de publication fixés par l’école.

## Cycle de vie du rôle

Nomination par l’Owner (ou le directeur selon la règle de l’école) avec cycles couverts ; activation du contexte ; modification des cycles par nouvelle version ; suspension/révocation par l’autorité de nomination avec transmission des séries en validation ; les champs obligatoires (coefficients, dates d’évaluation, motifs de retour) restent exigés.

## Première connexion

Arrivée sur `/school/academics` : classes sans matière affectée, emplois du temps en conflit, évaluations en retard, séries incomplètes, matières sans enseignant. Les écrans vides nomment le service manquant au lieu d’afficher des zéros.

## Navigation complète

Tableau de bord pédagogique, Classes, Matières, Programmes scolaires, Évaluations, Examens, Emplois du temps, Années scolaires, Compétences, Notes et bulletins, Devoirs (suivi), Élèves (registre pédagogique), Rentrée et passage d’année, Import/Export Massar (notes).

## Organisation selon la taille de l’école

- **Petite école** : le R11 est souvent aussi enseignant principal ; il prépare et valide en deux contextes tracés.
- **École moyenne** : il coordonne les enseignants et les séries par cycle.
- **Grande école** : validation par cycle déléguée, arbitrage central sur les anomalies et les emplois du temps.

## Le cas filé DEMO1

Pour le T1 2026-2027, R11 vérifie la série de 6e A : 2 évaluations manquantes en mathématiques et un coefficient erroné en histoire-géographie sont renvoyés à l’enseignante avec motifs ; la version corrigée est revalidée, puis le directeur publie les bulletins aux seuls élèves et parents concernés. Une correction ultérieure d’une note produit une v2 tracée, la v1 publiée restant consultable au journal.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Années, cycles, classes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant ouverture de l’année) | Ouvrir selon la règle : CONDITIONNEL | Archiver une structure non ouverte : CONDITIONNEL | AUTORISÉ |
| Matières, coefficients, programmes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (version datée) | Publier le référentiel : CONDITIONNEL | INTERDIT (versionning) | AUTORISÉ |
| Affectations enseignants | AUTORISÉ | AUTORISÉ | AUTORISÉ (daté) | VALIDER les emplois du temps : AUTORISÉ | Réaffecter : AUTORISÉ | AUTORISÉ |
| Emplois du temps | AUTORISÉ | AUTORISÉ | CONDITIONNEL (republication versionnée) | Publier sans conflit : AUTORISÉ | INTERDIT une version publiée | AUTORISÉ |
| Évaluations et examens | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant publication) | Valider les séries : AUTORISÉ | INTERDIT après publication | AUTORISÉ |
| Notes et bulletins | AUTORISÉ | INTERDIT (saisie aux enseignants) | Renvoyer en correction : AUTORISÉ | Valider la version consolidée : AUTORISÉ | INTERDIT | AUTORISÉ (publiés) |
| Compétences et devoirs (suivi) | AUTORISÉ | Référentiels : AUTORISÉ | CONDITIONNEL | Valider les référentiels : AUTORISÉ | INTERDIT | AUTORISÉ |
| Élèves (registre pédagogique) | AUTORISÉ | INTERDIT | CONDITIONNEL (affectations tracées) | Valider passages : CONDITIONNEL | INTERDIT | CONDITIONNEL |
| Finance et RH nominatifs | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Publication des bulletins, ouverture d’année, validation d’un emploi du temps structurant : canaux configurés par l’école (directe ou email), une seule décision par version. Le renvoi en correction à un enseignant n’est pas un visa : c’est une transmission tracée dans l’écran.

## Décision, exécution et notification

Série validée ≠ publiée : les états restent distincts. Une correction après publication crée une nouvelle version ; les portails basculent ensemble sur la version validée. Journal : auteur, contexte exercé, classe, période, motifs de retour, destinataires.

## Calculs de référence

Moyenne d’une matière = somme des notes publiées pondérées par leurs coefficients d’évaluation, divisée par la somme des coefficients des évaluations présentes au barème, à la précision configurée (exemple fictif : 2 décimales). Moyenne générale = pondération par les coefficients de matières. Une évaluation manquante ne vaut jamais zéro : la série est incomplète et nommée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R11

- Orientation (ARB-01 à 04) : R11 définit le cadre ; conduite des entretiens déléguée aux enseignants principaux et au surveillant général dans leurs périmètres.
- Massar : l’import/export suit DOC-MSS ; aucune écriture externe sans aperçu et rapprochement (voir page dédiée du dossier).

## Origine et suivi

Blueprint §05-R11, §09 ; V2 fiche « Directeur pédagogique ». Suivi V3 : R11 produit pour examen après R10.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé bulletin |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Indicateurs publiés vers R04 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages PED ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Organisation et bilans |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de publication |
| 19 Calculs | Moyennes pondérées ; conflits d’emploi du temps |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Versions de bulletins |
| 28 Exports | Exports publiés seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Organisation pédagogique

<!--ID:PED-01-->
<!--NAV:Pages pédagogiques-->

`/school/academics` (années, classes, matières)

La structure est-elle cohérente — cycles, classes, matières, coefficients — avant d’y affecter élèves et enseignants ?

## Définition et objectif

Construction de la structure : année scolaire, cycles et niveaux, filières, classes avec capacités, matières et coefficients, programmes par niveau. Toute modification après ouverture passe par une version datée.

## Parcours et présentation

Étapes année → cycles → classes → matières/coefficients → programmes, avec contrôles de cohérence en continu.

Recherche et ordre • Étapes par dépendance / anomalies en tête.

Informations à afficher • Année, cycles, classes, capacités, matières, coefficients, programmes.

Téléphone • Étapes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Année | Oui | Dates de début/fin incluses, une seule ouverte à la fois par cycle | Chevauchement refusé |
| Cycle / niveau / filière | Oui | Référentiel de l’école | Doublon refusé |
| Classe | Oui | Nom, niveau, capacité > 0 | Capacité nulle refusée |
| Matière et coefficient | Oui | Coefficient > 0 | Coefficient nul ou négatif refusé |
| Programme | Selon niveau | Progression et objectifs | Programme manquant signalé, jamais inventé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer l’année suivante | Copie en brouillon versionné | L’année en cours inchangée |
| Vérifier la cohérence | Liste classes sans matière, matières sans enseignant prévu | Anomalies nommées |
| Publier la structure | Rend la version opposable | Conflits bloquants levés |

## Règle de décision

Un changement de coefficient en cours d’année ne recalcule pas rétroactivement les moyennes publiées : il s’applique à la période suivante par nouvelle version.

Habilitation • Construire et modifier avant ouverture ; ouvrir selon la règle de l’école.

Destinataires • Enseignants des classes concernées à la publication.

## Permissions, cumul et délégations

En petite école, l’Owner-R11 prépare tout seul ; en grande école, R11 propose et le directeur arbitre les capacités.

## Validation directe et par email

Ouverture d’année et publication de structure : confirmation directe avec récapitulatif ; visa email seulement si la politique l’impose.

## Variantes selon la taille

Petite école : structure courte tenue par le R11-enseignant. Grande école : cycles multiples, vérifications par site.

## Exemple de travail

Année 2027-2028 préparée en brouillon : la classe de 6e affiche une capacité de 30 ; une affectation de 32 élèves sera bloquée à la page Affectations.

## Erreurs, notifications, historique et mobile

Matière sans enseignant prévu nommée avant la rentrée. Historique des versions de structure. Mobile : étapes empilées.

## Contrôles de recette

1. Coefficient nul refusé sans perdre la saisie.
2. Copie d’année : source intacte.
3. Changement de coefficient après publication : période suivante seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-02 · Emplois du temps et affectations
- PED-03 · Évaluations, notes et bulletins

---

# Emplois du temps et affectations

<!--ID:PED-02-->
<!--NAV:Pages pédagogiques-->

`/school/timetable`

Chaque enseignant, classe et salle est-il libre au même moment — et qui remplace une absence ?

## Définition et objectif

Construction des emplois du temps sans conflit d’enseignant, de classe ou de salle ; affectation des enseignants aux classes et matières ; remplacements ponctuels tracés.

## Parcours et présentation

Grille par classe et par enseignant avec conflits surlignés textuellement (pas seulement en couleur), génération assistée puis validation humaine.

Recherche et ordre • Conflits en tête, classe.

Informations à afficher • Créneau, classe, matière, enseignant, salle, conflit éventuel.

Téléphone • Liste des créneaux et conflits en cartes (la grille complète reste desktop).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Créneau | Oui | Jour et horaires du calendrier | Hors calendrier refusé |
| Enseignant | Oui | Affecté à la matière de la classe | Non affecté : conflit nommé |
| Salle | Selon la matière | Salle du site avec capacité | Capacité insuffisante signalée |
| Remplacement | Si absence | Remplaçant habilité à la matière | Remplaçant non habilité refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer sans conflits | Propose une grille respectant les contraintes | Unions de créneaux existants signalées |
| Valider et publier | Rend la grille opposable aux portails concernés | Conflits bloquants levés exigés |
| Affecter un remplaçant | Remplace un créneau daté | Historique du titulaire conservé |
| Exporter | Grilles datées par classe/enseignant | Droit d’export des emplois publiés |

## Règle de décision

Aucun doublon d’enseignant, de classe ou de salle au même créneau dans une version publiée. Un remplacement ne réécrit jamais la grille d’origine.

Habilitation • Construire et valider : R11 ; publier : selon la règle de l’école.

Destinataires • Enseignants et classes concernés ; familles pour les changements publiés.

## Permissions, cumul et délégations

Disponibilités déclarées par les enseignants ; le R11 arbitre les conflits, jamais en supprimant silencieusement un cours.

## Validation directe et par email

Publication directe après récapitulatif des conflits levés ; versioning à chaque republication.

## Variantes selon la taille

Petite école : grilles manuelles simples. Grande école : génération assistée par cycle, validations par niveau.

## Exemple de travail

Conflit détecté : l’enseignant de mathématiques est affecté à 6e A et 5e B le mardi 10 h. La grille n’est pas publiable tant que le conflit n’est pas levé par réaffectation datée.

## Erreurs, notifications, historique et mobile

Conflits nommés texte + couleur. Notifications aux enseignants concernés à la publication et aux remplacements. Historique des versions. Mobile : conflits et créneaux en cartes.

## Contrôles de recette

1. Publier avec un conflit bloquant : refus avec les trois ressources en conflit nommées.
2. Remplacer un enseignant absent : grille d’origine intacte, remplacement daté visible.
3. Double publication de la même version : aucun doublon de créneau côté portails.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins
- PED-04 · Examens et compétences

---

# Évaluations, notes et bulletins

<!--ID:PED-03-->
<!--NAV:Pages pédagogiques-->

`/school/grades`

Quelles séries sont complètes et calculables, quelles corrections renvoyer, et quelle version publier ?

## Définition et objectif

Chaîne complète des résultats : évaluations définies, notes saisies par les enseignants (R20), vérification de complétude et des coefficients, renvoi des écarts, validation de la version consolidée, publication des bulletins aux élèves et parents liés.

## Parcours et présentation

Files par classe et période : incomplètes nommées, anomalies de calcul, séries validables ; publication par version avec récapitulatif des classes.

Recherche et ordre • Anomalies en tête, période.

Informations à afficher • Classe, matière, évaluations, complétude, coefficients appliqués, anomalies, état de publication.

Téléphone • Cartes par classe avec complétude en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Type, date, coefficient > 0, barème | Coefficient invalide refusé |
| Note | Saisie enseignant | /20 ou barème du référentiel | Hors barème refusée chez l’enseignant |
| Retour de correction | Oui si renvoi | Motif par ligne ou par série | Renvoi sans motif impossible |
| Version publiée | Calculé | v1, v2… datées | Publication d’une version remplacée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Vérifier la série | Complétude, barèmes, coefficients | Manques nommés par matière |
| Renvoyer en correction | Retour daté à l’enseignant concerné | Aucune note modifiée par R11 |
| Valider la version | Fige la série consolidée | Anomalies bloquantes levées exigées |
| Publier les bulletins | Rend la version visible aux destinataires habilités | Classes confirmées au récapitulatif |
| Publier un correctif | Nouvelle version suite à correction | v1 conservée au journal, portails basculés ensemble |

## Règle de décision

Moyenne matière pondérée par les coefficients des évaluations présentes au barème ; une évaluation manquante rend la série incomplète, jamais zéro. Une correction après publication produit une nouvelle version tracée ; le directeur (R10) valide la publication selon le circuit de l’école quand la règle l’exige.

Habilitation • Définir et vérifier : R11 ; saisir : R20 ; valider/publier : validation croisée R11/R10 selon la configuration.

Destinataires • Enseignants sur les retours ; élèves et parents liés à la publication ; R10 sur les anomalies.

## Permissions, cumul et délégations

Le R11-enseignant ne valide pas ses propres séries sans la trace des deux contextes et, si la règle l’exige, celle du directeur.

## Validation directe et par email

Validation de série directe dans l’écran ; publication soumise au canal configuré si un visa distinct est prévu.

## Variantes selon la taille

Petite école : séries de quelques classes.validées par le R11 seul. Grande école : validations par cycle, anomalies arbitrées centralement.

## Exemple de travail

6e A T1 : mathématiques incomplète (2 évaluations manquantes) renvoyée avec motifs ; histoire-géographie coefficient corrigé côté référentiel (version datée, période suivante) ; série revalidée puis publiée.

## Erreurs, notifications, historique et mobile

Manques et anomalies nommés ligne par ligne. Notifications aux enseignants et, à la publication, aux portails concernés seulement. Historique des versions. Mobile : cartes par classe.

## Contrôles de recette

1. Valider une série incomplète : refus avec les manques.
2. Note hors barème chez l’enseignant : refusée à la source.
3. Correction après publication : v2 publiée, v1 retrouvée au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-04 · Examens et compétences
- PED-05 · Rentrée, passage d’année et Massar

---

# Examens et compétences

<!--ID:PED-04-->
<!--NAV:Pages pédagogiques-->

`/school/academics/exams` · `/school/academics/competencies`

Le calendrier d’examens est-il cohérent, et les compétences suivies sans notes quand le cycle l’exige ?

## Définition et objectif

Examens (calendrier, convocations, placement en salle, résultats et procès-verbaux) et compétences (référentiels, grilles, progression individuelle, bilans sans notes pour les cycles concernés).

## Parcours et présentation

Calendrier des épreuves par classe, convocations nominatives aux seuls concernés, résultats après validation ; référentiels de compétences par cycle.

Recherche et ordre • Date d’épreuve croissante.

Informations à afficher • Épreuve, date, salle, convoqués, résultats validés ; compétence, niveau, progression.

Téléphone • Cartes par épreuve.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Épreuve | Oui | Classe(s), matière, date, durée | Chevauchement de salle refusé |
| Convocation | Calculée | Élèves des classes concernées | Classe hors épreuve exclue |
| Compétence | Oui (référentiel) | Code, cycle, descripteur | Doublon de code refusé |
| Résultat d’examen | Après validation | Version datée | Publication partielle refusée hors règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Planifier | Crée l’épreuve et réserve les salles | Conflits nommés |
| Convoquer | Émet les convocations des classes concernées | Aucun élève hors classe |
| Valider les résultats | Fige le procès-verbal de l’épreuve | Corrections par nouvelle version |
| Publier les bilans de compétences | Rend les bilans des cycles sans notes | Cycles chiffrés exclus par construction |

## Règle de décision

Un résultat d’examen publié ne se réécrit pas : correction = nouvelle version du procès-verbal, notifiée aux concernés.

Habilitation • Planifier et valider : R11 ; surveiller : rôles de vie scolaire selon affectation.

Destinataires • Élèves convoqués, enseignants, portails concernés à la publication des résultats.

## Permissions, cumul et délégations

L’anonymat des copies, quand il est configuré, est levé seulement au moment de la saisie des notes par les personnes habilitées au décodage.

## Validation directe et par email

Validation des résultats directe avec récapitulatif ; publication selon la configuration de l’école.

## Variantes selon la taille

Petite école : poche d’examens simple. Grande école : placements par salle et vagues par cycle.

## Exemple de travail

Examen de mathématiques de 6e le 15/01/2027 : 2 salles réservées sans chevauchement, 58 convoqués des deux classes, procès-verbal validé en v1.

## Erreurs, notifications, historique et mobile

Salle en double bloquante. Notifications aux convoqués et enseignants. Historique des versions. Mobile : cartes par épreuve.

## Contrôles de recette

1. Chevauchement de salle refusé.
2. Convocation d’un élève hors classe impossible.
3. Correction de résultat : v2 datée, v1 retrouvée.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-03 · Évaluations, notes et bulletins

---

# Rentrée, passage d’année et Massar

<!--ID:PED-05-->
<!--NAV:Pages pédagogiques-->

`/school/academics/years` · Import/Export Massar

La rentrée et le passage d’année sont-ils préparés sans perdre les affectations, et les échanges Massar sont-ils rapprochés avant écriture ?

## Définition et objectif

Ouverture de la nouvelle année (copie contrôlée de la structure), décisions de passage et redoublement préparées avec les conseils de classe, et échanges Massar : import des élèves, export des notes, contrôle et rapprochement avant toute écriture.

## Parcours et présentation

Assistant de rentrée et de passage avec listes récapitulatives ; imports avec aperçu, rejets nommés et historique ; exports avec périmètre confirmé.

Recherche et ordre • Étapes de rentrée / rejets en tête.

Informations à afficher • Année cible, décisions de passage, lignes importées/rejetées, exports émis.

Téléphone • Étapes empilées, rejets en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision de passage | Oui par élève concerné | Passage, redoublement, orientation selon les conseils | Décision sans conseil tracé refusée hors règle |
| Fichier d’import | Oui | Format du modèle de l’école | Format invalide refusé avant aperçu |
| Ligne rejetée | À corriger | Motif ligne par ligne | Import partiel sans relecture refusé |
| Export de notes | Oui | Période publiée seulement | Brouillons exclus par construction |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer le passage | Propose les décisions des conseils | Validation du directeur selon la règle |
| Importer (aperçu) | Montre lignes valides et rejetées | Aucune écriture avant confirmation |
| Confirmer l’import | Écrit les seules lignes valides relues | Rapprochement des doublons proposé |
| Exporter vers Massar | Fichier des notes publiées du périmètre | Aperçu et totaux confirmés |

## Règle de décision

Aucune ligne d’import ne s’écrit sans aperçu relu ; un doublon est rapproché, jamais fusionné en silence. Le passage d’année ne réécrit jamais l’année close.

Habilitation • Préparer et importer : R11 ; valider le passage : direction selon la règle ; exporter : droit Massar de l’école.

Destinataires • Conseils de classe et direction sur les listes ; familles concernées par les décisions effectives.

## Permissions, cumul et délégations

Imports délégables en préparation ; la confirmation d’écriture reste au R11 ou à son délégué borné.

## Validation directe et par email

Confirmation directe après aperçu ; les décisions individuelles de passage suivent les canaux de l’école.

## Variantes selon la taille

Petite école : rentrée manuelle courte. Grande école : passages par cycle avec listes récapitulées.

## Exemple de travail

Import Massar de 120 élèves : 116 lignes valides, 4 rejetées (dates invalides nommées) ; confirmation des 116 après relecture, rejets corrigés en second import rapproché.

## Erreurs, notifications, historique et mobile

Rejets ligne par ligne conservés. Notifications aux conseils concernés. Historique des imports/exports. Mobile : étapes et rejets en cartes.

## Contrôles de recette

1. Importer sans aperçu : impossible par construction.
2. Doublon d’élève : rapprochement proposé, aucune fusion silencieuse.
3. Export incluant un brouillon : refus, publications seules.
4. Rejouer les cinq essais communs.

## Continuer vers

- PED-01 · Organisation pédagogique

---

# Annexe — Écrans pédagogiques et points de vue R11

<!--ID:PED-ANNEXE-->
<!--NAV:Pages pédagogiques-->

| Code | Écran | Point de vue Directeur pédagogique |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Vues pédagogiques : séries en retard, matières sans enseignant |
| BP-SCH-002 | Classes | Page PED-01 ; capacités et structure |
| BP-SCH-003 | Matières | Coefficients et référentiels versionnés |
| BP-SCH-004 | Programmes scolaires | Progressions par niveau |
| BP-SCH-005 | Évaluations | Définition des épreuves et barèmes |
| BP-SCH-006 | Examens | Page PED-04 |
| BP-SCH-007 | Emplois du temps | Page PED-02 ; validation sans conflit |
| BP-SCH-008 | Années scolaires | Page PED-05 |
| BP-SCH-009 | Compétences | Page PED-04 ; cycles sans notes |
| BP-SCH-039 | Notes et bulletins | Page PED-03 |
| BP-SCH-040 | Devoirs | Suivi des rendus en synthèse, saisie aux enseignants |
| BP-SCH-055 | Import/Export Massar | Page PED-05 |
| BP-SCH-057 | Élèves | Registre pédagogique et affectations |
| BP-SCH-060 | Rentrée et passage d’année | Page PED-05 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles ; les points de vue Owner et Directeur y sont décrits (R09, R10).


---

# R12 — Responsable financier

# Responsable financier

R12 · finance · Espace établissement · Version 3 pour examen

Le responsable financier tient l’argent de l’école : grilles tarifaires et frais, réductions, bourses et fratries, factures et avoirs, encaissements de toutes natures, impayés et relances, caisse et rapprochements, dépenses et budgets, comptabilité et clôtures. Il encaisse et comptabilise sans jamais valider sa propre demande sensible, et ne touche aucune donnée pédagogique individuelle.

## Identité du rôle

| Élément | Définition pour R12 |
|---|---|
| Numéro et identifiant | R12 · `finance` |
| Espace | Établissement (`/school/finance`) |
| Objectif principal | Des créances exactes, des encaissements rapprochés une seule fois, une caisse équilibrée et des états arrêtables |
| Supérieur éventuel | Directeur (R10) pour l’opérationnel ; Owner pour les seuils et arrêtés |
| Collaborateurs | Secrétaire (R14), admissions (R15), directeur, Owner, comptable externe via exports autorisés |
| Personnes supervisées | Caissier opérationnel le cas échéant |
| Relations externes | Familles (factures, reçus, relances), banques et prestataires de paiement via les connecteurs configurés |

## Responsabilités

- **Principales** : maintenir grilles tarifaires par niveau/classe et frais annexes ; appliquer réductions, bourses et règles de fratrie datées ; émettre les factures et corrections par avoirs liés ; enregistrer les encaissements (espèces, chèques, virements, paiement en ligne) avec imputation exacte et blocage des doublons de référence ; suivre les impayés, relancer selon les campagnes configurées et proposer des plans d’apurement ; ouvrir et clôturer la caisse, rapprocher les mouvements ; préparer dépenses et budgets ; tenir la comptabilité et les clôtures avec exports comptables.
- **Secondaires** : transmission mensuelle au groupe des agrégats consentis (R05) ; circulation des pièces justificatives.
- **Cumulable** avec directeur ou secrétaire : séparation demandeur/valideur toujours applicable ; jamais d’auto-validation d’une dépense sensible.
- **Interdits** : modifier une archive comptable clôturée, encaisser deux fois la même référence, payer sa propre demande, consulter les notes nominatives, exporter une paie nominative hors habilitation conjointe.

## Cycle de vie du rôle

Nomination par l’Owner ou le directeur ; activation directe ou email ; plafonds et délégations de caisse datés ; suspension immédiate possible (la caisse en cours est reprise par un autre habilité avec comptage contradictoire tracé) ; révocation avec transmission des rapprochements ouverts.

## Première connexion

Arrivée sur `/school/finance` : facturé, encaissé, impayés, taux de recouvrement, solde de caisse, factures du jour, relances à envoyer. Une caisse non ouverte est nommée comme telle avant tout encaissement en espèces.

## Navigation complète

Tableau de bord financier, Tarifs et frais scolaires, Factures scolaires, Paiements et encaissements, Caisses, Dépenses, Budgets, Comptabilité générale, Paie du personnel (jointure limitée, voir page dédiée).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le directeur-secrétaire exerce la finance de bout en bout, avec les mêmes règles de doublon et de séparation.
- **École moyenne** : R12 tient facturation et caisse ; le directeur valide les dépenses dans les enveloppes.
- **Grande école** : caissiers par site, rapprochements quotidiens, comptabilité arrêtée par période avec R05 en consolidation.

## Le cas filé DEMO1

Grille 2026-2027 (exemples fictifs) : inscription 1 500 MAD, scolarité annuelle 24 000 MAD payable en 3 échéances de 8 000 MAD, cantine optionnelle. Famille Haddad, 2 enfants : fratrie −10 % sur le second, bourse 25 % sur la scolarité du premier selon décision datée. Facture F-2026-1187 de la famille : 31 500 MAD après réductions ; encaissement partiel de 20 000 MAD par virement (référence bancaire …4821), solde 11 500 MAD, reçu émis ; un second clic sur la même référence est bloqué. Avoir de 1 500 MAD pour un trop-perçu d’inscription porté au grand livre, solde ramené à 10 000 MAD. Plan d’apurement sur 2 mois pour le solde, relance programmée au 05 du mois.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Grilles tarifaires et frais | AUTORISÉ | AUTORISÉ | CONDITIONNEL (nouvelle version datée) | Publier : SUR VALIDATION selon les seuils | INTERDIT une grille publiée | AUTORISÉ |
| Factures scolaires | AUTORISÉ | AUTORISÉ (brouillon) | CONDITIONNEL (avant émission) | Émettre : AUTORISÉ | Après émission : avoir lié seulement | AUTORISÉ |
| Avoirs et corrections | AUTORISÉ | AUTORISÉ | CONDITIONNEL (brouillon) | Valider : CONDITIONNEL (hors demande propre si sensible) | INTERDIT après validation | AUTORISÉ |
| Encaissements | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant rapprochement) | Confirmer le rapprochement : AUTORISÉ | Contrepasser avec motif : CONDITIONNEL | AUTORISÉ |
| Impayés, relances, plans | AUTORISÉ | Relances : AUTORISÉ (campagnes) | Plans : CONDITIONNEL (accord) | Accorder un plan : SUR VALIDATION selon seuil | Annuler une relance programmée : AUTORISÉ | AUTORISÉ |
| Caisse et rapprochements | AUTORISÉ | Mouvements : AUTORISÉ | CONDITIONNEL (avant clôture du jour) | Clôturer la journée : AUTORISÉ | Contrepasser : CONDITIONNEL | AUTORISÉ |
| Dépenses et budgets | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Valider : CONDITIONNEL (enveloppe et séparation) | INTERDIT après paiement | AUTORISÉ |
| Comptabilité et clôtures | AUTORISÉ | Écritures : AUTORISÉ | CONDITIONNEL (période ouverte) | Arrêter une période : SUR VALIDATION | Période close : INTERDIT | AUTORISÉ (export comptable) |
| Paie du personnel | CONDITIONNEL (états et variables jointes, voir page) | Variables : CONDITIONNEL (avec RH) | CONDITIONNEL | Valider le paiement : SUR VALIDATION conjointe | INTERDIT | CONDITIONNEL (habilitation paie) |
| Données pédagogiques individuelles | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Émission d’une facture en masse, validation d’un avoir sensible, accord d’un plan d’apurement au-delà du seuil, arrêté de période : canaux configurés par l’école. L’encaissement courant confirmé dans la page n’est pas un visa ; son rapprochement est tracé.

## Décision, exécution et notification

Référence unique par pièce (facture, avoir, encaissement, écriture) ; états Brouillon → Émis/Enregistré → Confirmé → Rapproché → Clôturé ; correction par pièce liée, jamais par réécriture ; reprise après panne sans doublon d’encaissement ; journal complet.

## Règles de calcul (exemples fictifs configurables)

- Total d’une facture = somme des lignes (quantité × prix unitaire − remise ligne) + taxes éventuelles selon le paramétrage de l’école, arrondi à la précision de la devise.
- Solde = total émis − avoirs validés − encaissements nets imputés, par famille et devise. Un trop-perçu ne devient pas un solde négatif silencieux : blocage de l’imputation excédentaire et traitement séparé (avoir ou remboursement).
- Fratrie et bourses : pourcentages datés appliqués dans un ordre fixe documenté à l’écran (exemple : bourse, puis fratrie), jamais deux fois la même réduction.
- Taux de recouvrement = encaissé confirmé / facturé échu sur la période ; base nulle : « Non calculable ».

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R12

- Paie : l’écran BP-SCH-045 figure dans le périmètre finance des sources alors que les variables relèvent de la RH (R16). V3 tranche : R16 saisit les variables, R12 contrôle et paie dans le circuit joint décrit en page Paie ; validation conjointe pour les montants sensibles. Décision propriétaire souhaitée sur les seuils.
- Seuils de validation (avoirs, plans, arrêtés) : valeurs configurables par l’école, jamais codées en dur dans les exemples.

## Origine et suivi

Blueprint §05-R12, §09 ; V2 fiche « Responsable financier » et parcours « Encaisser un règlement partiel ». Suivi V3 : R12 produit pour examen après R11.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemples chiffrés MAD par page |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Agrégats consentis vers R05 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages FIN ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau financier (formules) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’émission/validation |
| 19 Calculs | Factures, soldes, fratrie, recouvrement |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires (familles, groupe) |
| 25 Notifications | Reçus et relances |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Pièces liées et clôtures |
| 28 Exports | Exports comptables et états |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau financier

<!--ID:FIN-00-->
<!--NAV:Pages finance-->

`/school/finance`

Quel est le recouvrement du mois, quels impayés relancer et la caisse est-elle équilibrée ?

## Définition et objectif

Synthèse du jour : facturé, encaissé, impayés échus, taux de recouvrement, solde de caisse, factures et relances en attente.

## Parcours et présentation

Cartes par devise, file des impayés échus, état de caisse du jour.

Recherche et ordre • Échéance des impayés croissante.

Informations à afficher • Facturé, encaissé, impayés, recouvrement, caisse, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période | Oui | Bornes incluses | Incohérente refusée |
| Devise | Oui | Une par total | Mixte refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir les impayés | Liste échue même période | Relance préparée depuis la liste |
| Ouvrir la caisse | État du jour | Caisse non ouverte nommée |
| Exporter la synthèse | État daté par devise | Droit d’export financier |

## Règle de décision

Recouvrement = encaissé confirmé / facturé échu ; les montants provisoires sont marqués.

Habilitation • Lire la synthèse financière de l’école.

Destinataires • Interne ; familles uniquement via leurs factures et reçus.

## Permissions, cumul et délégations

Le cumul avec direction ne change ni les seuils ni la séparation.

## Validation directe et par email

NON APPLICABLE — lecture de synthèse.

## Variantes selon la taille

Petite école : synthèse quotidienne de l’Owner-financier. Grande école : synthèses par site avant consolidation.

## Exemple de travail

Novembre 2026 : facturé échu 812 000 MAD, encaissé 690 000 MAD, recouvrement 85,0 %, 23 familles en impayé échus en volume.

## Erreurs, notifications, historique et mobile

Source indisponible : dernier arrêté horodaté. Alertes de caisse basse selon seuils. Mobile : cartes.

## Contrôles de recette

1. Base échue nulle : « Non calculable ».
2. Caisse fermée : encaissement espèces proposé vers l’ouverture, jamais en fraude.
3. Carte impayés = liste concordante.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Responsable financier (finance), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Grilles tarifaires

| Champ | Nature | Regle |
|---|---|---|

| Niveau/Classe | Obligatoire | Saisie requise avant soumission |

| Libellé | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Devise | Obligatoire | Saisie requise avant soumission |

| Date d application | Obligatoire | Saisie requise avant soumission |

| Reduction fratrie | Facultatif | Saisie optionnelle |

| Bourse | Facultatif | Saisie optionnelle |



## Facture scolaire

| Champ | Nature | Regle |
|---|---|---|

| Reference | Obligatoire | Saisie requise avant soumission |

| Eleve/famille | Obligatoire | Saisie requise avant soumission |

| Annee scolaire | Obligatoire | Saisie requise avant soumission |

| Lignes | Obligatoire | Saisie requise avant soumission |

| Montant total | Obligatoire | Saisie requise avant soumission |

| Echeance | Obligatoire | Saisie requise avant soumission |

| Avoir lie | Facultatif | Saisie optionnelle |



## Encaissement

| Champ | Nature | Regle |
|---|---|---|

| Reference unique | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Mode de paiement | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Facture imputee | Obligatoire | Saisie requise avant soumission |

| Reference bancaire | Facultatif | Saisie optionnelle |



## Caisse

| Champ | Nature | Regle |
|---|---|---|

| Solde ouverture | Obligatoire | Saisie requise avant soumission |

| Mouvement | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Justificatif | Facultatif | Saisie optionnelle |

| Cloture du jour | Obligatoire | Saisie requise avant soumission |



## Depense

| Champ | Nature | Regle |
|---|---|---|

| Libelle | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Categorie | Obligatoire | Saisie requise avant soumission |

| Justificatif | Obligatoire | Saisie requise avant soumission |

| Validation (C selon seuil) | Conditionnel | Saisie requise selon le contexte metier |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- FIN-02 · Facturation
- FIN-04 · Impayés et relances

---

# Tarifs et frais

<!--ID:FIN-01-->
<!--NAV:Pages finance-->

`/school/finance/fees`

Quelles grilles, réductions, bourses et fratries s’appliquent à cette famille cette année ?

## Définition et objectif

Construction des grilles par niveau ou classe : frais d’inscription, scolarité et échéanciers, frais annexes (cantine, transport, activités), réductions et bourses datées, règles de fratrie.

## Parcours et présentation

Grilles versionnées par année, simulateur par famille avec détail des réductions appliquées dans l’ordre documenté.

Recherche et ordre • Année, niveau / versions à venir en tête.

Informations à afficher • Grille, ligne, montant, échéance, remise, source de la décision.

Téléphone • Cartes par grille.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Grille | Oui | Année + niveau/classe | Niveau inconnu refusé |
| Prix unitaire | Oui | MAD, 2 décimales, ≥ 0 | Prix négatif refusé |
| Échéancier | Oui si scolarité | Dates et montants sommant au total | Somme incohérente refusée avec l’écart |
| Réduction / bourse | Si applicable | Pourcentage ou montant, dates, décision source | Sans décision datée : refus |
| Fratrie | Configurable | Rang et pourcentage, ordre d’application affiché | Double application bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouvelle grille | Brouillon versionné pour l’année | Année publiée inchangée |
| Simuler une famille | Détail ligne par ligne avant émission | Aucune écriture |
| Publier la grille | Rend la version opposable aux nouvelles factures | Visa selon seuil ; effet daté |
| Exporter | Grilles et décisions datées | Droit d’export financier |

## Règle de décision

Ordre d’application affiché (exemple fictif : frais d’inscription, scolarité, bourse, fratrie, annexes) ; le simulateur montre chaque ligne. Une grille publiée ne se réécrit pas : nouvelle version pour la période suivante.

Habilitation • Établir et publier les grilles selon les seuils de l’école.

Destinataires • Familles sur leurs montants via factures ; direction sur les publications.

## Permissions, cumul et délégations

La publication d’une grille est un visa structurant : jamais l’auteur seul si la séparation l’exige.

## Validation directe et par email

Publication selon le canal configuré ; simulation sans effet.

## Variantes selon la taille

Petite école : grille unique par niveau. Grande école : grilles par site et filière, versions par année.

## Exemple de travail

Famille Haddad : scolarité 24 000 MAD, bourse 25 % (−6 000 MAD) sur le premier enfant, fratrie −10 % sur le second (−2 400 MAD de scolarité), inscription 1 500 MAD × 2 — détail ligne par ligne au simulateur, total 31 500 MAD hors annexes.

## Erreurs, notifications, historique et mobile

Échéancier incohérent nommé avec l’écart. Historique des grilles et décisions conservé. Mobile : cartes par grille.

## Contrôles de recette

1. Échéances ne sommant pas au total : refus avec l’écart chiffré.
2. Bourse sans décision datée : impossible à appliquer.
3. Grille publiée modifiée : nouvelle version exigée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation

---

# Facturation

<!--ID:FIN-02-->
<!--NAV:Pages finance-->

`/school/finance/invoices`

Que doit cette famille, au titre de quelles lignes, avec quel solde après avoirs et paiements ?

## Définition et objectif

Émission et suivi des factures scolaires par élève ou par famille selon la règle de l’école : lignes de grille, réductions appliquées, avoirs liés, échéances, documents et reçus.

## Parcours et présentation

Registre des factures filtré par famille, statut et échéance ; détail avec lignes, imputations et avoirs ; émission en brouillon puis émission figée.

Recherche et ordre • Échéance croissante, retard décroissant.

Informations à afficher • Numéro, famille, lignes, total, avoirs, encaissé, solde, échéance, statut.

Téléphone • Cartes facture avec solde en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / élève | Oui | Fiches liées aux inscriptions | Élève non inscrit refusé |
| Lignes | Au moins une | Grille publiée, quantité, prix, remise | Ligne hors grille refusée |
| Échéance | Oui | ≥ émission | Antérieure refusée |
| Avoir lié | Si correction | Facture d’origine et motif | Avoir sans origine refusé |
| Référence | Lecture | Séquence unique de l’école | Jamais ressaisie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer | Brouillon avec simulation des réductions | Aucun envoi |
| Émettre | Fige la pièce et sa référence | Doublon de période même famille signalé |
| Créer un avoir | Pièce liée négative motivée | Solde recalculé, origine intacte |
| Envoyer le document | À la famille par le canal choisi | Destinataires vérifiés |
| Exporter | Registre filtré | Droit d’export factures |

## Règle de décision

Solde = total émis − avoirs validés − encaissements nets imputés. Une facture émise ne se supprime pas : elle se corrige par avoir lié. Une période déjà facturée pour la même famille et le même objet appelle un avoir, jamais une seconde facture identique.

Habilitation • Préparer et émettre : R12 ; avoir sensible : séparation selon les seuils.

Destinataires • Famille à l’émission et à chaque avoir ; direction sur les volumes.

## Permissions, cumul et délégations

L’émission en masse est préparée depuis les grilles publiées ; chaque facture reste une pièce référencée.

## Validation directe et par email

Émission courante directe après aperçu ; campagnes et avoirs sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : factures par trimestre de l’Owner-financier. Grande école : campagnes par niveau avec contrôles avant émission.

## Exemple de travail

Facture F-2026-1187 : 31 500 MAD émis ; avoir AV-2026-041 de 1 500 MAD (trop-perçu inscription) ; encaissement de 20 000 MAD ; solde 10 000 MAD affiché partout à l’identique.

## Erreurs, notifications, historique et mobile

Échéance avant émission refusée. Double émission même période bloquée avec la pièce existante proposée. Notifications à la famille à chaque pièce. Historique complet. Mobile : cartes facture, détail en panneau.

## Contrôles de recette

1. Émettre deux fois la même période : seconde bloquée, première proposée.
2. Avoir : solde recalculé, facture d’origine inchangée.
3. Trop-perçu : imputation excédentaire bloquée, traitement séparé proposé.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-03 · Encaissements
- FIN-04 · Impayés et relances

---

# Encaissements

<!--ID:FIN-03-->
<!--NAV:Pages finance-->

`/school/finance/payments`

Comment imputer ce versement à la bonne facture, une seule fois, avec le reçu juste ?

## Définition et objectif

Enregistrement des règlements partiels ou complets de toutes natures (espèces, chèques, virements, paiement en ligne), imputation aux factures, reçus, annulations et remboursements tracés.

## Parcours et présentation

Saisie guidée par famille avec solde avant/après, journal des encaissements rapprochés ou en attente, reçus consultables.

Recherche et ordre • Date décroissante, référence externe.

Informations à afficher • Référence, payeur, facture, moyen, date, montant, solde après.

Téléphone • Saisie en une colonne, solde toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Famille / facture | Oui | Facture ouverte avec solde | Facture soldée refusée avec son solde |
| Montant | Oui | > 0, ≤ solde sauf trop-perçu traité séparément | « Le montant dépasse le reste dû » |
| Moyen | Oui | Espèces, chèque, virement, en ligne | Moyen invalide refusé |
| Référence externe | Si virement/chèque/en ligne | Unique dans l’école | « Cette référence est déjà enregistrée » avec la pièce existante |
| Date de valeur | Oui | JJ/MM/AAAA | Future injustifiée refusée selon la règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer | Impute et calcule le solde après | Double clic = même encaissement rendu |
| Émettre le reçu | Document au payeur avec solde | Aucun reçu pour un encaissement non confirmé |
| Annuler / contrepasser | Écriture inverse motivée | Le solde est recalculé, jamais réécrit |
| Rembourser | Sortie d’argent tracée vers le payeur | Visa selon seuil |
| Exporter le journal | Mouvements rapprochés et en attente séparés | Droit d’export paiements |

## Règle de décision

Un versement en attente de rapprochement ne réduit pas le solde familial. La même référence externe ne peut pas être encaissée deux fois : la recherche propose le mouvement existant. Un paiement partiel de 20 000 MAD sur 31 500 MAD laisse 11 500 MAD, puis l’avoir de 1 500 MAD ramène le solde à 10 000 MAD.

Habilitation • Encaisser : R12 ou caissier habilité ; contrepasser et rembourser : seuils et séparation.

Destinataires • Payeur avec son reçu ; famille sur son solde dans son portail si activé.

## Permissions, cumul et délégations

Le caissier encaisse sans pouvoir valider ses propres contrepassations sensibles.

## Validation directe et par email

Encaissement confirmé dans la page ; remboursements et contrepassations sensibles selon les canaux configurés.

## Variantes selon la taille

Petite école : encaissements de l’Owner-caissier unique avec mêmes contrôles de doublon. Grande école : caisse par site, rapprochements quotidiens.

## Exemple de travail

Virement de 20 000 MAD (réf. …4821) déjà saisi en espèces par erreur : la seconde saisie est bloquée par la référence, le mouvement existant est proposé, un seul reçu subsiste.

## Erreurs, notifications, historique et mobile

Référence en doublon nommée avec la pièce. Reçu réémissible sans nouvel encaissement. Historique complet. Mobile : saisie guidée, erreurs près des champs.

## Contrôles de recette

1. Même référence deux fois : un seul encaissement, un seul reçu, soldes concordants.
2. Montant supérieur au solde : blocage avec le reste dû exact.
3. Contrepassation : solde revenu à l’état antérieur, trace conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

# Impayés et relances

<!--ID:FIN-04-->
<!--NAV:Pages finance-->

`/school/finance` (file impayés)

Qui relancer, quand, avec quel plan d’apurement — sans jamais écrire à une mauvaise famille ?

## Définition et objectif

Suivi des soldes échus : campagnes de relance configurables par canal, plans d’apurement datés avec échéances, litiges tracés. Les relances partent aux seules familles concernées, avec leurs montants exacts.

## Parcours et présentation

File des impayés échus par ancienneté, campagnes programmées, plans en cours avec prochaines échéances.

Recherche et ordre • Retard décroissant, montant.

Informations à afficher • Famille, facture, solde, retard, dernière relance, plan éventuel.

Téléphone • Cartes impayé avec solde et retard.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui pour relancer | Canal, modèle, dates configurés | Canal sans consentement famille signalé |
| Plan d’apurement | Si accord | Échéances sommant au solde, dates futures | Somme incohérente refusée avec l’écart |
| Motif de litige | Si litige | Texte et pièces | Litige sans pièce accepté seulement comme déclaration datée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Relancer | Envoie aux seules familles échues du filtre | Aperçu des destinataires comptés avant envoi |
| Proposer un plan | Échéancier daté à la famille | Acceptation tracée avant effet sur le solde |
| Suspendre une relance | Arrête les campagnes du dossier | Litige ou plan en cours |
| Exporter les impayés | Liste datée filtrée | Droit d’export financier |

## Règle de décision

Un plan d’apurement accepté remplace les relances courantes par ses propres échéances ; un défaut sur une échéance du plan est signalé avant toute nouvelle relance globale. Les montants relancés sont ceux du solde à la date d’envoi, jamais recalculés en silence après préparation.

Habilitation • Relancer : R12 ; accorder un plan au-delà du seuil : visa.

Destinataires • Familles concernées nommément ; direction sur les volumes et plans majeurs.

## Permissions, cumul et délégations

Les campagnes sont préparées par R12 ; les plans sensibles suivent les seuils de l’école.

## Validation directe et par email

Relances directes après récapitulatif ; plans au-delà du seuil selon les canaux configurés. L’acceptation familiale du plan est tracée par son canal propre.

## Variantes selon la taille

Petite école : relances manuelles de l’Owner. Grande école : campagnes par ancienneté avec plans par famille.

## Exemple de travail

Solde de 10 000 MAD : plan accepté en 2 échéances de 5 000 MAD les 05/02/2027 et 05/03/2027 ; relance globale suspendue pour ce dossier ; défaut le 05/02 signalé avec reprise du solde intact.

## Erreurs, notifications, historique et mobile

Mauvaise famille en destinataires : aperçu nominatif avant envoi obligatoire. Échecs d’envoi par destinataire relançables. Historique des relances et plans. Mobile : cartes impayés.

## Contrôles de recette

1. Campagne incluant une famille non échue : exclue au récapitulatif, jamais relancée.
2. Plan dont les échéances ne somment pas au solde : refus avec l’écart.
3. Défaut sur plan : alerte avant nouvelle campagne.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-02 · Facturation
- FIN-05 · Caisse, dépenses et budgets

---

# Caisse, dépenses et budgets

<!--ID:FIN-05-->
<!--NAV:Pages finance-->

`/school/finance/cash` · `/school/finance/expenses` · `/school/finance/budgets`

La caisse du jour est-elle équilibrée, les dépenses justifiées dans les enveloppes, les budgets tenus ?

## Définition et objectif

Trésorerie opérationnelle : ouverture et clôture de caisse avec comptage, petites dépenses justifiées, demandes d’achat et commandes fournisseurs, budgets et enveloppes, validation des dépenses par un approbateur distinct du demandeur.

## Parcours et présentation

État de caisse du jour, mouvements justifiés, enveloppes budgétaires avec consommé/restant, file des dépenses à valider.

Recherche et ordre • Date décroissante, enveloppe.

Informations à afficher • Caisse, mouvements, justificatifs, enveloppe, consommé, restant, demandeur, valideur.

Téléphone • Cartes par enveloppe et mouvement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ouverture de caisse | Oui pour espèces | Fonds d’ouverture compté | Déjà ouverte : état affiché |
| Mouvement / dépense | Oui | Montant, objet, justificatif | Sans justificatif au-delà du seuil refusé |
| Enveloppe | Oui | Budget ouvert avec restant | Dépassement : transmission au valideur supérieur |
| Fournisseur | Si achat | Fiche fournisseur de l’école | Fournisseur inconnu proposé en création tracée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir / clôturer la caisse | Fige le comptage du jour avec écart éventuel | Écart non expliqué : clôture refusée |
| Enregistrer une dépense | Prépare la demande justifiée | Aucun paiement avant validation |
| Valider une dépense | Engage l’enveloppe | Jamais sa propre demande sensible |
| Rapprocher | Compare mouvements et pièces bancaires | Écarts nommés ligne par ligne |
| Exporter | Journaux et budgets datés | Droit d’export financier |

## Règle de décision

Une dépense valide son enveloppe au moment de la validation (restant revérifié), pas à la préparation. La clôture de caisse compare comptage physique et mouvements : tout écart est expliqué ou la journée reste ouverte en anomalie tracée.

Habilitation • Caisse : caissier/R12 ; valider les dépenses : approbateur distinct selon les enveloppes et seuils.

Destinataires • Demandeur sur la décision ; direction sur les écarts majeurs ; consolidation groupe mensuelle si consentie.

## Permissions, cumul et délégations

Les plafonds de caisse et de validation sont datés et affichés ; le cumul ne supprime pas la séparation.

## Validation directe et par email

Validation de dépense selon les canaux configurés au-delà des seuils ; dans les enveloppes courantes, directe tracée.

## Variantes selon la taille

Petite école : caisse unique de l’Owner. Grande école : caisses par site, rapprochements quotidiens, budgets par service.

## Exemple de travail

Clôture du 15/01/2027 : comptage 12 340 MAD, mouvements attendus 12 390 MAD, écart −50 MAD expliqué par un justificatif de frais bancaires joint ; journée clôturée avec l’écart documenté.

## Erreurs, notifications, historique et mobile

Écart de caisse non expliqué bloquant la clôture. Double validation impossible (même résultat rendu). Historique complet. Mobile : cartes, clôture en panneau guidé.

## Contrôles de recette

1. Clôturer avec écart inexpliqué : refus.
2. Valider sa propre dépense : refus de séparation.
3. Dépasser l’enveloppe entre préparation et validation : blocage au restant réel.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-06 · Comptabilité et paie

---

# Comptabilité et paie

<!--ID:FIN-06-->
<!--NAV:Pages finance-->

`/school/finance/accounting` · Paie du personnel (écran joint)

Les journaux sont-ils arrêtés par période, et la paie préparée avec la RH puis payée sans doublon ?

## Définition et objectif

Comptabilité de l’école : plan comptable localisé, journaux, écritures issues des pièces confirmées, bilans et états, exports pour l’expert-comptable, arrêtés de période. La paie y est traitée en jointure : variables de la RH (R16), contrôle et paiement par la finance, bulletins et exports déclaratifs selon les habilitations.

## Parcours et présentation

Journaux par période ouverte, écritures avec pièces sources, arrêtés datés ; paie par période avec variables importées de la RH, contrôles d’écarts et bulletins.

Recherche et ordre • Période décroissante, journal.

Informations à afficher • Écriture, compte, débit/crédit, pièce source, période, état ; paie : personne (habilitée), variable, montant, état.

Téléphone • Cartes par écriture et par période de paie.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Écriture | Oui | Compte du plan localisé, montants équilibrés | Déséquilibre refusé avec l’écart |
| Pièce source | Oui | Facture, encaissement, dépense validée | Écriture orpheline refusée |
| Période | Oui | Ouverte pour écrire | Close : écriture refusée, contrepassation par période ouverte |
| Variable de paie | Import RH | Heures, primes, absences datées | Variable sans source RH signalée |
| Arrêté | Décision | Contrôles d’équilibre réussis | Déséquilibre bloquant nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Comptabiliser | Écrit la pièce confirmée au journal | Jamais une pièce non confirmée |
| Arrêter la période | Fige les journaux de la période | Déséquilibres levés exigés |
| Exporter pour l’expert-comptable | Fichier du format configuré | Périmètre et période en en-tête |
| Préparer la paie | Rapproche les variables RH | Écarts de présence nommés |
| Valider et payer | Émet les bulletins et le paiement | Validation conjointe au-delà des seuils ; doublon bloqué par référence |

## Règle de décision

Une période arrêtée ne se réécrit jamais : correction par écriture de contrepassation en période ouverte suivante, liée à l’originale. La paie d’une période ne se paie qu’une fois : la même référence de période bloque tout second paiement, y compris après un correctif qui exige une nouvelle période de régularisation.

Habilitation • Comptabiliser et exporter : R12 ; arrêter : visa selon les seuils ; paie nominative : habilitation distincte conjointe RH/finance.

Destinataires • Expert-comptable désigné sur les exports ; salariés sur leurs bulletins ; direction sur les arrêtés.

## Permissions, cumul et délégations

R12 ne saisit pas les variables RH à la place de R16 ; il les contrôle. En petite école, l’Owner cumulant les deux fonctions garde les deux traces distinctes.

## Validation directe et par email

Arrêté de période et paiement de paie : visa selon la configuration (directe ou email) ; comptabilisation courante directe tracée.

## Variantes selon la taille

Petite école : journaux simples arrêtés par l’Owner. Grande école : arrêtés mensuels, exports comptables périodiques vers l’expert-comptable.

## Exemple de travail

Janvier 2027 arrêté le 05/02/2027 : journaux équilibrés, export transmis ; une erreur de 2 000 MAD découverte ensuite est contrepassée en février avec référence à l’écriture de janvier, janvier restant inchangé. Paie de janvier payée une fois (référence PAY-2027-01) ; la tentative de second paiement est bloquée avant tout bulletin doublon.

## Erreurs, notifications, historique et mobile

Écriture déséquilibrée refusée au champ. Période close protégée. Notifications aux salariés sur les bulletins seuls. Historique complet des arrêtés et correctifs. Mobile : états et arrêtés en cartes, saisie comptable complète au desktop.

## Contrôles de recette

1. Écrire en période close : refus, contrepassation proposée en période ouverte.
2. Second paiement de la même période de paie : bloqué par référence.
3. Arrêté avec déséquilibre : refus avec l’écart par journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- FIN-00 · Tableau financier

---

# Annexe — Écrans financiers et points de vue R12

<!--ID:FIN-ANNEXE-->
<!--NAV:Pages finance-->

| Code | Écran | Point de vue Finance |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page FIN-00 ; synthèse financière |
| BP-SCH-013 | Catalogue des services et articles | Articles tarifables des grilles FIN-01 |
| BP-SCH-020 | Tarifs et frais scolaires | Page FIN-01 |
| BP-SCH-021 | Factures scolaires | Page FIN-02 |
| BP-SCH-022 | Paiements et encaissements | Page FIN-03 |
| BP-SCH-023 | Caisses | Page FIN-05 |
| BP-SCH-024 | Dépenses | Page FIN-05 |
| BP-SCH-025 | Budgets | Page FIN-05 |
| BP-SCH-026 | Comptabilité générale | Page FIN-06 |
| BP-SCH-045 | Paie du personnel | Page FIN-06 ; jointure RH/finance, habilitation distincte |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles (R09 à R11 pour le pilotage et la structure, R13 et suivants pour leurs domaines).


---

# R13 — Administrateur scolaire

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


---

# R14 — Secrétaire

# Secrétaire

R14 · secretary · Espace établissement · Version 3 pour examen

Le secrétaire accueille, instruit les dossiers administratifs et fait circuler : candidatures reçues et pièces vérifiées, réinscriptions préparées, attestations générées et signées selon la règle, rendez-vous, courriers et messages, tâches suivies jusqu’à réception. Il transmet les décisions aux décideurs désignés ; il ne décide ni une admission, ni une note, ni une dépense.

## Identité du rôle

| Élément | Définition pour R14 |
|---|---|
| Numéro et identifiant | R14 · `secretary` |
| Espace | Établissement (`/school/admissions`) |
| Objectif principal | Des dossiers complets et traçables, des correspondances archivées, des rendez-vous tenus — sans aucune décision métier substituée |
| Supérieur éventuel | Directeur (R10) ; coordination avec admissions (R15) et communication (R17) |
| Collaborateurs | Familles à l’accueil, R15, R17, enseignants pour les rendez-vous |
| Relations externes | Familles et visiteurs pour l’accueil et les documents courants |

## Responsabilités

- **Principales** : traiter les dossiers d’admission et de réinscription (réception, contrôle des pièces, compléments demandés aux familles) ; générer les attestations depuis la fiche élève et faire signer selon la règle ; tenir rendez-vous, courriers et messagerie courante ; créer et suivre les tâches administratives ; transmettre les dossiers complets au décideur désigné (admissions/direction) avec leur référence.
- **Secondaires** : annonces courantes après vérification des destinataires, archives de correspondance.
- **Cumulable** avec admissions (R15) : la préparation secrétariat et la décision admissions restent deux étapes tracées.
- **Interdits** : décider une admission, accéder aux finances complètes, gérer notes et évaluations, gérer le personnel RH, délivrer un document sans vérification du demandeur et de son lien.

## Cycle de vie du rôle

Nomination par le directeur ou l’Owner ; activation du contexte ; suspension/révocation par l’autorité de nomination avec réaffectation des dossiers en cours (références conservées) ; champs obligatoires (pièces manquantes nommées, destinataires vérifiés) exigés à chaque transmission.

## Première connexion

Arrivée sur les admissions : dossiers en attente de pièces, messages non lus, tâches en retard, annonces récentes. Un dossier sans pièce obligatoire est nommé avec le complément exact à demander.

## Navigation complète

Tableau de bord, Admissions, Réinscriptions, Messagerie interne, Centre de notifications, Tâches de communication, Documents et attestations, Élèves (registre de suivi).

## Organisation selon la taille de l’école

- **Petite école** : le secrétaire est souvent l’Owner ou le directeur ; mêmes contrôles de pièces et de destinataires.
- **École moyenne** : secrétariat dédié, admissions décidées par R15/R10.
- **Grande école** : accueil par site, files de dossiers par campagne.

## Le cas filé DEMO1

Une famille demande une attestation de scolarité pour son enfant et dépose un dossier de réinscription incomplet (justificatif de domicile absent). Nadia vérifie le lien de la demandeuse avec l’élève et l’année concernée, génère l’attestation depuis la fiche, la fait signer selon la règle, la remet avec sa référence ; pour la réinscription, elle demande le complément nommé au lieu de transmettre un dossier incomplet.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Admissions et réinscriptions | AUTORISÉ | Dossiers préparés : AUTORISÉ | CONDITIONNEL (pièces et suivi) | Décider : INTERDIT | INTERDIT | CONDITIONNEL (états de dossiers, sans pièces) |
| Élèves (suivi administratif) | AUTORISÉ | INTERDIT | CONDITIONNEL (coordonnées déclarées) | INTERDIT | INTERDIT | CONDITIONNEL |
| Messagerie et communications | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Envoyer les autorisées : AUTORISÉ après destinataires vérifiés | Archiver : AUTORISÉ | CONDITIONNEL (filtres) |
| Documents et attestations | AUTORISÉ | Générer : AUTORISÉ | CONDITIONNEL (nouvelle version) | Faire signer selon la règle : préparer | Archiver : CONDITIONNEL | AUTORISÉ (documents transmis) |
| Tâches administratives | AUTORISÉ | AUTORISÉ | AUTORISÉ | Réceptionner celles qu’il a créées : AUTORISÉ | Clore selon la règle : CONDITIONNEL | CONDITIONNEL |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Aucun visa propre au secrétariat : les dossiers complets sont transmis aux décideurs qui appliquent leurs canaux. L’envoi courant est direct après vérification des destinataires.

## Décision, exécution et notification

Chaque dossier garde sa référence du dépôt à la décision ; un complément demandé suspend le transfert sans effacer l’historique. Les attestations portent leur référence et leur version signée.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R14

Aucun arbitrage nouveau ; la frontière préparation/décision est la règle cardinale du rôle.

## Origine et suivi

Blueprint §05-R14, §09 ; V2 fiche « Secrétaire » et parcours « Délivrer une attestation ». Suivi V3 : R14 produit pour examen après R13.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé attestation |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe hors transmissions R08 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SEC ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil administratif |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’envoi et de remise |
| 19 Calculs | Complétude des dossiers |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Références de dossiers et documents |
| 28 Exports | États de dossiers filtrés |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil administratif

<!--ID:SEC-01-->
<!--NAV:Pages secrétariat-->

`/school/admissions`

Quels dossiers attendent des pièces, quels messages et quelles tâches demandent une action aujourd’hui ?

## Définition et objectif

File d’accueil du secrétaire : dossiers d’admission et de réinscription en attente de pièces ou de transmission, messages non lus, tâches échues, annonces récentes à relayer.

## Parcours et présentation

Files par état (à compléter, à transmettre, en attente de décision, à archiver), compteurs datés.

Recherche et ordre • Échéance croissante, référence.

Informations à afficher • Dossiers, compléments attendus, messages, tâches, annonces.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Référence de dossier | Lecture | Référence unique du dépôt | Doublon rapproché, jamais second dossier |
| Pièce manquante | Nommée si incomplet | Liste du dossier | Transmission impossible tant qu’elle manque |
| Échéance de suivi | Oui | Date future | Passée refusée hors rattrapage motivé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le dossier | Détail et pièces | Selon habilitation |
| Demander un complément | Message nommé à la famille | Pièces listées exactement |
| Transmettre | Au décideur désigné | Dossier complet seulement |
| Créer une tâche | Attribution datée | Responsable identifié |

## Règle de décision

Une pièce manquante renvoie le dossier à compléter ; il n’est jamais transmis « pour avis » comme complet.

Habilitation • Traiter et transmettre dans son périmètre administratif.

Destinataires • Familles pour les compléments ; décideurs pour les dossiers complets.

## Permissions, cumul et délégations

Préparation seule ; la décision reste au désigné (R15/R10).

## Validation directe et par email

NON APPLICABLE — préparation et transmission tracées.

## Variantes selon la taille

Petite école : file courte de l’Owner-secrétaire. Grande école : files par campagne et site.

## Exemple de travail

File du 12/01/2027 : 6 dossiers à compléter (pièces nommées), 3 complets transmis, 2 messages urgents, 1 tâche échue réaffectée au demandeur.

## Erreurs, notifications, historique et mobile

Dossiers sans référence unique refusés à l’enregistrement. Notifications aux familles et décideurs. Historique complet. Mobile : cartes.

## Contrôles de recette

1. Transmettre un dossier incomplet : refus avec les pièces nommées.
2. Doublon de dépôt : rapprochement proposé.
3. Tâche échue visible en tête jusqu’à réception.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-02 · Admissions et réinscriptions
- SEC-03 · Correspondance et attestations

---

# Admissions et réinscriptions

<!--ID:SEC-02-->
<!--NAV:Pages secrétariat-->

`/school/admissions`

Chaque pièce est-elle présente, le dossier peut-il partir au décideur, et que manque-t-il exactement à la famille ?

## Définition et objectif

Instruction administrative des candidatures et des réinscriptions : réception, contrôle exhaustif des pièces selon la campagne, demandes de complément datées, transmission du dossier complet au responsable admissions ou au directeur selon la règle de l’école.

## Parcours et présentation

Liste des dossiers par campagne et état, fiche dossier avec checklist de pièces, historique des compléments et transmissions.

Recherche et ordre • Date de dépôt croissante, équité de traitement tracée.

Informations à afficher • Dossier, candidat (habilité), pièces présentes/manquantes, compléments, transmissions.

Téléphone • Cartes dossier avec checklist réduite.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui | Campagne ouverte de l’école | Campagne close : dépôt refusé avec la règle |
| Pièces | Par campagne | Présente, manquante, illisible nommée | Illisible = manquante motivée |
| Complément demandé | Si incomplet | Pièces nommées et échéance | Demande vague refusée en conception |
| Transmission | Si complet | Décideur désigné de la règle | Décideur injoignable : attente tracée nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer le dépôt | Référence unique et accusé à la famille | Doublon familial rapproché |
| Marquer une pièce | Présente/manquante/illisible datés | Aucune pièce inventée |
| Demander un complément | Message à la famille avec échéance | Le dossier reste en préparation |
| Transmettre | Envoie le dossier complet au décideur | Incomplet : refus |
| Suivre la décision | Lit la décision rendue par référence | Aucune décision modifiée ici |

## Règle de décision

Le secrétaire contrôle et transmet ; il ne décide jamais. La décision finale d’admission revient au valideur désigné (R15/R10 selon la règle), sur la version complète transmise.

Habilitation • Instruire et transmettre ; traiter les réinscriptions préparées.

Destinataires • Famille pour accusés et compléments ; décideur pour les dossiers complets ; finance après décision et inscription via les circuits.

## Permissions, cumul et délégations

En cumul avec R15, préparation et décision restent deux étapes tracées distinctement.

## Validation directe et par email

Transmission directe tracée ; la décision suit le canal configuré de l’école.

## Variantes selon la taille

Petite école : le secrétaire prépare, l’Owner/directeur décide. Grande école : campagnes par niveau, files par service.

## Exemple de travail

Dossier n° 2027-0142 : justificatif de domicile manquant demandé le 12/01 avec échéance au 19/01 ; pièce reçue le 17/01, dossier transmis complet le 18/01 avec sa référence inchangée.

## Erreurs, notifications, historique et mobile

Pièce illisible traitée comme manquante motivée. Notifications à la famille à chaque étape. Historique complet du dossier. Mobile : checklist en cartes.

## Contrôles de recette

1. Transmettre avec une pièce manquante : refus nommé.
2. Complément demandé deux fois : même référence, historique enchaîné.
3. Décision lue par référence sans modification possible.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-01 · Accueil administratif
- SEC-03 · Correspondance et attestations

---

# Correspondance et attestations

<!--ID:SEC-03-->
<!--NAV:Pages secrétariat-->

`/school/communication` · Documents et attestations

Le demandeur est-il la bonne personne, le document est-il le bon, et la signature prévue est-elle apposée ?

## Définition et objectif

Courriers, messages et attestations du secrétariat : vérification du demandeur et de son lien avec l’élève, génération depuis la fiche, signature selon la règle, remise au destinataire nommé avec référence conservée.

## Parcours et présentation

Messagerie interne et externe autorisée, registre des attestations générées/signées/remises, rendez-vous liés.

Recherche et ordre • Date décroissante, état de signature.

Informations à afficher • Document, demandeur vérifié, élève, année, version, signataire, remise.

Téléphone • Cartes par correspondance.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Demandeur et lien | Oui | Lien familial ou qualité vérifiée | Lien non vérifié : génération refusée |
| Année concernée | Oui | Année de l’attestation | Année incohérente signalée |
| Modèle | Oui | Modèles actifs de l’école | Modèle indisponible refusé |
| Signature | Selon le type | Personne désignée par la règle | Signature par un tiers non habilité refusée |
| Destinataire de remise | Oui | Personne nommée | Remise à un tiers non prévu refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Générer l’attestation | Document depuis la fiche élève | Aucune donnée libre inventée |
| Demander la signature | Transmet au signataire désigné | Version figée pour signature |
| Remettre | Enregistre la remise au nommé avec référence | Accusé conservé |
| Envoyer un message | Aux destinataires vérifiés comptés | Aucune donnée individuelle en liste collective |

## Règle de décision

Une pièce manquante au dossier de l’élève renvoie la demande à compléter avant génération. La version signée est la seule remise ; toute correction donne une nouvelle version référencée.

Habilitation • Générer et préparer ; signer selon la désignation du type de document.

Destinataires • Demandeur vérifié ; signataire désigné.

## Permissions, cumul et délégations

Le secrétaire prépare ; la signature déléguée est bornée par type de document.

## Validation directe et par email

Signature selon la configuration du type de document ; remise directe tracée.

## Variantes selon la taille

Petite école : attestations signées par l’Owner/directeur. Grande école : modèles par type, signataires par fonction.

## Exemple de travail

Attestation de scolarité 2026-2027 d’un élève de 6e : demandeuse vérifiée (responsable légal), document généré, signé par la direction le 13/01/2027, remis le jour même avec référence ATT-2027-0091.

## Erreurs, notifications, historique et mobile

Lien non vérifié : génération impossible avec le motif exact. Historique des versions et remises. Mobile : cartes, aperçu en plein écran.

## Contrôles de recette

1. Demander une attestation sans lien vérifié : refus.
2. Signer une version modifiée après génération : nouvelle version exigée.
3. Remise à un tiers non prévu : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-04 · Tâches et rendez-vous

---

# Tâches et rendez-vous

<!--ID:SEC-04-->
<!--NAV:Pages secrétariat-->

`/school/tasks` · Tâches de communication

Quelles tâches administratives sont dues, quels rendez-vous organiser, et qui a réceptionné ?

## Définition et objectif

Tâches du secrétariat et rendez-vous avec familles, enseignants et services : attribution datée, pièces jointes autorisées, comptes rendus transmis au demandeur et réception.

## Parcours et présentation

Listes par état et échéance, agenda des rendez-vous de coordination, messages liés.

Recherche et ordre • Échéance croissante.

Informations à afficher • Tâche ou rendez-vous, responsable, échéance, pièces, état, compte rendu.

Téléphone • Cartes par tâche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / objet | Oui | Court et explicite | Vide refusé |
| Responsable | Oui | Personne identifiée ou soi-même | Texte libre refusé |
| Échéance / horaires | Oui | Futurs pour une création | Passés refusés hors rattrapage |
| Participant de rendez-vous | Oui si rendez-vous | Personnes nommées | Participant introuvable refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une tâche | Attribue sans droit nouveau | Responsable identifié exigé |
| Planifier un rendez-vous | Invite les nommés avec l’objet | Conflit d’horaire du responsable signalé |
| Signaler / transmettre | Fait passer le compte rendu au demandeur | Réception par le demandeur |
| Archiver | Classe tâche et correspondance | Historique conservé |

## Règle de décision

Une tâche ne modifie aucun droit ; si le responsable ne peut pas l’exécuter, il signale le blocage au demandeur qui réaffecte.

Habilitation • Créer et suivre dans son périmètre administratif.

Destinataires • Responsables et participants nommés ; demandeur à la réception.

## Permissions, cumul et délégations

Le secrétariat coordonne ; les décisions restent aux rôles compétents.

## Validation directe et par email

NON APPLICABLE — coordination tracée, pas de visa.

## Variantes selon la taille

Petite école : tâches de l’Owner-secrétaire. Grande école : files par service et agendas partagés.

## Exemple de travail

Rendez-vous famille-direction le 22/01/2027 à 10 h organisé, convocation envoyée aux nommés, compte rendu transmis à la direction et archivé.

## Erreurs, notifications, historique et mobile

Conflit d’horaire nommé avant invitation. Notifications aux participants. Historique complet. Mobile : cartes par tâche.

## Contrôles de recette

1. Tâche sans responsable : création refusée.
2. Rendez-vous en conflit pour le responsable : alerte avant envoi.
3. Compte rendu non réceptionné : tâche ouverte visible en tête.
4. Rejouer les cinq essais communs.

## Continuer vers

- SEC-01 · Accueil administratif

---

# Annexe — Écrans du secrétariat et points de vue R14

<!--ID:SEC-ANNEXE-->
<!--NAV:Pages secrétariat-->

| Code | Écran | Point de vue Secrétaire |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SEC-01 ; files administratives |
| BP-SCH-010 | Admissions | Page SEC-02 ; instruction et transmission |
| BP-SCH-011 | Réinscriptions | Préparation des dossiers de réinscription |
| BP-SCH-015 | Messagerie interne | Correspondances courantes autorisées |
| BP-SCH-017 | Tâches de communication | Page SEC-04 |
| BP-SCH-019 | Documents et attestations | Page SEC-03 |
| BP-SCH-057 | Élèves | Registre de suivi administratif seulement |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R15 — Responsable admissions

# Responsable admissions

R15 · admissions · Espace établissement · Version 3 pour examen

Le responsable admissions fait entrer les élèves dans l’école sans jamais décider seul : campagnes et formulaires, contrôle des pièces et recherche de doublons, rendez-vous et tests éventuels configurés, transmission des dossiers complets à la décision du directeur, listes d’attente ordonnées, inscription confirmée, affectation en classe, responsables légaux et fratries reconnus, création des accès famille vérifiés, et relais vers la finance pour les frais déclenchés par la décision.

## Identité du rôle

| Élément | Définition pour R15 |
|---|---|
| Numéro et identifiant | R15 · `admissions` |
| Espace | Établissement (`/school/admissions`) |
| Objectif principal | Des dossiers complets, des décisions traçables et des entrées en classe sans doublon ni accès familial prématuré |
| Supérieur éventuel | Directeur (R10) pour les décisions ; Owner pour les règles de campagne structurantes |
| Collaborateurs | Secrétaire (R14), direction pédagogique (R11), finance (R12), familles candidates |
| Relations externes | Familles candidates et responsables légaux déclarés |

## Responsabilités

- **Principales** : ouvrir et paramétrer les campagnes (formulaires, pièces exigées, dates) ; recevoir et instruire les candidatures (doublons recherchés, pièces contrôlées, rendez-vous et tests si configurés) ; transmettre les dossiers complets à la décision ; gérer les listes d’attente dans l’ordre daté ; après accord, enregistrer classe et responsables légaux, déclencher les frais prévus vers la finance et préparer les accès Parent et Élève personnels vérifiés ; traiter les réinscriptions annuelles.
- **Secondaires** : statistiques de campagne pour la direction.
- **Cumulable** avec le secrétariat (R14) : instruction et décision restent deux étapes.
- **Interdits** : valider seul une admission contre la règle de l’école, créer une facture définitive (la finance émet), ouvrir un accès famille avant la vérification du lien, accéder aux finances complètes, gérer notes et évaluations.

## Cycle de vie du rôle

Nomination par le directeur/Owner avec campagnes couvertes ; activation ; suspension/révocation avec transmission des dossiers en cours (références conservées) ; champs obligatoires (pièces nommées, motifs) exigés à chaque étape.

## Première connexion

Arrivée sur les admissions : candidatures en cours par complétude, dossiers en attente de décision, listes d’attente, réinscriptions à traiter, places limitées par niveau en alerte.

## Navigation complète

Tableau de bord, Admissions (campagnes, candidatures, décisions transmises, listes d’attente), Réinscriptions, Élèves (nouveaux inscrits).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le secrétaire exerce les admissions ; la décision reste tracée séparément.
- **École moyenne** : R15 dédié, décision du directeur.
- **Grande école** : campagnes par cycle, tests configurés, listes d’attente par niveau.

## Le cas filé DEMO1

Campagne 2027-2028 : 141 candidatures en 6e pour 96 places. R15 détecte 2 doublons (même enfant déposé deux fois) rapprochés sur la référence initiale, transmet 88 dossiers complets acceptés par la directrice, 12 en liste d’attente numérotée, 11 refusés pour pièces manquantes restées sans réponse. Pour chaque admis : classe affectée, responsables légaux reconnus, frais transmis à la finance, accès Parent et Élève créés seulement après vérification des liens.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Campagnes et formulaires | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant ouverture) | Publier une campagne : SUR VALIDATION selon la règle | Clore : CONDITIONNEL (date) | AUTORISÉ |
| Candidatures et pièces | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (instruction) | Transmettre complet : AUTORISÉ | INTERDIT | CONDITIONNEL |
| Décisions d’admission | AUTORISÉ (transmises) | Préparer : AUTORISÉ | INTERDIT (décision au directeur) | Recevoir | INTERDIT | CONDITIONNEL |
| Listes d’attente | AUTORISÉ | Gérer : AUTORISÉ (ordre daté) | CONDITIONNEL (règles de rang) | Proposer l’admission depuis la liste : au décideur | INTERDIT | CONDITIONNEL |
| Inscription et affectation | AUTORISÉ | Après décision : AUTORISÉ | CONDITIONNEL (corrections tracées) | Confirmer : CONDITIONNEL (décision exigée) | INTERDIT | AUTORISÉ |
| Responsables légaux et fratries | AUTORISÉ | Reconnaître : AUTORISÉ (vérifié) | CONDITIONNEL | Valider les liens : selon la règle | INTERDIT un lien vérifié sans procédure | CONDITIONNEL |
| Accès famille | AUTORISÉ (états) | Préparer : AUTORISÉ | CONDITIONNEL | Activer : CONDITIONNEL (lien vérifié) | Suspendre un accès : CONDITIONNEL | NON APPLICABLE |
| Réinscriptions | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Transmettre : AUTORISÉ | INTERDIT | AUTORISÉ |
| Finances et notes | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

La décision d’admission suit le canal configuré par l’école (directe ou email du directeur) ; R15 ne choisit jamais le canal de sa propre transmission. L’activation des accès famille suit la vérification des liens, pas un visa de complaisance.

## Décision, exécution et notification

Référence unique par candidature du dépôt à l’inscription ; un refus conserve son motif sans ouvrir de scolarité ni créer de facture définitive ; l’acceptation déclenche dans l’ordre : inscription, frais transmis, accès préparés, notification famille.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R15

- Tests d’admission « si configurés » : le produit prévoit le rendez-vous et la consignation du résultat configuré par l’école ; aucun contenu d’épreuve n’est figé par le produit.
- Décision : la source impose la validation du directeur pour les admissions structurantes ; toute délégation de décision à R15 doit être une délégation bornée de l’Owner/directeur, tracée comme telle.

## Origine et suivi

Blueprint §05-R15, §09 ; V2 fiche « Responsable admissions » et parcours « Inscrire un nouvel élève ». Suivi V3 : R15 produit pour examen après R14.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé campagne |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucune décision groupe ; transmissions R08 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ADM-AD ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Campagnes (volumes, places) |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Complétude et rangs de liste |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Références de candidatures |
| 28 Exports | Exports de campagne bornés |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Campagnes et candidatures

<!--ID:ADM-AD-01-->
<!--NAV:Pages admissions-->

`/school/admissions`

Quelles campagnes sont ouvertes, quels dossiers sont complets, et quels doublons rapprocher avant décision ?

## Définition et objectif

Ouverture des campagnes (formulaire, pièces exigées, dates, capacités par niveau), réception des candidatures, recherche de doublons et contrôle des pièces avec compléments datés.

## Parcours et présentation

Campagnes par niveau avec capacités, file des candidatures par complétude, fiche dossier avec checklist.

Recherche et ordre • Complétude, date de dépôt.

Informations à afficher • Campagne, niveau, capacité, candidatures, pièces présentes/manquantes, doublons.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne | Oui | Ouverte avec dates et capacités | Close : dépôt refusé |
| Candidat | Oui | Identité déclarée par la famille | Doublon probable proposé en rapprochement |
| Pièces | Par campagne | Présente, manquante, illisible nommée | Illisible = manquante motivée |
| Rendez-vous / test | Si configuré | Date et résultat consigné | Sans configuration : champ absent, jamais inventé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer une candidature | Référence unique et accusé | Doublon rapproché avant création |
| Marquer les pièces | Checklist datée | Aucune pièce supposée |
| Demander un complément | Message nommé avec échéance | Dossier hors file de décision |
| Transmettre complet | Au décideur désigné | Incomplet : refus |

## Règle de décision

Un doublon (même enfant, même campagne) est rapproché sur la référence initiale ; la seconde déposition devient un complément du même dossier, jamais une seconde candidature en compétition pour une place.

Habilitation • Instruire et transmettre ; décider : le directeur.

Destinataires • Famille pour accusés et compléments ; décideur pour les complets.

## Permissions, cumul et délégations

Instruction seule ; la décision suit la page suivante.

## Validation directe et par email

Transmission directe tracée ; les compléments partent par les canaux configurés de l’école.

## Variantes selon la taille

Petite école : une campagne, instruction de l’Owner-secrétaire. Grande école : campagnes par cycle, tests configurés.

## Exemple de travail

141 candidatures en 6e : 2 doublons rapprochés (même référence), 18 dossiers incomplets avec compléments nommés, 123 complets transmis.

## Erreurs, notifications, historique et mobile

Pièce illisible nommée. Notifications à la famille à chaque étape. Historique complet. Mobile : checklist en cartes.

## Contrôles de recette

1. Redeposer le même enfant : même référence rendue, aucun second dossier.
2. Transmettre incomplet : refus avec les pièces nommées.
3. Campagne close : dépôt refusé.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-02 · Décisions, listes d’attente et inscription

---

# Décisions, listes d’attente et inscription

<!--ID:ADM-AD-02-->
<!--NAV:Pages admissions-->

`/school/admissions` (décisions transmises)

Quelle décision le directeur a-t-il rendue, qui entre en liste d’attente, et comment l’inscription déclenche-t-elle frais et accès ?

## Définition et objectif

Suivi des décisions rendues par le directeur sur les dossiers complets, gestion des listes d’attente ordonnées, et exécution post-décision : inscription en classe, responsables légaux reconnus, fratries, transmission des frais à la finance, préparation des accès Parent et Élève vérifiés.

## Parcours et présentation

File des décisions par dossier avec motifs, listes d’attente par niveau avec rangs datés, exécution en checklist par admis.

Recherche et ordre • Rang de liste, date de complétude.

Informations à afficher • Décision et motif, rang, classe, responsables légaux, fratrie, frais transmis, états d’accès.

Téléphone • Cartes par candidat avec décision en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Décision reçue | Lecture | Acceptée, refusée, attente (directeur) | Sans décision : inscription impossible |
| Classe d’affectation | Oui si accepté | Classe avec capacité | Pleine : attente ou classe proposée selon la règle |
| Responsables légaux | Oui pour les accès | Liens vérifiés nommément | Lien non vérifié : accès non activé, motif affiché |
| Fratrie | Si applicable | Élèves déjà inscrits de la famille | Rapprochement proposé, jamais automatique sur homonymie |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer l’inscription | Crée l’élève en classe après accord | Décision exigée ; refus = aucune scolarité |
| Transmettre les frais | Envoie les montants dus à la finance | Aucune facture créée ici |
| Préparer les accès famille | Comptes Parent et Élève personnels | Activation seulement après liens vérifiés |
| Faire entrer la liste d’attente | Propose le prochain rang au décideur | Jamais d’admission automatique |
| Notifier la famille | Décision et suite par les canaux de l’école | Motif joint pour refus et attente |

## Règle de décision

Un refus conserve son motif sans ouvrir de scolarité ni créer de facture définitive. La liste d’attente conserve l’ordre de complétude daté ; une place libérée propose le premier rang au décideur, qui statue à nouveau. Les accès Parent/Élève ne naissent qu’après vérification des liens personnels.

Habilitation • Exécuter après décision ; décider : le directeur (ou délégué borné tracé).

Destinataires • Famille à chaque décision ; finance sur les frais ; classe d’accueil sur l’inscription.

## Permissions, cumul et délégations

R15 n’admet, ne refuse et ne classe jamais seul au-delà de la transmission ; toute délégation de décision est bornée et datée.

## Validation directe et par email

La décision du directeur suit son canal configuré ; l’exécution R15 est directe et tracée après accord.

## Variantes selon la taille

Petite école : l’Owner/directeur décide, R15 exécute. Grande école : décisions par cycle, listes par niveau.

## Exemple de travail

88 dossiers acceptés inscrits avec classes, responsables légaux vérifiés et frais transmis ; 12 en attente numérotée ; pour chaque admis, accès Parent (compte du responsable) et Élève créés après vérification, jamais avant.

## Erreurs, notifications, historique et mobile

Classe pleine à l’exécution : retour au décideur avec la proposition, inscription non forcée. Lien familial non vérifié : accès en attente nommé. Historique complet. Mobile : cartes décision/exécution.

## Contrôles de recette

1. Tenter d’inscrire un refusé : refus, aucune scolarité ni facture.
2. Liste d’attente : le rang 1 est proposé au décideur, jamais admis automatiquement.
3. Accès famille avant vérification du lien : impossible.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-03 · Réinscriptions

---

# Réinscriptions

<!--ID:ADM-AD-03-->
<!--NAV:Pages admissions-->

`/school/admissions/enrollments`

Quels élèves se réinscrivent, quels dossiers sont complets, et quelles exceptions transmettre ?

## Définition et objectif

Campagne annuelle de réinscription : listes préparées depuis les effectifs, pièces et accords familiaux contrôlés, exceptions (départs, redoublements orientés, changements) transmises aux décideurs, frais annuels transmis à la finance après confirmation.

## Parcours et présentation

Volumes par classe (attendus, complets, en attente, exceptions), checklist par dossier, transmissions groupées relues.

Recherche et ordre • Classe, complétude.

Informations à afficher • Élève, classe actuelle, dossier, pièces, exception éventuelle, transmission.

Téléphone • Cartes par classe et dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Campagne de réinscription | Oui | Dates de l’école | Close : préparation seulement |
| Accord familial | Oui | Réponse datée du responsable | Sans accord : dossier en attente nommé |
| Exception | Si applicable | Départ, redoublement, orientation | Exception sans motif refusée |
| Pièces | Par campagne | Checklist datée | Manquante nommée avant transmission |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer la campagne | Listes depuis les effectifs | Aucune réinscription automatique |
| Instruire un dossier | Pièces et accord datés | Incomplet exclu des transmissions |
| Transmettre les exceptions | Au décideur concerné | Motifs joints |
| Confirmer les réinscriptions | Après accord, frais transmis | Classe de l’année suivante vérifiée |

## Règle de décision

Une réinscription n’est effective qu’après accord familial, dossier complet et confirmation selon la règle ; le défaut de réponse à l’échéance est une exception transmise, jamais une radiation silencieuse.

Habilitation • Préparer et transmettre ; confirmer après accord.

Destinataires • Familles, R11 pour les passages, finance pour les frais confirmés.

## Permissions, cumul et délégations

Même frontière préparation/décision qu’aux candidatures.

## Validation directe et par email

Confirmation directe après accord ; exceptions au décideur selon son canal.

## Variantes selon la taille

Petite école : campagne courte de l’Owner. Grande école : campagnes par cycle avec échéances échelonnées.

## Exemple de travail

412 élèves attendus : 398 dossiers complets confirmés, 9 en attente d’accord, 5 exceptions (départs déclarés) transmises ; frais des confirmés transmis à la finance en un bordereau daté.

## Erreurs, notifications, historique et mobile

Sans réponse à l’échéance : exception nommée. Notifications aux familles. Historique par élève. Mobile : cartes par classe.

## Contrôles de recette

1. Confirmer sans accord familial : refus.
2. Radiation silencieuse à l’échéance : impossible, exception créée.
3. Transmission groupée : récapitulatif relu avant envoi.
4. Rejouer les cinq essais communs.

## Continuer vers

- ADM-AD-01 · Campagnes et candidatures

---

# Annexe — Écrans admissions et points de vue R15

<!--ID:ADM-AD-ANNEXE-->
<!--NAV:Pages admissions-->

| Code | Écran | Point de vue Admissions |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Vues campagnes : volumes, places, attentes |
| BP-SCH-010 | Admissions | Pages ADM-AD-01/02 |
| BP-SCH-011 | Réinscriptions | Page ADM-AD-03 |
| BP-SCH-057 | Élèves | Nouveaux inscrits et affectations post-décision |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R16 — Responsable RH

# Responsable RH

R16 · hr · Espace établissement · Version 3 pour examen

Le responsable RH fait entrer et sortir les collaborateurs dans les règles : recrutement et entretiens, dossiers salariés et contrats avec avenants, qualifications et habilitations suivies, présences et congés instruits, remplacements préparés, variables de paie transmises à la jointure finance, évaluations et formation consignées, départs conduits jusqu’à la fermeture des accès de l’école. Un contrat saisi seul ne donne jamais accès aux classes.

## Identité du rôle

| Élément | Définition pour R16 |
|---|---|
| Numéro et identifiant | R16 · `hr` |
| Espace | Établissement (`/school/hr`) |
| Objectif principal | Des dossiers exacts, des contrats à jour, des absences décidées dans les règles et des départs sans accès orphelin |
| Supérieur éventuel | Directeur (R10) ; nomination par l’Owner |
| Collaborateurs | Directeur pédagogique (disponibilités), finance pour la paie (R12), administrateur scolaire (comptes), personnes concernées |
| Relations externes | Candidats en recrutement ; aucun accès aux notes d’élèves |

## Responsabilités

- **Principales** : conduire le recrutement (besoins, candidatures, entretiens, offres préparées) ; créer et tenir les dossiers salariés, contrats et avenants versionnés, pièces RH et qualifications avec échéances ; instruire congés et absences (soldes vérifiés, recevabilité) et transmettre au décideur désigné ; préparer les remplacements ; transmettre les variables de paie à la jointure finance ; suivre évaluations et formations ; conduire les départs jusqu’à la fermeture des accès école.
- **Secondaires** : suivi des habilitations arrivant à échéance, statistiques d’effectifs pour la direction et le groupe (agrégats).
- **Cumulable** avec un rôle de service : les dossiers des personnes qu’il supervise directement restent soumis aux visas prévus.
- **Interdits** : donner accès aux classes par le seul contrat, payer seul une paie sensible hors jointure, accéder aux finances complètes hors paie, gérer les notes des élèves, clore un départ sans réaffecter les responsabilités.

## Cycle de vie du rôle

Nomination par l’Owner/directeur ; activation ; suspension/révocation avec transmission des dossiers ouverts ; champs obligatoires (dates de contrat, motifs, pièces) exigés à chaque acte.

## Première connexion

Arrivée sur `/school/hr` : effectif, congés en cours, recrutements ouverts, contrats et habilitations arrivant à échéance, absences prolongées.

## Navigation complète

Tableau de bord RH, Dossiers du personnel, Contrats (dans les dossiers), Carrière et évolutions, Congés et absences RH, Paie du personnel (variables et jointure), Qualifications et diplômes, Recrutement.

## Organisation selon la taille de l’école

- **Petite école** : l’Owner ou le secrétaire tient la RH courante ; mêmes contrôles de contrat et de départ.
- **École moyenne** : RH dédiée, paie en jointure avec R12.
- **Grande école** : RH par site, recrutements par service, habilitations suivies centralement.

## Le cas filé DEMO1

Intégration d’une enseignante de mathématiques recrutée pour le 01/09/2027 : R16 vérifie la candidature retenue, le poste et les dates, crée le dossier salarié et le contrat, transmet la demande de compte et d’affectation à l’administrateur scolaire ; la direction pédagogique reçoit sa disponibilité seulement après l’affectation aux classes, jamais par le seul contrat. En juin 2028, son congé annuel est instruit avec solde vérifié et transmis au décideur ; un remplacement est préparé avec expertise de la matière.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Recrutement et candidatures | AUTORISÉ | AUTORISÉ | AUTORISÉ | Offre : SUR VALIDATION | INTERDIT | CONDITIONNEL |
| Dossiers salariés et contrats | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avenants versionnés) | Embauche : SUR VALIDATION | INTERDIT (archivage au départ) | CONDITIONNEL (registres habilités) |
| Qualifications et habilitations | AUTORISÉ | AUTORISÉ | CONDITIONNEL (échéances) | INTERDIT | INTERDIT | CONDITIONNEL |
| Congés et absences RH | AUTORISÉ | Demandes instruites : préparer | CONDITIONNEL | Décider : CONDITIONNEL (décideur désigné) | INTERDIT | CONDITIONNEL |
| Remplacements | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Activer : SUR VALIDATION | INTERDIT | NON APPLICABLE |
| Variables de paie | AUTORISÉ | Saisir/transmettre : AUTORISÉ | CONDITIONNEL (avant cutoff) | Payer : jointure finance (R12) | INTERDIT après cutoff | CONDITIONNEL (habilitation paie) |
| Évaluations et formation | AUTORISÉ | Consigner : AUTORISÉ | CONDITIONNEL | INTERDIT (appréciations des managers) | INTERDIT | CONDITIONNEL |
| Départs et fermeture d’accès | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Valider la chaîne : SUR VALIDATION | Fermer les accès école : après validation | NON APPLICABLE |
| Finances complètes et notes élèves | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Embauche, congé long, activation d’un remplacement structurant, clôture de départ : canaux configurés par l’école (directe ou email), une seule décision par version. La jointure paie suit la validation conjointe décrite en page Paie.

## Décision, exécution et notification

Contrat signé ≠ accès aux classes : compte, affectation et nomination sont des étapes distinctes exécutées par leurs rôles. Chaque acte RH laisse une référence datée au dossier.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R16

- Paie : variables saisies par R16, contrôlées et payées par R12 (jointure du dossier R12) ; la validation conjointe est requise au-delà des seuils configurés par l’école.
- Aucune règle de droit du travail n’est figée dans le produit : types de congés, durées et seuils sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R16, §09 ; V2 fiche « Responsable RH » et parcours « Intégrer une enseignante ». Suivi V3 : R16 produit pour examen après R15.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé intégration |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Agrégats RH vers R06 seulement |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages RH ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau RH |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’embauche et de départ |
| 19 Calculs | Soldes de congés et échéances |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Dossiers et avenants versionnés |
| 28 Exports | Registres habilités seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau RH

<!--ID:RH-00-->
<!--NAV:Pages RH-->

`/school/hr`

Quels contrats arrivent à échéance, quels congés sont en cours et quels recrutements ouverts suivre ?

## Définition et objectif

Synthèse RH : effectif actif, congés en cours, recrutements ouverts, échéances de contrats et d’habilitations, absences prolongées.

## Parcours et présentation

Cartes datées par échéance, files congés/recrutements/départs préparés.

Recherche et ordre • Échéance croissante.

Informations à afficher • Effectif, congés, recrutements, échéances, alertes.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Période de référence | Oui | Date du jour par défaut | Future refusée hors préparation |
| Service | Non | Services de l’école | Inconnu signalé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une échéance | Dossier concerné | Habilitation RH |
| Traiter une demande de congé | Instruction du dossier | Solde revérifié au clic |
| Exporter | Registres habilités datés | Droit d’export RH |

## Règle de décision

Les compteurs sont ceux des dossiers actifs à la date de référence ; un dossier en départ préparé reste visible jusqu’à sa clôture.

Habilitation • Lire les dossiers RH de l’école.

Destinataires • Interne ; personnes concernées sur leurs actes.

## Permissions, cumul et délégations

Aucun accès aux notes d’élèves ni aux finances hors paie jointe.

## Validation directe et par email

NON APPLICABLE — synthèse en lecture.

## Variantes selon la taille

Petite école : synthèse de l’Owner-RH. Grande école : synthèses par site.

## Exemple de travail

Au 15/01/2027 : 42 collaborateurs actifs, 3 congés en cours, 2 recrutements ouverts, 1 contrat et 2 habilitations échéant sous 30 jours.

## Erreurs, notifications, historique et mobile

Échéances nommées avec la personne (habilitée). Notifications aux responsables concernés. Mobile : cartes.

## Contrôles de recette

1. Compteur égal au registre à date égale.
2. Échéance passée visible jusqu’à traitement.
3. Export sans accès aux autres domaines.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-02 · Dossiers, contrats et qualifications

---

# Recrutement et intégration

<!--ID:RH-01-->
<!--NAV:Pages RH-->

`/school/hr/recruitment`

La candidature retenue correspond-elle au poste et aux dates — et l’accès, lui, suit-il son propre circuit ?

## Définition et objectif

Conduite des recrutements : besoins déclarés par les services, candidatures et entretiens, offres préparées, puis intégration en trois actes distincts — dossier salarié, compte et affectation transmis, disponibilité reçue par la direction pédagogique.

## Parcours et présentation

Besoins ouverts, pipeline par étape, intégration en checklist (dossier → compte demandé → affectation → classes reçues par R11).

Recherche et ordre • Besoin urgent, échéance.

Informations à afficher • Besoin, poste, candidatures, entretiens, offre, intégration.

Téléphone • Cartes par besoin.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Besoin | Oui | Poste, service, dates | Poste inexistant : poste vacant proposé |
| Candidat | Oui | Personne identifiée | Nom libre seul refusé pour un dossier |
| Entretien | Si programmé | Date et participants | Date passée refusée |
| Contrat proposé | À l’offre | Type, dates, service | Dates incohérentes refusées |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Déclarer un besoin | Ouvre le recrutement | Service demandeur nommé |
| Programmer un entretien | Invite les participants | Aucun accès créé |
| Préparer l’offre | Conditions figées pour visa | Embauche seulement après accord |
| Créer le dossier salarié | Acte RH distinct du compte | Aucun accès aux classes |
| Transmettre compte/affectation | Demande à l’administrateur scolaire | Disponibilité ensuite seulement |

## Règle de décision

Un contrat saisi seul ne doit pas donner accès aux classes : le compte est demandé, l’affectation est décidée par l’autorité compétente, la direction pédagogique reçoit alors la disponibilité.

Habilitation • Recruter et préparer ; embaucher : visa selon la règle.

Destinataires • Candidats sur leurs étapes ; R11 sur la disponibilité après affectation ; R13 sur la demande de compte.

## Permissions, cumul et délégations

En petite école, l’Owner-RH mène tout le circuit avec les mêmes séparations d’actes.

## Validation directe et par email

Offre et embauche selon les canaux configurés ; suivi courant direct tracé.

## Variantes selon la taille

Petite école : intégrations rares menées par l’Owner. Grande école : recrutements par service avec entretiens multiples.

## Exemple de travail

Enseignante de mathématiques intégrée le 01/09/2027 : dossier et contrat créés le 20/08, compte transmis le 21/08, affectation aux classes de 6e et 5e validée le 25/08, disponibilité reçue par R11 le 26/08 — aucun accès avant le 25/08 au soir du traitement.

## Erreurs, notifications, historique et mobile

Candidature sans dossier complet : étape bloquée nommée. Notifications aux candidats et services. Historique du pipeline. Mobile : cartes par besoin.

## Contrôles de recette

1. Contrat créé seul : aucun accès aux classes vérifié.
2. Offre sans visa requis : impossible à émettre comme définitive.
3. Disponibilité reçue par R11 seulement après affectation.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-02 · Dossiers, contrats et qualifications

---

# Dossiers, contrats et qualifications

<!--ID:RH-02-->
<!--NAV:Pages RH-->

`/school/hr/employees`

Qui est employé, sous quel contrat versionné, avec quelles qualifications et échéances ?

## Définition et objectif

Dossiers du personnel : identité et pièces RH, contrats et avenants datés jamais réécrits, historique professionnel, qualifications et habilitations avec échéances, affectations connues sans les décider (elles relèvent des nominations).

## Parcours et présentation

Registre par service avec échéances en tête, fiche personne complète pour les habilités, historique des versions.

Recherche et ordre • Échéance croissante, service.

Informations à afficher • Personne, contrat, dates, pièces, qualifications, échéances, avenant en vigueur.

Téléphone • Cartes par personne (données sensibles masquées en liste).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Personne | Oui | Dossier existant ou converti du recrutement | Doublon proposé en rapprochement |
| Contrat | Oui si actif | Type, début, fin ou indéterminé daté | Dates incohérentes refusées |
| Avenant | Si modification | Nouvelle version datée et motivée | Réécriture de l’ancienne refusée |
| Qualification | Si déclarée | Intitulé, autorité, échéance | Expiree signalée, jamais purgée en silence |
| Pièces RH | Selon le contrat | Présente, manquante, expirée nommée | Manquante = dossier incomplet nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Nouveau dossier | Crée le dossier salarié | Aucun accès automatique |
| Ajouter un avenant | Version datée liée | Ancienne version consultable |
| Déclarer une qualification | Avec échéance si applicable | Expiration = alerte datée |
| Préparer un départ | Ouvre la chaîne de sortie | Voir page Congés et départs |

## Règle de décision

Modifier un contrat crée un avenant ; l’historique professionnel conserve les affectations passées sans les réécrire.

Habilitation • Dossiers RH par R16 (ou Owner exerçant) ; pièces sensibles selon habilitation.

Destinataires • Personne concernée sur son dossier ; direction sur les échéances.

## Permissions, cumul et délégations

Les qualifications exigées par un poste sont vérifiées avant l’affectation correspondante, sans que R16 affecte lui-même aux classes.

## Validation directe et par email

Embauche et avenant structurant selon les canaux configurés ; suivi courant direct.

## Variantes selon la taille

Petite école : dossiers de l’Owner-RH. Grande école : échéanciers par service.

## Exemple de travail

Contrat d’une enseignante : v1 du 01/09/2024, avenant du 01/09/2026 (passage à temps plein) ; les deux versions sont consultables, seule la v2 gouverne la paie courante.

## Erreurs, notifications, historique et mobile

Échéance de pièce ou de qualification en alerte datée. Notifications à la personne et au responsable. Historique complet. Mobile : cartes masquées en liste.

## Contrôles de recette

1. Modifier un contrat signé : avenant exigé, v1 intacte.
2. Qualification expirée : alerte et blocage de l’affectation concernée côté R11.
3. Doublon de dossier : rapprochement proposé, aucune fusion silencieuse.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-03 · Congés, remplacements et départs

---

# Congés, remplacements et départs

<!--ID:RH-03-->
<!--NAV:Pages RH-->

`/school/hr/leaves`

Le solde autorise-t-il ce congé, qui remplace, et que faut-il fermer avant un départ ?

## Définition et objectif

Instruction des congés et absences du personnel (soldes vérifiés, recevabilité, transmission au décideur), préparation des remplacements, et chaîne complète des départs jusqu’à la fermeture des accès de l’école.

## Parcours et présentation

Demandes par état avec soldes, remplacements préparés datés, checklist de départ (responsabilités, tâches, accès).

Recherche et ordre • Date de début croissante.

Informations à afficher • Personne, type, dates, solde, décision, remplaçant éventuel, checklist de départ.

Téléphone • Cartes par demande.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Type de congé | Oui | Types configurés par l’école | Type inconnu refusé |
| Dates | Oui | Début/fin inclus, chevauchement de solde vérifié | Solde insuffisant nommé avant décision |
| Justificatif | Si exigé par le type | Pièce datée | Manquant = demande irrecevable nommée |
| Remplacement | Si poste critique | Personne habilitée et dates | Sans remplaçant : escalade à la direction |
| Départ : date et motif | Oui | Checklist complète | Départ sans réaffectation bloqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire une demande | Solde et recevabilité datés | Aucune décision hors règle |
| Transmettre au décideur | Dossier complet au désigné | Décision selon son canal |
| Préparer un remplacement | Affectation bornée datée | Activation par l’autorité compétente |
| Valider la chaîne de départ | Réaffectations puis fermeture des accès école | Compte personnel conservé hors école |

## Règle de décision

Le congé est décompté selon les règles configurées de l’école (aucune règle légale figée dans le produit). Le départ suit : fin de contrat → réaffectation des responsabilités → fermeture des accès → conservation de l’historique.

Habilitation • Instruire et préparer : R16 ; décider : le désigné de la règle ; fermer : administrateur scolaire après validation.

Destinataires • Personne concernée, remplaçant, direction ; R13 sur les fermetures.

## Permissions, cumul et délégations

Les remplacements RH préparent les affectations limitées traitées en page Gouvernance de R13/Owner.

## Validation directe et par email

Décision de congé long ou de départ selon les canaux configurés ; instruction courante directe tracée.

## Variantes selon la taille

Petite école : congés instruits par l’Owner-RH, remplacements rares. Grande école : files par service, remplacements anticipés.

## Exemple de travail

Congé annuel de 18 jours avec solde de 21 jours : instruit, transmis, accordé ; remplacement de la classe préparé pour la période avec fin automatique. Départ d’une surveillante le 31/08 : son secteur et ses tâches sont réaffectés, ses accès école fermés à la date, son historique conservé.

## Erreurs, notifications, historique et mobile

Solde insuffisant nommé avant toute décision. Départ sans réaffectation bloqué. Notifications à la personne, au remplaçant et à la direction. Historique complet. Mobile : cartes par demande.

## Contrôles de recette

1. Demander au-delà du solde : refus nommé avec le solde exact.
2. Congé accordé : décompte appliqué une seule fois après annulation/reprise.
3. Départ : accès école fermés à la date, compte personnel intact ailleurs.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-04 · Paie en jointure et formation

---

# Paie en jointure et formation

<!--ID:RH-04-->
<!--NAV:Pages RH-->

`/school/hr/payroll` · Carrière, évaluations et formation

Quelles variables transmettre à la finance sans payer deux fois, et quelles formations suivre ?

## Définition et objectif

Préparation de la paie en jointure avec R12 : variables saisies par la RH (présences, heures, primes et retenues justifiées), cutoff daté, transmission contrôlée, bulletins émis par la finance ; évaluations professionnelles et formations consignées avec échéances d’habilitation.

## Parcours et présentation

Périodes de paie par statut (préparation, transmises, cutoff passé, payées par la finance), variables par personne habilitée, formations et évaluations par personne.

Recherche et ordre • Période décroissante.

Informations à afficher • Période, variables, justifications, statut de transmission ; formation, évaluation, échéance.

Téléphone • Cartes par période (montants nominatifs seulement aux habilités).

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Variable | Oui | Type, montant ou durée, justification | Sans justificatif au-delà du seuil refusé |
| Période | Oui | Mois configuré de l’école | Cutoff passé : correction en période suivante |
| Formation | Si applicable | Intitulé, dates, échéance d’habilitation | Expirée = alerte datée |
| Évaluation consignée | Si applicable | Date, auteur manager, synthèse | Aucune appréciation inventée par la RH |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les variables | Prépare la transmission à R12 | Aucun paiement ici |
| Transmettre et figer | Cutoff de la période pour jointure | Après cutoff : régularisation suivante |
| Consigner une formation | Échéance d’habilitation suivie | Alerte avant expiration |
| Exporter la préparation | État des variables transmises | Habilitation paie conjointe |

## Règle de décision

La RH transmet des éléments justifiés ; la finance contrôle et paie une seule fois par période (référence bloquante, dossier R12). Une correction après cutoff suit la période de régularisation, jamais un second paiement déguisé.

Habilitation • Variables : R16 ; payer : R12 en jointure ; montants nominatifs : habilitation paie des deux côtés.

Destinataires • Finance sur les transmissions ; personnes sur leurs formations et échéances.

## Permissions, cumul et délégations

En petite école, l’Owner cumulant RH et finance garde les deux traces distinctes et le même blocage de double paiement.

## Validation directe et par email

Transmission directe tracée ; le paiement suit la validation conjointe du dossier R12.

## Variantes selon la taille

Petite école : préparation mensuelle simple. Grande école : cutoffs par site, contrôles d’écarts avant transmission.

## Exemple de travail

Variables de novembre transmises le 25/11/2026 (cutoff) : 3 heures supplémentaires justifiées pour une personne ; une correction du 27/11 part en régularisation de décembre, la paie de novembre reste payée une fois par la finance.

## Erreurs, notifications, historique et mobile

Cutoff dépassé nommé avec la période de régularisation. Notifications de transmission à la finance. Historique des variables et formations. Mobile : cartes par période.

## Contrôles de recette

1. Variable après cutoff : régularisation suivante exigée.
2. Seconde transmission de la même période : refus, période déjà figée nommée.
3. Formation expirée : alerte avant l’échéance d’habilitation.
4. Rejouer les cinq essais communs.

## Continuer vers

- RH-00 · Tableau RH

---

# Annexe — Écrans RH et points de vue R16

<!--ID:RH-ANNEXE-->
<!--NAV:Pages RH-->

| Code | Écran | Point de vue RH |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page RH-00 ; vues RH seulement |
| BP-SCH-041 | Tableau de bord RH | Page RH-00 |
| BP-SCH-042 | Carrière et évolutions | Historique professionnel des dossiers |
| BP-SCH-043 | Dossiers du personnel | Page RH-02 |
| BP-SCH-044 | Congés et absences RH | Page RH-03 |
| BP-SCH-045 | Paie du personnel | Page RH-04 ; jointure finance, habilitation conjointe |
| BP-SCH-046 | Qualifications et diplômes | Page RH-02 ; échéances |
| BP-SCH-047 | Recrutement | Page RH-01 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R17 — Responsable communication

# Responsable communication

R17 · communication · Espace établissement · Version 3 pour examen

Le responsable communication prépare et diffuse les messages de l’école : annonces et messages aux familles et au personnel, notifications multicanales avec consentements vérifiés, agenda et événements, campagnes programmées, suivi des livraisons et relance des seuls échecs. Il ne décide d’aucun contenu métier (note, sanction, solde) : il le diffuse après visa du rôle compétent.

## Identité du rôle

| Élément | Définition pour R17 |
|---|---|
| Numéro et identifiant | R17 · `communication` |
| Espace | Établissement (`/school/communication`) |
| Objectif principal | Une information juste, au bon destinataire, par le bon canal — avec preuve d’envoi par destinataire |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Secrétaire (R14), enseignants, direction, surveillant général |
| Relations externes | Familles et personnel destinataires |

## Responsabilités

- **Principales** : préparer annonces, messages et notifications ; sélectionner les destinataires (classes, groupes, personnes nommées) et vérifier les comptages ; obtenir le visa requis du rôle compétent sur le contenu métier ; programmer et envoyer par les canaux configurés (portail, email, SMS) dans le respect des consentements ; tenir l’agenda et les événements avec inscriptions ; suivre livraisons et relancer les seuls échecs ; modérer les échanges et archiver.
- **Secondaires** : enquêtes et sondages selon la configuration (anonymisation ARB-06), campagnes de communication.
- **Cumulable** avec le secrétariat : composition et envoi restent tracés sans décision métier ajoutée.
- **Interdits** : accéder aux finances complètes, gérer notes et RH, envoyer une donnée individuelle à une liste collective, contourner un consentement de canal absent, publier un contenu métier sans le visa du rôle compétent quand il est requis.

## Cycle de vie du rôle

Nomination par le directeur/Owner ; activation ; suspension/révocation avec transmission des campagnes en cours (programmées révoquées avant envoi, jamais publiées au nom du révoqué) ; champs obligatoires (destinataires comptés, visa cité) exigés.

## Première connexion

Arrivée sur la communication : messages non lus urgents, notifications en échec, annonces récentes, événements à venir, campagnes programmées.

## Navigation complète

Tableau de bord, Communication et annonces, Messagerie interne, Centre de notifications, Tâches de communication, Agenda et événements (dans Communication), Enquêtes (si module actif).

## Organisation selon la taille de l’école

- **Petite école** : l’Owner/secrétaire communique seul avec les mêmes contrôles de destinataires.
- **École moyenne** : R17 prépare, la direction vise les contenus sensibles.
- **Grande école** : campagnes par cycle, modération et suivi d’échecs par canal.

## Le cas filé DEMO1

Changement d’horaire du mercredi : R17 sélectionne les classes concernées, vérifie 96 destinataires familles, prépare le texte, obtient le visa de la direction, programme l’envoi à 18 h. Une classe retirée de la cible avant l’envoi ne reçoit rien ; 2 échecs email sont relancés sans doublon chez les autres familles.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Annonces et messages | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant envoi) | Publier : CONDITIONNEL (visa du contenu métier requis) | Archiver : AUTORISÉ | CONDITIONNEL (journal d’envoi) |
| Notifications multicanales | AUTORISÉ | Préparer : AUTORISÉ | CONDITIONNEL | Envoyer : AUTORISÉ après destinataires et consentements vérifiés | Annuler une programmation : AUTORISÉ avant envoi | CONDITIONNEL |
| Agenda et événements | AUTORISÉ | AUTORISÉ | CONDITIONNEL | Publier : AUTORISÉ | Annuler un événement : CONDITIONNEL (notification) | CONDITIONNEL |
| Enquêtes et sondages | AUTORISÉ | Préparer : CONDITIONNEL | CONDITIONNEL | Lancer : SUR VALIDATION (ciblage R10) | INTERDIT des réponses | CONDITIONNEL (agrégats anonymisés) |
| Messagerie interne | AUTORISÉ | AUTORISÉ | CONDITIONNEL | Modérer : AUTORISÉ | Archiver : CONDITIONNEL | INTERDIT (contenus) |
| Tâches de communication | AUTORISÉ | AUTORISÉ | AUTORISÉ | Réceptionner : AUTORISÉ | Clore selon la règle : CONDITIONNEL | CONDITIONNEL |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Le visa du contenu métier (direction, pédagogie) suit les canaux configurés de l’école ; l’envoi courant après visa est direct et confirmé par le récapitulatif des destinataires. Un clic email ne vaut jamais accord du contenu.

## Décision, exécution et notification

Préparer ≠ envoyer : l’état envoyé n’existe qu’après le récapitulatif lu. Une classe retirée avant envoi ne reçoit rien ; les échecs sont prouvés par destinataire et relançables sans doublon.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R17

- Campagnes d’enquêtes : ciblage validé par le directeur, seuil d’anonymisation configurable (ARB-05/06).
- Télécoms (SMS/email) : connecteurs configurés par la plateforme sur mandat (ARB-19) ; R17 voit les quotas et échecs, jamais les secrets.

## Origine et suivi

Blueprint §05-R17, §09 ; V2 fiche « Responsable communication » et parcours « Diffuser un changement d’horaire ». Suivi V3 : R17 produit pour examen après R16.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé horaire |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucune diffusion groupe hors R08/R03 |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages COM ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Centre de pilotage com |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Récapitulatifs avant envoi |
| 19 Calculs | Comptages de destinataires |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs (visa contenu) |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires comptés |
| 25 Notifications | Journal d’envoi par destinataire |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Archives d’envois |
| 28 Exports | Journal d’envoi seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage de la communication

<!--ID:COM-01-->
<!--NAV:Pages communication-->

`/school/communication`

Qu’est-ce qui doit partir aujourd’hui, à qui, et qu’est-ce qui a échoué ?

## Définition et objectif

Files du jour : messages urgents non lus, notifications en échec, annonces et événements à venir, campagnes programmées.

## Parcours et présentation

Cartes par canal avec comptages, file des échecs à relancer, programmations du jour.

Recherche et ordre • Urgence, date d’envoi.

Informations à afficher • Messages, notifications, annonces, événements, échecs.

Téléphone • Cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Canal | Lecture | Portail, email, SMS configurés | Canal coupé nommé |
| Période | Oui | Bornes incluses | Incohérente refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un échec | Détail par destinataire | Relance ciblée seulement |
| Préparer un envoi | Composition avec visa si requis | Destinataires comptés avant |
| Voir le journal | Résultats par destinataire | Métadonnées seulement |

## Règle de décision

Un échec n’est jamais masqué par un total global : la preuve est par destinataire.

Habilitation • Piloter les communications de l’école.

Destinataires • Interne ; destinataires finaux seulement via les envois préparés.

## Permissions, cumul et délégations

Aucune décision métier dans les contenus diffusés.

## Validation directe et par email

NON APPLICABLE — pilotage ; les visas de contenu suivent leurs écrans.

## Variantes selon la taille

Petite école : envois de l’Owner. Grande école : campagnes par cycle avec R17.

## Exemple de travail

2 échecs email sur 96 envois du changement d’horaire : relance des 2 seules adresses, les 94 autres ne reçoivent rien de plus.

## Erreurs, notifications, historique et mobile

Canal en panne nommé avec son état. Journal conservé. Mobile : cartes.

## Contrôles de recette

1. Échec global affiché sans détail par destinataire : impossible.
2. Relance : seuls les échecs retentés.
3. Classe retirée avant envoi : zéro réception pour elle, prouvé au journal.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-02 · Annonces et messages

---

# Annonces et messages

<!--ID:COM-02-->
<!--NAV:Pages communication-->

`/school/communication` · Messagerie interne

Quel texte, pour quelles classes comptées, avec quel visa — avant l’envoi ?

## Définition et objectif

Composition et envoi des annonces et messages : sélection des classes ou groupes, vérification des nombres, visa du contenu métier quand il est requis, programmation, suivi et modération.

## Parcours et présentation

Formulaire avec sélection de cibles, aperçu des destinataires par classe et canal, récapitulatif avant envoi, suivi par destinataire.

Recherche et ordre • Date, priorité, état.

Informations à afficher • Objet, contenu, cibles comptées, canal, visa, résultat par destinataire.

Téléphone • Formulaire en une colonne, récapitulatif avant envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Objet | Oui | Longueurs par canal | Refus au champ |
| Contenu | Oui | Texte et pièces autorisées | Pièce nominative vers liste collective refusée |
| Cibles | Oui | Classes/groupes nommés, au moins une | Aucune cible refusée |
| Visa du contenu | Si métier | Décideur compétent nommé | Sans visa requis : envoi bloqué |
| Programmation | Non | Date/heure futures | Passée refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Préparer | Brouillon avec comptages | Aucun envoi |
| Demander le visa | Transmet au rôle compétent | Canal configuré de l’école |
| Envoyer / programmer | Émet après récapitulatif lu | Cible retirée entre préparation et envoi exclue et signalée |
| Relancer les échecs | Réessaie les seuls destinataires en échec | Aucun doublon chez les joints |
| Modérer / archiver | Retire des fils courants | Historique conservé |

## Règle de décision

Sélectionner les classes et vérifier le nombre de destinataires avant tout envoi ; une classe retirée de la cible avant l’envoi ne reçoit rien. Une donnée individuelle ne part jamais en liste collective.

Habilitation • Composer et envoyer ; le contenu métier reste visé par son rôle.

Destinataires • Familles et personnel des cibles comptées, prouvés un à un.

## Permissions, cumul et délégations

La communication courante peut être déléguée ; les signatures de direction restent à leurs titulaires.

## Validation directe et par email

Visa du contenu selon les deux canaux configurés ; envoi confirmé par le récapitulatif.

## Variantes selon la taille

Petite école : annonces simples de l’Owner. Grande école : campagnes par cycle et modération.

## Exemple de travail

Changement d’horaire du mercredi pour 3 classes : 96 destinataires comptés, visa de la direction obtenu, envoi programmé à 18 h, 2 échecs relancés.

## Erreurs, notifications, historique et mobile

Consentement de canal absent : destinataire exclu avec motif au récapitulatif. Journal par destinataire. Mobile : récapitulatif toujours avant le bouton d’envoi.

## Contrôles de recette

1. Retirer une classe avant l’heure programmée : elle ne reçoit rien, preuve au journal.
2. Envoyer sans visa requis : bloqué.
3. Bulletin individuel joint à une annonce collective : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-03 · Notifications, agenda et enquêtes

---

# Notifications, agenda et enquêtes

<!--ID:COM-03-->
<!--NAV:Pages communication-->

Centre de notifications · Agenda · Enquêtes

Quels envois automatiques partirent, quels événements sont publiés, et que disent les enquêtes en agrégats anonymisés ?

## Définition et objectif

Centre de notifications (envois système et campagnes, consentements et préférences, journal), agenda scolaire et événements avec inscriptions, enquêtes et sondages avec agrégats anonymisés selon le seuil configuré.

## Parcours et présentation

Journal des notifications par canal et destinataire, calendrier des événements, résultats d’enquêtes en agrégats avec seuil appliqué visible.

Recherche et ordre • Date décroissante, canal.

Informations à afficher • Notification, destinataire masqué selon les droits, canal, résultat ; événement, inscrits ; enquête, réponses agrégées, seuil.

Téléphone • Cartes par envoi et événement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Préférences / consentements | Lus | Choix des destinataires par canal | Canal sans consentement : exclusion nommée |
| Événement | Oui pour créer | Titre, dates, lieu, inscriptions ouvertes ou non | Dates incohérentes refusées |
| Enquête : ciblage et questions | Oui pour lancer | Validés selon la règle | Sans validation du ciblage : lancement bloqué |
| Seuil d’anonymisation | Configuré | Minimum de réponses par cellule publiée | Sous le seuil : cellule masquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Relancer un échec | Réessaie le seul destinataire | Aucun doublon |
| Publier un événement | Le rend visible aux cibles choisies | Inscriptions gérées dans l’événement |
| Lancer une enquête | Envoie aux cibles validées | Anonymisation dès la conception |
| Lire les résultats | Agrégats au-dessus du seuil seulement | Jamais de réponse individuelle |

## Règle de décision

Les notifications transactionnelles suivent les consentements ; les campagnes exigent les cibles comptées. Les résultats d’enquête ne sont lisibles qu’en agrégats au-dessus du seuil configuré.

Habilitation • Notifications et agenda : R17 ; enquêtes : lancement validé par la direction.

Destinataires • Familles et personnel selon les cibles ; direction sur les agrégats.

## Permissions, cumul et délégations

Aucun accès aux contenus métier nominatifs au-delà de la diffusion visée.

## Validation directe et par email

Lancement d’enquête et campagnes sensibles : visa du ciblage selon le canal configuré ; envois courants confirmés par récapitulatif.

## Variantes selon la taille

Petite école : notifications simples de l’Owner. Grande école : campagnes et enquêtes par cycle.

## Exemple de travail

Enquête de satisfaction ouverte aux familles de 6e : 71 réponses, résultats publiés par question avec cellules ≥ seuil ; aucune réponse individuelle lisible, même par R17.

## Erreurs, notifications, historique et mobile

Échec par destinataire relançable. Seuil non atteint : cellule masquée avec le motif. Historique des envois conservé. Mobile : cartes.

## Contrôles de recette

1. Réponse individuelle cherchée dans les résultats : absente par construction.
2. Canal sans consentement : destinataire exclu au récapitulatif.
3. Événement passé : inscription close nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- COM-01 · Pilotage de la communication

---

# Annexe — Écrans communication et points de vue R17

<!--ID:COM-ANNEXE-->
<!--NAV:Pages communication-->

| Code | Écran | Point de vue Communication |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page COM-01 ; files d’envoi |
| BP-SCH-014 | Communication et annonces | Page COM-02 |
| BP-SCH-015 | Messagerie interne | Conversations modérées |
| BP-SCH-016 | Centre de notifications | Page COM-03 |
| BP-SCH-017 | Tâches de communication | Campagnes préparées et suivies |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R18 — Surveillant général

# Surveillant général

R18 · surveillant_general · Espace établissement · Version 3 pour examen

Le surveillant général encadre la vie scolaire de toute l’école : il supervise les appels et les présences, instruit absences, retards et justificatifs, qualifie les incidents de discipline et statue dans son référentiel, encadre les surveillants (R19) et les espaces hors cours, puis escalade à la direction ce qui dépasse son périmètre, avec recours tracés.

## Identité du rôle

| Élément | Définition pour R18 |
|---|---|
| Numéro et identifiant | R18 · `surveillant_general` |
| Espace | Établissement (`/school/attendance`) |
| Objectif principal | Une présence fiable, des justificatifs statués dans les règles, une discipline instruite et proportionnée |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Surveillants (R19), enseignants (appels), secrétaire (transmissions familles), directeur pédagogique |
| Personnes supervisées | Surveillants R19 de l’école |
| Relations externes | Familles pour les justificatifs et incidents suivis |

## Responsabilités

- **Principales** : superviser les appels de présence et les retards de toutes les classes ; regrouper les signalements et vérifier les justificatifs reçus ; statuer sur la justification selon le règlement de vie scolaire ; enregistrer et instruire les incidents, décider les mesures de son référentiel ; encadrer les entrées/sorties, récréations et espaces ; organiser les secteurs des surveillants.
- **Secondaires** : synthèses d’assiduité pour la direction et le groupe, suivi des répétitions.
- **Cumulable** avec surveillant (R19) : le périmètre général prime dans son contexte ; la décision sur ses propres signalements comme R19 seul reste tracée par l’instruction générale.
- **Interdits** : accéder aux finances complètes, modifier les notes, gérer la RH, décider une sanction hors référentiel de l’école, effacer un signalement initial (une correction conserve les deux états).

## Cycle de vie du rôle

Nomination par le directeur/Owner ; activation ; suspension/révocation avec transmission des dossiers ouverts au surveillant suivant ou à la direction ; champs obligatoires (motifs, pièces, délais de recours) exigés à chaque décision.

## Première connexion

Arrivée sur les présences : présences du jour par classe, absences non justifiées, retards, incidents ouverts, justificatifs en attente de statut.

## Navigation complète

Tableau de bord, Présences et absences, Discipline et vie scolaire.

## Organisation selon la taille de l’école

- **Petite école** : le surveillant général est souvent le seul surveillant, cumulant terrain et instruction — signalements et décisions tracés en deux étapes.
- **École moyenne** : R18 instruit, R19 signale par secteur.
- **Grande école** : R18 par site ou par cycle, synthèses centralisées.

## Le cas filé DEMO1

Absences répétées d’un élève sur 3 semaines : R18 rassemble les signalements des enseignants et de la surveillante de secteur, vérifie les justificatifs reçus (2 valides, 3 absents), demande les compléments à la famille, statue « non justifié » sur les jours restants avec motif, saisit la direction pour la mesure suivante et informe la famille des prochaines étapes. Le signalement initial et la correction coexistent au dossier.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Présences et appels | AUTORISÉ (toutes classes) | Superviser : AUTORISÉ | CONDITIONNEL (corrections tracées) | Valider les présences du jour : AUTORISÉ | INTERDIT | AUTORISÉ (registres de vie scolaire) |
| Absences, retards, justificatifs | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL | Statuer justifié/non justifié : AUTORISÉ selon le règlement | INTERDIT (conserver initial + correction) | AUTORISÉ |
| Incidents et discipline | AUTORISÉ | Instruire : AUTORISÉ | CONDITIONNEL | Mesures du référentiel : AUTORISÉ ; au-delà : escalade directeur | INTERDIT | CONDITIONNEL |
| Réclamations et recours | AUTORISÉ | Recevoir : AUTORISÉ | Compléter l’instruction : AUTORISÉ | Réviser : CONDITIONNEL (nouvelle décision versionnée) | INTERDIT | CONDITIONNEL |
| Encadrement des surveillants | AUTORISÉ | Secteurs et plannings : AUTORISÉ | AUTORISÉ | Valider leurs signalements : AUTORISÉ | INTERDIT | NON APPLICABLE |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Les mesures hors référentiel et les sanctions structurantes sont transmises à la direction selon les canaux configurés ; les décisions courantes de justification sont directes et tracées. La notification à la famille suit son canal autorisé.

## Décision, exécution et notification

Signalement → instruction (pièces) → décision motivée → notification famille → suivi. Une absence contestée garde le signalement initial et la correction côte à côte.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R18

- Le référentiel de mesures de l’école est la source des sanctions possibles ; le produit n’en fige aucun contenu.
- Orientation (ARB-03) : R18 peut consigner les volets de suivi individualisé de son périmètre, en lecture croisée avec R11.

## Origine et suivi

Blueprint §05-R18, §09 ; V2 fiche « Surveillant général » et parcours « Traiter des absences répétées ». Suivi V3 : R18 produit pour examen après R17.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé absences répétées |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Synthèses d’assiduité seulement |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SG ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Vie scolaire du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de décision |
| 19 Calculs | Seuils de répétition |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Signalement initial + correction |
| 28 Exports | Registres de vie scolaire |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Vie scolaire du jour

<!--ID:SG-01-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Où en sont les appels, les absences non justifiées et les incidents ouverts aujourd’hui ?

## Définition et objectif

Pilotage quotidien de la présence : classes appelées ou non, absences et retards du jour, justificatifs en attente, incidents ouverts, secteurs des surveillants.

## Parcours et présentation

Cartes par classe et créneau, files par état (à appeler, à statuer, à instruire), secteurs affichés.

Recherche et ordre • Créneau croissant, gravité.

Informations à afficher • Présences du jour, absences non justifiées, retards, incidents, alertes.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Oui | Planning de l’école | Hors planning signalé |
| Secteur | Lecture | Affectations des R19 | Secteur sans surveillant nommé en alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Appel et signalements du jour | Selon les droits de présence |
| Statuer un justificatif | Décision motivée | Pièces consultées |
| Instruire un incident | Dossier complet | Mesure selon référentiel |
| Relancer un appel manquant | Au surveillant/enseignant du créneau | Jamais de correction silencieuse |

## Règle de décision

Un appel manquant reste manquant jusqu’à sa saisie par l’habilitation de terrain ; la supervision ne fabrique pas la présence.

Habilitation • Superviser toutes les présences de l’école.

Destinataires • Surveillants et enseignants des créneaux concernés ; familles sur les suites.

## Permissions, cumul et délégations

En cumul R19, les décisions restent tracées en contexte général.

## Validation directe et par email

NON APPLICABLE — pilotage ; les escalades à la direction suivent leurs canaux.

## Variantes selon la taille

Petite école : R18 seul sur le terrain. Grande école : secteurs délégués, synthèse du R18.

## Exemple de travail

À 10 h : 24 classes appelées sur 26, 2 appels manquants relancés, 5 absences du jour dont 2 justificatifs reçus à statuer, 1 incident ouvert dans la cour B.

## Erreurs, notifications, historique et mobile

Appel manquant visible jusqu’à saisie. Notifications aux classes concernées. Historique du jour conservé. Mobile : cartes par créneau.

## Contrôles de recette

1. Appel absent : jamais compté comme présence par la supervision.
2. Justificatif statué : motif et pièces au dossier.
3. Secteur sans surveillant nommé en alerte.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-02 · Absences, retards et justificatifs
- SG-03 · Discipline, sanctions et recours

---

# Absences, retards et justificatifs

<!--ID:SG-02-->
<!--NAV:Pages surveillant général-->

`/school/attendance`

Quels signalements regrouper, quelles pièces vérifier, et comment statuer sans effacer l’initial ?

## Définition et objectif

Instruction des absences et retards : regroupement des signalements (enseignants, surveillants), vérification des justificatifs familiaux, statut justifié ou non justifié selon le règlement, information de la famille et suivi des répétitions.

## Parcours et présentation

Dossiers par élève avec chronologie des signalements et des pièces, demandes de complément datées, décisions motivées.

Recherche et ordre • Répétition décroissante, date.

Informations à afficher • Élève (habilité), signalements, justificatifs, statut, décisions antérieures.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Signalement | Lecture | Source (enseignant/R19), créneau | Source manquante signalée |
| Justificatif | Si reçu | Pièce et date de réception | Illisible = complément demandé |
| Statut | Décision | Justifié, non justifié, complément demandé | Sans motif refusé |
| Seuil de répétition | Configurable | Événements sur la période | Alerte au seuil nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Regrouper les signalements | Chronologie unique de l’élève | Doublons rapprochés nommément |
| Demander un complément | À la famille avec échéance | Pièces nommées |
| Statuer | Justifié ou non justifié motivé | Initial et correction conservés |
| Saisir la direction | Escalade avec dossier complet | Au-delà du référentiel |

## Règle de décision

Statuer sur justification selon la règle de vie scolaire ; saisir la direction si nécessaire ; actualiser le suivi et informer la famille des prochaines étapes. Une absence contestée garde le signalement initial et la correction.

Habilitation • Instruire et statuer dans le référentiel de l’école.

Destinataires • Famille sur chaque statut ; enseignants et surveillants du dossier.

## Permissions, cumul et délégations

Le R19 signale ; le R18 statue. En cumul, les deux étapes restent tracées.

## Validation directe et par email

Décisions directes tracées ; notifications familiales par les canaux autorisés.

## Variantes selon la taille

Petite école : instruction directe par le R18 unique. Grande école : dossiers par cycle préparés par les R19.

## Exemple de travail

3 semaines d’absences répétées : signalements regroupés, 2 justificatifs valides, 3 jours non justifiés motivés, famille informée du seuil suivant et de l’escalade possible.

## Erreurs, notifications, historique et mobile

Justificatif vague : complément nommé au lieu d’un statut hâtif. Historique complet par élève. Mobile : cartes par dossier.

## Contrôles de recette

1. Statuer sans motif : impossible.
2. Correction d’un statut : initial et correction coexistent.
3. Doublon de signalement rapproché avec la source conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-03 · Discipline, sanctions et recours

---

# Discipline, sanctions et recours

<!--ID:SG-03-->
<!--NAV:Pages surveillant général-->

`/school/discipline`

Quels incidents sont instruits, quelle mesure du référentiel appliquer, et quel recours est ouvert ?

## Définition et objectif

Incidents de discipline : signalements instruits (faits, pièces, auditions consignées), mesures du référentiel de l’école décidées avec motivation, escalade à la direction au-delà, réclamations et recours réexaminés avec dossiers versionnés.

## Parcours et présentation

Dossiers d’incident par état (signalé, en instruction, décidé, en recours, clos), historique de l’élève selon habilitation, mesures antérieures.

Recherche et ordre • Gravité, date.

Informations à afficher • Incident, faits instruits, pièces, mesure, motivation, recours, délais.

Téléphone • Cartes par dossier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Faits instruits | Oui | Rapport et pièces jointes | Décision sans instruction refusée |
| Mesure | Oui | Référentiel de l’école | Hors référentiel : escalade direction |
| Motivation | Oui | Texte daté | Non motivée impossible |
| Recours | Si reçu | Dans le délai configuré | Hors délai : irrecevabilité nommée selon la règle |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Instruire | Complète faits et pièces | Auditions consignées nommément |
| Décider | Mesure du référentiel motivée | Notification famille et élève |
| Escalader | À la direction avec dossier complet | Au-delà du référentiel |
| Réexaminer un recours | Nouvelle décision versionnée | L’ancienne reste au dossier |

## Règle de décision

Aucune mesure ne se décide sur un signalement brut : l’instruction précède toujours. Un recours rouvre l’instruction ; la révision produit une nouvelle décision, jamais une réécriture.

Habilitation • Instruire et décider dans le référentiel ; le reste à la direction.

Destinataires • Famille et élève concernés, direction sur les escalades, R19 émetteur sur la suite.

## Permissions, cumul et délégations

Le surveillant général ne statue pas seul sur un incident qu’il a personnellement constaté sans que l’instruction soit consignée avec ses pièces.

## Validation directe et par email

Décisions directes tracées ; escalades structurantes selon les canaux de l’école.

## Variantes selon la taille

Petite école : instruction et décision du R18 unique avec la direction en recours. Grande école : R18 par cycle, direction pour les mesures structurantes.

## Exemple de travail

Incident de cour instruit (rapport, 2 témoignages consignés) : mesure du référentiel motivée, famille notifiée, recours reçu dans le délai, réexamen concluant à une mesure révisée versionnée.

## Erreurs, notifications, historique et mobile

Décision sans pièces : refus. Recours hors délai traité selon la règle affichée. Historique complet. Mobile : cartes par dossier.

## Contrôles de recette

1. Décider sans instruction : refus.
2. Mesure hors référentiel : escalade obligatoire.
3. Recours : nouvelle version, ancienne conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SG-01 · Vie scolaire du jour

---

# Annexe — Écrans de vie scolaire et points de vue R18

<!--ID:SG-ANNEXE-->
<!--NAV:Pages surveillant général-->

| Code | Écran | Point de vue Surveillant général |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SG-01 ; présences et incidents du jour |
| BP-SCH-012 | Présences et absences | Page SG-02 |
| BP-SCH-018 | Discipline et vie scolaire | Page SG-03 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R19 — Surveillant

# Surveillant

R19 · surveillant · Espace établissement · Version 3 pour examen

Le surveillant est l’œil du terrain dans son secteur affecté et ses classes autorisées : il fait l’appel quand il est désigné, note retards et absences avec l’heure et le motif communiqué, signale les incidents, puis transmet tout au surveillant général. Il ne statue sur rien seul : valider une absence ou un incident exige l’approbation du surveillant général.

## Identité du rôle

| Élément | Définition pour R19 |
|---|---|
| Numéro et identifiant | R19 · `surveillant` |
| Espace | Établissement (`/school/attendance`) |
| Objectif principal | Des signalements exacts, datés et transmis dans le secteur affecté |
| Supérieur éventuel | Surveillant général (R18) ou directeur |
| Collaborateurs | Enseignants des classes affectées, secrétaire, agents de sécurité |
| Relations externes | Élèves sur le terrain ; familles jamais destinataires directs des signalements |

## Responsabilités

- **Principales** : prendre les présences des classes affectées aux créneaux désignés ; surveiller cours, entrées/sorties et récréations de son secteur ; signaler absences, retards et incidents au surveillant général avec heure et motif communiqué.
- **Secondaires** : listes d’absences du jour de ses classes pour préparer l’accueil.
- **Cumulable** avec surveillant général (R19 + R18) : les signalements comme R19 et les décisions comme R18 restent deux étapes tracées.
- **Interdits** : valider seul une absence ou un incident, accéder aux classes hors affectation, accéder aux finances, modifier les notes, décider une sanction.

## Cycle de vie du rôle

Affectation par le surveillant général ou le directeur (secteur, classes, créneaux, dates) ; suspension/révocation par la même autorité — les signalements en attente sont transmis tels quels ; champs obligatoires (heure, motif communiqué, créneau) exigés à chaque signalement.

## Première connexion

Arrivée sur ses présences : classes affectées du jour, absences à signaler, signalements en attente de traitement par le R18.

## Navigation complète

Tableau de bord, Présences (appel et signalements). Aucun autre module métier.

## Organisation selon la taille de l’école

- **Petite école** : un surveillant unique, souvent aussi surveillant général en cumul tracé.
- **École moyenne** : secteurs par niveau.
- **Grande école** : secteurs et créneaux multiples, coordination du R18.

## Le cas filé DEMO1

À 8 h 02, un élève de 6e B arrive en retard dans le secteur de Nadia (surveillante). Elle choisit son secteur, la classe et le créneau, note 8 h 02 et le motif communiqué (« bus en retard »), puis transmet au surveillant général. Le suivi de présence affiche le retard en attente de traitement ; un second signalement du même créneau par l’enseignant est rapproché du premier au lieu de créer un doublon.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Présences des classes affectées | AUTORISÉ | Appel : AUTORISÉ | CONDITIONNEL (correction tracée avant transmission) | INTERDIT | INTERDIT | CONDITIONNEL (ses classes) |
| Absences et retards | AUTORISÉ (ses classes) | Signaler : AUTORISÉ | CONDITIONNEL (avant traitement R18) | INTERDIT (R18 statue) | INTERDIT | CONDITIONNEL |
| Incidents signalés | AUTORISÉ (les siens) | Signaler : AUTORISÉ | CONDITIONNEL (avant instruction) | INTERDIT | INTERDIT | INTERDIT |
| Autres classes et domaines | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE aux signalements de terrain : transmettre n’est pas un visa. Les décisions du surveillant général suivent leurs canaux propres.

## Décision, exécution et notification

Signalement horodaté, sectorisé, transmis ; le traitement par R18 est visible en état (reçu, instruit, statué) sans que le surveillant modifie la décision.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R19

La liste des classes affectées est la frontière dure du rôle : hors affectation, consultation et signalement sont refusés, y compris par URL directe.

## Origine et suivi

Blueprint §05-R19, §09 ; V2 fiche « Surveillant » et parcours « Signaler un retard ». Suivi V3 : R19 produit pour examen après R18.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé retard |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages SURV ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Secteur du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Rapprochement des doublons |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Signalements horodatés |
| 28 Exports | Présences de ses classes seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Secteur du jour

<!--ID:SURV-01-->
<!--NAV:Pages surveillant-->

`/school/attendance`

Quelles classes et quels créneaux sont les miens aujourd’hui, et que reste-t-il à signaler ?

## Définition et objectif

Point de départ du surveillant : ses classes affectées et créneaux du jour, absences détectées, signalements en attente de traitement par le surveillant général.

## Parcours et présentation

Cartes par créneau et classe de son secteur, alertes d’appel manquant et d’absence sans signalement.

Recherche et ordre • Horaire croissant.

Informations à afficher • Classes affectées, absences du jour, signalements en attente.

Téléphone • Cartes par créneau, signalement en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Secteur / classe | Lecture | Affectation en vigueur | Hors affectation : absent des choix |
| Créneau | Oui pour signaler | Créneaux du jour de ses classes | Hors créneau refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Appeler une présence | Ouvre l’appel de la classe | Classe affectée seulement |
| Signaler un retard/une absence | Formulaire de signalement | Heure et motif exigés |
| Signaler un incident | Formulaire transmis au R18 | Faits datés |
| Voir le suivi | État de traitement par R18 | Lecture seule |

## Règle de décision

Le surveillant signale ; il ne statue jamais. Tout signalement part au surveillant général avec son contexte complet.

Habilitation • Lire et signaler dans ses classes affectées seulement.

Destinataires • Surveillant général à chaque transmission ; enseignants concernés en copie d’information selon la règle.

## Permissions, cumul et délégations

Frontière dure : classes affectées et créneaux désignés.

## Validation directe et par email

NON APPLICABLE — transmission de terrain.

## Variantes selon la taille

Petite école : toutes les classes du surveillant unique. Grande école : secteur et créneaux restreints.

## Exemple de travail

À 8 h, secteur cour B : 6e B et 5e A à appeler, un retard signalé à 8 h 02 en attente de traitement, un incident de récréation transmis à 10 h 15.

## Erreurs, notifications, historique et mobile

Appel manquant visible jusqu’à saisie. Notifications au R18 à chaque transmission. Historique de ses signalements consultable. Mobile : signalement rapide par carte.

## Contrôles de recette

1. Appeler une classe hors affectation : refus.
2. Signalement transmis : état « en attente » visible sans modification possible du statut.
3. Créneau passé sans appel : alerte nommée.
4. Rejouer les cinq essais communs.

## Continuer vers

- SURV-02 · Appel et signalements

---

# Appel et signalements

<!--ID:SURV-02-->
<!--NAV:Pages surveillant-->

`/school/attendance`

Qui est présent, qui est en retard ou absent, et que transmettre au surveillant général maintenant ?

## Définition et objectif

Saisie des présences pour les classes affectées et formulation des signalements (retard, absence, incident) avec heure, motif communiqué et secteur, transmis au surveillant général pour instruction.

## Parcours et présentation

Liste d’appel par classe avec états par élève, formulaire de signalement rapide, file de ses transmissions et de leurs états.

Recherche et ordre • Ordre de la classe, horaire.

Informations à afficher • Classe, créneau, états, heure, motif communiqué, transmissions.

Téléphone • Liste d’appel tactile par élève.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe et créneau | Oui | Affectation en vigueur | Hors affectation refusé |
| État par élève | Oui | Présent, retard, absent | État hors liste refusé |
| Heure d’arrivée | Si retard | HH:MM du créneau | Incohérente signalée |
| Motif communiqué | Si retard/absence/incident | Texte court de la justification orale ou des faits | Vide refusé pour un incident |
| Secteur | Calculé | Affectation du surveillant | Jamais saisi librement |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider l’appel | Transmet la présence de la classe | Classe affectée seulement |
| Signaler | Envoie retard, absence ou incident horodaté | R18 destinataire unique |
| Corriger avant traitement | Modifie son signalement non encore instruit | Après instruction : complément seulement |
| Voir l’absence du jour | Liste de ses classes | Lecture seule |

## Règle de décision

Choisir son secteur, la classe et le créneau ; noter l’heure et le motif communiqué puis transmettre au surveillant général. Un second signalement du même créneau est rapproché du premier, jamais dupliqué.

Habilitation • Appeler et signaler dans ses classes ; valider seul une absence ou un incident : INTERDIT.

Destinataires • Surveillant général sur chaque transmission ; enseignant de la classe informé selon la règle.

## Permissions, cumul et délégations

Aucun pouvoir de validation ; le cumul R18 traite ses signalements en contexte général séparé.

## Validation directe et par email

NON APPLICABLE — signalement tracé, décision au R18.

## Variantes selon la taille

Petite école : appels de toutes les classes par le surveillant unique. Grande école : créneaux courts par secteur.

## Exemple de travail

Retard de 8 h 02 en 6e B (motif « bus ») transmis à 8 h 03 ; le signalement de l’enseignant pour le même créneau est rapproché du premier avec les deux sources conservées.

## Erreurs, notifications, historique et mobile

Doublon rapproché nommé. Heure incohérente avec le créneau signalée avant envoi. Historique des transmissions. Mobile : appel tactile, signalement en moins d’une minute.

## Contrôles de recette

1. Valider une absence par R19 seul : impossible, bouton absent et refus par URL.
2. Double signalement même créneau : rapprochement avec les deux sources.
3. Corriger après instruction R18 : complément seulement, décision intacte.
4. Rejouer les cinq essais communs.

## Continuer vers

- SURV-01 · Secteur du jour

---

# Annexe — Écrans du surveillant et points de vue R19

<!--ID:SURV-ANNEXE-->
<!--NAV:Pages surveillant-->

| Code | Écran | Point de vue Surveillant |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page SURV-01 ; ses classes seulement |
| BP-SCH-012 | Présences et absences | Page SURV-02 ; appel et signalements |
| BP-SCH-018 | Discipline et vie scolaire | Signalements transmis uniquement, aucune décision |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R20 — Enseignant

# Enseignant

R20 · teacher · Espace portail · Version 3 pour examen

L’enseignant prépare et dispense ses cours dans ses classes et matières affectées : emploi du temps du jour, appel de présence, cahier de texte et contenus, devoirs créés et corrigés, évaluations et notes saisies puis soumises à la validation pédagogique, communication autorisée avec les familles de ses élèves. Hors classe affectée ou période verrouillée, la saisie est interdite.

## Identité du rôle

| Élément | Définition pour R20 |
|---|---|
| Numéro et identifiant | R20 · `teacher` |
| Espace | Portail (`/portal/teacher`) |
| Objectif principal | Enseigner ses classes affectées avec des traces exactes : appel, contenus, devoirs, notes soumises |
| Supérieur éventuel | Directeur pédagogique (R11) |
| Collaborateurs | Surveillant général (présences), secrétaire, autres enseignants de la classe |
| Relations externes | Élèves de ses classes ; parents via la messagerie autorisée |

## Responsabilités

- **Principales** : préparer et dispenser cours, cahier de texte et ressources de ses classes ; prendre les présences aux créneaux affectés ; créer devoirs et contenus, suivre les rendus et corriger avec retours ; saisir évaluations et notes (distinguer absence et zéro), soumettre les séries à la validation ; communiquer dans ses conversations autorisées ; signaler les incidents de classe au surveillant général.
- **Secondaires** : conseils de classe (appréciations), remplacement ponctuel tracé quand il est désigné remplaçant.
- **Cumulable** avec un rôle local (R11, surveillant) : contextes séparés ; ses notes comme enseignant ne sont pas validées par lui-même en contexte R11 sans le visa prévu.
- **Interdits** : valider seul ses notes pour publication, accéder aux élèves hors classes affectées, accéder aux finances complètes, gérer la RH, saisir en période verrouillée.

## Cycle de vie du rôle

Affectation aux classes et matières par le directeur pédagogique ; activation seulement avec au moins une affectation ; fin d’affectation = perte immédiate des classes concernées (ses saisies passées restent au journal) ; suspension/révocation par l’autorité de nomination.

## Première connexion

Arrivée sur le tableau de bord enseignant : classes du jour et emploi du temps, devoirs à corriger, notes à saisir, messages non lus, absences non signalées de ses créneaux.

## Navigation complète

Tableau de bord, Mes classes, Emploi du temps enseignant, Appel et présences, Devoirs et contenus, Cahier de texte, Évaluations et notes, Messagerie enseignant, Mes documents, Mon profil.

## Organisation selon la taille de l’école

- **Petite école** : l’enseignant tient plusieurs matières et classes ; mêmes frontières d’affectation.
- **École moyenne** : classes spécialisées par matière.
- **Grande école** : remplacements fréquents tracés, corrections en file par échéance.

## Le cas filé DEMO1

Youssef, enseignant de mathématiques en 6e A et 5e B : il crée l’évaluation du chapitre 3 pour la 6e A, saisit les notes en distinguant une absence d’un zéro, soumet la série au directeur pédagogique ; après validation et publication, chaque élève reçoit son résultat individuel. Un devoir rendu en retard est corrigé avec retour daté ; l’élève hors classe tenté en saisie est refusé.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes classes et emploi du temps | AUTORISÉ (affectées) | NON APPLICABLE | INTERDIT | INTERDIT | INTERDIT | CONDITIONNEL (sa classe) |
| Appel et présences | AUTORISÉ | Appeler : AUTORISÉ | CONDITIONNEL (avant consolidation du jour) | Confirmer son appel : AUTORISÉ | INTERDIT | CONDITIONNEL (sa classe) |
| Cahier de texte et contenus | AUTORISÉ | AUTORISÉ | CONDITIONNEL (séances de ses classes) | Publier un contenu : AUTORISÉ | Retirer avant séance : CONDITIONNEL | CONDITIONNEL |
| Devoirs et corrections | AUTORISÉ | Créer : AUTORISÉ | CONDITIONNEL (avant échéance de rendu) | Corriger : AUTORISÉ | Annuler un devoir non rendu : CONDITIONNEL | CONDITIONNEL |
| Évaluations et notes | AUTORISÉ | Saisir : AUTORISÉ | CONDITIONNEL (avant soumission) | Soumettre : AUTORISÉ ; valider seul : INTERDIT | INTERDIT | CONDITIONNEL (ses séries) |
| Messagerie autorisée | AUTORISÉ (ses conversations) | Écrire : AUTORISÉ | CONDITIONNEL | INTERDIT | Archiver : CONDITIONNEL | INTERDIT |
| Documents personnels | AUTORISÉ | AUTORISÉ | AUTORISÉ | NON APPLICABLE | AUTORISÉ | AUTORISÉ (les siens) |
| Élèves hors classes, finances, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

La validation des séries par la direction pédagogique suit les canaux configurés de l’école ; la soumission de l’enseignant est directe dans l’écran. Appel, contenus et corrections courants : directs et horodatés.

## Décision, exécution et notification

Créer une évaluation → saisir en distinguant absence et zéro → soumettre la série → validation R11 → publication individuelle aux élèves concernés. Une correction après soumission rouvre la série en nouvelle version avant validation.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R20

- Remplacement : un enseignant remplaçant reçoit une affectation ponctuelle datée créant exactement les mêmes frontières (classes, matières, créneaux) ; la fin de l’affectation retire l’accès.
- Les parents du portail R26 voient les résultats publiés seulement ; l’enseignant ne publie jamais directement à un parent une note non validée.

## Origine et suivi

Blueprint §05-R20, §09 ; V2 fiche « Enseignant » et parcours « Évaluer une classe ». Suivi V3 : R20 produit pour examen après R25 dans l’enchaînement documentaire (ordre de mission : R20 avant R21, contenu inchangé).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé évaluation |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ENS ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Tableau enseignant |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de soumission |
| 19 Calculs | Barèmes et distinction absence/zéro |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Deux interrupteurs ; rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Séries soumises et versions |
| 28 Exports | Ses classes seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Tableau enseignant, classes et agenda

<!--ID:ENS-01-->
<!--NAV:Pages enseignant-->

`/portal/teacher`

Quelles classes aujourd’hui, quels devoirs à corriger et quelles notes à saisir avant l’échéance ?

## Définition et objectif

Point de départ quotidien : emploi du temps du jour dans ses classes affectées, fils de corrections et de saisies, messages non lus, absences non signalées de ses créneaux.

## Parcours et présentation

Cartes classes du jour avec matières et salles, files devoirs à corriger et notes à saisir par échéance, messages récents.

Recherche et ordre • Horaire croissant ; files par échéance.

Informations à afficher • Mes classes, présences du jour, devoirs à corriger, notes à saisir, messages non lus.

Téléphone • Cartes par classe et créneau.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe / créneau | Lecture | Affectations en vigueur | Classe retirée : absente des choix |
| Remplacement | Si désigné | Affectation ponctuelle datée | Hors date : accès refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une classe | Élèves, contenus, devoirs de la classe | Affectée seulement |
| Aller à l’appel | Appel du créneau | Créneau de son emploi du temps |
| Voir les corrections | File des rendus par devoir | Échéances affichées |

## Règle de décision

Un élève hors classe ou une période verrouillée interdit la saisie partout dans le portail.

Habilitation • Ses classes et matières affectées seulement.

Destinataires • Interne ; élèves et parents seulement via publications et messages autorisés.

## Permissions, cumul et délégations

Le remplacement crée une affectation datée aux mêmes frontières ; la fin de l’affectation coupe l’accès.

## Validation directe et par email

NON APPLICABLE — consultation ; les soumissions suivent leurs pages.

## Variantes selon la taille

Petite école : l’enseignant tient tout son emploi du temps. Grande école : remplacements fréquents tracés.

## Exemple de travail

Mardi : 6e A mathématiques à 8 h, 5e B à 10 h ; 14 rendus à corriger pour jeudi, série de notes à saisir pour vendredi ; un message parent non lu dans sa conversation de 6e A.

## Erreurs, notifications, historique et mobile

Classe retirée en cours d’année : disparaît des files dès l’actualisation. Notifications de rendus et de rappels de saisie. Mobile : cartes par créneau.

## Contrôles de recette

1. Classe hors affectation par URL : refus sans aucun élève affiché.
2. Fin de remplacement à minuit : accès coupé au créneau suivant.
3. Files égales aux échéances réelles des devoirs et séries.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Enseignant (teacher), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Note

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Matiere | Obligatoire | Saisie requise avant soumission |

| Evaluation | Obligatoire | Saisie requise avant soumission |

| Valeur | Obligatoire | Saisie requise avant soumission |

| Periode | Obligatoire | Saisie requise avant soumission |

| Commentaire | Facultatif | Saisie optionnelle |



## Devoir

| Champ | Nature | Regle |
|---|---|---|

| Titre | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Date de rendu | Obligatoire | Saisie requise avant soumission |

| Description | Obligatoire | Saisie requise avant soumission |

| Piece jointe | Facultatif | Saisie optionnelle |



## Presence

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Statut | Obligatoire | Saisie requise avant soumission |

| Justificatif | Facultatif | Saisie optionnelle |



## Seance

| Champ | Nature | Regle |
|---|---|---|

| Matiere | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Heure | Obligatoire | Saisie requise avant soumission |

| Contenu | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- ENS-02 · Appel et cahier de texte
- ENS-03 · Devoirs et contenus

---

# Appel et cahier de texte

<!--ID:ENS-02-->
<!--NAV:Pages enseignant-->

`/portal/teacher/attendance` · Cahier de texte

Qui est présent à ce créneau, et que s’est-il passé dans la séance pour la classe suivante ?

## Définition et objectif

Appel des présences de ses créneaux et cahier de texte par séance : contenus dispensés, devoirs annoncés, incidents de classe signalés au surveillant général.

## Parcours et présentation

Liste d’appel par classe et créneau, séance de cahier de texte avec contenu et pièces, historique par classe.

Recherche et ordre • Créneau croissant ; classe pour l’historique.

Informations à afficher • Classe, créneau, états, retard/absence justifiée déclarée, contenu de séance, pièces.

Téléphone • Appel tactile par élève ; séance en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| État par élève | Oui | Présent, retard, absent | État inconnu refusé |
| Motif déclaré | Si retard/absence connue | Texte court de la justification communiquée | Vide accepté seulement comme « non communiqué » nommé |
| Contenu de séance | Oui pour clore | Thème, activités, pièces | Séance vide signalée |
| Incident de classe | Si applicable | Faits datés transmis au R18 | Décision jamais prise ici |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Valider l’appel | Confirme les présences du créneau | Classe affectée et créneau en cours ou rattrapage tracé |
| Corriger un état | Avant consolidation du jour, avec motif | Après transmission R18 : complément seulement |
| Remplir le cahier de texte | Consigne la séance et ses pièces | Visible aux élèves et parents de la classe selon la règle |
| Signaler un incident | Transmet au surveillant général | Aucune sanction décidée ici |

## Règle de décision

L’appel manifeste la présence constatée par l’enseignant au créneau ; les justificatifs familiaux sont statués par le surveillant général, pas par l’enseignant.

Habilitation • Appeler et consigner ses créneaux seulement.

Destinataires • Surveillant général sur les absences/incidents ; classe concernée sur le cahier de texte publié.

## Permissions, cumul et délégations

Le remplaçant appelle avec son affectation ponctuelle ; ses saisies sont attribuées à son identité réelle.

## Validation directe et par visa du contenu

Appel direct horodaté ; le cahier de texte est visible selon la règle de publication de l’école.

## Variantes selon la taille

Petite école : appel et cahier du même enseignant-titulaire. Grande école : remplacements fréquents tracés par créneau.

## Exemple de travail

6e A 8 h : 24 présents, 1 retard (motif « bus »), 1 absent (motif non communiqué) ; cahier de texte « fractions — exercices 1 à 4 » publié à la classe et aux parents liés.

## Erreurs, notifications, historique et mobile

État corrigé après consolidation : complément tracé, jamais d’écrasement. Notifications d’absence au R18. Historique des séances. Mobile : appel en une main.

## Contrôles de recette

1. Appeler une classe non affectée : refus complet.
2. Corriger un absent en retard après transmission : complément daté, original conservé.
3. Cahier de texte d’une séance future publié par anticipation erronée : refus par la date du créneau.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-03 · Devoirs et contenus
- ENS-04 · Évaluations et notes

---

# Devoirs et contenus

<!--ID:ENS-03-->
<!--NAV:Pages enseignant-->

`/portal/teacher/homework`

Quel devoir est publié, qui a rendu, et quelles corrections restent à rendre aux élèves ?

## Définition et objectif

Création des devoirs et contenus par classe affectée : consignes, échéances, pièces, suivi des rendus, corrections avec retours individualisés publiés aux élèves concernés.

## Parcours et présentation

Liste des devoirs par classe avec états de rendu, détail d’un devoir avec rendus et corrections, historique.

Recherche et ordre • Échéance croissante ; classe.

Informations à afficher • Classe, devoir, échéance, rendus, corrections, retours.

Téléphone • Cartes par devoir ; correction en une colonne.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe et matière | Oui | Affectées de l’enseignant | Hors affectation refusé |
| Consigne | Oui | Texte et pièces autorisées | Vide refusée |
| Échéance | Oui | Date/heure futures à la création | Passée refusée hors rattrapage |
| Rendu élève | Lecture | Fichier déposé par l’élève | Retard nommé, jamais masqué |
| Correction | À la correction | Note éventuelle du barème et retour | Retour vide si correction publiée refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer un devoir | Publie la consigne à la classe | Aucun élève hors classe destinataire |
| Voir les rendus | Liste des dépôts datés | Retards nommés |
| Corriger et retourner | Publie le retour à l’élève concerné | Note seulement si le barème du devoir le prévoit |
| Prolonger une échéance | Nouvelle date tracée pour la classe ou un élève nommé | Historique conservé |

## Règle de décision

Un devoir n’est visible que par les élèves de la classe affectée ; la correction est publiée à l’élève destinataire seulement.

Habilitation • Créer et corriger dans ses classes et matières.

Destinataires • Élèves de la classe pour consignes ; chaque élève pour son retour.

## Permissions, cumul et délégations

Les contenus partagés entre enseignants restent dans leurs classes ; aucun accès aux classes d’un collègue sans affectation.

## Validation directe et par email

Publication de consigne directe tracée ; les notes éventuelles du devoir suivent le circuit des évaluations quand elles comptent pour la moyenne.

## Variantes selon la taille

Petite école : devoirs de toutes les classes de l’enseignant unique. Grande école : files de corrections par échéance.

## Exemple de travail

Devoir de fractions pour le 16/01/2027 : 24 rendus sur 26, 2 en retard nommés ; corrections publiées élève par élève avec retour écrit et, pour 1 rendu, demande de refaire une partie.

## Erreurs, notifications, historique et mobile

Dépôt élève corrompu signalé à l’enseignant sans correction fantôme. Notifications de rendus. Historique des versions de consignes. Mobile : corrections en cartes.

## Contrôles de recette

1. Publier un devoir à une classe non affectée : refus.
2. Retour publié à un mauvais élève : impossible par construction (destinataire lié au rendu).
3. Prolongation : nouvelle échéance datée, ancienne conservée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-04 · Évaluations et notes

---

# Évaluations et notes

<!--ID:ENS-04-->
<!--NAV:Pages enseignant-->

`/portal/teacher/grades`

Quelles notes saisir, comment distinguer absence et zéro, et quelle série soumettre ?

## Définition et objectif

Saisie des évaluations et notes de ses classes et matières : barèmes respectés, absence distinguée du zéro, séries complètes soumises à la validation du directeur pédagogique avant toute publication.

## Parcours et présentation

Évaluations par classe et période avec barèmes, grille de saisie par élève, état de complétude, soumission de série.

Recherche et ordre • Période, classe, matière.

Informations à afficher • Évaluation, barème, coefficient, notes, absents, complétude, état de soumission.

Téléphone • Grille de saisie simplifiée par élève, complétude toujours visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Évaluation | Oui | Classe, matière, date, barème | Hors affectation refusé |
| Note | Oui par élève évalué | Dans le barème | Hors barème refusée au champ |
| Absent à l’évaluation | Distinct du zéro | État « absent » motivé si connu | Zéro par défaut interdit |
| Période | Lecture | Ouverte à la saisie | Verrouillée : saisie interdite nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Saisir les notes | Enregistre en brouillon de série | Hors barème bloqué ligne par ligne |
| Marquer un absent | État distinct sans note | Jamais converti en zéro |
| Soumettre la série | Transmet au directeur pédagogique | Complétude vérifiée avant envoi |
| Corriger après retour | Nouvelle version de série | L’ancienne soumission reste au journal |

## Règle de décision

Créer une évaluation pour une classe et une matière affectées ; saisir les notes en distinguant absence et zéro ; soumettre la série à la direction pédagogique. Après validation et publication, chaque élève reçoit son résultat individuel. Valider seul ses notes pour publication est interdit quand le visa est requis.

Habilitation • Saisir et soumettre dans ses classes ; valider : le directeur pédagogique.

Destinataires • Direction pédagogique à la soumission ; élèves et parents liés seulement après publication validée.

## Permissions, cumul et délégations

En cumul R11, la validation de ses propres séries suit la règle de séparation de l’école et reste tracée en deux contextes.

## Validation directe et par email

Soumission directe ; validation R11 selon les canaux configurés de l’école.

## Variantes selon la taille

Petite école : séries courtes soumises au directeur-enseignant lui-même vu sous l’autre contexte. Grande école : soumissions par période et par classe.

## Exemple de travail

Évaluation de mathématiques /20 en 6e A : 24 notes saisies, 1 absent marqué distinctement, 1 zéro réel ; série soumise complète, validée, publiée — chaque élève voit son seul résultat.

## Erreurs, notifications, historique et mobile

Note hors barème refusée sans perdre la grille. Notifications de soumission et de retours. Historique des versions de séries. Mobile : saisie par élève avec complétude visible.

## Contrôles de recette

1. Saisir 21/20 : refus au champ, ligne conservée pour correction.
2. Absent converti en zéro par défaut : impossible par construction.
3. Publier sa série sans validation requise : bouton absent, refus par URL.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-01 · Tableau enseignant

---

# Messagerie, documents et profil

<!--ID:ENS-05-->
<!--NAV:Pages enseignant-->

`/portal/teacher/messages` · Mes documents · Mon profil

Quelles conversations sont les miennes, quels documents partagés sont les miens, et que dois-je garder à jour ?

## Définition et objectif

Communications autorisées avec les familles de ses élèves et les collègues, documents et ressources personnels de préparation, profil professionnel et disponibilités déclarées.

## Parcours et présentation

Conversations par classe et famille liée, documents par classe ou personnels, profil avec matières et disponibilités.

Recherche et ordre • Date décroissante pour les messages.

Informations à afficher • Conversation, correspondants autorisés, documents, profil.

Téléphone • Cartes par conversation.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Correspondant | Oui | Famille d’un élève de ses classes ou collègue | Hors classes refusé |
| Pièce jointe | Non | Ressources autorisées pour le destinataire | Pièce d’une autre classe refusée |
| Disponibilité | Si déclarée | Créneaux de l’école | Passée refusée |
| Document personnel | À la création | Personnel ou partagé à la classe nommée | Partage plus large refusé sans droit |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Écrire | Message dans la conversation autorisée | Destinataires liés seulement |
| Joindre une ressource | Pièce pour la classe ou la personne | Droits du destinataire revérifiés |
| Déclarer une disponibilité | Alimente les remplacements | Dates futures |
| Archiver une conversation | Hors fils courants | Historique conservé |

## Règle de décision

Communiquer avec les familles via le portail dans ses conversations liées uniquement ; aucune donnée d’un autre élève ne transite par ces échanges.

Habilitation • Échanger dans ses périmètres affectés seulement.

Destinataires • Correspondants nommés des conversations.

## Permissions, cumul et délégations

Aucun accès aux conversations des collègues ni aux familles hors classes.

## Validation directe et par email

Envois directs tracés ; les contenus engageant la direction suivent leurs visas propres.

## Variantes selon la taille

Petite école : messagerie unique de l’enseignant polyvalent. Grande école : conversations par classe et par matière.

## Exemple de travail

Message à la famille d’un élève de 6e A au sujet d’un devoir manquant : conversation liée à l’élève, aucun autre élève nommé, pièce jointe limitée à la consigne.

## Erreurs, notifications, historique et mobile

Correspondant hors classes refusé avant envoi. Historique des conversations conservé selon les règles de l’école. Mobile : fils en cartes.

## Contrôles de recette

1. Écrire à la famille d’un élève d’une autre classe : refus.
2. Joindre un document d’une autre classe : refusé.
3. Disponibilité passée refusée.
4. Rejouer les cinq essais communs.

## Continuer vers

- ENS-01 · Tableau enseignant

---

# Annexe — Écrans enseignant et points de vue R20

<!--ID:ENS-ANNEXE-->
<!--NAV:Pages enseignant-->

| Code | Écran | Point de vue Enseignant |
|---|---|---|
| BP-PRT-001 | Tableau de bord enseignant | Page ENS-01 |
| BP-PRT-002 | Mes classes | Classes affectées et élèves |
| BP-PRT-003 | Emploi du temps enseignant | Ses créneaux et remplacements datés |
| BP-PRT-004 | Appel et présences | Page ENS-02 |
| BP-PRT-005 | Devoirs et contenus | Page ENS-03 |
| BP-PRT-006 | Évaluations et notes | Page ENS-04 |
| BP-PRT-007 | Messagerie enseignant | Page ENS-05 |
| BP-PRT-008 | Cahier de texte | Page ENS-02 |
| BP-PRT-009 | Mes documents enseignant | Page ENS-05 |
| BP-PRT-010 | Mon profil enseignant | Page ENS-05 |
| BP-SCH-001 | Tableau de bord établissement | Vues de ses classes seulement |
| BP-SCH-002 | Classes | Ses classes affectées |
| BP-SCH-003 | Matières | Ses matières affectées |
| BP-SCH-005 | Évaluations | Ses épreuves créées |
| BP-SCH-009 | Compétences | Référentiels de ses cycles |
| BP-SCH-012 | Présences et absences | Ses appels de créneaux |
| BP-SCH-039 | Notes et bulletins | Ses séries soumises |
| BP-SCH-040 | Devoirs | Ses devoirs publiés |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R21 — Personnel administratif et technique

# Personnel administratif et technique

R21 · staff · Espace établissement · Version 3 pour examen

Le personnel administratif et technique exécute les missions qui lui sont attribuées dans l’espace de travail : ouvrir une tâche, signaler un blocage ou joindre la preuve du travail effectué, notifier le demandeur qui clôture ou demande une reprise. Une tâche ne confère aucun accès implicite au dossier dont elle parle.

## Identité du rôle

| Élément | Définition pour R21 |
|---|---|
| Numéro et identifiant | R21 · `staff` |
| Espace | Établissement (`/school/workspace`) |
| Objectif principal | Exécuter les tâches assignées dans le périmètre des documents autorisés, avec preuves et comptes rendus vérifiables |
| Supérieur éventuel | Demandeur des tâches (directeur, secrétaire, administrateur) |
| Collaborateurs | Secrétaire, administrateur, enseignants et autres personnels des missions |
| Relations externes | Aucune directe hors l’école sauf mission expresse tracée |

## Responsabilités

- **Principales** : accomplir les tâches assignées avant l’échéance ; signaler un blocage avec motif au lieu de laisser expirer silencieusement ; joindre les preuves du travail (documents autorisés, photos de réalisation si la mission l’exige, comptes rendus) ; participer aux workflows comme exécutant.
- **Secondaires** : signaler les dysfonctionnements d’équipement ou de locaux rencontrés en mission.
- **Cumulable** avec un rôle de service (transport, cantine…) : les missions restent tracées par tâche.
- **Interdits** : accéder aux notes et présences élèves, gérer les finances, gérer la RH, ouvrir un dossier parce qu’une tâche y fait référence, valider son propre travail.

## Cycle de vie du rôle

Attribution par le directeur ou l’administrateur avec missions types ; activation ; suspension/révocation par la même autorité — les tâches ouvertes sont réaffectées ; champs obligatoires (compte rendu, preuve) exigés à la clôture.

## Première connexion

Arrivée sur l’espace de travail : mes tâches par échéance, documents récents mis à disposition, notifications de workflow, échéances proches.

## Navigation complète

Tableau de bord personnel, Espace de travail, Mes tâches. Aucun module métier au-delà des documents joints aux missions.

## Organisation selon la taille de l’école

- **Petite école** : personnel polyvalent, missions simples de l’Owner.
- **École moyenne** : missions par service technique.
- **Grande école** : files par équipe avec superviseurs demandeurs.

## Le cas filé DEMO1

Mission « réparer l’éclairage du couloir B avant le 20/01/2027 » attribuée à un technicien : il ouvre la tâche, vérifie l’échéance, signale un blocage (ampoules en rupture) avec référence du stock, puis joint la photo de l’installation terminée ; le secrétaire demandeur réceptionne et clôture. La tâche ne lui a donné accès à aucun dossier d’élève.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes tâches | AUTORISÉ | NON APPLICABLE | CONDITIONNEL (avancement, blocages) | INTERDIT (réception au demandeur) | INTERDIT | CONDITIONNEL (mes tâches) |
| Documents des missions | AUTORISÉ (joints seulement) | Ajouter des preuves : AUTORISÉ | CONDITIONNEL (ses pièces) | INTERDIT | Retirer sa pièce avant réception : CONDITIONNEL | INTERDIT |
| Espace de travail partagé | AUTORISÉ (espaces autorisés) | Dans l’espace autorisé : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Logistique/activités (missions) | CONDITIONNEL (mission en cours) | Signalements : AUTORISÉ | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Notes, finances, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE — exécution de tâches, aucun visa propre. Les validations vivent chez les demandeurs.

## Décision, exécution et notification

Attribuée → En cours → Blocquée (motivée) → Réalisée avec preuves → Réceptionnée ou renvoyée en reprise. Le demandeur seul clôture.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R21

Aucun arbitrage nouveau ; la frontière « une tâche ne confère aucun accès implicite » est la règle cardinale.

## Origine et suivi

Blueprint §05-R21, §09 ; V2 fiche « Personnel » et parcours « Exécuter une tâche ». Suivi V3 : R21 produit pour examen après R20 dans l’ordre de mission (R21 après R19 dans le présent enchaînement documentaire, sans écart de contenu).

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé mission |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages ST ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Espace de travail |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de signalement |
| 19 Calculs | NON APPLICABLE — aucun calcul métier (justifié) |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Tâches et preuves |
| 28 Exports | Mes tâches seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Espace de travail

<!--ID:ST-01-->
<!--NAV:Pages personnel-->

`/school/workspace`

Quelles missions me sont attribuées, pour quand, avec quels documents autorisés ?

## Définition et objectif

Réception des tâches et documents de mission : échéances, pièces autorisées jointes, signalements de blocage et preuves à produire.

## Parcours et présentation

Files par échéance (retard, aujourd’hui, à venir), documents récents des missions, notifications de workflow.

Recherche et ordre • Échéance croissante.

Informations à afficher • Mes tâches, documents récents, notifications, échéances.

Téléphone • Cartes par tâche, action principale visible.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Tâche ouverte | Lecture | Attribuée à la personne | Tâche d’autrui absente des choix |
| Échéance | Lecture | Date du demandeur | Échue nommée en alerte |
| Pièce de mission | Selon la tâche | Documents autorisés joints | Pièce hors mission refusée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une tâche | Détail et pièces autorisées | Aucun accès implicite de plus |
| Signaler un blocage | Motif daté au demandeur | Tâche conservée ouverte |
| Joindre une preuve | Pièce versée à la tâche | Types autorisés seulement |
| Demander une reprise | Renvoie au demandeur après clôture refusée | Historique conservé |

## Règle de décision

Une tâche ne confère aucun accès implicite au dossier dont elle parle : seuls les documents joints à la mission sont ouvrables.

Habilitation • Lire et exécuter ses tâches ; valider : le demandeur.

Destinataires • Demandeur à chaque signalement et à la réalisation.

## Permissions, cumul et délégations

Aucun pouvoir de validation ; le cumul de service reste tracé par mission.

## Validation directe et par email

NON APPLICABLE — exécution tracée.

## Variantes selon la taille

Petite école : missions simples. Grande école : files par équipe.

## Exemple de travail

Mission éclairage couloir B : ouverte avec échéance du 20/01, blocage « ampoules en rupture » signalé le 15/01, preuve photo jointe le 19/01, réceptionnée le 20/01.

## Erreurs, notifications, historique et mobile

Tâche échue visible jusqu’à réception. Notifications au demandeur à chaque transition. Historique complet. Mobile : cartes, preuves en photo.

## Contrôles de recette

1. Tâche référençant un dossier élève : accès refusé hors pièce jointe autorisée.
2. Blocage signalé : demandeur notifié, tâche toujours ouverte.
3. Réalisation sans preuve requise : clôture impossible côté demandeur.
4. Rejouer les cinq essais communs.

## Continuer vers

- ST-02 · Exécuter une tâche

---

# Exécuter une tâche

<!--ID:ST-02-->
<!--NAV:Pages personnel-->

`/school/tasks` (mes tâches)

Comment avancer, prouver et transmettre sans jamais outrepasser la mission ?

## Définition et objectif

Traitement quotidien des tâches assignées : avancement, blocages argumentés, preuves jointes, compte rendu au demandeur qui clôture ou demande une reprise.

## Parcours et présentation

Détail de tâche avec instructions du demandeur, zone de travail et de preuves, historique des échanges.

Recherche et ordre • Échéance, état.

Informations à afficher • Tâche, instructions, échéance, pièces, échanges, état.

Téléphone • Détail empilé, preuve en photo directe.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Avancement | Oui | En cours, bloquée, réalisée | Transition illégale refusée |
| Motif de blocage | Oui si bloquée | Texte daté au demandeur | Blocage silencieux impossible |
| Preuve | Oui pour réaliser | Photo, document ou compte rendu selon la mission | Réalisation sans preuve refusée |
| Compte rendu | À la transmission | Texte court du résultat | Vide refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Démarrer | Passe la tâche en cours | Une seule fois par reprise |
| Signaler un blocage | Transmet le motif au demandeur | Réaffectation possible par le demandeur |
| Joindre une preuve | Verse la pièce à la tâche | Types autorisés seulement |
| Transmettre pour réception | Soumet le résultat au demandeur | Aucune auto-clôture |

## Règle de décision

Ouvrir une mission attribuée et vérifier la date limite ; signaler un blocage ou joindre la preuve ; notifier le demandeur qui clôture ou demande une reprise.

Habilitation • Exécuter ses tâches seulement.

Destinataires • Demandeur à chaque transition de fond.

## Permissions, cumul et délégations

Aucune validation propre ; la mission ne donne aucun droit métier nouveau.

## Validation directe et par email

NON APPLICABLE — la réception est l’acte du demandeur.

## Variantes selon la taille

Petite école : missions directes de l’Owner. Grande école : workflows multi-exécutants tracés par étape.

## Exemple de travail

Tâche « préparer la salle d’examen » : démarrée à 7 h, blocage aucun, photos des rangées jointes à 7 h 40, transmise et réceptionnée avant 8 h.

## Erreurs, notifications, historique et mobile

Preuve interdite (donnée d’élève) refusée au téléversement. Historique complet des transitions. Mobile : photo directe et boutons larges.

## Contrôles de recette

1. Clôturer soi-même sa tâche : impossible, réception au demandeur.
2. Téléverser une note d’élève comme « preuve » : refusé.
3. Reprise demandée : même référence, historique enchaîné.
4. Rejouer les cinq essais communs.

## Continuer vers

- ST-01 · Espace de travail

---

# Annexe — Écrans du personnel et points de vue R21

<!--ID:ST-ANNEXE-->
<!--NAV:Pages personnel-->

| Code | Écran | Point de vue Personnel |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Ses tâches et échéances seulement |
| BP-SCH-048 | Logistique et équipements | Missions techniques en cours |
| BP-SCH-049 | Activités parascolaires | Missions d’appui éventuelles |
| BP-SCH-058 | Tâches de l’établissement | Page ST-02 |
| BP-SCH-059 | Espace de travail (Workspace) | Page ST-01 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R22 — Responsable transport

# Responsable transport

R22 · transport_manager · Espace établissement · Version 3 pour examen

Le responsable transport organise les trajets de bout en bout : lignes et arrêts dans les deux sens, horaires, véhicules et chauffeurs avec capacités, affectation des élèves avec liste d’attente quand la capacité est atteinte, pointage des montées et descentes, incidents de trajet, communication aux familles et transmission du service facturable à la finance.

## Identité du rôle

| Élément | Définition pour R22 |
|---|---|
| Numéro et identifiant | R22 · `transport_manager` |
| Espace | Établissement (`/school/logistics/transport`) |
| Objectif principal | Chaque élève transporté est affecté à une place, pointé à la montée et à la descente, sans jamais dépasser la capacité d’un véhicule |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Chauffeurs, secrétaire, finance (tarification), familles |
| Relations externes | Familles pour horaires et incidents ; prestataires véhicules via la direction |

## Responsabilités

- **Principales** : gérer lignes, arrêts, sens aller/retour et horaires ; affecter les élèves dans les capacités disponibles ou en liste d’attente datée ; suivre chauffeurs et véhicules (disponibilités, capacités) ; assurer le pointage montée-descente et le rapprochement des absences d’embarquement ; enregistrer et transmettre les incidents ; communiquer horaires et changements aux familles ; transmettre les services facturables (tarifs configurés côté finance) sans émettre lui-même les factures familles hors son droit.
- **Interdits** : dépasser une capacité de véhicule, accéder aux finances complètes hors facturation transport, gérer notes et RH, publier un horaire sans le transmettre aux familles concernées.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des lignes et pointages du jour ; champs obligatoires (arrêt, sens, capacité) exigés à chaque affectation.

## Première connexion

Arrivée sur le transport : lignes du jour, élèves transportés, chauffeurs actifs, incidents, pointages en attente.

## Navigation complète

Tableau de bord, Transport scolaire (lignes, arrêts, affectations, chauffeurs, véhicules, pointages, incidents).

## Organisation selon la taille de l’école

- **Petite école** : une ou deux lignes gérées par l’Owner ou le secrétaire.
- **École moyenne** : R22 dédié, chauffeurs salariés ou prestataires suivis.
- **Grande école** : lignes par secteur, remplacements de chauffeurs préparés.

## Le cas filé DEMO1

Ligne « Nord — Gare » (aller le matin, retour le soir), véhicule 32 places : 30 élèves affectés, 2 places restantes. Une 33e demande est mise en liste d’attente datée au lieu d’être affectée en dépassement ; la famille est informée, la finance ne reçoit le service facturable qu’après affectation confirmée. À 7 h 41, le pointage de montée manque pour un élève : alerte au chauffeur puis à la famille selon la procédure de l’école, sans écriture rétroactive silencieuse.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Lignes, arrêts, horaires | AUTORISÉ | AUTORISÉ | CONDITIONNEL (version datée, familles notifiées) | Publier un horaire : AUTORISÉ | Archiver une ligne : CONDITIONNEL | AUTORISÉ |
| Affectations élèves | AUTORISÉ | AUTORISÉ | CONDITIONNEL (capacité revérifiée) | Confirmer : AUTORISÉ | Désaffecter avec motif : CONDITIONNEL | AUTORISÉ |
| Chauffeurs et véhicules | AUTORISÉ | AUTORISÉ | AUTORISÉ | Affecter un chauffeur à une ligne : AUTORISÉ | INTERDIT (retrait daté) | CONDITIONNEL |
| Pointages montée-descente | AUTORISÉ | Pointer : AUTORISÉ | CONDITIONNEL (correction tracée) | Rapprocher le jour : AUTORISÉ | INTERDIT | AUTORISÉ |
| Incidents de trajet | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (instruction) | Clore : CONDITIONNEL | INTERDIT | AUTORISÉ |
| Facturation transport | CONDITIONNEL (services transmis) | Transmettre : AUTORISÉ | INTERDIT | INTERDIT (finance émet) | INTERDIT | CONDITIONNEL |
| Notes, finances complètes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Changements d’horaires structurants et affectations en masse : confirmation directe avec récapitulatif des familles touchées ; visa seulement si la politique de l’école l’impose. Le pointage quotidien est direct et horodaté.

## Décision, exécution et notification

Affectation confirmée → famille informée des horaires → service transmis à la finance → pointages quotidiens → incidents instruits. Une capacité atteinte bascule en liste d’attente datée, jamais en dépassement.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R22

Aucun arbitrage nouveau ; les tarifs de transport vivent côté finance (grilles), R22 transmet les services.

## Origine et suivi

Blueprint §05-R22, §09 ; V2 fiche « Responsable transport » et parcours « Affecter un élève au transport ». Suivi V3 : R22 produit pour examen après R21.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé capacité |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages TR ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Pilotage transport |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’affectation |
| 19 Calculs | Capacités et places restantes |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Pointages et incidents |
| 28 Exports | Listes et incidents |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Pilotage transport

<!--ID:TR-01-->
<!--NAV:Pages transport-->

`/school/logistics/transport`

Quelles lignes tournent aujourd’hui, qui est pointé, et quel incident ou pointage manquant suivre ?

## Définition et objectif

Vue du jour : lignes et véhicules en service, élèves transportés, chauffeurs actifs, incidents, pointages en attente ou manquants.

## Parcours et présentation

Cartes par ligne avec capacité restante, file des pointages manquants, incidents ouverts.

Recherche et ordre • Horaire de départ croissant.

Informations à afficher • Lignes, élèves transportés, chauffeurs, incidents, pointages.

Téléphone • Cartes par ligne, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ligne / sens | Lecture | Aller et retour datés | Sens absent nommé |
| Véhicule | Lecture | Affecté du jour | Sans véhicule : alerte |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir une ligne | Arrêts, affectés, pointages | Capacité affichée |
| Traiter un pointage manquant | Relance chauffeur puis famille selon la procédure | Jamais d’écriture rétroactive silencieuse |
| Enregistrer un incident | Dossier daté transmis | Familles concernées informées |

## Règle de décision

Un pointage manquant est une alerte à traiter, pas une absence déduite : seul le chauffeur ou le responsable confirme la montée réelle.

Habilitation • Piloter le transport de l’école.

Destinataires • Chauffeurs et familles concernées selon les écrans.

## Permissions, cumul et délégations

Capacité des véhicules comme borne dure.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien horodaté.

## Variantes selon la taille

Petite école : une ligne suivie par l’Owner. Grande école : lignes par secteur.

## Exemple de travail

À 7 h 41, pointage manquant pour un élève de la ligne Nord : chauffeur joint, élève en fait absent ce jour-là, pointage corrigé avec motif et horodatage conservés.

## Erreurs, notifications, historique et mobile

Pointage manquant visible jusqu’à traitement. Notifications aux chauffeurs et familles. Historique des trajets. Mobile : pointage rapide.

## Contrôles de recette

1. Pointage manquant non transformé en absence automatique.
2. Capacité restante exacte après chaque affectation.
3. Incident transmis aux familles concernées seulement.
4. Rejouer les cinq essais communs.

## Continuer vers

- TR-02 · Lignes, affectations et pointages

---

# Lignes, affectations et pointages

<!--ID:TR-02-->
<!--NAV:Pages transport-->

`/school/logistics/transport`

L’élève a-t-il une place confirmée sur la bonne ligne, et ses montées/descentes sont-elles pointées ?

## Définition et objectif

Organisation complète : création des lignes et arrêts avec horaires aller/retour, affectation des élèves dans les capacités, suivi chauffeurs/véhicules, pointage montée-descente, incidents, communication des horaires aux familles et transmission des services facturables à la finance.

## Parcours et présentation

Lignes avec arrêts ordonnés et capacités, registre des affectés et de la liste d’attente, pointages par trajet, incidents datés.

Recherche et ordre • Ligne, arrêt ; date pour les pointages.

Informations à afficher • Ligne, arrêts, horaires, véhicule, chauffeur, élèves affectés, places, pointages, incidents.

Téléphone • Cartes par ligne ; pointage par élève en liste tactile.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Ligne et sens | Oui | Aller et retour datés | Sens manquant refusé à la publication |
| Arrêt | Oui | Ordre sur la ligne | Doublon d’ordre refusé |
| Élève affecté | Oui | Inscrit de l’école | Capacité pleine : liste d’attente datée |
| Véhicule / chauffeur | Oui par trajet | Capacité et disponibilité du jour | Indisponible nommé avant départ |
| Pointage | Par montée/descente | Horodaté par le chauffeur ou le responsable | Manquant = alerte, jamais deviné |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Créer une ligne | Arrêts et horaires en brouillon | Publication après vérification des capacités |
| Affecter un élève | Place confirmée ou attente datée | Dépassement interdit |
| Pointer montée/descente | Enregistre l’événement horodaté | Double pointage du même événement rapproché |
| Enregistrer un incident | Dossier transmis aux familles concernées | Instruction datée |
| Transmettre à la finance | Services confirmés de la période | Aucune facture créée ici |

## Règle de décision

Vérifier l’arrêt demandé, les trajets et les places disponibles ; affecter à la ligne et au véhicule puis vérifier les horaires ; communiquer les horaires à la famille et transmettre le service facturable à la finance. Si la capacité est atteinte, proposer une liste d’attente.

Habilitation • Organiser et affecter dans les capacités ; la facturation reste à la finance.

Destinataires • Familles affectées ou en attente ; finance sur les services confirmés ; chauffeurs sur leurs trajets.

## Permissions, cumul et délégations

Le pointage peut être saisi par le chauffeur habilité sous la responsabilité de R22 ; les corrections restent tracées.

## Validation directe et par email

Affectations directes confirmées avec récapitulatif des familles ; changements d’horaires structurants notifiés avant effet.

## Variantes selon la taille

Petite école : lignes manuelles simples. Grande école : remplacements de chauffeurs et de véhicules préparés.

## Exemple de travail

Ligne Nord 32 places, 30 affectés : la 31e demande est affectée, la 33e part en liste d’attente datée avec information à la famille ; la finance ne reçoit que les 31 services confirmés.

## Erreurs, notifications, historique et mobile

Capacité atteinte = attente nommée, jamais dépassement. Pointage en double rapproché. Historique des trajets et incidents. Mobile : pointage tactile par élève.

## Contrôles de recette

1. Affecter au-delà de la capacité : refus avec la liste d’attente proposée.
2. Double pointage du même événement : un seul événement conservé, sources rapprochées.
3. Service transmis à la finance égal aux affectations confirmées.
4. Rejouer les cinq essais communs.

## Continuer vers

- TR-01 · Pilotage transport

---

# Annexe — Écran transport et points de vue R22

<!--ID:TR-ANNEXE-->
<!--NAV:Pages transport-->

| Code | Écran | Point de vue Transport |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page TR-01 ; vues transport seulement |
| BP-SCH-054 | Transport scolaire | Page TR-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R23 — Responsable cantine

# Responsable cantine

R23 · canteen_manager · Espace établissement · Version 3 pour examen

Le responsable cantine sert des repas réservés aux bonnes personnes avec les bonnes consignes : menus et régimes affichés, réservations et annulations datées, restrictions alimentaires connues du service, pointage de consommation sans doublon, décompte transmis à la finance pour facturation, relations avec les familles sur les menus et les absences.

## Identité du rôle

| Élément | Définition pour R23 |
|---|---|
| Numéro et identifiant | R23 · `canteen_manager` |
| Espace | Établissement (`/school/logistics/canteen`) |
| Objectif principal | Chaque repas réservé est servi une fois, avec le régime déclaré — et facturé une seule fois |
| Supérieur éventuel | Directeur (R10) |
| Collaborateurs | Personnel de cuisine, secrétaire, finance (R12), infirmier pour les régimes à implicature santé déclarés par les familles |
| Relations externes | Familles pour réservations, menus et annulations |

## Responsabilités

- **Principales** : établir et publier les menus avec régimes proposés ; gérer réservations, annulations et capacités par service ; porter à la connaissance du service les restrictions alimentaires déclarées (sans contenu médical au-delà du déclaré) ; pointer les consommations ; transmettre les décompte à la finance pour facturation cantine selon les tarifs configurés ; produire les rapports de service.
- **Interdits** : facturer un repas non consommé, pointer deux fois le même passage, accéder aux finances complètes hors décompte cantine, gérer notes et RH, divulguer une restriction de santé au-delà du besoin du service.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des services en cours ; champs obligatoires (dates de menu, régimes, motifs d’annulation) exigés.

## Première connexion

Arrivée sur la cantine : repas du jour, réservations du service, régimes spéciaux du jour, facturation en attente de décompte.

## Navigation complète

Tableau de bord, Cantine scolaire (menus, réservations, consommation, facturation cantine).

## Organisation selon la taille de l’école

- **Petite école** : cantine simple gérée par le secrétaire ou l’Owner.
- **École moyenne** : R23 dédié, cuisine interne ou prestataire suivi.
- **Grande école** : services échelonnés, régimes nombreux, décomptes par cycle.

## Le cas filé DEMO1

Service du 12/01/2027 : 210 réservations confirmées, 3 régimes sans viande et 1 régime sans gluten déclarés affichés au service avec les prénoms des élèves concernés (besoin du service seulement). Le pointage d’un élève tenté une seconde fois est bloqué : un seul repas, un seul frais. Le décompte de 208 repas servis est transmis à la finance le soir même ; le parent retrouve le service consommé dans son portail.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Menus et régimes | AUTORISÉ | AUTORISÉ | CONDITIONNEL (avant publication du jour) | Publier un menu : AUTORISÉ | Archiver un menu passé : AUTORISÉ | AUTORISÉ |
| Réservations et annulations | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (avant le service) | Confirmer : AUTORISÉ | Annuler avec motif : CONDITIONNEL | AUTORISÉ |
| Pointage de consommation | AUTORISÉ | Pointer : AUTORISÉ | CONDITIONNEL (corrections tracées le jour même) | Rapprocher le service : AUTORISÉ | INTERDIT (contrepointage motivé) | AUTORISÉ |
| Facturation cantine | CONDITIONNEL (décomptes) | Transmettre le décompte : AUTORISÉ | INTERDIT | INTERDIT (finance émet) | INTERDIT | CONDITIONNEL |
| Stocks de service | AUTORISÉ | Signaler : AUTORISÉ | CONDITIONNEL | INTERDIT | INTERDIT | CONDITIONNEL |
| Finances complètes, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Publications de menus et changements de service structurants : confirmation directe avec récapitulatif des familles touchées ; visa seulement si la politique de l’école l’impose. Le pointage quotidien est direct et horodaté.

## Décision, exécution et notification

Menu publié → réservations confirmées → pointages → décompte transmis → factures par la finance → historique visible aux familles concernées. Un second pointage ne crée ni repas ni frais supplémentaires.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R23

Aucun protocole médical n’est défini ici : seules les restrictions déclarées par les familles (et les PAI transmis par l’infirmier dans le besoin du service) sont affichées au service.

## Origine et suivi

Blueprint §05-R23, §09 ; V2 fiche « Responsable cantine » et parcours « Servir un repas réservé ». Suivi V3 : R23 produit pour examen après R22.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé service |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages CAN ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Service du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de service |
| 19 Calculs | Décomptes de repas |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Décomptes transmis |
| 28 Exports | Décomptes et rapports |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Service du jour

<!--ID:CAN-01-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Combien de repas réservés et de régimes déclarés pour ce service — et le décompte est-il transmis ?

## Définition et objectif

Pilotage du service : réservations attendues, régimes déclarés à préparer, pointages en cours, décompte du jour à transmettre à la finance.

## Parcours et présentation

Cartes repas réservés/servis, file des régimes du jour, état du décompte.

Recherche et ordre • Horaire de service croissant.

Informations à afficher • Repas du jour, réservations, consommations, régimes, facturation en attente.

Téléphone • Cartes par service, pointage en deux touches.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Date de service | Oui | Jour concerné | Passé : consultation seulement |
| Régime déclaré | Lecture | Déclaré par la famille ou PAI transmis | Jamais inventé par le service |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir le service | Réservations et pointages du jour | Régimes du besoin du service |
| Transmettre le décompte | Envoie les repas servis à la finance | Après rapprochement du jour |
| Signaler un stock faible | Alerte datée | Service suivant nommé |

## Règle de décision

Le décompte transmis égale les pointages confirmés du jour ; aucun repas réservé non consommé n’est facturé par ce canal.

Habilitation • Piloter le service cantine de l’école.

Destinataires • Cuisine et finance sur le décompte ; familles sur leurs menus.

## Permissions, cumul et délégations

Restrictions affichées au seul besoin du service.

## Validation directe et par email

NON APPLICABLE — pilotage quotidien.

## Variantes selon la taille

Petite école : service unique. Grande école : services échelonnés par cycle.

## Exemple de travail

12/01/2027 : 210 réservations, 208 pointages, 1 annulation le matin, 1 absence non annoncée — décompte de 208 transmis le soir.

## Erreurs, notifications, historique et mobile

Stock faible signalé avant le service suivant. Historique des décomptes. Mobile : pointage tactile.

## Contrôles de recette

1. Décompte égal aux pointages confirmés, jamais aux réservations seules.
2. Régime déclaré visible au service, contenu médical absent.
3. Annulation du matin exclue du décompte avec motif.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-02 · Menus, réservations et pointage

---

# Menus, réservations et pointage

<!--ID:CAN-02-->
<!--NAV:Pages cantine-->

`/school/logistics/canteen`

Le repas réservé correspond-il au menu et au régime déclarés, et le passage est-il pointé une seule fois ?

## Définition et objectif

Exploitation complète : menus publiés avec régimes proposés, réservations et annulations datées, capacités par service, pointage des consommations, décompte transmis à la finance.

## Parcours et présentation

Menus par semaine, réservations par date et régime, pointage par élève au service, décomptes par jour.

Recherche et ordre • Date croissante, service.

Informations à afficher • Menu, régimes, réservations, capacités, pointages, décompte.

Téléphone • Pointage par liste d’élèves, menu en cartes.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Menu du jour | Oui | Plats et régimes proposés | Date incohérente refusée |
| Réservation | Oui par repas | Élève inscrit, date, régime déclaré | Élève non inscrit refusé |
| Annulation | Si applicable | Motif et date avant le service | Après service : consommation à justifier |
| Pointage | Au passage | Horodaté, un par élève et par service | Second pointage bloqué |
| Capacité | Configurée | Places par service | Dépassement en attente nommée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Publier un menu | Visible des familles concernées | Régimes affichés sans contenu médical |
| Confirmer une réservation | Réserve la place du service | Capacité revérifiée |
| Annuler | Libère la place avec motif | Avant le service sinon justification |
| Pointer un passage | Enregistre la consommation horodatée | Doublon bloqué |
| Transmettre le décompte | Repas servis à la finance | Journée rapprochée exigée |

## Règle de décision

Vérifier la réservation, la date et les consignes alimentaires utiles ; pointer le passage et transmettre le nombre de repas servis. Le parent retrouve le service consommé et la finance reçoit le décompte. Un second pointage ne crée ni repas ni frais supplémentaires.

Habilitation • Gérer menus, réservations et pointages ; facturer : la finance sur le décompte.

Destinataires • Familles pour menus et réservations ; finance sur les décomptes.

## Permissions, cumul et délégations

Les restrictions sont affichées au besoin du service seulement.

## Validation directe et par email

Pointage direct tracé ; publication de menu après récapitulatif des régimes proposés.

## Variantes selon la taille

Petite école : menu simple, réservations par la secrétaire. Grande école : services échelonnés et régimes multiples.

## Exemple de travail

Élève avec régime sans gluten déclaré : réservation confirmée, pointage unique à 12 h 05, décompte du soir incluant ce repas une seule fois.

## Erreurs, notifications, historique et mobile

Double pointage bloqué avec le premier horodatage affiché. Annulation tardive motivée. Historique des décomptes. Mobile : pointage tactile rapide.

## Contrôles de recette

1. Pointer deux fois le même passage : un seul repas compté.
2. Réservation au-delà de la capacité : attente nommée, jamais de dépassement silencieux.
3. Décompte transmis égal aux pointages confirmés.
4. Rejouer les cinq essais communs.

## Continuer vers

- CAN-01 · Service du jour

---

# Annexe — Écran cantine et points de vue R23

<!--ID:CAN-ANNEXE-->
<!--NAV:Pages cantine-->

| Code | Écran | Point de vue Cantine |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page CAN-01 ; vues cantine seulement |
| BP-SCH-050 | Cantine scolaire | Page CAN-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R24 — Bibliothécaire

# Bibliothécaire

R24 · librarian · Espace établissement · Version 3 pour examen

Le bibliothécaire tient le catalogue et les exemplaires, prête et récupère les ouvrages par codes-barres, gère réservations et relances, suit pertes et retards, et fait l’inventaire du CDI. Un exemplaire déjà prêté ne peut pas être attribué une deuxième fois.

## Identité du rôle

| Élément | Définition pour R24 |
|---|---|
| Numéro et identifiant | R24 · `librarian` |
| Espace | Établissement (`/school/logistics/library`) |
| Objectif principal | Chaque exemplaire a un état unique ; chaque prêt et chaque retour est horodaté et relançable |
| Supérieur éventuel | Directeur pédagogique (R11) pour le CDI |
| Collaborateurs | Enseignants, élèves lecteurs, secrétaire pour les relances |
| Relations externes | Aucune hors l’école |

## Responsabilités

- **Principales** : cataloguer ouvrages et exemplaires avec codes-barres uniques ; enregistrer prêts et retours (lecteur identifié, échéance datée) ; gérer réservations FIFO datées et relances de retard ; consigner pertes et dommages avec procédure de l’école ; conduire les inventaires et rapports.
- **Interdits** : prêter un exemplaire déjà prêté, accéder aux finances complètes hors frais de perte éventuels transmis à la finance, gérer notes et RH, divulguer l’historique de lecture d’un élève au-delà du besoin du service.

## Cycle de vie du rôle

Nomination par le directeur ; activation ; suspension/révocation avec transmission des prêts en cours ; champs obligatoires (code unique, échéance) exigés.

## Première connexion

Arrivée sur la bibliothèque : exemplaires disponibles, prêts en cours, retards, réservations, relances à envoyer.

## Navigation complète

Tableau de bord, Bibliothèque et CDI (catalogue, exemplaires, prêts, retours, réservations, inventaire).

## Organisation selon la taille de l’école

- **Petite école** : CDI simple tenu par un enseignant-bibliothécaire.
- **École moyenne** : R24 dédié.
- **Grande école** : CDI central et satellites par site, inventaires tournants.

## Le cas filé DEMO1

Prêt d’un exemplaire du « Petit Prince » (code EX-000412) à un élève de 6e : scan du code, prêt enregistré avec échéance au 26/01/2027 ; le même exemplaire tenté pour un second lecteur est refusé avec l’état « prêté jusqu’au 26/01 ». Retour le 25/01 : l’exemplaire repasse disponible et le premier réservataire est averti le jour même.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Catalogue et exemplaires | AUTORISÉ | AUTORISÉ | AUTORISÉ | Publier au catalogue : AUTORISÉ | Retirer du catalogue : CONDITIONNEL (inventaire) | AUTORISÉ |
| Prêts et retours | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (corrections tracées) | Valider un prêt sensible : selon la règle | INTERDIT (retour ou perte) | AUTORISÉ |
| Réservations | AUTORISÉ | Enregistrer : AUTORISÉ | CONDITIONNEL (annulations datées) | Servir dans l’ordre : AUTORISÉ | Expirer avec motif : CONDITIONNEL | AUTORISÉ |
| Relances et retards | AUTORISÉ | Relancer : AUTORISÉ | CONDITIONNEL | INTERDIT (sanction hors bibliothèque) | INTERDIT | CONDITIONNEL |
| Pertes et inventaire | AUTORISÉ | Consigner : AUTORISÉ | CONDITIONNEL | Valider l’inventaire : CONDITIONNEL | INTERDIT | AUTORISÉ |
| Finances, notes, RH | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE — circulation quotidienne directe et horodatée. Les frais de perte éventuels sont transmis à la finance, jamais facturés ici hors droit.

## Décision, exécution et notification

Prêt/scanner → échéance → relance si retard → retour ou perte consignée → réservataire suivant averti. Un exemplaire n’a qu’un état à la fois.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette ».

## Arbitrages propres à R24

Aucun arbitrage nouveau ; les durées de prêt et relances sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R24, §09 ; V2 fiche « Bibliothécaire » et parcours « Prêter puis récupérer un ouvrage ». Suivi V3 : R24 produit pour examen après R23.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé prêt |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages BIB ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page CDI du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de prêt/retour |
| 19 Calculs | Échéances et retards |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Prêts et retours horodatés |
| 28 Exports | Listes de prêts et catalogue |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# CDI du jour

<!--ID:BIB-01-->
<!--NAV:Pages bibliothèque-->

`/school/logistics/library`

Quels exemplaires sont disponibles, quels prêts sont en retard et quelles réservations servir aujourd’hui ?

## Définition et objectif

Pilotage du CDI : disponibles par code unique, prêts en cours avec échéances, retards à relancer, réservations à servir dans l’ordre, documents endommagés signalés.

## Parcours et présentation

Cartes disponibles/prêts/retards/réservations, file des retards par ancienneté.

Recherche et ordre • Retard décroissant, échéance.

Informations à afficher • Exemplaires disponibles, prêts en cours, retours en retard, réservations, relances.

Téléphone • Cartes par état, scan en une touche.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Code exemplaire | Oui pour prêter | Code-barres unique du catalogue | Code inconnu refusé |
| Lecteur | Oui pour prêter | Élève ou personnel identifié | Lecteur inconnu refusé |
| Échéance | Calculée | Règle de prêt de l’école | Dépassée = retard nommé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Prêter | Enregistre prêt et échéance | Exemplaire disponible seulement |
| Retourner | Repasse l’exemplaire disponible | Prêt ouvert correspondant exigé |
| Relancer | Message au lecteur en retard | Une relance par échéance échue selon la règle |
| Servir une réservation | Prêt au premier réservataire | Ordre FIFO revérifié |

## Règle de décision

Identifier le lecteur et scanner un exemplaire disponible ; enregistrer le prêt, l’échéance et, si nécessaire, une relance ; pointer le retour et avertir le prochain réservataire. Un exemplaire déjà prêté ne peut pas être attribué une deuxième fois.

Habilitation • Gérer le CDI de l’école.

Destinataires • Lecteurs concernés ; finance seulement sur les pertes transmises selon la règle.

## Permissions, cumul et délégations

L’historique de lecture d’un élève n’est visible qu’au besoin du service (prêts en cours et retards).

## Validation directe et par email

NON APPLICABLE — circulation directe horodatée.

## Variantes selon la taille

Petite école : CDI unique. Grande école : satellites avec inventaires séparés par site.

## Exemple de travail

EX-000412 prêté jusqu’au 26/01/2027 ; tentative de prêt au second lecteur refusée avec cet état ; retour le 25/01 et premier réservataire averti le jour même.

## Erreurs, notifications, historique et mobile

Retard visible jusqu’à retour ou perte consignée. Relances tracées. Historique des prêts. Mobile : scan et cartes.

## Contrôles de recette

1. Prêter un exemplaire déjà prêté : refus avec l’échéance en cours.
2. Retour : exemplaire disponible et réservataire averti.
3. Retard relancé une fois par échéance selon la règle.
4. Rejouer les cinq essais communs.

## Continuer vers

- BIB-02 · Catalogue, prêts et inventaire

---

# Catalogue, prêts et inventaire

<!--ID:BIB-02-->
<!--NAV:Pages bibliothèque-->

`/school/logistics/library`

Chaque exemplaire est-il au catalogue avec son code unique, et l’inventaire confirme-t-il les états ?

## Définition et objectif

Catalogue et exemplaires (codes uniques), prêts/retours complets, réservations ordonnées, pertes et dommages consignés, inventaire périodique rapprochant rayonnage et système.

## Parcours et présentation

Catalogue par titre avec exemplaires et états, registre des prêts, file des réservations, écarts d’inventaire.

Recherche et ordre • Titre, code ; date pour les prêts.

Informations à afficher • Titre, exemplaire, code, état, lecteur (besoin du service), échéance, réservation.

Téléphone • Cartes par titre et exemplaire.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Titre / auteur | Oui | Notice du catalogue | Notice incomplète signalée |
| Code exemplaire | Oui | Unique dans l’école | Doublon de code refusé |
| État | Calculé | Disponible, prêté, réservé, perdu, endommagé | Transition illégale refusée |
| Réservation | Si demandée | Lecteur, date, rang | Rang recalculé affiché |
| Écart d’inventaire | Si constaté | Code, état système, constat | Écart sans constat refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ajouter un exemplaire | Code unique et état disponible | Doublon bloqué |
| Enregistrer un prêt | Lecteur et échéance horodatés | Disponible seulement |
| Enregistrer un retour | Clôt le prêt, avertit le réservataire | Prêt ouvert exigé |
| Consigner une perte | État perdu daté, frais éventuels transmis | Jamais de suppression du prêt |
| Lancer l’inventaire | Rapproche rayonnage et système | Écarts nommés avant validation |

## Règle de décision

Le code-barres fait foi pour l’exemplaire : deux exemplaires du même titre portent deux codes et deux états indépendants.

Habilitation • Tenir catalogue, prêts et inventaire du CDI.

Destinataires • Lecteurs pour prêts, retours et réservations disponibles ; finance sur les seuls frais de perte configurés.

## Permissions, cumul et délégations

Aucune décision hors bibliothèque ; les sanctions de retard relèvent des règles de l’école hors produit fonctionnel ici.

## Validation directe et par email

NON APPLICABLE — opérations directes horodatées.

## Variantes selon la taille

Petite école : catalogue court, inventaire annuel. Grande école : inventaires tournants par site.

## Exemple de travail

Inventaire de juin : 1 240 exemplaires attendus, 1 237 retrouvés, 2 perdus consignés, 1 endommagé retiré du prêt — écarts validés avec motifs avant clôture.

## Erreurs, notifications, historique et mobile

Code en double bloqué à la création. Historique complet des prêts et pertes. Mobile : scan par code.

## Contrôles de recette

1. Créer deux exemplaires avec le même code : refus du second.
2. Perte consignée : prêt clos sans suppression, frais transmis si configurés.
3. Inventaire : aucun écart validé sans constat ligne par ligne.
4. Rejouer les cinq essais communs.

## Continuer vers

- BIB-01 · CDI du jour

---

# Annexe — Écran bibliothèque et points de vue R24

<!--ID:BIB-ANNEXE-->
<!--NAV:Pages bibliothèque-->

| Code | Écran | Point de vue Bibliothécaire |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page BIB-01 ; vues CDI seulement |
| BP-SCH-053 | Bibliothèque et CDI | Page BIB-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R25 — Infirmier

# Infirmier

R25 · nurse · Espace établissement · Version 3 pour examen

L’infirmier tient le dossier de santé des élèves dans le logiciel, sous habilitation sanitaire valide : contacts d’urgence vérifiés, passages et soins consignés en confidentialité, plans d’accueil individualisés suivis, stock de médicaments tracé par mouvements. Le produit décrit le fonctionnement logiciel et documentaire ; il n’invente aucun protocole médical et ne pose aucun diagnostic.

## Identité du rôle

| Élément | Définition pour R25 |
|---|---|
| Numéro et identifiant | R25 · `nurse` |
| Espace | Établissement (`/school/logistics/infirmary`) |
| Objectif principal | Des passages tracés, des contacts d’urgence à jour, des PAI suivis — dans la confidentialité la plus stricte du produit |
| Supérieur éventuel | Directeur (R10) pour l’organisation ; habilitation sanitaire indépendante pour le contenu clinique |
| Collaborateurs | Surveillant général (transmissions d’élèves), secrétaire (contacts), familles, services de santé externes via les familles |
| Relations externes | Familles et personnels de santé extérieurs uniquement par les transmissions prévues au dossier |

## Responsabilités

- **Principales** : vérifier identité de l’élève et personnes habilitées à être contactées ; consigner passages et soins dans le dossier confidentiel ; transmettre uniquement le message nécessaire au destinataire nommé ; suivre les PAI et leurs échéances ; tenir le stock de médicaments par entrées/sorties datées ; maintenir les habilitations sanitaires à jour.
- **Interdits** : poser un diagnostic médical (réservé au médecin), laisser le contenu clinique visible sans habilitation santé, accéder aux finances complètes, gérer notes et RH, communiquer un dossier de santé à un destinataire non habilité.

## Cycle de vie du rôle

Nomination par le directeur avec habilitation sanitaire valide exigée à l’activation ; suspension immédiate à l’expiration de l’habilitation ou sur décision ; les passages en cours sont transmis à l’infirmier suivant habilité, jamais laissés sans responsable nommé.

## Première connexion

Arrivée sur l’infirmerie : passages du jour, urgences ouvertes, PAI actifs et échéances, stock bas, contacts d’urgence manquants. Aucun contenu clinique n’est affiché dans les listes au-delà du besoin immédiat.

## Navigation complète

Tableau de bord, Infirmerie (urgences, passages et soins, PAI, médicaments, habilitations).

## Organisation selon la taille de l’école

- **Petite école** : infirmier à temps partiel ou fonction exercée par une personne habilitée désignée.
- **École moyenne** : infirmerie dédiée, PAI suivis par cycle.
- **Grande école** : plusieurs sites avec dossiers cloisonnés par école.

## Le cas filé DEMO1

Un élève se présente à 10 h 15 avec un mal de tête. L’infirmier vérifie son identité et les personnes habilitées à être contactées, consigne le passage dans le dossier confidentiel, transmet uniquement le message nécessaire à la famille (contact d’urgence vérifié), programme le suivi du lendemain et trace le destinataire de la communication. Le personnel sans habilitation santé ne voit que « passage à l’infirmerie — suivi en cours », jamais le contenu clinique.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Contacts d’urgence | AUTORISÉ (habilité santé) | Mettre à jour : AUTORISÉ (vérifié) | AUTORISÉ (daté) | Valider un contact : selon la règle | INTERDIT (remplacer daté) | INTERDIT |
| Passages et soins consignés | AUTORISÉ (habilité santé) | Consigner : AUTORISÉ | CONDITIONNEL (correction tracée) | Clore un passage : AUTORISÉ | INTERDIT | INTERDIT |
| Plans d’accueil individualisés | AUTORISÉ (habilité santé) | Tenir : AUTORISÉ (d’après pièce transmise) | CONDITIONNEL (nouvelles versions) | Activer un PAI : selon la règle de l’école | INTERDIT (archiver à échéance) | INTERDIT |
| Stock de médicaments | AUTORISÉ | Mouvements : AUTORISÉ | CONDITIONNEL (inventaire) | Valider une sortie sensible : selon la règle | INTERDIT | CONDITIONNEL (états de stock) |
| Habilitations sanitaires | AUTORISÉ (siennes) | Déclarer : AUTORISÉ | CONDITIONNEL | INTERDIT (autorité externe) | INTERDIT | NON APPLICABLE |
| Hors santé (finances, notes, RH) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |
| Personnel sans habilitation santé | INTERDIT sur le contenu clinique | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Aucun visa métier général dans le produit : les activations de PAI et les transmissions structurantes suivent la règle configurée de l’école quand elle existe. La consignation d’un passage est directe, horodatée et confidentielle.

## Décision, exécution et notification

Passage → consignation → transmission minimale nécessaire → suivi programmé → clôture. Chaque destinataire d’une communication de santé est tracé nommément ; le contenu transmis est le minimum nécessaire à la situation.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec une règle de confidentialité renforcée : sur chaque écran, une session sans habilitation santé voit des états neutres (« passage en cours ») sans aucun contenu clinique, y compris par URL directe.

## Arbitrages propres à R25

Aucun protocole médical n’est défini par ce dossier. Les durées de conservation et les seuils d’alerte de stock sont des paramètres de l’école.

## Origine et suivi

Blueprint §05-R25, §09 ; V2 fiche « Infirmier » et parcours « Assurer le suivi d’un passage ». Suivi V3 : R25 produit pour examen après R24.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé passage |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages INF ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Infirmerie du jour |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de transmission |
| 19 Calculs | Seuils de stock et échéances PAI |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires nommés tracés |
| 25 Notifications | Transmissions minimales tracées |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Dossiers confidentiels versionnés |
| 28 Exports | États de stock seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Infirmerie du jour

<!--ID:INF-01-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Qui est passé, quelles urgences suivent, quels PAI et stocks demandent une action ?

## Définition et objectif

Pilotage confidentiel du jour : passages en cours, urgences ouvertes, PAI actifs et échéances, stock bas, contacts d’urgence manquants — affichés au seul niveau nécessaire par rôle.

## Parcours et présentation

Files par état (en cours, à transmettre, suivi programmé), alertes d’échéance et de stock, contacts manquants nommés.

Recherche et ordre • Heure croissante pour les passages ; urgence d’abord.

Informations à afficher • Passages du jour, urgences, PAI actifs, stock, alertes.

Téléphone • Cartes par passage, contenu clinique jamais en liste.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Habilitation santé | Oui pour ouvrir | Valide et non expirée | Expirée : accès clinique refusé, états neutres seuls |
| Élève passé | Oui pour consigner | Identité vérifiée | Non identifié : passage non consignable nominativement dans le produit (procédure de l’école hors produit) |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un passage | Dossier confidentiel de l’élève | Habilitation santé exigée |
| Transmettre le nécessaire | Message minimal au destinataire nommé | Destinataire tracé |
| Programmer un suivi | Échéance dans le dossier | Visible au seul habilité |
| Voir les stocks bas | Mouvements récents | Commande selon la règle de l’école |

## Règle de décision

Vérifier l’identité de l’élève et les personnes habilitées à être contactées avant toute consignation nominative.

Habilitation • Contenu clinique : habilitation santé valide uniquement.

Destinataires • Familles et services nommés, au minimum nécessaire, tracés.

## Permissions, cumul et délégations

Aucun cumul ne donne le contenu clinique sans l’habilitation santé.

## Validation directe et par email

NON APPLICABLE — consignation directe confidentielle.

## Variantes selon la taille

Petite école : infirmerie à temps partiel du désigné habilité. Grande école : sites cloisonnés.

## Exemple de travail

10 h 15 : passage mal de tête consigné, famille jointe au numéro vérifié, suivi programmé le lendemain ; les enseignants ne voient que « sorti pour l’infirmerie, suivi en cours ».

## Erreurs, notifications, historique et mobile

Habilitation expirée : fermetures des contenus avec transmission au suivant habilité. Historique confidentiel conservé. Mobile : états neutres en liste, détail sur demande habilitée.

## Contrôles de recette

1. Session sans habilitation santé : aucun contenu clinique par URL directe.
2. Passage consigné : destinataire de la transmission nommé au dossier.
3. PAI expirant sous 7 jours en alerte datée.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Infirmier (nurse), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Visite infirmerie

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Motif | Obligatoire | Saisie requise avant soumission |

| Constat | Obligatoire | Saisie requise avant soumission |

| Traitement | Facultatif | Saisie optionnelle |

| Contact famille | Facultatif | Saisie optionnelle |



## Medicament

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Produit | Obligatoire | Saisie requise avant soumission |

| Posologie | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Prescription | Facultatif | Saisie optionnelle |



## Dossier sante

| Champ | Nature | Regle |
|---|---|---|

| Eleve | Obligatoire | Saisie requise avant soumission |

| Vaccinations | Obligatoire | Saisie requise avant soumission |

| Allergies | Facultatif | Saisie optionnelle |

| Pathologies | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- INF-02 · Passages, PAI et stock

---

# Passages, PAI et stock

<!--ID:INF-02-->
<!--NAV:Pages infirmerie-->

`/school/logistics/infirmary`

Le passage est-il consigné, le PAI à jour, le stock tracé — sans jamais exposer le clinique au-delà du besoin ?

## Définition et objectif

Exploitation du dossier de santé logiciel : contacts d’urgence vérifiés et datés, passages et soins consignés (sans protocole médical du produit), plans d’accueil individualisés versionnés d’après les pièces transmises, stock de médicaments tenu par mouvements, habilitations sanitaires suivies.

## Parcours et présentation

Dossiers élèves en accès habilité seulement, PAI par échéance, stock par produit avec mouvements, habilitations du personnel soignant.

Recherche et ordre • Échéance PAI croissante ; produit pour le stock.

Informations à afficher • Contact d’urgence, passage horodaté, soin consigné, PAI et version, produit, quantité, mouvement, habilitation et échéance.

Téléphone • Cartes par passage et produit ; contenus cliniques masqués hors détail habilité.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Contact d’urgence | Oui pour transmettre | Personne habilitée nommée, vérifiée le cas échéant | Non vérifiée : transmission bloquée nommée |
| Passage | Oui | Date/heure, motif consigné sobrement, suite | Motif inventé refusé en conception |
| Soin consigné | Si applicable | Acte réalisé et heure, d’après la pratique de l’infirmier | Aucun protocole du produit |
| PAI | Si applicable | Pièce source, version, échéance, consignes du service | PAI sans pièce source signalé comme incomplet |
| Mouvement de stock | Oui | Entrée/sortie datée, quantité | Stock négatif refusé |
| Habilitation | Oui pour soigner | Autorité et échéance | Expirée : consignation bloquée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Enregistrer un passage | Consigne et programme le suivi | Habilitation valide exigée |
| Mettre à jour un contact | Nouvelle vérification datée | L’ancien contact reste à l’historique |
| Activer / réviser un PAI | Versionne les consignes du service | Pièce source jointe |
| Mouvement de stock | Entrée ou sortie tracée | Seuil bas signalé |
| Transmettre | Message minimal au nommé | Destinataire et contenu tracés au dossier |

## Règle de décision

Consigner le passage dans le dossier confidentiel et transmettre uniquement le message nécessaire ; programmer le suivi et tracer le destinataire de la communication.

Habilitation • Contenu clinique réservé aux habilitations santé valides ; personnel sans habilitation : états neutres seulement.

Destinataires • Familles et services nommés, au minimum nécessaire.

## Permissions, cumul et délégations

Aucune délégation de contenu clinique hors habilitation ; les transmissions d’urgence suivent les personnes habilitées du dossier.

## Validation directe et par email

NON APPLICABLE — consignation directe ; les PAI structurants peuvent suivre la règle de l’école si elle est configurée.

## Variantes selon la taille

Petite école : dossier tenu par le désigné habilité. Grande école : PAI par site, stocks par infirmerie.

## Exemple de travail

PAI d’un élève asthmatique (pièce transmise par la famille) versionné avec consignes du service et échéance de révision au 01/03/2027 ; en janvier, alerte d’échéance et stock du produit concerné suivi par mouvements.

## Erreurs, notifications, historique et mobile

Contact d’urgence manquant nommé avant toute transmission nominative. Historique confidentiel des versions. Mobile : masquage par défaut, détail seulement en session habilitée.

## Contrôles de recette

1. Élève sans contact d’urgence vérifié : transmission nominative bloquée avec le motif.
2. Sortie de stock rendant la quantité négative : refusée.
3. Habilitation expirée de l’infirmier : consignation bloquée, transmission au suivant.
4. Rejouer les cinq essais communs.

## Continuer vers

- INF-01 · Infirmerie du jour

---

# Annexe — Écran infirmerie et points de vue R25

<!--ID:INF-ANNEXE-->
<!--NAV:Pages infirmerie-->

| Code | Écran | Point de vue Infirmerie |
|---|---|---|
| BP-SCH-001 | Tableau de bord établissement | Page INF-01 ; états neutres hors habilitation |
| BP-SCH-052 | Infirmerie et santé scolaire | Page INF-02 |

Les autres écrans BP-SCH relèvent des dossiers de leurs rôles.


---

# R26 — Parent

# Parent

R26 · parent · Espace portail · Version 3 pour examen

Le parent suit la scolarité de ses enfants liés et vérifiés : résultats et bulletins publiés, emplois du temps, devoirs, présences et justificatifs, discipline notifiée, factures et paiements avec reçus, transport et cantine, autorisations à donner, documents, rendez-vous et messages avec l’école. Il ne voit que ses enfants, dans les écoles des liens actifs, et ne modifie ni note ni présence.

## Identité du rôle

| Élément | Définition pour R26 |
|---|---|
| Numéro et identifiant | R26 · `parent` |
| Espace | Portail (`/portal/parent`) |
| Objectif principal | Suivre et accompagner ses enfants avec des informations publiées exactes, sans jamais voir un autre enfant |
| Supérieur éventuel | Aucun ; interlocuteurs : enseignants des enfants, secrétaire, surveillant général |
| Collaborateurs | Familles liées aux mêmes enfants selon les liens vérifiés |
| Relations externes | Écoles des enfants liés, uniquement |

## Responsabilités

- **Principales** : consulter les données publiées de ses enfants (résultats, bulletins, présences, emplois du temps, ressources, devoirs, transport, cantine) ; payer les factures de ses enfants et retrouver ses reçus ; donner ou refuser les autorisations parentales demandées pour ses enfants ; justifier les absences quand l’école le demande au parent ; communiquer avec l’école dans ses conversations ; tenir ses coordonnées et préférences à jour.
- **Interdits** : accéder aux données d’autres familles, modifier notes ou présences, accéder aux établissements hors de ses liens, usurper le portail d’un enfant (l’élève a son propre compte), décider une admission.

## Cycle de vie du rôle

Compte créé par l’établissement lors de l’inscription de l’enfant, lié à un ou plusieurs élèves vérifiés ; activation avec au moins un lien actif ; suspension ou fin des liens si tous les enfants quittent l’école ou si le lienExpire — l’accès cesse alors sans divulgation des données passées au-delà des documents déjà remis ; révocation par l’établissement selon la procédure de l’école.

## Première connexion

Arrivée sur le tableau de bord parent : choix de l’enfant en tête quand plusieurs liens existent, résultats récents publiés, présences du jour, factures à payer, messages non lus, autorisations en attente. Sans enfant lié vérifié, aucun contenu scolaire ne s’affiche : seul le message d’attente de vérification du lien est visible.

## Navigation complète

Tableau de bord, Mes enfants, Emploi du temps enfant, Cours et ressources, Devoirs de l’enfant, Notes et résultats, Bulletins scolaires, Absences et retards, Discipline enfant, Finance et factures famille, Autorisations parentales, Transport scolaire enfant, Cantine enfant, Santé scolaire enfant (partagée), Documents famille, Messagerie parent, Agenda et événements, Notifications parent, Mon profil parent.

## Organisation selon le nombre d’enfants et d’écoles

- **Un enfant, une école** : parcours simple, contexte unique.
- **Plusieurs enfants** : sélecteur d’enfant permanent ; les pages se lisent toujours pour l’enfant sélectionné, jamais mélangées.
- **Plusieurs établissements** : chaque école forme un contexte distinct dans le même compte ; changer d’enfant peut changer d’école — les factures et messages restent cloisonnés par école et par enfant.

## Le cas filé Famille Haddad

Sara, responsable légale de Adam (DEMO1, 6e) et Lina (DEMO2, seconde), se connecte une fois : « Mes rôles » parent liste deux contextes école. Pour Adam, elle répond à une autorisation de sortie (objet, date et pièces lus, consentement donné avec accusé), justifie une absence du 14/01 avec la pièce demandée, et paie un solde de 10 000 MAD dont elle télécharge le reçu. Pour Lina, elle consulte un bulletin publié de DEMO2. Aucune page ne mélange les deux enfants ; un lien de DEMO1 ouvert en contexte Lina refuse l’accès.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mes enfants et liens | AUTORISÉ (liés vérifiés) | NON APPLICABLE | Ses coordonnées : AUTORISÉ | NON APPLICABLE | INTERDIT | NON APPLICABLE |
| Emploi du temps, ressources, devoirs | AUTORISÉ (publiés) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | CONDITIONNEL (documents de ses enfants) |
| Notes et bulletins publiés | AUTORISÉ | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (le bulletin de son enfant) |
| Absences et justificatifs | AUTORISÉ | Justifier : AUTORISÉ | CONDITIONNEL (avant statut) | INTERDIT (l’école statue) | INTERDIT | NON APPLICABLE |
| Discipline notifiée | AUTORISÉ (notifiée) | Répondre/contester selon la procédure : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Factures et paiements | AUTORISÉ | Payer : AUTORISÉ | NON APPLICABLE | Confirmer un paiement en ligne : AUTORISÉ | INTERDIT | AUTORISÉ (ses factures et reçus) |
| Autorisations parentales | AUTORISÉ | Donner/refuser : AUTORISÉ | Modifier avant échéance : CONDITIONNEL | Consentir : AUTORISÉ (son acte) | Retirer avant effet : CONDITIONNEL | NON APPLICABLE |
| Transport et cantine | AUTORISÉ | Demander/annuler selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | NON APPLICABLE |
| Santé partagée | CONDITIONNEL (informations transmises à la famille) | Déclarer/mettre à jour selon la procédure | CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT |
| Documents, messages, rendez-vous | AUTORISÉ | Écrire/demander : AUTORISÉ | CONDITIONNEL (ses messages) | INTERDIT | Archiver ses copies : CONDITIONNEL | CONDITIONNEL |
| Autres enfants ou écoles hors lien | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

Les autorisations parentales sont l’acte propre du parent : la demande de l’école précise son canal selon la configuration (réponse directe dans le portail ou lien personnel) ; l’école ne peut pas consentir à sa place. Les paiements en ligne confirment dans la page du prestataire configuré et reviennent avec leur preuve ; un paiement en échec ne solde rien et peut être retenté sans doublon.

## Décision, exécution et notification

Choisir l’enfant, lire l’objet, la date et les pièces ; accepter ou refuser avec le mode autorisé et confirmer son identité ; recevoir un accusé. Le responsable de l’activité voit la décision pour cet enfant seulement.

## Distinction parent / élève (explicite)

- Le parent voit les données **publiées** de ses enfants : bulletins publiés, absences statuées, factures familiales. Il ne voit ni les notes en cours de saisie, ni les brouillons, ni les conversations de l’élève avec ses enseignants.
- L’élève (R27) voit ses propres contenus en cours (devoirs à rendre, corrections retournées), dépose ses travaux et adresse ses demandes. Le parent ne dépose pas à sa place et ne lit pas ses messages d’élève.
- Les deux comptes sont personnels : l’Owner ou un enseignant ne peut pas « ouvrir » le portail parent ou élève à leur place ; seuls les liens vérifiés de la personne connectée commandent l’accès.
- Une autorisation parentale engage le responsable légal ; une demande d’élève (transport, cantine, sortie) reste une demande soumise à l’école ou au parent selon la règle.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec la règle portail : tout changement d’enfant ou d’école recharge intégralement le contexte et vide l’affichage précédent.

## Arbitrages propres à R26

- Santé partagée : seules les informations que l’école a transmises à la famille (passage signalé, PAI côté famille) sont visibles ; le dossier clinique de l’infirmerie n’est pas exposé au portail parent.
- Âge d’activation du compte élève et périmètre des demandes autonomes : paramètres de l’école, jamais déduits du seul rôle.

## Origine et suivi

Blueprint §05-R26, §09 ; V2 fiche « Parent » et parcours « Répondre à une autorisation ». Suivi V3 : R26 produit pour examen après R20.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé famille Haddad |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Écoles multiples cloisonnées |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages PAR ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil parent |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations d’autorisation et de paiement |
| 19 Calculs | Soldes de factures |
| 20 Permissions | Matrice |
| 21 Cumul | Plusieurs enfants/écoles ; sélecteur |
| 22 Validation | Autorisations et paiements |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Accusés et reçus |
| 28 Exports | Bulletins et factures de ses enfants |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil parent et Mes enfants

<!--ID:PAR-01-->
<!--NAV:Pages parent-->

`/portal/parent` · `/portal/parent/children`

Quels enfants, quelles écoles, et qu’y a-t-il de nouveau pour l’enfant sélectionné aujourd’hui ?

## Définition et objectif

Point de départ familial multi-enfants et multi-écoles : sélecteur d’enfant permanent, synthèse de l’enfant sélectionné (résultats récents publiés, présence du jour, factures à payer, autorisations en attente, messages non lus). Changer d’enfant recharge tout le contexte.

## Parcours et présentation

Sélecteur d’enfant en tête avec école de chaque lien, cartes de synthèse de l’enfant sélectionné, alertes datées.

Recherche et ordre • Enfant sélectionné d’abord ; aucun mélange inter-enfants.

Informations à afficher • Mes enfants, résultats récents publiés, présences du jour, factures à payer, messages non lus, autorisations en attente.

Téléphone • Sélecteur en pastilles, cartes empilées.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Enfant sélectionné | Oui si plusieurs liens | Liens vérifiés actifs | Lien expiré : absent des choix avec mention |
| École du lien | Lecture | École de l’enfant | Hors lien : aucun accès |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Changer d’enfant | Recharge intégralement le contexte | Brouillon parental en cours proposé à l’enregistrement |
| Ouvrir un bulletin | Document publié de l’enfant sélectionné | Publié seulement |
| Payer une facture | Parcours de paiement de la famille | Solde revérifié au clic |
| Répondre à une autorisation | Page des autorisations de l’enfant | Pièces lues avant décision |

## Règle de décision

Un autre enfant ou un lien familial expiré ne doit pas être accessible : le sélecteur ne propose que les liens vérifiés actifs, et un lien mémorisé d’un enfant retiré refuse l’accès sans donnée.

Habilitation • Ses enfants liés vérifiés uniquement.

Destinataires • Interne au compte parent ; l’école reçoit ses actes (paiements, autorisations, messages).

## Permissions, cumul et délégations

Plusieurs écoles = plusieurs contextes cloisonnés dans le même compte ; aucun croisement de données entre fratries au-delà des factures familiales prévues par l’école.

## Validation directe et par email

NON APPLICABLE — consultation ; les actes suivent leurs pages.

## Variantes selon la taille

Un enfant : contexte unique. Plusieurs enfants/écoles : sélecteur et rechargements complets.

## Exemple de travail

Sara sélectionne Adam (DEMO1) : présence du jour, facture de 10 000 MAD à payer, autorisation de sortie en attente. Elle bascule sur Lina (DEMO2) : tout l’écran change d’école, aucun chiffre d’Adam ne subsiste.

## Erreurs, notifications, historique et mobile

Lien retiré pendant la session : contexte vidé avec le motif. Alertes par enfant et par école. Historique des accusés conservé. Mobile : sélecteur compact, cartes.

## Contrôles de recette

1. Changer d’enfant avec un message en brouillon : sauvegarde proposée, aucun envoi mélangé.
2. Ouvrir par URL l’enfant d’une fratrie retirée : refus sans donnée.
3. Cartes = mêmes chiffres que les pages détaillées de l’enfant sélectionné.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Parent (parent), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Autorisation

| Champ | Nature | Regle |
|---|---|---|

| Enfant | Obligatoire | Saisie requise avant soumission |

| Activite | Obligatoire | Saisie requise avant soumission |

| Date | Obligatoire | Saisie requise avant soumission |

| Signature | Obligatoire | Saisie requise avant soumission |

| Commentaire | Facultatif | Saisie optionnelle |



## Paiement

| Champ | Nature | Regle |
|---|---|---|

| Facture | Obligatoire | Saisie requise avant soumission |

| Montant | Obligatoire | Saisie requise avant soumission |

| Mode de paiement | Obligatoire | Saisie requise avant soumission |

| Reference | Facultatif | Saisie optionnelle |



## Profil enfant

| Champ | Nature | Regle |
|---|---|---|

| Nom | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Informations medicales | Facultatif | Saisie optionnelle |

| Contact urgence | Obligatoire | Saisie requise avant soumission |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- PAR-02 · Scolarité publiée
- PAR-03 · Présences, famille et services

---

# Scolarité publiée

<!--ID:PAR-02-->
<!--NAV:Pages parent-->

Emploi du temps · Cours et ressources · Devoirs · Notes et résultats · Bulletins

Que l’école a-t-elle publié pour mon enfant — emploi du temps, contenus, devoirs, notes et bulletins ?

## Définition et objectif

Lecture des contenus publiés de l’enfant sélectionné : emploi du temps en vigueur, cours et ressources mis à disposition, devoirs annoncés, notes publiées et bulletins officiels. Rien de non publié n’est visible.

## Parcours et présentation

Emploi du temps hebdomadaire de l’enfant, ressources par matière, devoirs avec échéances, résultats par période et bulletin téléchargeable.

Recherche et ordre • Date croissante ; période pour les résultats.

Informations à afficher • Emploi du temps, ressources, devoirs, notes publiées, bulletins, enseignants des matières.

Téléphone • Emploi du temps en liste journalière ; bulletins en PDF.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Enfant sélectionné | Oui | Lien vérifié actif | Hors lien refusé |
| Période de résultats | Lecture | Publiée seulement | Non publiée : absente, jamais estimée |
| Devoir | Lecture | Consigne et échéance publiées | Retiré par l’enseignant : mention datée |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un bulletin | PDF de la version publiée | Enfant sélectionné seulement |
| Ouvrir une ressource | Contenu mis à disposition de la classe | Droits de la classe de l’enfant |
| Voir un devoir | Consigne et échéance | Le dépôt reste à l’élève |
| Exporter mes documents | Bulletins et factures de l’enfant | Ses liens seulement |

## Règle de décision

Seules les publications validées de l’école sont visibles : une note en saisie, un brouillon de bulletin ou un devoir retiré n’apparaissent jamais.

Habilitation • Lire les publications des enfants liés.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture seule ; le parent ne dépose pas les devoirs à la place de l’élève.

## Validation directe et par email

NON APPLICABLE — consultation de publiés.

## Variantes selon la taille

Un enfant ou fratrie : même règle par enfant sélectionné, jamais de vue fusionnée des résultats.

## Exemple de travail

Bulletin T1 d’Adam publié le 20/12/2026 : moyennes par matière et appréciations visibles ; la note de l’évaluation du 19/12 encore en validation R11 n’apparaît pas avant sa publication.

## Erreurs, notifications, historique et mobile

Nouvelle version de bulletin : la v2 remplace la v1 à l’écran avec sa date, l’accusé de consultation reste tracé. Notifications de publication. Mobile : emploi du temps en liste, PDF lisible.

## Contrôles de recette

1. Chercher une note non publiée par URL directe : absente sans divulgation.
2. Bulletin v1 puis v2 : seul le publié courant s’affiche, dates conservées.
3. Devoir retiré : mention datée, aucun contenu fantôme.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-03 · Présences, famille et services

---

# Présences, famille et services

<!--ID:PAR-03-->
<!--NAV:Pages parent-->

Absences et retards · Discipline · Transport · Cantine · Santé partagée · Documents · Agenda

Comment justifier une absence, suivre transport et cantine, et retrouver les documents de famille ?

## Définition et objectif

Vie quotidienne de l’enfant côté famille : absences et retards avec justificatifs à transmettre, discipline notifiée et réponses possibles, transport (ligne, horaires, incidents notifiés), cantine (menus, réservations, consommations), santé partagée au niveau transmis, documents de famille et rendez-vous.

## Parcours et présentation

Par enfant sélectionné : absences du mois avec statuts, menus et consommations, ligne de transport et incidents, documents reçus, rendez-vous à venir.

Recherche et ordre • Date décroissante.

Informations à afficher • Absences/retards et statuts, discipline notifiée, transport, cantine, santé transmise, documents, agenda.

Téléphone • Cartes par rubrique et par enfant.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Justificatif d’absence | Oui pour justifier | Motif et pièce si exigée | Sans pièce exigée : statut « en attente » nommé |
| Réservation cantine | Selon la règle | Date et régime déclaré | Après le service : refus daté |
| Demande transport | Selon la règle | Arrêt demandé | Capacité : réponse de l’école, jamais automatique |
| Document famille | Lecture | Documents transmis à la famille | Document d’un autre enfant absent |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Justifier une absence | Transmet motif et pièce au surveillant général | Statut ensuite visible |
| Répondre à une notification disciplinaire | Transmet sa réponse selon la procédure | Décision jamais prise ici |
| Demander/annuler un service | Cantine ou transport selon les délais de l’école | Confirmation avec effet daté |
| Télécharger un document | Document de son enfant ou de la famille | Liens vérifiés seulement |

## Règle de décision

Le parent justifie et demande ; l’école statue. Les consommations cantine et les trajets transport pointés sont visibles comme services faits, sans possibilité de les modifier.

Habilitation • Ses enfants liés ; santé partagée limitée aux transmissions de l’école.

Destinataires • Surveillant général sur les justificatifs ; responsable du service sur les demandes ; finance via les consommations confirmées.

## Permissions, cumul et délégations

Aucune modification des présences ni des consommations par le parent.

## Validation directe et par email

Justificatifs et demandes directs tracés ; les réponses de l’école arrivent en notifications.

## Variantes selon la taille

Fratrie : chaque service se pilote par enfant sélectionné ; les factures familiales restent en page Finance.

## Exemple de travail

Absence du 14/01 justifiée avec certificat joint le jour même : statut « justificatif reçu » puis « justifié » après décision du surveillant général ; consommation cantine du 15/01 visible le soir même.

## Erreurs, notifications, historique et mobile

Justificatif incomplet : retour nommé avec la pièce manquante. Notifications à chaque statut. Historique familial conservé. Mobile : cartes par enfant.

## Contrôles de recette

1. Justifier sans pièce exigée : refus nommé, brouillon conservé.
2. Consommation cantine modifiable par le parent : impossible.
3. Document d’un autre enfant par URL : refus sans divulgation.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-04 · Finance, autorisations et échanges

---

# Finance, autorisations et échanges

<!--ID:PAR-04-->
<!--NAV:Pages parent-->

Finance et factures · Autorisations · Messagerie · Notifications · Profil

Que dois-je payer, à quoi ai-je consenti, et comment échanger avec l’école de mon enfant ?

## Définition et objectif

Actes familiaux : consultation et paiement des factures des enfants avec reçus, autorisations parentales à donner ou refuser, messagerie avec les enseignants et le secrétariat des enfants liés, notifications et profil.

## Parcours et présentation

Factures par enfant et par école avec soldes, file des autorisations en attente avec pièces, conversations par enfant, notifications datées, profil du responsable légal.

Recherche et ordre • Échéance croissante pour factures et autorisations.

Informations à afficher • Factures, soldes, reçus ; autorisations et échéances ; conversations ; notifications ; profil.

Téléphone • Paiement guidé en une colonne ; autorisations avec pièces en premier.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Facture | Lecture | Enfant sélectionné, solde exact | Facture d’une autre famille inaccessible |
| Paiement | Oui pour payer | Montant ≤ solde, moyen configuré | Dépassement bloqué sauf trop-perçu prévu |
| Autorisation : décision | Oui | Consentir ou refuser | Sans lecture des pièces : confirmation exigée |
| Message | Oui pour écrire | Conversation liée à l’enfant | Correspondant hors lien refusé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Payer | Règle le solde ou un acompte selon la règle | Reçu immédiat, solde recalculé |
| Consenter / refuser | Décision datée avec accusé | Première décision valable par version |
| Écrire à l’école | Message dans la conversation de l’enfant | Pièces autorisées seulement |
| Télécharger un reçu | Preuve du paiement | Ses paiements seulement |

## Règle de décision

Choisir l’enfant, lire l’objet, la date et les pièces ; accepter ou refuser avec le mode autorisé en confirmant son identité ; recevoir un accusé. Le responsable de l’activité voit la décision pour cet enfant. Un paiement confirmé en ligne solde la facture une seule fois ; un échec se retente sans doublon.

Habilitation • Payer et consentir pour ses enfants liés seulement.

Destinataires • Finance et école à chaque acte ; accusés au parent.

## Permissions, cumul et délégations

Plusieurs responsables légaux liés au même enfant agissent chacun sous leur identité ; les décisions contradictoires simultanées suivent la règle de l’école (première décision valable affichée aux autres responsables selon leurs liens).

## Validation directe et par email

Autorisation : réponse directe dans le portail ou lien personnel selon la configuration de la demande ; identité confirmée avant l’acte. Paiement : confirmation du prestataire configuré.

## Variantes selon la taille

Un enfant : parcours simple. Fratrie multi-écoles : factures et autorisations cloisonnées par enfant et école.

## Exemple de travail

Solde de 10 000 MAD payé en ligne le 16/01/2027 : reçu téléchargeable, solde à zéro dans le portail et en finance le jour même ; autorisation de sortie du 20/01 consentie après lecture des pièces, accusé reçu par l’école pour Adam seul.

## Erreurs, notifications, historique et mobile

Paiement échoué : facture toujours due, nouvelle tentative sans doublon. Lien expiré sur une autorisation : refus avec la voie de régularisation. Historique des actes conservé. Mobile : paiement et consentement en parcours guidés.

## Contrôles de recette

1. Consentir sans avoir ouvert les pièces : confirmation bloquée jusqu’à lecture.
2. Payer deux fois la même facture : seconde tentative bloquée par le solde nul.
3. Message à une école sans enfant lié : refus.
4. Rejouer les cinq essais communs.

## Continuer vers

- PAR-01 · Accueil parent et Mes enfants

---

# Annexe — Écrans parent et points de vue R26

<!--ID:PAR-ANNEXE-->
<!--NAV:Pages parent-->

| Code | Écran | Point de vue Parent |
|---|---|---|
| BP-PAR-001 | Tableau de bord parent | Page PAR-01 |
| BP-PAR-002 | Mes enfants | Sélecteur et liens vérifiés |
| BP-PAR-003 | Cours et ressources | Page PAR-02 ; publiés seulement |
| BP-PAR-004 | Devoirs de l'enfant | Consignes publiées, dépôt à l’élève |
| BP-PAR-005 | Notes et résultats | Publiés seulement |
| BP-PAR-006 | Bulletins scolaires | Versions publiées |
| BP-PAR-007 | Absences et retards | Page PAR-03 ; justificatifs |
| BP-PAR-008 | Discipline enfant | Notifications et réponses prévues |
| BP-PAR-009 | Finance et factures famille | Page PAR-04 |
| BP-PAR-010 | Autorisations parentales | Page PAR-04 |
| BP-PAR-011 | Transport scolaire enfant | Page PAR-03 |
| BP-PAR-012 | Cantine enfant | Page PAR-03 |
| BP-PAR-013 | Santé scolaire enfant | Partagée seulement (transmissions école) |
| BP-PAR-014 | Documents famille | Page PAR-03 |
| BP-PAR-015 | Messagerie parent | Page PAR-04 |
| BP-PAR-016 | Agenda et événements | Page PAR-03 |
| BP-PAR-017 | Notifications parent | Page PAR-04 |
| BP-PAR-018 | Mon profil parent | Coordonnées et préférences |
| BP-PAR-019 | Emploi du temps enfant | Page PAR-02 |

Les écrans élèves BP-STU relèvent du dossier R27 ; la distinction parent/élève est définie à la page Droits et décisions.


---

# R27 — Élève

# Élève

R27 · student · Espace portail · Version 3 pour examen

L’élève suit sa propre scolarité : son emploi du temps, ses matières et enseignants, le cahier de texte et les ressources de ses classes, ses devoirs à rendre avec preuves de dépôt, les corrections retournées, ses résultats et bulletins publiés, son assiduité et sa discipline notifiée, la bibliothèque, le transport et la cantine de son service, ses demandes autorisées et ses messages avec l’école.

## Identité du rôle

| Élément | Définition pour R27 |
|---|---|
| Numéro et identifiant | R27 · `student` |
| Espace | Portail (`/portal/student`) |
| Objectif principal | Savoir quoi faire aujourd’hui, rendre ses travaux avec preuve, et lire ses résultats publiés — ses données seulement |
| Supérieur éventuel | Aucun ; interlocuteurs : enseignants, surveillant, bibliothécaire |
| Relations externes | Aucune hors l’école |

## Responsabilités

- **Principales** : consulter son emploi du temps, ses matières et le cahier de texte de ses classes ; rendre ses devoirs dans les échéances avec fichiers relus avant confirmation ; consulter les corrections retournées et ses résultats publiés ; suivre sa présence et les notifications qui le concernent ; utiliser la bibliothèque, le transport et la cantine de son service ; formuler les demandes autorisées aux bons rôles.
- **Interdits** : accéder aux données d’autres élèves, modifier ses notes ou présences, déposer hors échéance sans la mention de retard prévue, décider quoi que ce soit sur les services, payer des factures (acte parental), usurper le compte parent.

## Cycle de vie du rôle

Compte créé par l’établissement lors de l’inscription, lié à sa fiche élève ; activation avec une classe inscrite ; suspension à la désinscription ou fin de scolarité dans l’école — le portail cesse alors, les documents déjà remis à l’élève restent les siens hors produit.

## Première connexion

Arrivée sur le tableau de bord élève : devoirs à rendre par échéance, emploi du jour, résultats récents publiés, notifications non lues, changements d’emploi du temps signalés.

## Navigation complète

Tableau de bord, Mes matières, Emploi du temps élève, Cours et ressources, Cahier de texte, Devoirs élève, Évaluations élève, Notes et résultats, Bulletins, Assiduité, Discipline, Bibliothèque, Transport, Cantine, Mes demandes, Messagerie, Agenda, Notifications, Mon profil.

## Organisation selon la situation de l’élève

- **Un élève, une école** : contexte unique.
- **Changement de classe ou d’école** : les pages se rechargent sur la nouvelle affectation ; les devoirs des anciennes classes closent avec leur historique.
- **Âge et autonomie variables** : les demandes autorisées et la lecture des messages suivent les règles configurées par l’école, jamais déduites du seul rôle.

## Le cas filé Adam

Adam, 6e A à DEMO1, ouvre son devoir de fractions pour le 16/01/2027, joint son fichier, relit puis confirme le dépôt : preuve de remise horodatée reçue. Le lendemain, la correction de son enseignante est publiée sur son rendu seul. Son bulletin T1 publié est lisible en PDF ; ses parents le voient dans leur portail, lui ne voit jamais leurs factures ni leurs messages.

---

# Droits et décisions

## Matrice des permissions

| Objet | Consulter | Créer | Modifier | Valider | Supprimer | Exporter |
|---|---|---|---|---|---|---|
| Mon emploi du temps, matières, cahier de texte | AUTORISÉ (mes classes) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | NON APPLICABLE |
| Cours et ressources | AUTORISÉ (mis à disposition) | NON APPLICABLE | NON APPLICABLE | NON APPLICABLE | INTERDIT | CONDITIONNEL (documents mis à disposition) |
| Devoirs et dépôts | AUTORISÉ (mes devoirs) | Déposer : AUTORISÉ | Son brouillon avant dépôt : AUTORISÉ | Confirmer un dépôt : AUTORISÉ | Retirer avant échéance selon la règle : CONDITIONNEL | NON APPLICABLE |
| Évaluations, notes, bulletins publiés | AUTORISÉ (publiés) | INTERDIT | INTERDIT | INTERDIT | INTERDIT | AUTORISÉ (mon bulletin) |
| Assiduité et discipline notifiées | AUTORISÉ (notifiées) | Répondre selon la procédure : CONDITIONNEL | INTERDIT | INTERDIT | INTERDIT | NON APPLICABLE |
| Bibliothèque | AUTORISÉ (catalogue) | Réserver/emprunter selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | Annuler sa réservation : CONDITIONNEL | NON APPLICABLE |
| Transport et cantine | AUTORISÉ (mon service) | Demander selon la règle : CONDITIONNEL | CONDITIONNEL | INTERDIT | INTERDIT | NON APPLICABLE |
| Demandes autorisées | AUTORISÉ | Formuler : AUTORISÉ | Suivre : CONDITIONNEL | INTERDIT | Retirer avant traitement : CONDITIONNEL | NON APPLICABLE |
| Messages et agenda | AUTORISÉ (mes conversations) | Écrire : AUTORISÉ | CONDITIONNEL | INTERDIT | Archiver ses copies : CONDITIONNEL | INTERDIT |
| Autres élèves, finances familiales | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT | INTERDIT |

## Deux interrupteurs par opération

NON APPLICABLE aux actes de l’élève : déposer un devoir et formuler une demande sont des actes directs tracés, pas des visas. Les décisions de l’école sur ses demandes suivent leurs propres canaux.

## Décision, exécution et notification

Ouvrir la consigne publiée et vérifier l’échéance ; joindre son travail, relire puis confirmer le dépôt ; recevoir une preuve de remise et consulter le retour publié par l’enseignant. Un fichier refusé laisse le devoir en brouillon et indique le motif.

## Distinction élève / parent (explicite)

- L’élève voit ses contenus **en cours** : devoirs à rendre, corrections retournées sur ses rendus seuls, messages de ses enseignants. Il ne voit ni les factures, ni les autorisations parentales, ni la messagerie des parents.
- Le parent (R26) voit les données **publiées** et les actes familiaux (paiements, autorisations, justificatifs). Il ne dépose pas les devoirs et ne lit pas les messages de l’élève.
- Les deux comptes sont personnels et liés séparément à la fiche de l’élève : aucun ne supplée l’autre.

---

# Règles de lecture et de recette

Contrat commun et cinq essais : dossier R02, article « Règles de lecture et de recette », avec la règle portail élève : tout changement de classe ou d’école vide l’affichage précédent et recharge le nouveau contexte.

## Arbitrages propres à R27

- Le périmètre des demandes autonomes (sorties, bibliothèque, services) et de la messagerie suit la configuration de l’école par âge/classe quand elle est définie ; à défaut, la règle prudente s’applique : demande transmise au rôle compétent, jamais d’effet automatique.

## Origine et suivi

Blueprint §05-R27, §09 ; V2 fiche « Élève » et parcours « Rendre un devoir ». Suivi V3 : R27 produit pour examen après R26 ; clôture des rôles.

## Grille des 30 critères de revue

| Critère | Où vérifier |
|---|---|
| 01 Définition | Question en tête de page |
| 02 Utilité | Décision attendue par page |
| 03 Acteurs | Matrice ; Habilitation |
| 04 Prérequis | Règle de décision |
| 05 Exemple | Exemple de travail ; cas filé Adam |
| 06 Petite école | Variantes des pages |
| 07 Grande école | Variantes des pages |
| 08 Groupe | Aucun accès groupe |
| 09 Menu | Navigation complète |
| 10 Pages | Les pages STU ci-dessous + annexe |
| 11 Présentation | Parcours des pages |
| 12 Indicateurs | Page Accueil élève |
| 13 Colonnes | Tableaux de champs |
| 14 Recherche | Recherche et ordre |
| 15 Formulaires | Tableaux de champs |
| 16 Obligations | Colonne Requis |
| 17 Boutons | Tableaux Boutons et effets |
| 18 Panneaux | Confirmations de dépôt |
| 19 Calculs | Échéances et retards nommés |
| 20 Permissions | Matrice |
| 21 Cumul | Rubrique Permissions |
| 22 Validation | Rubrique Validation |
| 23 Circuit | Circuits du dossier rôle |
| 24 Relations | Destinataires |
| 25 Notifications | Rubriques notifications |
| 26 Erreurs | Colonne « Si le contrôle échoue » |
| 27 Historique | Preuves de dépôt |
| 28 Exports | Mon bulletin seulement |
| 29 Mobile | Rubrique mobile |
| 30 Recette | Contrôles de recette ; Tests-Acceptation |

---

# Accueil élève

<!--ID:STU-01-->
<!--NAV:Pages élève-->

`/portal/student`

Que dois-je rendre, quel est mon emploi du jour et qu’est-ce qui vient d’être publié pour moi ?

## Définition et objectif

Synthèse du jour de l’élève : devoirs à rendre par échéance, emploi du jour, résultats récents publiés, notifications non lues, changements d’emploi du temps.

## Parcours et présentation

Cartes devoirs/résultats/notifications, emploi du jour en liste, alertes de retard de rendu.

Recherche et ordre • Échéance croissante.

Informations à afficher • Mes devoirs à rendre, mon emploi du jour, mes résultats récents, mes notifications.

Téléphone • Cartes empilées, échéances en tête.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe en vigueur | Lecture | Affectation de l’élève | Changement de classe : contexte rechargé |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un devoir | Consigne et dépôt | Mes classes seulement |
| Voir mon emploi du jour | Créneaux et salles publiés | Version en vigueur |
| Lire une notification | Détail de l’annonce publiée | Mes notifications seulement |

## Règle de décision

Les alertes nomment l’échéance exacte ; un devoir en retard reste visible comme tel jusqu’à son rendu ou sa clôture par l’enseignant.

Habilitation • Ses données seulement.

Destinataires • Interne à son compte ; l’école reçoit ses dépôts et demandes.

## Permissions, cumul et délégations

Aucun accès aux données d’autres élèves ni aux factures familiales.

## Validation directe et par email

NON APPLICABLE — consultation et actes directs tracés.

## Variantes selon la taille

Petite école : emploi simple. Grande école : changements de salle et remplacements signalés en tête.

## Exemple de travail

À 8 h : devoir de fractions pour aujourd’hui encore à rendre, emploi du jour avec salle changée en mathématiques, résultat publié d’hier en notification.

## Erreurs, notifications, historique et mobile

Changement d’emploi du temps signalé avec l’ancienne et la nouvelle version datées. Historique des preuves conservé. Mobile : cartes par échéance.

## Contrôles de recette

1. Devoir d’une autre classe cherché dans ses files : absent.
2. Changement de classe : anciennes files closes, nouveau contexte complet.
3. Retard nommé jusqu’au dépôt ou à la clôture.
4. Rejouer les cinq essais communs.


---

# Champs obligatoires, facultatifs et conditionnels


Cette section documente, pour chaque formulaire de l ecran de Eleve (student), les champs classes par nature de saisie :

- O = Obligatoire : le formulaire ne peut etre soumis sans ce champ.

- F = Facultatif : le champ peut etre laisse vide.

- C = Conditionnel : obligatoire uniquement dans certaines situations precisees.


## Devoir a rendre

| Champ | Nature | Regle |
|---|---|---|

| Matiere | Obligatoire | Saisie requise avant soumission |

| Date limite | Obligatoire | Saisie requise avant soumission |

| Travail | Obligatoire | Saisie requise avant soumission |

| Piece jointe | Facultatif | Saisie optionnelle |



## Absence justifiee

| Champ | Nature | Regle |
|---|---|---|

| Date | Obligatoire | Saisie requise avant soumission |

| Motif | Obligatoire | Saisie requise avant soumission |

| Justificatif | Obligatoire | Saisie requise avant soumission |



## Profil eleve

| Champ | Nature | Regle |
|---|---|---|

| Nom | Obligatoire | Saisie requise avant soumission |

| Classe | Obligatoire | Saisie requise avant soumission |

| Preferences | Facultatif | Saisie optionnelle |




## Regle de saisie commune

Un champ obligatoire manquant bloque la soumission et affiche une erreur pres du champ concerne, sans effacer les autres saisies. Le premier champ fautif est indique par le focus et un libelle derreur explicite.


Champs conditionnels : leur obligatoire ou facultatif depend de la valeur dun autre champ du meme formulaire (exemple : reference bancaire obligatoire si le mode de paiement est Virement).

## Continuer vers

- STU-02 · Matières, emploi du temps et cahier de texte

---

# Matières, emploi du temps et cahier de texte

<!--ID:STU-02-->
<!--NAV:Pages élève-->

Mes matières · Emploi du temps · Cours et ressources · Cahier de texte

Quelles sont mes matières, mes créneaux et les contenus de mes séances ?

## Définition et objectif

Lecture de sa scolarité en cours : matières et enseignants de ses classes, emploi du temps publié, cahier de texte des séances tenues, cours et ressources mis à disposition par ses enseignants.

## Parcours et présentation

Matières par classe avec enseignants, emploi hebdomadaire en liste journalière sur mobile, cahier de texte par séance, ressources par matière.

Recherche et ordre • Jour croissant ; matière.

Informations à afficher • Matières, enseignants, créneaux, salles, contenus de séances, ressources.

Téléphone • Emploi du temps en liste par jour.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Classe en vigueur | Lecture | Affectation de l’élève | Ancienne classe archivée nommée |
| Séance du cahier | Lecture | Publiée par l’enseignant | Non publiée : absente |

## Boutons et effets

| Commande | Effet | Conditions et effets |
|---|---|---|
| Ouvrir une séance | Contenu et pièces du cahier de texte | Classes de l’élève seulement |
| Télécharger une ressource | Document mis à disposition | Droits de la classe |
| Voir un changement | Ancienne et nouvelle version datées | Signalé en notification |

## Règle de décision

Seuls les contenus publiés de ses séances sont visibles ; un brouillon d’enseignant ou une autre classe n’apparaissent jamais.

Habilitation • Lire ses classes seulement.

Destinataires • Aucun envoi à la consultation.

## Permissions, cumul et délégations

Lecture seule ; les dépôts vivent en page Devoirs.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

Petite école : cahier simple multi-matières. Grande école : ressources par matière et changements fréquents signalés.

## Exemple de travail

Séance du 13/01 en mathématiques : « fractions — exercices 1 à 4 », ressource jointe téléchargée ; la séance de l’après-midi en histoire est publiée à 17 h et apparaît alors seulement.

## Erreurs, notifications, historique et mobile

Changement de salle publié avec sa date. Historique des séances de sa classe. Mobile : liste par jour.

## Contrôles de recette

1. Cahier de texte d’une autre classe par URL : refus.
2. Séance non publiée invisible jusqu’à publication.
3. Ressource retirée par l’enseignant : mention datée, plus de téléchargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-03 · Devoirs et corrections

---

# Devoirs et corrections

<!--ID:STU-03-->
<!--NAV:Pages élève-->

`/portal/student/homework`

Que dois-je rendre, mon fichier est-il accepté, et qu’a corrigé mon enseignant ?

## Définition et objectif

Cycle complet du devoir côté élève : consignes publiées avec échéances, dépôt de fichier relu avant confirmation avec preuve horodatée, corrections et retours publiés par l’enseignant sur son seul rendu.

## Parcours et présentation

Devoirs par échéance et état (à rendre, rendu, en retard, corrigé, clos), dépôt guidé avec relecture, historique des preuves.

Recherche et ordre • Échéance croissante.

Informations à afficher • Devoir, consigne, échéance, état, preuve de dépôt, correction et retour publiés.

Téléphone • Dépôt par sélecteur de fichier, preuve toujours visible après envoi.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Fichier déposé | Oui pour rendre | Types et taille acceptés par l’enseignant | « Fichier refusé » avec le motif, devoir en brouillon |
| Confirmation de dépôt | Oui | Relecture puis confirmation explicite | Sans confirmation : aucun dépôt enregistré |
| Message au devoir | Non | Texte court joint au rendu | Vide accepté |
| Échéance dépassée | Lecture | Retard nommé automatiquement | Jamais masqué |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir la consigne | Texte, pièces et échéance | Mes devoirs seulement |
| Joindre puis relire | Prévisualise le fichier avant envoi | Aucune transmission avant confirmation |
| Confirmer le dépôt | Enregistre la preuve horodatée | Double clic = même preuve rendue |
| Voir la correction | Retour et note éventuelle publiés | Mon rendu seulement |

## Règle de décision

Ouvrir la consigne publiée et vérifier l’échéance ; joindre son travail, relire puis confirmer le dépôt ; recevoir une preuve de remise et consulter le retour publié. Un fichier refusé laisse le devoir en brouillon et indique le motif.

Habilitation • Rendre ses devoirs seulement.

Destinataires • Enseignant du devoir à chaque dépôt confirmé ; élève aux corrections publiées.

## Permissions, cumul et délégations

Aucun dépôt pour un autre élève ; le parent ne peut pas déposer à sa place.

## Validation directe et par email

NON APPLICABLE — dépôt direct tracé ; les corrections sont publiées par l’enseignant.

## Variantes selon la taille

Petite école : devoirs multi-matières du même enseignant. Grande école : files par matière et échéances rapprochées.

## Exemple de travail

Devoir de fractions : fichier joint à 19 h 02, relu, confirmé à 19 h 03 avec preuve ; fichier d’une première tentative refusé pour taille conservé en brouillon avec le motif, corrigé puis déposé.

## Erreurs, notifications, historique et mobile

Fichier refusé : devoir en brouillon, motif exact, aucun dépôt partiel. Notifications de correction publiée. Historique des preuves. Mobile : dépôt guidé en trois étapes visibles.

## Contrôles de recette

1. Fichier trop lourd : refus nommé, brouillon conservé.
2. Confirmer deux fois : une seule preuve horodatée.
3. Correction d’un camarade cherchée : inaccessible.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-04 · Résultats, assiduité et discipline

---

# Résultats, assiduité et discipline

<!--ID:STU-04-->
<!--NAV:Pages élève-->

Évaluations · Notes et résultats · Bulletins · Assiduité · Discipline

Quels résultats publiés me concernent, quelles absences et notifications me sont propres ?

## Définition et objectif

Lecture de ses résultats publiés (évaluations, notes, bulletins), de son assiduité statuée et des notifications disciplinaires qui le concernent, avec les voies de réponse prévues par l’école.

## Parcours et présentation

Résultats par matière et période publiés seulement, bulletins en PDF, assiduité du mois avec statuts, notifications disciplinaires datées.

Recherche et ordre • Période décroissante.

Informations à afficher • Évaluations publiées, notes, bulletins, absences et retards statués, discipline notifiée.

Téléphone • Cartes par matière et période.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Élève | Lecture | Son compte lié | Autre élève inaccessible |
| Période | Lecture | Publiée seulement | En cours de validation : absente nommée « en cours » |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Ouvrir un bulletin | PDF de la version publiée | Le sien seulement |
| Voir le détail d’une note publiée | Évaluation et barème | Publiée seulement |
| Répondre selon la procédure | Transmet sa réponse prévue | Décision jamais prise ici |
| Exporter mon bulletin | Document personnel | Le sien seulement |

## Règle de décision

Seuls les résultats publiés après validation sont visibles ; une note en saisie ou un bulletin en préparation n’apparaît jamais. Les absences affichent leur statut décidé par l’école.

Habilitation • Lire ses seuls résultats publiés.

Destinataires • Aucun envoi à la consultation ; ses réponses éventuelles partent au rôle compétent.

## Permissions, cumul et délégations

Aucune modification de notes ou de présences possible.

## Validation directe et par email

NON APPLICABLE.

## Variantes selon la taille

Petite école : bulletins trimestriels simples. Grande école : périodes et matières détaillées.

## Exemple de travail

Résultat publié de mathématiques /20 avec l’évaluation du chapitre 3 ; le bulletin T1 complet téléchargeable ; absence du 14/01 affichée « justifiée » après décision du surveillant général.

## Erreurs, notifications, historique et mobile

Version corrigée de bulletin : la nouvelle version datée remplace l’ancienne à l’écran. Notifications de publication. Mobile : cartes par matière.

## Contrôles de recette

1. Note en cours de validation invisible jusqu’à publication.
2. Bulletin d’un camarade par URL : refus.
3. Absence affichée avec son statut décidé, jamais modifiable ici.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-05 · Bibliothèque, services et demandes

---

# Bibliothèque, services et demandes

<!--ID:STU-05-->
<!--NAV:Pages élève-->

Bibliothèque · Transport · Cantine · Mes demandes

Quels livres puis-je emprunter, quel est mon service de transport et de cantine, et quelles demandes puis-je formuler ?

## Définition et objectif

Vie pratique de l’élève : catalogue et emprunts de bibliothèque dans les règles de l’école, ligne de transport et arrêts de son affectation, menus et consommations cantine de son service, demandes autorisées transmises aux bons rôles avec suivi.

## Parcours et présentation

Catalogue cherchable avec états, mon service transport (ligne, arrêt, horaires) et cantine (menus, réservations visibles), demandes par état avec réponses.

Recherche et ordre • Titre pour la bibliothèque ; date pour les services.

Informations à afficher • Ouvrages et mes emprunts, ligne et horaires, menus et consommations, demandes et réponses.

Téléphone • Cartes par service, bibliothèque en recherche simple.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Réservation de livre | Selon la règle | Ouvrage disponible ou en attente | Déjà prêté : attente nommée |
| Demande | Oui pour formuler | Type autorisé, objet, date si applicable | Type non autorisé refusé avec l’alternative |
| Service cantine | Lecture | Réservations faites par la famille ou la règle | Modification selon les droits du portail |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Réserver un ouvrage | Entrée en file datée | Disponible ou attente nommée |
| Voir mes emprunts | Échéances de mes prêts | Les siens seulement |
| Formuler une demande | Transmise au rôle compétent | Réponse suivie dans la demande |
| Voir mon transport | Ligne, arrêt, horaires publiés | Affectation de l’élève seulement |

## Règle de décision

Les demandes de l’élève sont transmises et suivies ; elles ne produisent aucun effet automatique sur les services, qui restent aux rôles compétents et, pour les actes familiaux, au parent.

Habilitation • Lire ses services et formuler ses demandes autorisées.

Destinataires • Bibliothécaire sur les réservations ; rôle compétent sur chaque demande.

## Permissions, cumul et délégations

Aucun accès aux emprunts, trajets ou consommations d’autres élèves.

## Validation directe et par email

NON APPLICABLE — demandes tracées, décisions aux rôles compétents.

## Variantes selon la taille

Petite école : bibliothèque et services simples. Grande école : files de réservation par titre demandé.

## Exemple de travail

Réservation d’un roman prêté jusqu’au 26/01 : entrée en file au rang 2 daté ; à son retour, notification « disponible » et retrait au CDI dans le délai de la règle.

## Erreurs, notifications, historique et mobile

Livre en retard nommé avec l’échéance. Réponses aux demandes visibles dans leur fil. Historique de ses emprunts. Mobile : recherche simple et cartes.

## Contrôles de recette

1. Emprunter l’exemplaire déjà prêté à un camarade : attente ou refus nommé, jamais de double prêt.
2. Demande vers un rôle incompétent : refus avec le bon destinataire proposé.
3. Consommation cantine d’un autre élève invisible.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-06 · Messagerie, agenda et profil

---

# Messagerie, agenda et profil

<!--ID:STU-06-->
<!--NAV:Pages élève-->

Messagerie · Agenda · Notifications · Mon profil

Qui puis-je contacter dans l’école, quels événements me concernent, et quel est mon profil visible ?

## Définition et objectif

Échanges autorisés de l’élève (enseignants de ses classes, surveillant, bibliothécaire), agenda de ses événements scolaires, notifications qui le concernent, et profil limité à ses coordonnées déclarées dans le produit.

## Parcours et présentation

Conversations par correspondant autorisé, agenda par date, notifications datées, profil sobre.

Recherche et ordre • Date décroissante.

Informations à afficher • Conversations, événements, notifications, profil.

Téléphone • Cartes par conversation et événement.

## Champs et contrôles

| Champ | Requis | Format ou source | Si le contrôle échoue |
|---|---|---|---|
| Correspondant | Oui | Rôles autorisés de ses classes | Hors périmètre refusé |
| Message | Oui pour écrire | Texte court | Vide refusé |
| Profil | Lecture et corrections déclarées | Coordonnées permises par l’école | Correction sensible renvoyée au secrétariat |

## Boutons et effets

| Commande | Effet | Conditions et refus |
|---|---|---|
| Écrire | Message dans la conversation autorisée | Destinataires de ses classes seulement |
| Ouvrir un événement | Détail et inscription si ouverte | Événements de ses classes |
| Marquer lu | Accuse la notification | Ses notifications seulement |
| Mettre à jour mon profil | Coordonnées permises datées | Le reste au secrétariat |

## Règle de décision

L’élève écrit dans ses conversations liées uniquement ; les messages des parents et de la famille ne transitent pas par son compte.

Habilitation • Ses conversations et son profil seulement.

Destinataires • Correspondants nommés autorisés.

## Permissions, cumul et délégations

Aucun accès à la messagerie parentale ni aux conversations d’autres élèves.

## Validation directe et par email

NON APPLICABLE — échanges directs tracés.

## Variantes selon la taille

Petite école : conversations simples multi-rôles. Grande école : conversations par matière et par service.

## Exemple de travail

Question à son enseignante de mathématiques dans la conversation de la classe, réponse publiée dans le même fil ; badge de notification effacé après lecture.

## Erreurs, notifications, historique et mobile

Correspondant hors de ses classes refusé avant envoi. Historique de ses conversations conservé selon les règles de l’école. Mobile : fils en cartes.

## Contrôles de recette

1. Écrire à un enseignant hors de ses classes : refus.
2. Lire la conversation parentale depuis le compte élève : impossible.
3. Notification marquée lue : état conservé après rechargement.
4. Rejouer les cinq essais communs.

## Continuer vers

- STU-01 · Accueil élève

---

# Annexe — Écrans élève et points de vue R27

<!--ID:STU-ANNEXE-->
<!--NAV:Pages élève-->

| Code | Écran | Point de vue Élève |
|---|---|---|
| BP-STU-001 | Tableau de bord élève | Page STU-01 |
| BP-STU-002 | Mes matières | Page STU-02 |
| BP-STU-003 | Emploi du temps élève | Page STU-02 |
| BP-STU-004 | Cours et ressources élève | Page STU-02 |
| BP-STU-005 | Cahier de texte élève | Page STU-02 |
| BP-STU-006 | Devoirs élève | Page STU-03 |
| BP-STU-007 | Évaluations élève | Page STU-04 |
| BP-STU-008 | Notes et résultats élève | Page STU-04 |
| BP-STU-009 | Bulletins élève | Page STU-04 |
| BP-STU-010 | Assiduité élève | Page STU-04 |
| BP-STU-011 | Discipline élève | Page STU-04 |
| BP-STU-012 | Bibliothèque élève | Page STU-05 |
| BP-STU-013 | Transport élève | Page STU-05 |
| BP-STU-014 | Cantine élève | Page STU-05 |
| BP-STU-015 | Mes demandes élève | Page STU-05 |
| BP-STU-016 | Messagerie élève | Page STU-06 |
| BP-STU-017 | Agenda élève | Page STU-06 |
| BP-STU-018 | Notifications élève | Page STU-06 |
| BP-STU-019 | Mon profil élève | Page STU-06 |

Les écrans parents BP-PAR relèvent du dossier R26 ; la distinction parent/élève est définie à la page Droits et décisions.


---

# Pôle GOV

# GOV — Gouvernance et administration (6 modules, 26 sous-modules)

Pôle de la structure : postes, nominations, autorisations et validations, structure de l’établissement, gouvernance de groupe, tâches. Les détails par rôle vivent dans les dossiers R02–R27 ; ce fichier décrit le comportement de chaque sous-module.

## GOV-ORG · Organigramme et fonctions

### GOV-ORG-01 Postes et services
- **Définition** : services et postes de l’organigramme, vacants compris, avec places et rattachements. **Initiateur** : Owner (R09) ; utilisateurs : direction, R13 en préparation.
- **Actions** : créer un service/poste vacant, rattacher, archiver un poste sans dépendance. **Règle** : un poste vacant ne crée aucun compte ni droit.
- **Exemple** : poste « secrétaire » créé vacant le 01/09/2026 avant recrutement. **Acceptation** : poste visible sans titulaire, aucun accès associé.

### GOV-ORG-02 Cumul de fonctions
- **Définition** : règles et visualisation du cumul de postes/rôles d’une même personne. **Initiateur** : Owner ; utilisateurs : la personne en « Mes rôles ».
- **Actions** : déclare les cumuls autorisés, détecte les conflits (double signature). **Règle** : le cumul ne crée jamais le droit de se valider soi-même.
- **Exemple** : Ahmed directeur + enseignant, deux contextes séparés. **Acceptation** : conflit de séparation bloqué avec le motif.

### GOV-ORG-03 Affectations et rattachements
- **Définition** : lien daté d’une personne à un service/école/site. **Initiateur** : Owner/R13 ; utilisateurs : la personne affectée.
- **Actions** : affecter, transférer (avec dates), terminer. **Règle** : une affectation terminée retire les droits du seul périmètre concerné.
- **Exemple** : transfert de site au 01/01/2027 avec historique conservé. **Acceptation** : droits recalculés à la date, sans toucher aux autres affectations.

### GOV-ORG-04 Historique organisationnel
- **Définition** : journal des postes, titulaires et affectations passés. **Initiateur** : système ; utilisateurs : Owner, direction, auditeur.
- **Actions** : consulter en lecture seule par période. **Règle** : l’historique ne se réécrit pas ; une correction est une nouvelle entrée datée.
- **Exemple** : titulaire d’un poste en 2025 retrouvé avec ses dates exactes. **Acceptation** : aucune modification possible par URL.

## GOV-NOM · Nominations et délégations

### GOV-NOM-01 Nomination des responsables
- **Définition** : lien daté personne→poste avec rôle lié proposé. **Initiateur** : Owner ; utilisateurs : titulaire, secrétariat.
- **Actions** : nommer (personne identifiée), remplacer daté, terminer. **Règle** : une nomination approuvée ne rend pas utilisable un compte suspendu.
- **Exemple** : nomination du directeur le 01/09/2026 (fiche atelier V2). **Acceptation** : conflit de titulaire unique affiché avant confirmation.

### GOV-NOM-02 Délégations temporaires
- **Définition** : transmission bornée d’un droit (domaine, actions, dates, plafond). **Initiateur** : détenteur du droit ; bénéficiaire distinct actif.
- **Actions** : vérifier (simulation), soumettre, activer par visa. **Règle** : jamais plus large que les droits transmissibles du délégant ; sous-délégation désactivée par défaut.
- **Exemple** : délégation dépenses < 10 000 MAD du 01/10 au 15/10 (bornes 9 999/10 000 testées). **Acceptation** : cas limites conformes au simulateur.

### GOV-NOM-03 Révocation et expiration
- **Définition** : fin anticipée ou naturelle des délégations et mandats. **Initiateur** : délégant/Owner ; système à l’échéance.
- **Actions** : suspendre, révoquer avec motif, recalculer immédiatement. **Règle** : les décisions déjà exécutées restent au journal ; les brouillons du bénéficiaire deviennent irréalisables.
- **Exemple** : révocation le 08/10 pendant une consultation — validation refusée. **Acceptation** : session ouverte du bénéficiaire mise à jour sans donnée résiduelle.

### GOV-NOM-04 Suppléances
- **Définition** : désignation d’un remplaçant habilité sur le même périmètre. **Initiateur** : Owner/directeur ; utilisateurs : suppléant, demandeurs.
- **Actions** : désigner, activer à la demande ou à date, retirer. **Règle** : le suppléant ne peut pas être le demandeur de sa propre validation quand la séparation l’exige.
- **Exemple** : suppléante finance désignée avant le congé du titulaire. **Acceptation** : demandes routées sans interruption.

## GOV-APR · Autorisations et validations

### GOV-APR-01 Catalogue des permissions
- **Définition** : référentiel des actions (consulter, créer, modifier, valider, supprimer, exporter, publier, encaisser…) par domaine. **Initiateur** : plateforme/Owner en lecture.
- **Actions** : consulter le catalogue, rattacher chaque case à sa source. **Règle** : aucune action n’est inférée d’une autre (export ≠ lecture).
- **Exemple** : « publier » distinct de « créer » en communication R02. **Acceptation** : case sans source = droit effectif nul.

### GOV-APR-02 Politiques d’approbation
- **Définition** : par opération, visa requis ou non, canaux email/directe, décideur et suppléant. **Initiateur** : Owner/groupe ; utilisateurs : demandeurs et décideurs.
- **Actions** : configurer avec aperçu d’impact, versionner. **Règle** : visa obligatoire ⇒ au moins un canal actif.
- **Exemple** : admissions en validation directe, dépenses sensibles par email. **Acceptation** : deux canaux coupés refusés.

### GOV-APR-03 Séparation des tâches
- **Définition** : interdiction de cumuler demande et validation (et variantes) sur les opérations désignées. **Initiateur** : système selon la politique.
- **Actions** : bloquer la double signature, y compris en cumul de rôles. **Règle** : une personne ne signe jamais deux fois sous deux rôles.
- **Exemple** : dépense préparée par le directeur validée par l’Owner, pas par lui-même en contexte finance. **Acceptation** : auto-validation refusée avec la voie de suppléance.

### GOV-APR-04 Seuils et exceptions
- **Définition** : plafonds par opération (montant, devise, opérateur strict/inclusif) et exceptions motivées datées. **Initiateur** : Owner/direction financière.
- **Actions** : fixer, simuler aux bornes, déroger daté. **Règle** : la borne exacte suit l’opérateur configuré (ex. < 10 000 : 10 000 remonte).
- **Exemple** : seuil de délégation < 10 000 MAD testé à 9 999/10 000. **Acceptation** : simulateur conforme aux trois cas.

### GOV-APR-05 Demandes en attente
- **Définition** : file unique des demandes soumises par état. **Initiateur** : système (soumissions) ; utilisateurs : décideurs désignés.
- **Actions** : examiner, approuver, refuser motivé, demander un complément, exécuter/reprendre. **Règle** : Approuvé ≠ Exécuté ; reprise sans doublon.
- **Exemple** : dépense approuvée en panne à l’exécution reprise une seule fois. **Acceptation** : double clic = même résultat.

## GOV-EST · Structure établissement

### GOV-EST-01 Fiche école et identité visuelle
- **Définition** : identité officielle/commerciale, code stable, logo et affichage portails. **Initiateur** : Owner ; plateforme pour le code/propriété.
- **Actions** : proposer des versions datées, comparer avant/après. **Règle** : le code ne change jamais dans l’interface école.
- **Exemple** : nouveau logo publié aux portails après confirmation. **Acceptation** : anciennes versions retrouvables.

### GOV-EST-02 Sites et bâtiments
- **Définition** : sites, bâtiments, salles et capacités. **Initiateur** : Owner/R13 ; utilisateurs : R11 (affectations), logistique.
- **Actions** : créer sites/salles, gérer capacités. **Règle** : une salle appartient à un seul site ; les conflits de capacité bloquent les publications.
- **Exemple** : salle de 30 places bloquant une classe de 32 en emploi du temps. **Acceptation** : conflit nommé avant publication.

### GOV-EST-03 Cycles et niveaux
- **Définition** : cycles, niveaux, filières du référentiel de l’école. **Initiateur** : R11 ; validation de structure selon la règle.
- **Actions** : versions datées par année. **Règle** : un niveau publié ne se supprime pas en cours d’année.
- **Exemple** : filière ajoutée pour l’année suivante seulement. **Acceptation** : année en cours inchangée.

### GOV-EST-04 Calendrier et années scolaires
- **Définition** : années (dates), périodes, vacances et jours ouvrés. **Initiateur** : R11/Owner.
- **Actions** : préparer, ouvrir avec contrôles, clore en lecture. **Règle** : une seule année ouverte par cycle ; chevauchements refusés.
- **Exemple** : rentrée préparée en brouillon sans rouvrir l’année close. **Acceptation** : conflits de dates nommés.

### GOV-EST-05 Assistant de rentrée
- **Définition** : parcours guidé année → structure → modules → récapitulatif, repris en brouillon. **Initiateur** : Owner/R11.
- **Actions** : étapes contrôlées, reprise par référence, abandon motivé du seul brouillon. **Règle** : une étape dépendante devient « à vérifier » après modification amont.
- **Exemple** : reprise après changement d’offre (options signalées). **Acceptation** : aucune seconde école créée en reprise.

## GOV-GRP · Gouvernance de groupe

### GOV-GRP-01 Établissements du groupe
- **Définition** : registre des rattachements actifs et historiques. **Initiateur** : R02 ; utilisateurs : R03–R08 selon mandats.
- **Actions** : lire les portées, suivre les échéances. **Règle** : sans consentement, aucune donnée ne remonte.
- **Exemple** : école retirée absente des totaux dès l’actualisation. **Acceptation** : historique conservé avec portée d’époque.

### GOV-GRP-02 Politiques communes
- **Définition** : règles versionnées et datées applicables par portée. **Initiateur** : R02 (publication) ; préparation R03/R04.
- **Actions** : publier (effet futur), versionner, révoquer motivé. **Règle** : l’ancienne version gouverne jusqu’à l’effet.
- **Exemple** : politique bulletins effet 01/10/2026. **Acceptation** : v1 puis v2 aux dates exactes.

### GOV-GRP-03 Autonomie locale
- **Définition** : périmètre des décisions restant à l’école malgré le rattachement. **Initiateur** : propriétaire du groupe (politiques) ; Owners (consentements).
- **Actions** : lire les portées et exclusions nommées. **Règle** : un domaine non consenti n’est jamais consolidé « en creux ».
- **Exemple** : finances d’Atlas exclues et nommées dans les totaux. **Acceptation** : aucune ligne financière de cette école.

### GOV-GRP-04 Validations inter-établissements
- **Définition** : circuits où une décision de groupe traverse deux écoles. **Initiateur** : R02/R03 selon le cas.
- **Actions** : transmettre avec références croisées, jamais de fusion des dossiers locaux. **Règle** : chaque école garde ses pièces et ses décisions.
- **Exemple** : plan d’action inter-écoles suivi en consolidations seulement. **Acceptation** : dossiers locaux inchangés.

## GOV-TSK · Tâches et processus

### GOV-TSK-01 Tâches manuelles et automatiques
- **Définition** : travaux attribués (personne, échéance, pièces) sans aucun droit nouveau. **Initiateur** : tout responsable ; exécution par la personne désignée.
- **Actions** : créer, démarrer, signaler un blocage, transmettre pour réception. **Règle** : la réception appartient au demandeur.
- **Exemple** : mission technique avec preuve photo réceptionnée. **Acceptation** : auto-clôture impossible.

### GOV-TSK-02 Échéances et escalades
- **Définition** : rappels et escalades datées des tâches ouvertes. **Initiateur** : système selon la configuration.
- **Actions** : alerter, réaffecter motivé, conserver l’échéance initiale. **Règle** : l’escalade ne masque jamais le retard.
- **Exemple** : tâche échue en tête de file jusqu’à réception. **Acceptation** : historique complet visible.

### GOV-TSK-03 Workflows configurables
- **Définition** : enchaînements d’étapes configurables par opération. **Initiateur** : Owner/R13 dans les règles imposées.
- **Actions** : prévisualiser l’impact, versionner. **Règle** : jamais de workflow rendant un visa obligatoire impossible.
- **Exemple** : circuit admission prévisualisé avant activation. **Acceptation** : demandes en cours non cassées par le changement.

### GOV-TSK-04 Notifications de responsabilité
- **Définition** : information des responsables à chaque changement d’état qui les concerne. **Initiateur** : système.
- **Actions** : notifier demandeur, exécutant, décideur selon l’événement. **Règle** : notification ≠ décision ; échec d’envoi suivi séparément.
- **Exemple** : décideur notifié à la soumission, demandeur à la décision. **Acceptation** : accusés tracés par destinataire.


---

# Pôle PED

# PED — Pédagogie et vie scolaire (13 modules, 60 sous-modules)

## PED-ADM · Admissions et inscriptions

### PED-ADM-01 Formulaires de candidature
- **Définition** : campagnes et formulaires par niveau avec pièces exigées. **Initiateur** : R15 ; familles déposent.
- **Actions** : publier (visa selon la règle), clore daté. **Règle** : campagne close = dépôt refusé, jamais d’inscription fantôme.
- **Exemple** : campagne 6e ouverte du 08/01 au 28/02/2027. **Acceptation** : dépôt hors dates refusé avec la règle affichée.

### PED-ADM-02 Pièces et dossiers
- **Définition** : checklist de pièces par dossier, illisible = manquante motivée. **Initiateur** : R14/R15.
- **Actions** : marquer présentes/manquantes, demander des compléments datés. **Règle** : transmission seulement si complet.
- **Exemple** : justificatif de domicile demandé le 12/01, reçu le 17/01. **Acceptation** : historique des compléments conservé.

### PED-ADM-03 Listes d'attente
- **Définition** : files ordonnées par complétude datée, par niveau. **Initiateur** : R15 (gestion) ; décision au directeur.
- **Actions** : classer, proposer le premier rang. **Règle** : jamais d’admission automatique sur place libérée.
- **Exemple** : rang 1 proposé au directeur quand une place se libère. **Acceptation** : ordre jamais réécrit en silence.

### PED-ADM-04 Décisions d'admission
- **Définition** : acceptation (place atomique), refus motivé, attente. **Initiateur** : directeur (R10) ; R15 transmet et exécute.
- **Actions** : décider sur dossier complet, notifier. **Règle** : refus sans scolarité ni facture définitive.
- **Exemple** : dernière place de 6e B attribuée une seule fois malgré deux écrans ouverts. **Acceptation** : atomicité vérifiée.

### PED-ADM-05 Réinscriptions
- **Définition** : campagnes annuelles depuis les effectifs, avec accords familiaux. **Initiateur** : R15/R14.
- **Actions** : préparer, instruire, transmettre les exceptions. **Règle** : sans réponse à l’échéance = exception transmise, jamais radiation silencieuse.
- **Exemple** : 398 confirmés, 9 en attente, 5 exceptions départ. **Acceptation** : volumes concordants avec les confirmations.

## PED-STU · Élèves et familles

### PED-STU-01 Dossier élève
- **Définition** : fiche unique de scolarité (états, affectations, documents administratifs). **Initiateur** : admissions/direction ; lecture selon habilitations.
- **Actions** : créer après inscription confirmée, compléter, archiver au départ. **Règle** : aucune fiche sans inscription décidée.
- **Exemple** : fiche créée à l’acceptation du 18/01/2027. **Acceptation** : pas de doublon par homonymie sans rapprochement.

### PED-STU-02 Responsables légaux
- **Définition** : liens vérifiés personne→élève commandant les accès parent et les autorisations. **Initiateur** : R15 (reconnaissance vérifiée).
- **Actions** : vérifier, lier, suspendre un lien selon la procédure. **Règle** : lien non vérifié = aucun accès portail.
- **Exemple** : deux responsables liés à Adam, chacun sous son compte. **Acceptation** : accès refusé tant que le lien n’est pas vérifié.

### PED-STU-03 Contacts et autorisations de sortie
- **Définition** : contacts utiles et autorisations de sortie/remise d’élève. **Initiateur** : famille/école selon la procédure ; garde secrétaire/R18.
- **Actions** : déclarer, vérifier, tracer les remises sensibles. **Règle** : remise à une personne non autorisée impossible dans le flux prévu.
- **Exemple** : personne autorisée de sortie ajoutée avec vérification datée. **Acceptation** : trace de remise retrouvée.

### PED-STU-04 Relations fratrie
- **Définition** : liens entre élèves d’une même famille pour fratries tarifaires et accès parent multi-enfants. **Initiateur** : R15.
- **Actions** : rapprocher sur preuves, jamais fusionner les dossiers. **Règle** : homonymie seule ne crée aucun lien.
- **Exemple** : Adam et Lina rapprochés comme fratrie après vérification. **Acceptation** : dossiers élèves distincts conservés.

### PED-STU-05 Transferts sécurisés
- **Définition** : transferts d’élève entre écoles/classes avec accords requis. **Initiateur** : direction des deux écoles selon la règle.
- **Actions** : préparer le dossier de transfert, accuser réception. **Règle** : transfert sans accord des deux côtés = aucun mouvement.
- **Exemple** : transfert inter-écoles du groupe avec accusés datés. **Acceptation** : origine et destination tracées.

### PED-STU-06 Consentements
- **Définition** : consentements familiaux requis (images, sorties, traitements) versionnés. **Initiateur** : école (demande), parent (acte).
- **Actions** : demander, consentir/refuser datés, retirer selon la procédure. **Règle** : un consentement retiré arrête les usages futurs, sans réécrire le passé.
- **Exemple** : consentement photo retiré le 02/02, publications postérieures exclues. **Acceptation** : historique des versions conservé.

## PED-CLS · Classes et scolarité

### PED-CLS-01 Niveaux et filières
- **Définition** : référentiels par année (niveaux, filières). **Initiateur** : R11.
- **Actions** : versions datées. **Règle** : modification = période suivante.
- **Exemple** : filière ajoutée pour 2027-2028 seulement. **Acceptation** : année courante inchangée.

### PED-CLS-02 Classes et groupes
- **Définition** : classes et groupes avec capacités et effectifs. **Initiateur** : R11.
- **Actions** : créer, vérifier les capacités. **Règle** : capacité > 0 exigée ; dépassement bloquant nommé.
- **Exemple** : 6e A à 32 pour 30 places signalée avant ouverture. **Acceptation** : conflit visible avant affectations.

### PED-CLS-03 Affectation des élèves
- **Définition** : inscription des élèves dans les classes après décision. **Initiateur** : R15/direction.
- **Actions** : affecter (capacité revérifiée), équilibrer. **Règle** : aucune affectation sans décision d’admission.
- **Exemple** : admis affectés avec capacités revérifiées au clic. **Acceptation** : pas de dépassement silencieux.

### PED-CLS-04 Passage et redoublement
- **Définition** : décisions de fin d’année préparées par les conseils, validées selon la règle. **Initiateur** : R11/conseils ; validation direction.
- **Actions** : listes récapitulées, application datée. **Règle** : l’année close n’est jamais réécrite.
- **Exemple** : 12 redoublements motivés appliqués à la rentrée. **Acceptation** : récapitulatif relu avant application.

### PED-CLS-05 Changement de classe
- **Définition** : mouvements individuels motivés et datés. **Initiateur** : direction/R11.
- **Actions** : déplacer avec capacités des deux côtés revérifiées. **Règle** : historique conservé des deux côtés.
- **Exemple** : 2 élèves de 6e A vers 6e B avec motifs. **Acceptation** : effectifs concordants après mouvement.

## PED-CUR · Programmes et matières

### PED-CUR-01 Référentiels par pays
- **Définition** : cadres de programmes déclaratifs par contexte, sans obligation figée du produit. **Initiateur** : R11/Owner (déclaratif).
- **Actions** : rattacher les programmes au référentiel choisi de l’école. **Règle** : aucun contenu réglementaire inventé par le produit.
- **Exemple** : référentiel national déclaré pour le cycle collège. **Acceptation** : source documentée au dossier.

### PED-CUR-02 Matières et coefficients
- **Définition** : matières et coefficients par niveau, versionnés. **Initiateur** : R11.
- **Actions** : définir (coefficient > 0), publier daté. **Règle** : effet à la période suivante après publication de résultats.
- **Exemple** : coefficient d’histoire corrigé pour le T2 seulement. **Acceptation** : moyennes T1 inchangées.

### PED-CUR-03 Progressions pédagogiques
- **Définition** : déroulés par niveau/matière suivis dans les cahiers de texte. **Initiateur** : R11 et enseignants.
- **Actions** : décrire, rattacher les séances. **Règle** : progression déclarative, jamais de contrôle de présence pédagogique automatique.
- **Exemple** : progression de fractions rattachée aux séances de janvier. **Acceptation** : séances retrouvées par progression.

### PED-CUR-04 Objectifs d'apprentissage
- **Définition** : objectifs attendus par séquence/compétence. **Initiateur** : enseignants/R11.
- **Actions** : publier aux classes concernées. **Règle** : objectifs visibles des seuls destinataires prévus.
- **Exemple** : objectifs du chapitre 3 publiés en 6e A. **Acceptation** : aucune diffusion hors classe.

## PED-TIM · Emplois du temps

### PED-TIM-01 Créneaux et calendriers
- **Définition** : créneaux types et calendriers d’emploi. **Initiateur** : R11.
- **Actions** : versionner les grilles horaires. **Règle** : un créneau hors calendrier refusé.
- **Exemple** : grille du mercredi matin modifiée pour l’année suivante. **Acceptation** : versions datées retrouvées.

### PED-TIM-02 Salles et ressources
- **Définition** : salles et ressources réservables avec capacités. **Initiateur** : R11/logistique.
- **Actions** : réserver dans les emplois du temps. **Règle** : double réservation bloquante nommée.
- **Exemple** : salle informatique double réservée le mardi 10 h détectée. **Acceptation** : conflit textuel affiché.

### PED-TIM-03 Disponibilités enseignants
- **Définition** : disponibilités déclarées alimentant la construction. **Initiateur** : enseignants ; arbitrage R11.
- **Actions** : déclarer par période. **Règle** : indisponibilité déclarée respectée sauf arbitrage tracé.
- **Exemple** : indisponibilité du jeudi après-midi prise en compte. **Acceptation** : grille sans créneau sur l’indisponibilité.

### PED-TIM-04 Génération sans conflits
- **Définition** : génération assistée respectant enseignant/classe/salle. **Initiateur** : R11.
- **Actions** : générer, corriger les conflits nommés, valider. **Règle** : publication impossible avec conflit bloquant.
- **Exemple** : enseignant en double le mardi 10 h bloquant la publication. **Acceptation** : trois ressources du conflit nommées.

### PED-TIM-05 Remplacements ponctuels
- **Définition** : remplacements datés d’enseignants absents. **Initiateur** : R11/direction.
- **Actions** : affecter le remplaçant habilité au créneau. **Règle** : la grille d’origine n’est jamais réécrite.
- **Exemple** : remplacement du 14/01 sur 2 créneaux tracé. **Acceptation** : historique du titulaire intact.

## PED-ATT · Présences et retards

### PED-ATT-01 Appel enseignant
- **Définition** : présence constatée par l’enseignant du créneau. **Initiateur** : R20 (ou remplaçant affecté).
- **Actions** : appeler, corriger avant consolidation avec motif. **Règle** : seuls les élèves de la classe du créneau.
- **Exemple** : appel de 6e A à 8 h validé en une minute. **Acceptation** : classe hors affectation refusée.

### PED-ATT-02 Absences et retards
- **Définition** : signalements horodatés transmis au surveillant général. **Initiateur** : R20/R19.
- **Actions** : signaler avec heure et motif communiqué. **Règle** : jamais de validation de terrain sur le statut.
- **Exemple** : retard 8 h 02 transmis au R18. **Acceptation** : état « en attente » visible.

### PED-ATT-03 Justificatifs parents
- **Définition** : pièces et motifs transmis par la famille, statués par l’école. **Initiateur** : parent (R26) ; statut R18.
- **Actions** : transmettre, compléter, suivre le statut. **Règle** : pièce illisible = complément nommé.
- **Exemple** : certificat joint le soir même, statut « justifié » le lendemain. **Acceptation** : historique conservé.

### PED-ATT-04 Alertes et suivi
- **Définition** : répétitions et seuils déclenchant le suivi du R18. **Initiateur** : système selon seuils configurés.
- **Actions** : alerter, regrouper, escalader. **Règle** : l’alerte ne statue pas à la place du R18.
- **Exemple** : 7 retards en 15 jours signalés au dossier de suivi. **Acceptation** : seuil et période affichés.

## PED-HOM · Cahier de texte et devoirs

### PED-HOM-01 Leçons du jour
- **Définition** : contenus de séance publiés dans le cahier de texte. **Initiateur** : enseignant.
- **Actions** : consigner, publier à la classe. **Règle** : séance future non publiée par anticipation.
- **Exemple** : « fractions — exercices 1 à 4 » publié après la séance. **Acceptation** : brouillon invisible des élèves.

### PED-HOM-02 Devoirs et échéances
- **Définition** : consignes datées par classe avec échéances. **Initiateur** : enseignant.
- **Actions** : créer, prolonger tracé. **Règle** : classe affectée seulement destinataire.
- **Exemple** : devoir pour le 16/01 publié à la 6e A. **Acceptation** : aucune autre classe destinataire.

### PED-HOM-03 Pièces jointes
- **Définition** : fichiers des consignes et rendus avec contrôles de format/taille. **Initiateur** : enseignant (consignes), élève (rendus).
- **Actions** : joindre, relire, confirmer. **Règle** : fichier refusé = brouillon conservé avec motif.
- **Exemple** : rendu trop lourd refusé puis redéposé compressé. **Acceptation** : motif exact affiché.

### PED-HOM-04 Suivi des rendus
- **Définition** : états par élève (attendu, rendu, en retard, corrigé). **Initiateur** : système/enseignant.
- **Actions** : suivre, corriger, retourner. **Règle** : retour visible au seul élève concerné.
- **Exemple** : 24 rendus sur 26, corrections publiées élève par élève. **Acceptation** : retards nommés.

## PED-GRD · Notes et bulletins

### PED-GRD-01 Évaluations chiffrées
- **Définition** : épreuves notées avec barèmes par classe/matière. **Initiateur** : enseignant/R11.
- **Actions** : créer (coefficient, barème), saisir. **Règle** : hors barème refusé au champ.
- **Exemple** : évaluation /20 du chapitre 3. **Acceptation** : 21/20 refusé ligne par ligne.

### PED-GRD-02 Coefficients et moyennes
- **Définition** : calculs pondérés avec bases affichées. **Initiateur** : système selon le référentiel versionné.
- **Actions** : calculer, afficher la base. **Règle** : manquant ≠ zéro ; série incomplète nommée.
- **Exemple** : moyenne sur 3 évaluations présentes sur 4 signalée incomplète. **Acceptation** : formule relisible à l’écran.

### PED-GRD-03 Appréciations
- **Définition** : appréciations des enseignants reprises aux bulletins validés. **Initiateur** : enseignants.
- **Actions** : rédiger avant soumission de série. **Règle** : jamais modifiées par l’enseignant après validation sans nouvelle version.
- **Exemple** : appréciation de 6e A validée avec la série T1. **Acceptation** : version tracée.

### PED-GRD-04 Validation des résultats
- **Définition** : contrôle de complétude puis validation de la version consolidée. **Initiateur** : R11 (+ directeur selon la règle).
- **Actions** : vérifier, renvoyer motivé, valider. **Règle** : valider ≠ publier.
- **Exemple** : série renvoyée pour 2 manques puis revalidée. **Acceptation** : motifs de renvoi conservés.

### PED-GRD-05 Publication et PDF
- **Définition** : bulletins publiés aux élèves/parents liés, versions datées. **Initiateur** : R11/direction selon la règle.
- **Actions** : publier par classes confirmées, corriger par nouvelle version. **Règle** : portails basculés ensemble ; v1 conservée au journal.
- **Exemple** : correctif v2 publié le 22/12, v1 retrouvée. **Acceptation** : destinataires = seuls liés publiés.

## PED-CMP · Compétences

### PED-CMP-01 Référentiel de compétences
- **Définition** : compétences par cycle avec descripteurs. **Initiateur** : R11/enseignants.
- **Actions** : versionner les référentiels. **Règle** : code unique par compétence.
- **Exemple** : compétence « lire un graphique » du cycle 3. **Acceptation** : doublon de code refusé.

### PED-CMP-02 Grilles d'évaluation
- **Définition** : niveaux et critères d’observation. **Initiateur** : R11/enseignants.
- **Actions** : définir les grilles rattachées aux référentiels. **Règle** : grille versionnée par période.
- **Exemple** : grille à 3 niveaux pour le cycle 2. **Acceptation** : anciennes grilles consultables.

### PED-CMP-03 Progression individuelle
- **Définition** : suivi nominatif des acquis pour les élèves concernés. **Initiateur** : enseignants ; lecture selon habilitations.
- **Actions** : consigner les observations datées. **Règle** : jamais agrégé au groupe sans publication prévue.
- **Exemple** : progression d’un élève en lecture suivie au T1. **Acceptation** : accès limité aux enseignants de l’élève.

### PED-CMP-04 Bilans sans notes
- **Définition** : bilans par compétences pour les cycles concernés, publiés aux familles. **Initiateur** : R11/enseignants.
- **Actions** : générer, publier versionnés. **Règle** : cycles chiffrés exclus par construction.
- **Exemple** : bilan de cycle 2 publié sans aucune moyenne. **Acceptation** : aucune note affichée.

## PED-EXM · Examens

### PED-EXM-01 Calendrier des épreuves
- **Définition** : épreuves datées par classe/matière sans chevauchement de salle. **Initiateur** : R11.
- **Actions** : planifier, publier aux classes. **Règle** : salle en double bloquante.
- **Exemple** : examen de mathématiques le 15/01 en 2 salles. **Acceptation** : conflits nommés avant publication.

### PED-EXM-02 Convocations
- **Définition** : convocations nominatives des classes concernées. **Initiateur** : système/R11.
- **Actions** : émettre aux seuls convoqués. **Règle** : élève hors classe jamais convoqué.
- **Exemple** : 58 convoqués des deux classes de 6e. **Acceptation** : liste égale aux classes de l’épreuve.

### PED-EXM-03 Placement en salle
- **Définition** : affectation des élèves aux salles/capacités. **Initiateur** : R11/surveillance.
- **Actions** : placer, ajuster daté. **Règle** : capacité de salle jamais dépassée.
- **Exemple** : placement de 58 élèves en 2 salles de 30. **Acceptation** : dépassement refusé.

### PED-EXM-04 Anonymat des copies
- **Définition** : copies anonymées quand l’école le configure, décodage au moment prévu. **Initiateur** : R11 (configuration).
- **Actions** : attribuer un numéro, lever l’anonymat aux habilités au décodage seulement. **Règle** : jamais d’identité pendant la correction anonyme configurée.
- **Exemple** : copie n° 17 corrigée avant décodage. **Acceptation** : identité invisible pendant la phase configurée.

### PED-EXM-05 Résultats et procès-verbaux
- **Définition** : résultats validés et procès-verbaux versionnés. **Initiateur** : R11/direction.
- **Actions** : valider, publier, corriger par version. **Règle** : v1 conservée après correctif.
- **Exemple** : PV v1 puis correctif v2 notifié aux concernés. **Acceptation** : les deux versions retrouvables.

## PED-LMS · Apprentissage numérique

### PED-LMS-01 Ressources et vidéos
- **Définition** : ressources publiées aux classes avec droits de lecture. **Initiateur** : enseignants.
- **Actions** : publier, retirer daté. **Règle** : seules les classes destinataires voient la ressource.
- **Exemple** : vidéo de fractions publiée en 6e A seulement. **Acceptation** : autre classe sans accès.

### PED-LMS-02 Quiz et exercices
- **Définition** : exercices interactifs avec tentatives tracées selon la règle. **Initiateur** : enseignants.
- **Actions** : créer, publier, consulter les tentatives de ses élèves. **Règle** : résultats visibles aux seuls concernés.
- **Exemple** : quiz de grammaire tenté par 24 élèves de 5e B. **Acceptation** : tentatives nominatives limitées à l’enseignant.

### PED-LMS-03 Dépôt de travaux
- **Définition** : dépôts de fichiers des élèves avec preuves horodatées. **Initiateur** : élèves (R27).
- **Actions** : joindre, relire, confirmer. **Règle** : fichier refusé = brouillon conservé avec motif.
- **Exemple** : dépôt confirmé à 19 h 03 avec preuve. **Acceptation** : double clic sans doublon.

### PED-LMS-04 Correction et feedback
- **Définition** : retours publiés sur les rendus des seuls élèves concernés. **Initiateur** : enseignants.
- **Actions** : corriger, publier le retour. **Règle** : jamais le retour d’un camarade visible.
- **Exemple** : correction publiée sur le rendu d’Adam seul. **Acceptation** : destinataire lié au rendu.

### PED-LMS-05 Suivi d'apprentissage
- **Définition** : synthèses d’avancement par classe pour l’enseignant et R11. **Initiateur** : système.
- **Actions** : consulter les volumes et retards. **Règle** : jamais de classement individuel exposé hors besoin.
- **Exemple** : 2 rendus manquants en 6e A suivis par l’enseignant. **Acceptation** : synthèse concordante avec les dépôts.

## PED-DIS · Discipline et valorisation

### PED-DIS-01 Incidents et avertissements
- **Définition** : faits datés transmis et instruits selon CIRC-10. **Initiateur** : enseignants/surveillants ; instruction R18.
- **Actions** : signaler, instruire, avertir selon le référentiel. **Règle** : décision jamais sur signalement brut.
- **Exemple** : incident de cour instruit avec témoignages consignés. **Acceptation** : pièces jointes exigées.

### PED-DIS-02 Sanctions et recours
- **Définition** : mesures du référentiel de l’école et recours réexaminés. **Initiateur** : R18/direction selon gravité.
- **Actions** : décider motivé, recevoir le recours, réviser versionné. **Règle** : hors référentiel = escalade direction.
- **Exemple** : recours dans le délai, mesure révisée en v2. **Acceptation** : v1 conservée au dossier.

### PED-DIS-03 Récompenses et distinctions
- **Définition** : valorisations décidées par l’école et publiées aux concernés. **Initiateur** : direction/enseignants selon la règle.
- **Actions** : décerner, publier aux destinataires choisis. **Règle** : jamais de publication élargie sans règle.
- **Exemple** : distinction de lecture publiée à la classe concernée. **Acceptation** : destinataires nommés au récapitulatif.

### PED-DIS-04 Suivi éducatif
- **Définition** : synthèses d’incidents et de mesures par élève pour les rôles habilités. **Initiateur** : R18/direction.
- **Actions** : consulter l’historique borné. **Règle** : accès limité aux rôles de vie scolaire et direction.
- **Exemple** : historique consulté avant une nouvelle escalade. **Acceptation** : aucun accès enseignant hors besoin tracé.

## PED-ORI · Orientation et accompagnement (ARB-01 à 04)

### PED-ORI-01 Entretiens et conseils
- **Définition** : cadre des entretiens tenu par R11, conduits par les enseignants principaux/R18 dans leurs périmètres (recommandation ARB-01).
- **Actions** : préparer le modèle, consigner le compte rendu au dossier d’orientation. **Règle** : droit limité à l’affectation de l’élève.
- **Exemple** : entretien de 5e conduit par l’enseignante principale, compte rendu versé au dossier. **Acceptation** : aucun accès hors périmètre.

### PED-ORI-02 Parcours d'orientation
- **Définition** : parcours types et prérequis définis par R11, validés en impact organisationnel par R10 (ARB-02).
- **Actions** : publier les parcours aux familles concernées. **Règle** : aucun droit d’inscription automatique créé.
- **Exemple** : parcours seconde → spécialités publié aux familles de 3e. **Acceptation** : effet daté affiché.

### PED-ORI-03 Accompagnement individualisé
- **Définition** : suivis nominatifs sensibles tenus par R11/R18 avec lecture direction (ARB-03).
- **Actions** : consigner, suivre, restreindre la lecture. **Règle** : export individuel interdit ; santé seulement via R25 habilité.
- **Exemple** : suivi d’un élève fragile avec accès R11/R18/R10 seuls. **Acceptation** : accès refusé aux autres rôles.

### PED-ORI-04 Suivi des décisions
- **Définition** : mise en œuvre des décisions d’orientation suivie par R11, relances administratives par R14 (ARB-04).
- **Actions** : suivre les échéances, relancer les familles par listes fournies. **Règle** : le secrétaire ne lit pas les contenus d’entretiens.
- **Exemple** : changement de filière suivi jusqu’à l’affectation effective. **Acceptation** : jalons datés au dossier.


---

# Pôle FIN

# FIN — Finance scolaire et comptabilité (7 modules, 31 sous-modules)

Exemples chiffrés fictifs en MAD (école DEMO1) ; tous les seuils et tarifs sont configurables par l’école et ne définissent aucun tarif réel.

## FIN-FEE · Tarifs et frais

### FIN-FEE-01 Grilles tarifaires
- **Définition** : grilles versionnées par année/niveau/classe. **Initiateur** : R12 ; publication selon les seuils.
- **Actions** : brouillon, simulation, publication datée. **Règle** : grille publiée jamais réécrite.
- **Exemple** : scolarité 2027-2028 publiée le 01/12/2026. **Acceptation** : ancienne grille retrouvée à l’identique.

### FIN-FEE-02 Frais d'inscription
- **Définition** : frais d’admission/réinscription par cycle. **Initiateur** : R12, déclenchés par les admissions.
- **Actions** : rattacher aux inscriptions confirmées seulement. **Règle** : refus d’admission = aucun frais définitif.
- **Exemple** : 1 500 MAD portés sur les factures des admis seulement. **Acceptation** : refusés sans ligne de frais.

### FIN-FEE-03 Mensualités et échéanciers
- **Définition** : découpage des montants annuels en échéances datées. **Initiateur** : R12.
- **Actions** : générer avec contrôle de somme. **Règle** : échéancier incohérent refusé avec l’écart.
- **Exemple** : 24 000 MAD = 3 × 8 000 MAD datées. **Acceptation** : somme vérifiée avant émission.

### FIN-FEE-04 Bourses et remises
- **Définition** : réductions datées fondées sur une décision source. **Initiateur** : direction/Owner (décision), R12 (application).
- **Actions** : appliquer par famille/élève avec ordre affiché. **Règle** : sans décision datée, aucune réduction.
- **Exemple** : bourse 25 % décidée, appliquée en ligne visible. **Acceptation** : simulateur concordant avec la facture.

### FIN-FEE-05 Règles de fratrie
- **Définition** : réductions entre enfants inscrits selon un ordre documenté. **Initiateur** : R12 avec liens fratrie vérifiés (PED-STU-04).
- **Actions** : simuler par famille, jamais double application. **Règle** : ordre figé affiché (ex. bourse puis fratrie).
- **Exemple** : famille Haddad, −10 % sur le second après bourse sur le premier. **Acceptation** : total simulé = total facturé.

## FIN-INV · Facturation scolaire

### FIN-INV-01 Factures par élève
- **Définition** : pièces de créances par élève ou famille selon la règle. **Initiateur** : R12.
- **Actions** : préparer, émettre (référence unique), envoyer. **Règle** : même période même objet déjà facturé = avoir, pas seconde facture.
- **Exemple** : F-2026-1187 de 31 500 MAD. **Acceptation** : émission doublon bloquée avec la pièce existante.

### FIN-INV-02 Avoirs et corrections
- **Définition** : pièces liées négatives corrigeant les émises. **Initiateur** : R12.
- **Actions** : créer l’avoir motivé, valider selon seuil. **Règle** : l’originale ne se supprime ni ne se modifie.
- **Exemple** : avoir 1 500 MAD sur trop-perçu, solde recalculé. **Acceptation** : solde = total − avoirs − encaissements nets.

### FIN-INV-03 Échéanciers
- **Définition** : échéances de paiement rattachées aux factures. **Initiateur** : R12 (grilles/admissions).
- **Actions** : générer, suivre l’échu/à venir. **Règle** : échéance antérieure à l’émission refusée.
- **Exemple** : échéance du 05/02/2027 sur F-2026-1187. **Acceptation** : impayés calculés sur l’échu seulement.

### FIN-INV-04 Documents et reçus
- **Définition** : documents familiaux (factures, reçus, avoirs) téléchargeables. **Initiateur** : finance ; destinataires : familles liées.
- **Actions** : générer le PDF de la version émise, réémettre un reçu sans nouvel encaissement. **Règle** : aucun reçu pour un encaissement non confirmé.
- **Exemple** : reçu du paiement de 20 000 MAD réémis à la demande. **Acceptation** : PDF identique à l’émission.

## FIN-PAY · Encaissements

### FIN-PAY-01 Espèces et chèques
- **Définition** : encaissements de guichet sur caisse ouverte avec références. **Initiateur** : R12/caissier habilité.
- **Actions** : saisir, imputer, justifier la caisse du jour. **Règle** : caisse fermée = encaissement espèces impossible tant qu’elle n’est pas ouverte.
- **Exemple** : espèces de 3 250 MAD imputés avec reçu. **Acceptation** : journal de caisse concordant.

### FIN-PAY-02 Virements
- **Définition** : virements rapprochés par référence bancaire unique. **Initiateur** : R12.
- **Actions** : saisir/importer, rapprocher, bloquer les doublons de référence. **Règle** : même référence = même mouvement rendu.
- **Exemple** : virement …4821 de 20 000 MAD, seconde saisie bloquée. **Acceptation** : un seul mouvement, un seul reçu.

### FIN-PAY-03 Paiement en ligne
- **Définition** : paiements portail via connecteur configuré, avec preuve de retour. **Initiateur** : parent (R26) ; finance rapproche.
- **Actions** : initier, confirmer sur preuve du prestataire. **Règle** : échec = aucun solde réduit, nouvelle tentative sans doublon.
- **Exemple** : paiement du solde 10 000 MAD confirmé, reçu immédiat. **Acceptation** : portails finance et parent concordants le jour même.

### FIN-PAY-04 Affectation des règlements
- **Définition** : imputation des versements aux factures ouvertes de la famille. **Initiateur** : R12/système selon la règle.
- **Actions** : imputer (ordre affiché), laisser en attente si non rapproché. **Règle** : en attente ne réduit pas le solde.
- **Exemple** : acompte de 20 000 MAD imputé, solde 11 500 MAD affiché. **Acceptation** : ordre d’imputation relisible.

### FIN-PAY-05 Annulations et remboursements
- **Définition** : contrepassations et remboursements tracés et visés selon seuils. **Initiateur** : R12 ; validation distincte si sensible.
- **Actions** : contrepasser motivé, rembourser au payeur. **Règle** : le solde revient à l’état antérieur sans réécriture.
- **Exemple** : chèque rejeté contrepassé le lendemain avec motif. **Acceptation** : trace complète des deux écritures.

## FIN-DUN · Impayés et relances

### FIN-DUN-01 Suivi des soldes
- **Définition** : file des échus par ancienneté et famille. **Initiateur** : système/R12.
- **Actions** : filtrer, ouvrir le dossier de relance. **Règle** : seuls les échus sont relançables.
- **Exemple** : 23 familles échues en novembre. **Acceptation** : volumes concordants avec les factures.

### FIN-DUN-02 Relances configurables
- **Définition** : campagnes par canal avec modèles et dates configurés. **Initiateur** : R12.
- **Actions** : préparer, relire les destinataires comptés, envoyer, relancer les seuls échecs. **Règle** : famille non échue jamais destinataire.
- **Exemple** : campagne du 05/02 aux 23 familles échues seulement. **Acceptation** : preuve par destinataire au journal.

### FIN-DUN-03 Plans d'apurement
- **Définition** : échéanciers négociés remplaçant les relances courantes du dossier. **Initiateur** : R12 (proposition), famille (acceptation tracée).
- **Actions** : proposer daté, suivre les échéances, signaler un défaut. **Règle** : somme des échéances = solde exact.
- **Exemple** : 10 000 MAD en 2 × 5 000 MAD acceptés. **Acceptation** : défaut du 05/02 signalé avant nouvelle campagne.

### FIN-DUN-04 Litiges et régularisations
- **Définition** : contestations tracées suspendant les relances du dossier concerné. **Initiateur** : famille/R12.
- **Actions** : consigner le litige et ses pièces, régulariser par avoir si fondé. **Règle** : aucun recouvrement forcé pendant l’instruction configurée.
- **Exemple** : double facturation contestée, avoir émis après vérification. **Acceptation** : relances du dossier suspendues entre-temps.

## FIN-CSH · Caisse et trésorerie

### FIN-CSH-01 Ouverture et clôture de caisse
- **Définition** : comptages d’ouverture/clôture avec écarts expliqués. **Initiateur** : caissier/R12.
- **Actions** : ouvrir (fonds compté), clôturer (écart nommé). **Règle** : écart inexpliqué bloque la clôture.
- **Exemple** : écart −50 MAD justifié par frais joints, journée clôturée. **Acceptation** : comptage = mouvements + écart documenté.

### FIN-CSH-02 Petites dépenses
- **Définition** : dépenses courantes justifiées sur enveloppes. **Initiateur** : services/R12.
- **Actions** : préparer avec justificatifs, valider dans la borne. **Règle** : jamais sa propre validation sensible.
- **Exemple** : fourniture de 850 MAD validée sur petite caisse. **Acceptation** : justificatif joint avant paiement.

### FIN-CSH-03 Rapprochements
- **Définition** : comparaison caisse/banque/pièces ligne par ligne. **Initiateur** : R12.
- **Actions** : rapprocher, nommer les écarts, les résorber datés. **Règle** : écart ouvert nommé jusqu’à résolution.
- **Exemple** : virement en transit de 2 jours rapproché à réception bancaire. **Acceptation** : zéro écart inexpliqué à la clôture mensuelle.

### FIN-CSH-04 Justificatifs
- **Définition** : conservation des pièces de caisse et de dépenses. **Initiateur** : R12/services.
- **Actions** : joindre, consulter par mouvement. **Règle** : mouvement sans justificatif au-delà du seuil refusé.
- **Exemple** : facture fournisseur jointe à la dépense DEP-0512. **Acceptation** : pièce retrouvée depuis l’écriture.

## FIN-ACC · Comptabilité générale

### FIN-ACC-01 Plan comptable localisé
- **Définition** : comptes configurés du plan de l’école. **Initiateur** : R12/Owner.
- **Actions** : maintenir les comptes actifs. **Règle** : compte inactif refusé aux nouvelles écritures.
- **Exemple** : compte produits de scolarité localisé MAD. **Acceptation** : écritures sur compte fermé refusées.

### FIN-ACC-02 Journaux comptables
- **Définition** : journaux (ventes, encaissements, achats, divers) alimentés par pièces confirmées. **Initiateur** : système/R12.
- **Actions** : passer les écritures, contrôler l’équilibre. **Règle** : aucune pièce non confirmée comptabilisée seule.
- **Exemple** : journée espèces de 12 390 MAD passée au journal. **Acceptation** : débit = crédit par écriture.

### FIN-ACC-03 Écritures et clôtures
- **Définition** : écritures datées et arrêtés de période. **Initiateur** : R12 ; arrêté selon visa.
- **Actions** : écrire en période ouverte, arrêter, contrepasser en période suivante. **Règle** : période arrêtée jamais réécrite.
- **Exemple** : correction de janvier contrepassée en février. **Acceptation** : janvier inchangé, lien conservé.

### FIN-ACC-04 Bilans et états
- **Définition** : états de synthèse par période arrêtée ou provisoire signalée. **Initiateur** : R12/direction.
- **Actions** : produire avec bases et statuts affichés. **Règle** : provisoire toujours marqué.
- **Exemple** : état de janvier arrêté le 05/02. **Acceptation** : totaux concordants avec les journaux.

### FIN-ACC-05 Exports expert-comptable
- **Définition** : fichiers au format configuré avec en-tête de périmètre. **Initiateur** : R12.
- **Actions** : générer pour le destinataire désigné. **Règle** : période et périmètre écrits dans le fichier.
- **Exemple** : export trimestriel transmis à l’expert-comptable désigné. **Acceptation** : intégrité vérifiée par totaux de contrôle.

## FIN-BUD · Budgets et achats

### FIN-BUD-01 Budgets et enveloppes
- **Définition** : enveloppes par service/période avec consommé et restant. **Initiateur** : direction/R12.
- **Actions** : ouvrir les enveloppes, suivre les écarts. **Règle** : engagement au-delà du restant bloqué ou transmis.
- **Exemple** : enveloppe sorties 60 000 MAD, consommé 41 500 MAD. **Acceptation** : restant exact en permanence.

### FIN-BUD-02 Demandes d'achat
- **Définition** : besoins justifiés rattachés aux enveloppes. **Initiateur** : services.
- **Actions** : préparer avec pièces, transmettre à la validation. **Règle** : sans enveloppe nommée, demande irrecevable.
- **Exemple** : demande de matériel de sport justifiée. **Acceptation** : enveloppe et restant affichés avant validation.

### FIN-BUD-03 Fournisseurs et commandes
- **Définition** : fiches fournisseurs et commandes liées aux demandes validées. **Initiateur** : R12/services.
- **Actions** : créer la fiche, passer la commande après validation. **Règle** : commande seulement sur demande validée.
- **Exemple** : commande fournisseur après validation DEP-0512. **Acceptation** : chaîne demande→validation→commande retrouvée.

### FIN-BUD-04 Validation des dépenses
- **Définition** : approbation distincte du demandeur dans les bornes. **Initiateur** : valideur désigné.
- **Actions** : valider/refuser motivé, transmettre au-delà du seuil. **Règle** : restant revérifié à la validation.
- **Exemple** : dépense de 12 000 MAD validée, seconde de 9 000 MAD transmise à l’Owner. **Acceptation** : auto-validation refusée.


---

# Pôle COM

# COM — Communication et portails (7 modules, 29 sous-modules)

## COM-PRT · Portail parents

### COM-PRT-01 Tableau de bord enfants
- **Définition** : synthèse par enfant sélectionné (résultats récents, présences, factures, messages). **Initiateur** : système ; utilisateur : parent lié.
- **Actions** : basculer d’enfant (rechargement complet), ouvrir les listes. **Règle** : aucun mélange entre enfants ou écoles.
- **Exemple** : bascule Adam→Lina rechargeant tout le contexte DEMO2. **Acceptation** : aucun chiffre résiduel de l’autre enfant.

### COM-PRT-02 Suivi scolaire
- **Définition** : emploi du temps, ressources, devoirs, notes et bulletins publiés de l’enfant. **Initiateur** : école (publications) ; lecture parent.
- **Actions** : consulter, télécharger le bulletin publié. **Règle** : publiés seulement.
- **Exemple** : bulletin T1 publié lisible par les deux responsables liés. **Acceptation** : note en validation invisible.

### COM-PRT-03 Factures et paiements
- **Définition** : factures des enfants liés, paiements en ligne et reçus. **Initiateur** : finance (émission) ; parent (paiement).
- **Actions** : payer un solde ou un acompte, télécharger les reçus. **Règle** : double paiement bloqué par le solde.
- **Exemple** : solde de 10 000 MAD soldé avec reçu. **Acceptation** : concordance portail/finance le jour même.

### COM-PRT-04 Autorisations parentales
- **Définition** : consentements pour l’enfant concerné seulement. **Initiateur** : école (demande) ; parent (acte).
- **Actions** : lire les pièces, consentir/refuser, accusé. **Règle** : identité confirmée avant l’acte.
- **Exemple** : autorisation de sortie consentie pour Adam seul. **Acceptation** : activité informée pour cet enfant uniquement.

## COM-SPO · Portail élèves

### COM-SPO-01 Emploi du temps
- **Définition** : créneaux publiés de ses classes avec salles et changements datés. **Initiateur** : R11 (publication) ; lecture élève.
- **Actions** : consulter par jour/semaine. **Règle** : ancienne version datée conservée à l’écran de changement.
- **Exemple** : salle changée en mathématiques signalée la veille. **Acceptation** : notification avec les deux versions.

### COM-SPO-02 Devoirs et ressources
- **Définition** : consignes, cahier de texte et ressources de ses classes. **Initiateur** : enseignants ; lecture/dépôt élève.
- **Actions** : ouvrir, déposer avec preuve. **Règle** : dépôts limités à ses devoirs.
- **Exemple** : devoir de fractions déposé avec preuve horodatée. **Acceptation** : fichier refusé = brouillon conservé.

### COM-SPO-03 Résultats publiés
- **Définition** : notes et bulletins publiés le concernant. **Initiateur** : validation R11 (publication).
- **Actions** : consulter, télécharger son bulletin. **Règle** : non publiés invisibles.
- **Exemple** : bulletin T1 en PDF après publication. **Acceptation** : note en validation absente.

### COM-SPO-04 Demandes autorisées
- **Définition** : demandes de l’élève aux rôles compétents selon la configuration. **Initiateur** : élève.
- **Actions** : formuler, suivre la réponse dans la demande. **Règle** : aucun effet automatique sur les services.
- **Exemple** : demande de livre réservé transmise au bibliothécaire. **Acceptation** : réponse tracée dans le fil.

## COM-TPO · Portail enseignants

### COM-TPO-01 Classes attribuées
- **Définition** : classes et matières affectées, remplacements datés inclus. **Initiateur** : R11 (affectations).
- **Actions** : consulter listes et emplois du temps de ses classes. **Règle** : hors affectation = aucun accès.
- **Exemple** : remplacement de 2 créneaux visible puis retiré à échéance. **Acceptation** : accès coupé à la fin datée.

### COM-TPO-02 Appel et notes
- **Définition** : présences des créneaux et saisie des évaluations de ses classes. **Initiateur** : enseignant.
- **Actions** : appeler, saisir (absence ≠ zéro), soumettre. **Règle** : période verrouillée = saisie interdite.
- **Exemple** : série /20 soumise complète à R11. **Acceptation** : hors barème refusé au champ.

### COM-TPO-03 Devoirs et contenus
- **Définition** : consignes, cahier de texte et corrections de ses classes. **Initiateur** : enseignant.
- **Actions** : publier, suivre les rendus, corriger. **Règle** : corrections visibles aux seuls élèves concernés.
- **Exemple** : 24 rendus corrigés et retournés. **Acceptation** : retour lié au bon rendu.

### COM-TPO-04 Communication autorisée
- **Définition** : conversations avec les familles de ses élèves et collègues. **Initiateur** : enseignant.
- **Actions** : écrire dans ses conversations liées. **Règle** : correspondant hors classes refusé.
- **Exemple** : message à la famille d’un élève de 6e A. **Acceptation** : aucune donnée d’autres élèves jointe.

## COM-MSG · Messagerie

### COM-MSG-01 Conversations internes
- **Définition** : échanges entre personnels autorisés par conversations nommées. **Initiateur** : participants désignés.
- **Actions** : écrire, joindre, archiver. **Règle** : participants limités aux rôles concernés.
- **Exemple** : échange direction/R11 sur une série renvoyée. **Acceptation** : aucun tiers ajouté sans trace.

### COM-MSG-02 Échanges parents-école
- **Définition** : fils liés à un enfant entre famille et rôles de l’école. **Initiateur** : parent ou rôle de l’école.
- **Actions** : écrire dans le fil de l’enfant concerné. **Règle** : jamais de données d’un autre enfant dans le fil.
- **Exemple** : justificatif discuté dans le fil d’Adam seul. **Acceptation** : cloisonnement vérifié.

### COM-MSG-03 Modération et signalement
- **Définition** : traitement des échanges signalés selon les règles de l’école. **Initiateur** : R17/direction.
- **Actions** : modérer, archiver avec motif. **Règle** : suppression jamais sans trace pour les rôles habilités.
- **Exemple** : message déplacé vers le fil compétent avec motif. **Acceptation** : historique de modération conservé.

### COM-MSG-04 Pièces jointes
- **Définition** : fichiers joints aux conversations sous droits du destinataire. **Initiateur** : expéditeur autorisé.
- **Actions** : joindre, retirer avant réception selon la règle. **Règle** : pièce hors droit du destinataire refusée.
- **Exemple** : consigne jointe à la classe par l’enseignant. **Acceptation** : pièce d’une autre classe refusée.

## COM-NTF · Notifications multicanales

### COM-NTF-01 E-mails transactionnels
- **Définition** : emails liés aux actes (factures, décisions, dépôts) avec accusés. **Initiateur** : système selon les circuits.
- **Actions** : générer, suivre l’acheminement, relancer les échecs. **Règle** : échec tracé par destinataire, jamais de fausse confirmation.
- **Exemple** : facture émise notifiée, 1 échec relancé. **Acceptation** : journal par destinataire concordant.

### COM-NTF-02 SMS
- **Définition** : messages courts sur les seuls numéros consentis au canal. **Initiateur** : campagnes/notifications configurées.
- **Actions** : envoyer aux consentants comptés. **Règle** : sans consentement SMS, exclusion nommée au récapitulatif.
- **Exemple** : alerte de transport envoyée aux seuls consentants. **Acceptation** : comptages exacts avant envoi.

### COM-NTF-03 Notifications push
- **Définition** : alertes applicatives des portails selon les appareils enregistrés. **Initiateur** : système/R17.
- **Actions** : émettre, accuser. **Règle** : acteur = la personne connectée, jamais un tiers.
- **Exemple** : devoir corrigé notifié à l’élève sur son appareil. **Acceptation** : accusé de lecture tracé.

### COM-NTF-04 Préférences et consentements
- **Définition** : choix par canal et par type, opposables aux envois. **Initiateur** : destinataire (parent/personnel).
- **Actions** : régler, retirer daté. **Règle** : un envoi ne contourne jamais un retrait.
- **Exemple** : retrait SMS pris en compte dès la campagne suivante. **Acceptation** : exclusion vérifiée au récapitulatif.

### COM-NTF-05 Journal d'envoi
- **Définition** : preuve par destinataire (envoyé, échec, relance) consultable par les rôles autorisés. **Initiateur** : système.
- **Actions** : consulter, exporter les métadonnées. **Règle** : jamais de contenu sensible dans les métadonnées exportées.
- **Exemple** : 94 joints, 2 échecs relancés sans doublon. **Acceptation** : totaux concordants.

## COM-CAL · Agenda et événements

### COM-CAL-01 Calendrier scolaire
- **Définition** : périodes, vacances et événements de l’école publiés. **Initiateur** : direction/R17.
- **Actions** : publier versionné. **Règle** : changement notifié aux classes concernées.
- **Exemple** : conseil de classe déplacé, familles informées. **Acceptation** : ancienne date retrouvée au journal.

### COM-CAL-02 Réunions parents-enseignants
- **Définition** : rendez-vous individuels ou collectifs avec convocations nommées. **Initiateur** : secrétariat/enseignants.
- **Actions** : planifier, convoquer, accuser. **Règle** : conflit d’horaire du participant vérifié avant envoi.
- **Exemple** : réunion famille-direction le 22/01 convoquée aux nommés. **Acceptation** : accusés tracés.

### COM-CAL-03 Sorties et événements
- **Définition** : sorties et événements avec autorisations liées (CIRC-14). **Initiateur** : organisateur désigné.
- **Actions** : publier, préparer les listes, clore. **Règle** : participants limités aux consentements requis obtenus.
- **Exemple** : sortie musée avec consentements vérifiés par enfant. **Acceptation** : non-consentis exclus de la liste de départ.

### COM-CAL-04 Inscriptions aux événements
- **Définition** : inscriptions ouvertes/closes avec capacités. **Initiateur** : organisateur ; familles/élèves selon la règle.
- **Actions** : s’inscrire daté, annuler motivé. **Règle** : capacité jamais dépassée en silence.
- **Exemple** : atelier complet basculé en liste d’attente. **Acceptation** : rangs datés affichés.

## COM-SRV · Enquêtes et sondages (ARB-05, ARB-06)

### COM-SRV-01 Questionnaires
- **Définition** : formulaires d’enquête construits par les rôles autorisés. **Initiateur** : R17 (préparation).
- **Actions** : composer, relire les questions sensibles. **Règle** : aucune donnée nominative superflue collectée.
- **Exemple** : questionnaire de rentrée en 8 questions. **Acceptation** : aperçu destinataire avant lancement.

### COM-SRV-02 Campagnes et ciblage
- **Définition** : sélection des destinataires validée par la direction (ARB-05). **Initiateur** : R17 ; visa R10 sur le périmètre.
- **Actions** : cibler par classe/groupe, compter avant envoi. **Règle** : ciblage nominatif journalisé.
- **Exemple** : familles de 6e ciblées, 96 destinataires comptés. **Acceptation** : visa de périmètre tracé.

### COM-SRV-03 Résultats agrégés
- **Définition** : restitutions statistiques sans réponses individuelles. **Initiateur** : système/R17.
- **Actions** : lire les agrégats au-dessus du seuil. **Règle** : cellules sous le seuil masquées.
- **Exemple** : 71 réponses, résultats par question publiés en agrégats. **Acceptation** : aucune réponse individuelle lisible.

### COM-SRV-04 Anonymisation
- **Définition** : seuil minimal par cellule et séparation réponses/identités (ARB-06). **Initiateur** : configuration de l’école.
- **Actions** : définir le seuil, appliquer à chaque restitution. **Règle** : personne ne lève l’anonymat sur des réponses individuelles.
- **Exemple** : cellule de 3 réponses masquée sous un seuil de 5. **Acceptation** : seuil affiché dans la restitution.


---

# Pôle LOG

# LOG — Logistique et services (7 modules, 30 sous-modules)

## LOG-CAN · Cantine

### LOG-CAN-01 Menus et régimes
- **Définition** : menus publiés avec régimes proposés et restrictions déclarées du service. **Initiateur** : R23.
- **Actions** : publier daté, afficher les régimes du jour au service. **Règle** : aucun contenu médical au-delà du déclaré.
- **Exemple** : menu du 12/01 avec option sans gluten. **Acceptation** : régime visible au seul besoin du service.

### LOG-CAN-02 Réservations de repas
- **Définition** : inscriptions par date/service dans les capacités. **Initiateur** : familles/R23 selon la règle.
- **Actions** : confirmer, annuler motivé avant le service. **Règle** : capacité jamais dépassée en silence.
- **Exemple** : 210 réservations confirmées pour le 12/01. **Acceptation** : annulation du matin exclue du décompte.

### LOG-CAN-03 Pointage de consommation
- **Définition** : passages pointés horodatés au service. **Initiateur** : cuisine/R23.
- **Actions** : pointer, contrepointer motivé le jour même. **Règle** : second pointage bloqué.
- **Exemple** : passage de 12 h 05 pointé une seule fois. **Acceptation** : doublon refusé avec le premier horodatage.

### LOG-CAN-04 Facturation cantine
- **Définition** : décomptes transmis à la finance pour émission. **Initiateur** : R23 (transmission) ; R12 (émission).
- **Actions** : transmettre les repas servis confirmés. **Règle** : réservé non consommé jamais facturé par ce canal.
- **Exemple** : 208 repas transmis, factures par la finance. **Acceptation** : parent voit son service consommé.

## LOG-TRN · Transport scolaire

### LOG-TRN-01 Lignes et arrêts
- **Définition** : lignes ordonnées par arrêts avec horaires aller/retour. **Initiateur** : R22.
- **Actions** : créer, publier versionné, informer les familles. **Règle** : ordre des arrêts sans doublon.
- **Exemple** : ligne Nord publiée avec 6 arrêts datés. **Acceptation** : ancienne version retrouvée.

### LOG-TRN-02 Affectation élèves
- **Définition** : places confirmées ou listes d’attente datées par ligne. **Initiateur** : R22.
- **Actions** : affecter dans les capacités, communiquer les horaires. **Règle** : capacité jamais dépassée.
- **Exemple** : 31 affectés sur 32 places, 1 en attente. **Acceptation** : finance reçoit les seuls confirmés.

### LOG-TRN-03 Chauffeurs et véhicules
- **Définition** : ressources de trajet avec capacités et disponibilités. **Initiateur** : R22.
- **Actions** : suivre les affectations quotidiennes et remplacements. **Règle** : véhicule/chauffeur indisponible nommé avant départ.
- **Exemple** : véhicule 32 places affecté à la ligne Nord. **Acceptation** : dépassement refusé à l’affectation.

### LOG-TRN-04 Pointage montée-descente
- **Définition** : événements horodatés par élève et trajet. **Initiateur** : chauffeur/R22.
- **Actions** : pointer, rapprocher les manquants. **Règle** : manquant = alerte, jamais absence déduite.
- **Exemple** : pointage manquant de 7 h 41 traité avec le chauffeur. **Acceptation** : correction motivée conservée.

### LOG-TRN-05 Incidents de trajet
- **Définition** : incidents datés instruits et notifiés aux familles concernées. **Initiateur** : chauffeur/R22.
- **Actions** : enregistrer, instruire, transmettre. **Règle** : familles concernées seulement,
sans diffusion élargie.
- **Exemple** : retard de ligne notifié aux seuls abonnés. **Acceptation** : dossier daté au journal.

## LOG-LIB · Bibliothèque et CDI

### LOG-LIB-01 Catalogue et exemplaires
- **Définition** : notices et exemplaires à codes uniques. **Initiateur** : R24.
- **Actions** : cataloguer, coder les exemplaires. **Règle** : code unique par exemplaire.
- **Exemple** : EX-000412 du « Petit Prince ». **Acceptation** : doublon de code refusé.

### LOG-LIB-02 Prêts et retours
- **Définition** : circulation horodatée avec échéances. **Initiateur** : R24 ; lecteur identifié.
- **Actions** : prêter (disponible seulement), retourner, relancer. **Règle** : déjà prêté = refus avec l’échéance.
- **Exemple** : prêt jusqu’au 26/01/2027, retour le 25/01. **Acceptation** : état unique en permanence.

### LOG-LIB-03 Codes-barres
- **Définition** : identifiants scannables des exemplaires. **Initiateur** : R24.
- **Actions** : attribuer, scanner aux prêts/retours/inventaires. **Règle** : code inconnu refusé sans prêt fantôme.
- **Exemple** : scan d’un code inconnu refusé au comptoir. **Acceptation** : aucun prêt créé.

### LOG-LIB-04 Réservations et relances
- **Définition** : files FIFO datées et relances de retard. **Initiateur** : R24/lecteurs selon la règle.
- **Actions** : réserver, avertir au retour, relancer les retards. **Règle** : ordre de file jamais réécrit en silence.
- **Exemple** : premier réservataire averti le jour du retour. **Acceptation** : rang et dates affichés.

## LOG-HLT · Infirmerie et santé

### LOG-HLT-01 Contacts d'urgence
- **Définition** : personnes habilitées à être contactées, vérifiées et datées. **Initiateur** : infirmier/famille par la procédure.
- **Actions** : vérifier, mettre à jour versionné. **Règle** : transmission nominative bloquée sans contact vérifié.
- **Exemple** : contact vérifié le 05/09/2026 joint en urgence. **Acceptation** : ancien contact à l’historique seulement.

### LOG-HLT-02 Passages et soins
- **Définition** : consignations confidentielles horodatées sans protocole du produit. **Initiateur** : infirmier habilité.
- **Actions** : consigner, transmettre le minimum nécessaire, programmer le suivi. **Règle** : contenu clinique réservé aux habilitations santé.
- **Exemple** : passage de 10 h 15 consigné, famille jointe au numéro vérifié. **Acceptation** : états neutres hors habilitation.

### LOG-HLT-03 Plans d'accueil individualisés
- **Définition** : consignes du service versionnées d’après pièces sources. **Initiateur** : infirmier (tenue), famille/médecin (pièces transmises).
- **Actions** : activer selon la règle, réviser daté, alerter à l’échéance. **Règle** : PAI sans pièce source signalé incomplet.
- **Exemple** : PAI asthme révisé au 01/03/2027. **Acceptation** : versions conservées.

### LOG-HLT-04 Stock de médicaments
- **Définition** : mouvements entrées/sorties avec seuils. **Initiateur** : infirmier.
- **Actions** : mouvementer daté, signaler le seuil bas. **Règle** : stock jamais négatif.
- **Exemple** : sortie rendant la quantité négative refusée. **Acceptation** : mouvements tous datés.

### LOG-HLT-05 Habilitations sanitaires
- **Définition** : autorisations et échéances du personnel soignant. **Initiateur** : autorité externe déclarée ; suivi infirmier/direction.
- **Actions** : suivre les échéances, bloquer la consignation si expirée. **Règle** : habilitation expirée = contenu clinique fermé.
- **Exemple** : habilitation expirée, consignation bloquée et transmission au suivant. **Acceptation** : états neutres seuls visibles.

## LOG-ACT · Activités et garderie

### LOG-ACT-01 Clubs et ateliers
- **Définition** : activités proposées avec capacités et encadrants. **Initiateur** : direction/R11.
- **Actions** : publier, ouvrir les inscriptions. **Règle** : capacité nommée avant ouverture.
- **Exemple** : club échecs limité à 20 places. **Acceptation** : inscription 21e en attente datée.

### LOG-ACT-02 Garderie et étude surveillée
- **Définition** : accueils avant/après cours avec présences. **Initiateur** : service désigné.
- **Actions** : inscrire, pointer les présences. **Règle** : présences comme les autres services, sans doublon.
- **Exemple** : étude du soir pointée par classe. **Acceptation** : décompte concordant.

### LOG-ACT-03 Inscriptions et présences
- **Définition** : inscriptions datées et présences aux activités. **Initiateur** : familles/élèves selon la règle ; service.
- **Actions** : inscrire, annuler motivé, pointer. **Règle** : annulation après séance = justification.
- **Exemple** : annulation le matin libérant la place. **Acceptation** : place réattribuée en file.

### LOG-ACT-04 Tarifs des activités
- **Définition** : prix configurés transmis à la finance. **Initiateur** : direction/finance.
- **Actions** : publier les tarifs via les grilles. **Règle** : facturation par la finance sur services confirmés.
- **Exemple** : tarif club transmis après inscriptions closes. **Acceptation** : aucune facture avant confirmation.

## LOG-AST · Inventaire et équipements

### LOG-AST-01 Matériel et mobilier
- **Définition** : registre des biens avec états et localisations. **Initiateur** : logistique/R13.
- **Actions** : inventorier, signaler l’état. **Règle** : numéro d’inventaire unique par bien.
- **Exemple** : 42 chaises de salle 12 inventoriées. **Acceptation** : doublon de numéro refusé.

### LOG-AST-02 Affectation des actifs
- **Définition** : biens affectés aux salles/services avec dates. **Initiateur** : logistique.
- **Actions** : affecter, transférer daté. **Règle** : un bien, un lieu à la fois.
- **Exemple** : vidéoprojecteur transféré de la salle 3 à la 5. **Acceptation** : historique de lieu conservé.

### LOG-AST-03 Maintenance et réparations
- **Définition** : demandes et interventions tracées. **Initiateur** : services/R21.
- **Actions** : demander, intervenir, réceptionner. **Règle** : réparation réceptionnée par le demandeur.
- **Exemple** : réparation d’éclairage réceptionnée avec photo. **Acceptation** : historique de maintenance retrouvé.

### LOG-AST-04 Amortissements et sorties
- **Définition** : sorties d’actifs et amortissements selon les règles de l’école. **Initiateur** : finance/logistique.
- **Actions** : sortir daté motivé, suivre les valeurs. **Règle** : sortie sans motif refusée.
- **Exemple** : ancien photocopieur sorti avec motif daté. **Acceptation** : valeur et historique conservés.

## LOG-FAC · Locaux et sécurité physique

### LOG-FAC-01 Salles et réservations
- **Définition** : réservations de salles hors emplois du temps. **Initiateur** : services autorisés.
- **Actions** : réserver sans conflit, annuler motivé. **Règle** : double réservation bloquante nommée.
- **Exemple** : salle polyvalente réservée le samedi avec conflit détecté. **Acceptation** : conflit résolu avant confirmation.

### LOG-FAC-02 Maintenance bâtiments
- **Définition** : travaux et interventions sur les bâtiments. **Initiateur** : logistique/R21.
- **Actions** : planifier, réceptionner daté. **Règle** : travaux réceptionnés avant clôture.
- **Exemple** : réparation de toiture réceptionnée avec photos. **Acceptation** : coûts transmis à la finance si configuré.

### LOG-FAC-03 Incidents de sécurité
- **Définition** : incidents physiques déclarés et suivis (recommandation ARB-07 : déclaration terrain, qualification R13, information R10).
- **Actions** : déclarer daté, qualifier, transmettre. **Règle** : aucune suppression ; lecture R07/Owner pour la traçabilité.
- **Exemple** : intrusion signalée à 18 h 40, dossier transmis à la direction le soir même. **Acceptation** : chaîne de transmission tracée.

### LOG-FAC-04 Visiteurs et accès physiques
- **Définition** : entrées de visiteurs déclarées et contrôlées. **Initiateur** : accueil/surveillance.
- **Actions** : enregistrer l’arrivée, la sortie et la personne visitée. **Règle** : visiteur sans hôte nommé refusé en conception.
- **Exemple** : parent convoqué enregistré à l’accueil. **Acceptation** : sortie tracée, aucun accès libre.


---

# Pôle HR

# HR — Ressources humaines (4 modules, 16 sous-modules)

Aucune règle de droit du travail n’est figée dans le produit : types, durées et seuils sont des paramètres de l’école.

## HR-EMP · Dossiers du personnel

### HR-EMP-01 Identité et pièces RH
- **Définition** : identité, coordonnées professionnelles et pièces du dossier salarié. **Initiateur** : R16.
- **Actions** : créer depuis le recrutement, compléter, suivre les expirations. **Règle** : pièce manquante = dossier incomplet nommé.
- **Exemple** : dossier créé à l’embauche du 20/08/2027 sans accès joints. **Acceptation** : aucun accès aux classes à ce stade.

### HR-EMP-02 Contrats et avenants
- **Définition** : contrats datés mis à jour par avenants versionnés. **Initiateur** : R16 ; visa selon la règle.
- **Actions** : signer (acte tracé), avenant motivé. **Règle** : l’ancienne version reste consultable.
- **Exemple** : avenant temps plein du 01/09/2026 en v2. **Acceptation** : v1 intacte retrouvée.

### HR-EMP-03 Qualifications
- **Définition** : diplômes, certifications et échéances requises par poste. **Initiateur** : R16/personne concernée.
- **Actions** : déclarer avec autorité et échéance, alerter avant expiration. **Règle** : qualification expirée signalée à l’affectation concernée.
- **Exemple** : habilitation expirant le 30/06/2027 alertée en mai. **Acceptation** : affectation bloquée côté R11 après expiration.

### HR-EMP-04 Historique professionnel
- **Définition** : parcours interne (postes, affectations, formations) conservé. **Initiateur** : système/R16.
- **Actions** : consulter en lecture habilitée. **Règle** : jamais réécrit ; corrections datées.
- **Exemple** : affectations 2024-2027 d’une enseignante retrouvées. **Acceptation** : aucune entrée modifiable.

## HR-WRK · Temps et absences

### HR-WRK-01 Plannings et heures
- **Définition** : horaires et volumes de travail déclarés par service. **Initiateur** : R16/services.
- **Actions** : publier les plannings de travail. **Règle** : conflits de planning signalés avant publication.
- **Exemple** : planning de surveillance publié par secteur. **Acceptation** : chevauchements nommés.

### HR-WRK-02 Congés et absences
- **Définition** : demandes instruites avec soldes selon les paramètres de l’école. **Initiateur** : personne (demande), R16 (instruction), décideur désigné.
- **Actions** : vérifier le solde, transmettre, appliquer le décompte une fois. **Règle** : au-delà du solde = refus nommé.
- **Exemple** : 18 jours demandés sur un solde de 21 accordés. **Acceptation** : décompte appliqué une seule fois.

### HR-WRK-03 Remplacements
- **Définition** : remplacements préparés datés pour les absences. **Initiateur** : R16/R11.
- **Actions** : préparer l’affectation bornée, soumettre à l’autorité compétente. **Règle** : jamais d’accès par le seul planning RH sans affectation validée.
- **Exemple** : remplacement de 2 créneaux activé à l’accord. **Acceptation** : fin automatique à la date.

### HR-WRK-04 Heures supplémentaires
- **Définition** : heures justifiées transmises à la paie en jointure. **Initiateur** : services/R16.
- **Actions** : déclarer avec justificatif, transmettre avant cutoff. **Règle** : après cutoff = période de régularisation.
- **Exemple** : 3 heures justifiées transmises avant le 25. **Acceptation** : cutoff respecté ou régularisation nommée.

## HR-PAYR · Paie

### HR-PAYR-01 Éléments variables
- **Définition** : variables de paie saisies RH (présences, heures, primes, retenues justifiées). **Initiateur** : R16.
- **Actions** : saisir avant cutoff, transmettre à R12. **Règle** : justificatif exigé au-delà du seuil configuré.
- **Exemple** : prime justifiée transmise le 25/11. **Acceptation** : réception finance tracée.

### HR-PAYR-02 Calcul de paie localisé
- **Définition** : calcul selon les paramètres déclaratifs de l’école, exécuté en jointure finance. **Initiateur** : R12 avec les variables R16.
- **Actions** : calculer, contrôler les écarts, payer une fois par période. **Règle** : référence de période bloquant tout second paiement.
- **Exemple** : paie PAY-2027-01 payée une fois. **Acceptation** : seconde tentative bloquée avant bulletins.

### HR-PAYR-03 Bulletins de salaire
- **Définition** : bulletins émis aux seuls salariés concernés. **Initiateur** : finance en jointure.
- **Actions** : émettre, réémettre sans nouveau paiement. **Règle** : jamais de bulletin pour une période non payée.
- **Exemple** : bulletin de janvier réémis à la demande. **Acceptation** : montant identique à l’émission.

### HR-PAYR-04 Exports déclaratifs
- **Définition** : fichiers déclaratifs au format configuré par l’école, sans contenu réglementaire figé. **Initiateur** : R12/R16 selon la règle conjointe.
- **Actions** : générer avec en-tête de période/périmètre. **Règle** : habilitation paie des deux côtés exigée.
- **Exemple** : export mensuel transmis au destinataire désigné. **Acceptation** : totaux de contrôle inclus.

## HR-HRD · Développement RH

### HR-HRD-01 Recrutement
- **Définition** : besoins, candidatures, entretiens et offres jusqu’à l’embauche décidée. **Initiateur** : R16/services demandeurs.
- **Actions** : déclarer le besoin, entretenir, préparer l’offre (visa). **Règle** : embauche ≠ accès ; compte et affectation suivent leurs circuits.
- **Exemple** : enseignante intégrée le 01/09/2027 en trois actes distincts. **Acceptation** : aucun accès avant affectation.

### HR-HRD-02 Entretiens et évaluations
- **Définition** : entretiens d’embauche consignés et évaluations professionnelles des managers. **Initiateur** : managers/R16 (consignation).
- **Actions** : consigner daté, suivre les échéances. **Règle** : la RH consigne, elle n’invente pas les appréciations.
- **Exemple** : évaluation annuelle consignée par la direction. **Acceptation** : auteur et date affichés.

### HR-HRD-03 Formation continue
- **Définition** : formations suivies et échéances d’habilitation associées. **Initiateur** : R16/personnes.
- **Actions** : déclarer, suivre les expirations. **Règle** : formation expirée = alerte avant l’échéance du poste.
- **Exemple** : formation aux premiers secours renouvelée en avril. **Acceptation** : nouvelle échéance tracée.

### HR-HRD-04 Suivi des habilitations
- **Définition** : habilitations requises par poste (santé, sécurité, métiers) avec échéances. **Initiateur** : R16.
- **Actions** : suivre, alerter, bloquer les affectations concernées après expiration selon la règle. **Règle** : jamais de purge silencieuse.
- **Exemple** : habilitation électrique expirée signalée au service technique. **Acceptation** : affectation bloquée nommément.


---

# Pôle PIL

# PIL — Direction et pilotage (4 modules, 17 sous-modules)

## PIL-DAS · Tableaux de bord

### PIL-DAS-01 Effectifs et admissions
- **Définition** : effectifs inscrits et volumes d’admissions par période/classe. **Initiateur** : système (source admissions) ; utilisateurs : direction/Owner.
- **Actions** : consulter avec bases datées. **Règle** : école sans remontée nommée, jamais zéro.
- **Exemple** : 412 élèves au 05/09/2026 concordants avec le registre. **Acceptation** : clic = liste concordante.

### PIL-DAS-02 Réussite et résultats
- **Définition** : indicateurs publiés par cycle/matière avec bases. **Initiateur** : système (publications).
- **Actions** : consulter, comparer à référentiels compatibles. **Règle** : non publié exclu par construction.
- **Exemple** : moyenne collège T1 sur 552 évaluations publiées. **Acceptation** : brouillons absents des calculs.

### PIL-DAS-03 Absentéisme
- **Définition** : volumes d’absences/retards et répétitions par période. **Initiateur** : système (vie scolaire).
- **Actions** : consulter les synthèses et seuils. **Règle** : statuts affichés, jamais d’inférence sur les motifs.
- **Exemple** : retards de novembre par classe avec base d’appels. **Acceptation** : périodes comparables seulement.

### PIL-DAS-04 Indicateurs financiers
- **Définition** : facturé, encaissé, impayés échus et recouvrement par devise. **Initiateur** : système (finance).
- **Actions** : consulter par période/devise. **Règle** : base nulle = « Non calculable ».
- **Exemple** : novembre 85,0 % de recouvrement MAD. **Acceptation** : devise unique par total.

### PIL-DAS-05 Indicateurs RH
- **Définition** : effectifs, vacants et échéances en agrégats. **Initiateur** : système (RH).
- **Actions** : consulter sans données nominatives. **Règle** : dates de référence affichées par école/service.
- **Exemple** : 84 collaborateurs, 6 vacants au 01/09. **Acceptation** : aucun salaire dans les vues.

## PIL-REP · Rapports et exports (ARB-08 à 10)

### PIL-REP-01 Rapports personnalisés
- **Définition** : constructions libres croisant les sources habilitées (recommandation ARB-08 : Owner/directeur seulement).
- **Actions** : composer, hériter des habilitations de chaque source. **Règle** : source interdite = rapport refusé en bloc.
- **Exemple** : rapport résultats × assiduité × impayés refusé sur la source interdite du demandeur. **Acceptation** : aucun résultat tronqué en silence.

### PIL-REP-02 Exports CSV et Excel
- **Définition** : fichiers filtrés avec en-tête de périmètre et nombre de lignes confirmé. **Initiateur** : rôles habilités par domaine.
- **Actions** : apercevoir, confirmer, télécharger. **Règle** : périmètre recalculé avant téléchargement.
- **Exemple** : export finance avec écoles exclues nommées. **Acceptation** : fichier égal à l’aperçu relu.

### PIL-REP-03 Rapports PDF
- **Définition** : rendus officiels filigranés (école, période, auteur, date) (ARB-09).
- **Actions** : générer les états, versionner les officiels. **Règle** : PDF officiel d’un document publié = sa version figée.
- **Exemple** : bulletin PDF v2 avec filigrane DEMO1. **Acceptation** : v1 retrouvable.

### PIL-REP-04 Planification de diffusion
- **Définition** : diffusions programmées vers des destinataires figés (ARB-10). **Initiateur** : Owner/direction.
- **Actions** : programmer, modifier = nouvelle diffusion à valider. **Règle** : changement de liste jamais silencieux.
- **Exemple** : synthèse mensuelle au directeur, liste modifiée revalidée. **Acceptation** : journal des envois émis/échoués.

## PIL-OBJ · Objectifs et qualité (ARB-11, ARB-12)

### PIL-OBJ-01 Objectifs par service
- **Définition** : objectifs annuels proposés par les services, validés direction/Owner (ARB-11).
- **Actions** : proposer, valider versionné daté. **Règle** : objectif validé modifiable seulement en nouvelle version.
- **Exemple** : cible de recouvrement validée pour 2026-2027. **Acceptation** : versions datées consultables.

### PIL-OBJ-02 Plans d'action
- **Définition** : actions datées rattachées aux objectifs/écarts. **Initiateur** : responsables de service/direction.
- **Actions** : créer, suivre aux échéances intermédiaires. **Règle** : plan sans responsable ni date irrecevable.
- **Exemple** : plan de soutien mathématiques DEMO2 suivi au T2. **Acceptation** : jalons datés au dossier.

### PIL-OBJ-03 Contrôles qualité
- **Définition** : revues et échantillonnages par un contrôleur distinct du contrôlé (ARB-12).
- **Actions** : contrôler, consigner, transmettre sans modifier les données contrôlées. **Règle** : nul ne contrôle ses propres publications.
- **Exemple** : sondage d’appels de janvier par l’auditeur de groupe. **Acceptation** : constats référencés, données inchangées.

### PIL-OBJ-04 Enquêtes de satisfaction
- **Définition** : enquêtes qualitatives rattachées à COM-SRV avec ses seuils. **Initiateur** : direction/R17.
- **Actions** : lancer après validation du ciblage, lire les agrégats. **Règle** : anonymisation par seuil.
- **Exemple** : satisfaction familles publiée en agrégats. **Acceptation** : aucune réponse individuelle lisible.

## PIL-RSK · Risques et conformité (ARB-13 à 15)

### PIL-RSK-01 Registre des risques
- **Définition** : registre tenu par la direction, risques majeurs visés par l’Owner (ARB-13).
- **Actions** : déclarer, qualifier, suivre les actions. **Règle** : le registre ne remplace pas les journaux d’audit.
- **Exemple** : risque de trésorerie de trésorerie consigné avec échéance. **Acceptation** : historique des qualifications conservé.

### PIL-RSK-02 Incidents et signalements
- **Définition** : signalements nominatifs par défaut, anonymes seulement si la politique l’active (ARB-14).
- **Actions** : signaler, trier, escalader tracé. **Règle** : l’accusé ne révèle pas davantage que nécessaire.
- **Exemple** : signalement trié par la direction et transmis à l’Owner. **Acceptation** : identité protégée selon le mode choisi.

### PIL-RSK-03 Actions correctives
- **Définition** : corrections rattachées aux risques et incidents avec responsables et dates.
- **Actions** : planifier, vérifier l’effectivité datée. **Règle** : action déclarée sans vérification jamais « close » automatiquement.
- **Exemple** : action corrective vérifiée effective en mars. **Acceptation** : preuve de vérification jointe.

### PIL-RSK-04 Suivi réglementaire par pays
- **Définition** : référentiel déclaratif tenu par l’école, sans obligation figée du produit (ARB-15).
- **Actions** : déclarer les obligations applicables avec sources jointes datées. **Règle** : le produit n’invente aucune obligation.
- **Exemple** : export officiel déclaré avec sa source documentaire. **Acceptation** : aucun texte légal généré par le produit.


---

# Pôle DOC

# DOC — Documents et intégrations (4 modules, 17 sous-modules)

## DOC-DMS · Gestion documentaire

### DOC-DMS-01 Modèles et attestations
- **Définition** : modèles actifs de l’école alimentés par les fiches. **Initiateur** : services/R14.
- **Actions** : générer depuis la fiche (aucune donnée libre inventée). **Règle** : modèle indisponible = génération refusée.
- **Exemple** : attestation de scolarité depuis la fiche élève. **Acceptation** : champs issus de la fiche seulement.

### DOC-DMS-02 Génération PDF
- **Définition** : rendus figés des versions validées. **Initiateur** : rôles autorisés.
- **Actions** : générer avec filigrane école/auteur/date sur les officiels. **Règle** : PDF d’une version publiée = cette version.
- **Exemple** : PDF v2 d’un document officiel. **Acceptation** : v1 retrouvable à l’identique.

### DOC-DMS-03 Archivage et versionnage
- **Définition** : versions datées, archivage des usages courants, jamais de suppression des signées. **Initiateur** : auteurs habilités.
- **Actions** : versionner, archiver motivé. **Règle** : un document signé crée une nouvelle version pour corriger.
- **Exemple** : attestation v2 après correction, v1 conservée. **Acceptation** : chaîne de versions complète.

### DOC-DMS-04 Signatures et validations
- **Définition** : signatures des personnes désignées par type de document. **Initiateur** : signataire désigné.
- **Actions** : signer la version figée, tracer auteur et date. **Règle** : tiers non désigné refusé.
- **Exemple** : attestation signée par la direction le 13/01/2027. **Acceptation** : signature liée à la version exacte.

## DOC-MSS · Échanges Massar

### DOC-MSS-01 Import élèves Excel
- **Définition** : imports depuis les modèles de l’école avec aperçu obligatoire. **Initiateur** : R11/administrateur.
- **Actions** : prévisualiser, corriger les rejets, confirmer les seules lignes valides. **Règle** : doublons rapprochés, jamais fusionnés en silence.
- **Exemple** : 116 lignes valides confirmées sur 120, 4 rejets nommés. **Acceptation** : aucune écriture avant aperçu relu.

### DOC-MSS-02 Export notes Excel
- **Définition** : exports des seules notes publiées du périmètre confirmé. **Initiateur** : R11.
- **Actions** : apercevoir les totaux, exporter daté. **Règle** : brouillons exclus par construction.
- **Exemple** : export T1 des publications seulement. **Acceptation** : aucune ligne brouillon dans le fichier témoin.

### DOC-MSS-03 Contrôle et rapprochement
- **Définition** : comparaisons avant/après écriture et rapprochement des identités. **Initiateur** : R11/R13.
- **Actions** : rapprocher les correspondances proposées. **Règle** : correspondance incertaine laissée à trancher nommément.
- **Exemple** : 2 homonymies laissées en rapprochement manuel. **Acceptation** : aucune fusion automatique.

### DOC-MSS-04 Historique des imports
- **Définition** : journal des imports/exports avec lignes, rejets et résultats. **Initiateur** : système.
- **Actions** : consulter par date et opérateur. **Règle** : historique en lecture seule.
- **Exemple** : import du 05/09 retrouvé avec ses 4 rejets. **Acceptation** : aucune modification possible.

## DOC-API · Connecteurs et API (ARB-16 à 20)

### DOC-API-01 API autorisées
- **Définition** : clés techniques créées sur mandat Super Admin, périmètre minimal journalisé (ARB-16).
- **Actions** : créer/révoquer par la plateforme ; l’Owner voit les clés actives sans secrets. **Règle** : jamais de secret affiché ni exporté.
- **Exemple** : clé lecture seule révoquée à la demande de l’Owner. **Acceptation** : appels refusés après révocation immédiate.

### DOC-API-02 Webhooks
- **Définition** : événements signés vers les endpoints déclarés avec réessais bornés (ARB-17).
- **Actions** : déclarer, suivre les échecs au journal. **Règle** : aucun secret ni donnée de santé transportés.
- **Exemple** : événement facture émise livré en 2 tentatives. **Acceptation** : journal des tentatives consultable.

### DOC-API-03 Connecteurs paiement
- **Définition** : passerelles configurées par la plateforme, rapprochement par R12 (ARB-18).
- **Actions** : activer sur mandat, rapprocher les preuves en FIN-PAY. **Règle** : le connecteur ne crée aucune écriture seul.
- **Exemple** : paiement en ligne rapproché par sa référence externe unique. **Acceptation** : doublon de référence bloqué.

### DOC-API-04 Connecteurs SMS et e-mail
- **Définition** : expédition via COM-NTF avec quotas visibles masqués pour R17 (ARB-19).
- **Actions** : suivre les quotas et échecs. **Règle** : coûts signalés avant activation par la plateforme.
- **Exemple** : quota SMS mensuel visible en lecture masquée. **Acceptation** : aucun secret exposé.

### DOC-API-05 Journal d'intégration
- **Définition** : journal technique plateforme, vue école limitée à ses incidents (ARB-20).
- **Actions** : consulter les échecs de son périmètre. **Règle** : jamais de secret dans le journal.
- **Exemple** : échec webhook visible côté école sans charge utile sensible. **Acceptation** : masquage vérifié sur fichier témoin.

## DOC-MIG · Import et migration

### DOC-MIG-01 Modèles d'import
- **Définition** : gabarits de fichiers par domaine avec formats documentés près des champs. **Initiateur** : plateforme/Owner.
- **Actions** : télécharger le modèle, valider le format déposé. **Règle** : format inconnu refusé avant aperçu.
- **Exemple** : modèle élèves v2027 téléchargé depuis l’écran. **Acceptation** : colonnes exactement celles du modèle.

### DOC-MIG-02 Prévisualisation et validation
- **Définition** : aperçus ligne par ligne avant toute écriture. **Initiateur** : opérateur autorisé du domaine.
- **Actions** : valider, corriger, confirmer les seules lignes relues. **Règle** : écriture partielle jamais silencieuse.
- **Exemple** : aperçu de 120 lignes avec 4 rejets nommés. **Acceptation** : confirmation limite aux lignes valides.

### DOC-MIG-03 Déduplication
- **Définition** : rapprochement des doublons probables proposés à trancher. **Initiateur** : système (propositions), opérateur (décision).
- **Actions** : rapprocher ou créer séparément avec justification. **Règle** : jamais de fusion automatique.
- **Exemple** : homonymie tranchée « personnes distinctes » motivée. **Acceptation** : les deux fiches intactes.

### DOC-MIG-04 Rejets et corrections
- **Définition** : motifs ligne par ligne et reprise des corrections. **Initiateur** : système puis opérateur.
- **Actions** : corriger, réimporter les seules lignes reprises. **Règle** : les rejets restent listés jusqu’à résolution ou abandon motivé.
- **Exemple** : 4 dates invalides corrigées en second import. **Acceptation** : historique des deux passages conservé.


---

# Pôle SEC

# SEC — Sécurité et traçabilité (4 modules, 18 sous-modules)

## SEC-IAM · Identités et accès

### SEC-IAM-01 Authentification
- **Définition** : connexion unique par personne, contrôles exigés par la politique de la plateforme. **Initiateur** : la personne.
- **Actions** : se connecter, changer de contexte sans nouvelle connexion (« Mes rôles »). **Règle** : un rôle ne supplée jamais une identité manquante.
- **Exemple** : Ahmed change de contexte Owner→Directeur sans reconnexion. **Acceptation** : contexte revérifié à chaque action sensible.

### SEC-IAM-02 Rôles par établissement
- **Définition** : adhésions datées personne×école×rôle avec états. **Initiateur** : Owner/direction selon le rôle.
- **Actions** : attribuer, suspendre, révoquer bornés. **Règle** : une adhésion ne vaut que pour son école.
- **Exemple** : adhésion DEMO1 refusée sur DEMO2. **Acceptation** : refus sans divulgation.

### SEC-IAM-03 Permissions granulaires
- **Définition** : droits par action et périmètre avec sources affichées. **Initiateur** : Owner/R13 dans les bornes.
- **Actions** : comparer avant/après, appliquer après visa requis. **Règle** : blocage explicite local prime sur autorisation générale.
- **Exemple** : export retiré sur un rôle mais conservé par délégation datée. **Acceptation** : source restante expliquée à l’écran.

### SEC-IAM-04 Accès multi-écoles
- **Définition** : contextes multiples d’une même personne sans mélange de périmètres. **Initiateur** : système (« Mes rôles »).
- **Actions** : changer de contexte avec brouillon proposé à la sauvegarde. **Règle** : aucun chargement croisé pendant la bascule.
- **Exemple** : bascule DEMO1→DEMO2 vidant l’affichage précédent. **Acceptation** : aucune donnée résiduelle visible.

### SEC-IAM-05 Sessions et révocation
- **Définition** : effet immédiat des suspensions/révocations sur les sessions ouvertes. **Initiateur** : autorité de nomination.
- **Actions** : révoquer, voir les envois suivants refusés. **Règle** : les décisions déjà exécutées restent au journal.
- **Exemple** : validation tentée après révocation refusée en session ouverte. **Acceptation** : brouillon irréalisable au titre retiré.

## SEC-AUD · Audit et preuves

### SEC-AUD-01 Journal des actions
- **Définition** : preuves horodatées (auteur, rôle, contexte, objet, version, motif, résultat). **Initiateur** : système.
- **Actions** : consulter en lecture seule, filtrer par périmètre. **Règle** : jamais de réécriture ; correction = nouvelle décision tracée.
- **Exemple** : restriction de mandat retrouvée avec avant/après. **Acceptation** : modification d’entrée impossible par URL.

### SEC-AUD-02 Historique des validations
- **Définition** : chaîne demande→décision→exécution avec canaux et versions. **Initiateur** : système.
- **Actions** : relire par référence de demande. **Règle** : une modification significative invalide les liens antérieurs visibles comme tels.
- **Exemple** : double validation simultanée résolue en une décision. **Acceptation** : seconde tentative = même résultat rendu.

### SEC-AUD-03 Exports d'audit
- **Définition** : extraits masqués filtrés, droit distinct et tracé. **Initiateur** : Owner/auditeur selon les périmètres.
- **Actions** : apercevoir les lignes, confirmer, télécharger. **Règle** : aucun secret, aucune donnée hors périmètre.
- **Exemple** : extrait janvier sans aucun lien d’invitation. **Acceptation** : l’export crée sa propre trace.

### SEC-AUD-04 Alertes de sécurité
- **Définition** : signaux (accès hors périmètre, escalades, exports sensibles) routés aux autorités compétentes. **Initiateur** : système.
- **Actions** : accuser, qualifier, transmettre tracé. **Règle** : l’alerte ne corrige rien seule.
- **Exemple** : tentative d’écriture au journal journalisée comme alerte. **Acceptation** : routage complet visible.

## SEC-PRV · Confidentialité

### SEC-PRV-01 Classification des données
- **Définition** : niveaux (publique, interne, sensible, santé/paie) gouvernant les accès. **Initiateur** : Owner/R13 dans les règles.
- **Actions** : classer les objets selon le référentiel configuré. **Règle** : déclasser du sensible exige le visa prévu.
- **Exemple** : dossier de santé classé « sensible » par construction. **Acceptation** : accès refusé sans habilitation même en lecture.

### SEC-PRV-02 Consentements et finalités
- **Définition** : consentements familiaux et finalités déclarées des traitements. **Initiateur** : familles (actes), école (déclaration des finalités).
- **Actions** : recueillir, retirer daté, appliquer aux usages futurs. **Règle** : retrait sans réécriture du passé.
- **Exemple** : retrait du consentement photo appliqué aux publications suivantes. **Acceptation** : historique versionné.

### SEC-PRV-03 Rétention et suppression
- **Définition** : durées de conservation configurées par catégorie, purges tracées. **Initiateur** : Owner/plateforme selon les catégories.
- **Actions** : configurer, purger avec motif et liste avant confirmation. **Règle** : jamais de purge silencieuse d’historique protégé.
- **Exemple** : purge annuelle listée et confirmée avant exécution. **Acceptation** : journal de purge conservé.

### SEC-PRV-04 Droits des personnes
- **Définition** : accès, rectification et demandes des personnes concernées traités par les rôles désignés. **Initiateur** : la personne/famille ; traitement par l’école.
- **Actions** : enregistrer la demande, transmettre au responsable désigné, tracer la réponse. **Règle** : le portail n’expose que les données du demandeur lié.
- **Exemple** : demande de rectification de coordonnées transmise au secrétariat. **Acceptation** : réponse tracée sans divulgation tiers.

### SEC-PRV-05 Accès aux données sensibles
- **Définition** : habilitations distinctes (santé, paie) indépendantes du rôle général. **Initiateur** : Owner (attribution), autorité externe (habilitation).
- **Actions** : vérifier l’habilitation à chaque accès, journaliser les ouvertures sensibles selon la règle. **Règle** : rôle élevé ≠ habilitation sensible.
- **Exemple** : Owner sans habilitation santé refusé sur un contenu clinique. **Acceptation** : états neutres seuls visibles.

## SEC-BCP · Continuité et sauvegardes (ARB-21 à 24)

### SEC-BCP-01 Sauvegardes
- **Définition** : sauvegardes pilotées par la plateforme sur mandat de continuité, rapports par école (ARB-21).
- **Actions** : suivre les rapports de réussite (dates, périmètre, état). **Règle** : jamais d’archives brutes multi-écoles remises à une école.
- **Exemple** : rapport mensuel « sauvegarde réussie » pour DEMO1. **Acceptation** : aucune donnée d’une autre école dans le rapport.

### SEC-BCP-02 Restauration testée
- **Définition** : tests sur copies isolées/démonstration ; restauration réelle validée par l’Owner avec plan daté (ARB-22).
- **Actions** : tester, planifier (perte acceptée, reprise sans doublon). **Règle** : jamais de restauration silencieuse.
- **Exemple** : test trimestriel consigné, plan école joint. **Acceptation** : exercice tracé et daté.

### SEC-BCP-03 Disponibilité et incidents
- **Définition** : statuts et communications d’incident par école (ARB-23).
- **Actions** : afficher les statuts internes, reprendre les opérations interrompues sans doublon. **Règle** : reprise par référence unique des demandes.
- **Exemple** : panne en cours d’encaissement reprise une seule fois. **Acceptation** : aucun doublon de pièce après reprise.

### SEC-BCP-04 Plan de continuité
- **Définition** : plan plateforme + volet école validé par l’Owner, exercice annuel (ARB-24).
- **Actions** : valider le volet école, consigner les exercices. **Règle** : lecture R07 pour le contrôle hors crise.
- **Exemple** : exercice d’une journée sans portail consigné en mars. **Acceptation** : leçons et responsables datés.


---

# Les 20 circuits métier

# SMS-PRO — Les 20 circuits métier (V3)

Chaque circuit suit le même contrat : objectif, déclencheur, initiateur,
personnes concernées, prérequis, étapes ordonnées avec écran et bouton,
responsable et décideur de chaque étape, suppléant, délais, statuts,
notifications, résultats intermédiaires et final, refus, complément,
annulation, expiration, correction, historique, doublons, reprise après
panne, variantes petite école / grande école / groupe, tests. Les schémas
sont rendus en SVG autonome dans le HTML consolidé ; ce Markdown contient
la même information en listes et diagrammes textuels.

Règles communes des 20 circuits : référence unique et version par demande ;
revérification des droits au moment de l’action ; Approuvé / À exécuter /
Exécuté distincts ; reprise sans doublon après panne ; notification suivie
séparément de la décision ; journal complet (auteur, rôle, organisation,
école, date, canal, motif, résultat) ; deux canaux de validation configurables
imposés par la mission (email / directe) quand un visa est requis.

---

## CIRC-01 — Création et ouverture d’une école

- **Objectif** : passer d’un prospect à une école ouverte en interne, puis séparément aux familles, sans jamais donner d’accès prématuré.
- **Déclencheur** : conversion d’un prospect ou création directe par le Super Admin (INT2).
- **Acteurs** : Super Admin (création, modules, couverture), Owner (prise en charge), puis direction/administration nommées par l’Owner.
- **Étapes** : 1) Prospect → accord signé et facture/acompte selon le contrat (INT1). 2) Fiche école créée « en préparation » (identité, code stable) sans aucun droit. 3) Owner désigné et activé (direct ou email) ; prise en charge confirmée. 4) Modules activés dans la couverture (lots commerciaux ≠ modules fonctionnels). 5) Contrôles internes : identité, Owner habilité, couverture, modules cohérents. 6) Ouverture interne décidée séparément. 7) Ouverture aux portails seulement après liens familiaux vérifiés et portails activés.
- **Décideurs** : ouverture interne = Super Admin sur contrôles ; ouverture familles = politique plateforme + contrôles. **Suppléant** : autre opérateur habilité plateforme.
- **Statuts** : Préparation → Prête → Ouverte en interne → Portails ouverts ; Complément demandé → corrigé ; Abandonnée archivage motivé.
- **Notifications** : Owner à la désignation, aux compléments et à chaque ouverture ; familles seulement aux remises d’accès.
- **Variantes** : petite école (Owner unique qui prend en charge et organise), groupe (couverture vérifiée école par école, rattachement ensuite).
- **Tests** : double clic sans doublon d’école ; code mans permission refusée ; portail fermé tant que les liens ne sont pas vérifiés.

```diagram
Prospect converti ou école créée en préparation | Super Admin INT2
→
Owner désigné et pris en charge confirmée | Super Admin → Owner
→
Modules activés dans la couverture | Super Admin
→
Contrôles internes vérifiés | Super Admin + Owner
→
Ouverture interne | Super Admin
→
Ouverture aux familles après liens vérifiés | Super Admin/Owner
```

## CIRC-02 — Admission

- **Objectif** : transformer une candidature en élève inscrit, sans doublon, avec décision traçée et frais déclenchés seulement après accord.
- **Déclencheur** : dépôt de candidature (formulaire école ou accueil secrétariat).
- **Acteurs** : famille candidate, secrétaire (R14), responsable admissions (R15), directeur (R10, décision), finance (R12), direction pédagogique (affectation).
- **Étapes** : 1) Enregistrement avec référence unique ; recherche de doublons. 2) Contrôle des pièces ; compléments nommés datés. 3) Rendez-vous/test si configurés. 4) Transmission du dossier complet au directeur. 5) Décision : acceptation (place atomique), refus motivé, liste d’attente ordonnée. 6) Inscription en classe, responsables légaux reconnus, fratries rapprochées. 7) Frais transmis à la finance ; accès Parent/Élève créés après liens vérifiés.
- **Statuts** : Déposée → À compléter → Complète → Décidée (admise/refusée/attente) → Inscrite ; Refusée close sans scolarité ni facture définitive.
- **Notifications** : famille à chaque étape ; finance et classe après inscription seulement.
- **Variantes** : petite école (Owner/directeur cumulant instruction et décision en deux étapes tracées) ; groupe (chaque école décide seule).

```diagram
Dépôt et recherche de doublons | Famille/R14/R15
→
Contrôle des pièces et compléments | R15
→
Dossier complet transmis | R15 → R10
→
Décision (place atomique, motif, attente) | R10
→
Inscription, frais et accès vérifiés | R15 → R12/R26/R27
```

## CIRC-03 — Organisation pédagogique

- **Objectif** : une structure cohérente (années, cycles, classes, matières, coefficients, programmes) avant toute affectation.
- **Acteurs** : directeur pédagogique (R11), directeur (R10), Owner pour l’ouverture d’année.
- **Étapes** : 1) Année préparée (dates, cycles, niveaux, filières). 2) Classes créées avec capacités. 3) Matières et coefficients définis. 4) Programmes et progressions rattachés. 5) Contrôles de cohérence (classes sans matière, coefficients nuls). 6) Publication de la structure ; toute modification post-ouverture par version datée.
- **Statuts** : Brouillon → Vérifiée → Publiée → Nouvelle version.
- **Notifications** : enseignants des classes concernées à la publication.

## CIRC-04 — Planning et emploi du temps

- **Objectif** : des emplois du temps publiables sans conflit d’enseignant, de classe ou de salle.
- **Acteurs** : R11 (construction/validation), enseignants (disponibilités), direction pour les arbitrages.
- **Étapes** : 1) Saisie des contraintes (disponibilités, salles, capacités). 2) Génération assistée ou saisie manuelle. 3) Contrôle des conflits nommé ligne par ligne. 4) Validation et publication versionnée aux classes/enseignants. 5) Remplacements ponctuels datés sans réécrire la grille d’origine.
- **Statuts** : Brouillon → En conflit → Validée → Publiée ; remplacement daté superposé tracé.

```diagram
Contraintes saisies | R11
→
Génération ou saisie des créneaux | R11
→
Conflits nommés et levés | R11
→
Validation et publication versionnées | R11 → classes/enseignants
```

## CIRC-05 — Ressources pédagogiques

- **Objectif** : des contenus publiés aux seules classes concernées, versionnés.
- **Acteurs** : enseignant (création), R11 (référentiels), élèves/parents (lecture publiée).
- **Étapes** : 1) Création du contenu pour une classe/matière affectée. 2) Pièces autorisées jointes. 3) Publication à la classe ; retrait daté si nécessaire. 4) Suivi des consultations en synthèse pour l’enseignant.

## CIRC-06 — Devoirs

- **Objectif** : des consignes datées, des rendus prouvés, des corrections retournées aux seuls élèves concernés.
- **Acteurs** : enseignant (R20), élèves (R27), parents en lecture des consignes publiées (R26).
- **Étapes** : 1) Consigne publiée avec échéance. 2) Dépôt élève relu puis confirmé avec preuve horodatée. 3) Corrections publiées par rendu. 4) Retards nommés jusqu’au dépôt ou à la clôture.

```diagram
Consigne publiée avec échéance | R20
→
Dépôt élève relu et confirmé (preuve) | R27
→
Correction publiée sur le rendu | R20 → R27
```

## CIRC-07 — Notes

- **Objectif** : des notes saisies dans les barèmes, absences distinctes des zéros, séries validées avant publication.
- **Acteurs** : enseignant (saisie), R11 (vérification/validation), directeur selon la règle.
- **Étapes** : 1) Évaluation créée (classe, matière, barème, coefficient). 2) Saisie ligne par ligne (hors barème refusé). 3) Absents marqués distinctement. 4) Soumission de la série complète. 5) Renvois de correction motivés ou validation. 6) Publication individuelle après validation.

## CIRC-08 — Bulletins

- **Objectif** : des bulletins officiels complets, versionnés, publiés aux seuls destinataires.
- **Acteurs** : R11 (séries), directeur (validation de publication selon la règle), élèves/parents liés.
- **Étapes** : 1) Complétude vérifiée par classe/période. 2) Moyennes calculées sur publications avec coefficients. 3) Validation de la version consolidée. 4) Publication aux portails concernés. 5) Correction = nouvelle version datée ; portails basculés ensemble.

```diagram
Séries vérifiées (complétude, coefficients) | R11
→
Version consolidée validée | R11/R10
→
Bulletins publiés aux destinataires liés | Système
→
Correctif = nouvelle version tracée | R11
```

## CIRC-09 — Absences

- **Objectif** : des présences fiables, des justificatifs statués, un historique jamais réécrit.
- **Acteurs** : enseignant/surveillant (appel et signalements), surveillant général (instruction et statuts), famille (justificatifs), direction (escalades).
- **Étapes** : 1) Appel du créneau et signalements horodatés. 2) Regroupement des signalements par élève. 3) Justificatifs reçus et vérifiés ; compléments nommés. 4) Statut justifié/non justifié motivé. 5) Information famille et suivi des répétitions ; escalade si seuil atteint.

```diagram
Appel et signalements horodatés | R20/R19
→
Regroupement et vérification des pièces | R18
→
Statut motivé (initial conservé) | R18
→
Suivi des répétitions, escalade si seuil | R18 → R10
```

## CIRC-10 — Discipline

- **Objectif** : des incidents instruits avant toute mesure, des recours réexaminés avec versions conservées.
- **Acteurs** : témoins/enseignants/surveillants (signalements), R18 (instruction et mesures du référentiel), directeur (au-delà et recours structurants), famille.
- **Étapes** : 1) Signalement daté. 2) Instruction (faits, pièces, auditions consignées). 3) Mesure du référentiel motivée ou escalade. 4) Notification famille/élève. 5) Recours dans le délai : réexamen et nouvelle décision versionnée.

## CIRC-11 — Facturation

- **Objectif** : des créances exactes par famille, des corrections par avoirs liés, jamais de double émission.
- **Acteurs** : finance (R12), admissions/direction pour les décisions sources, familles destinataires.
- **Étapes** : 1) Grille publiée et réductions datées appliquées (simulateur relu). 2) Facture préparée en brouillon. 3) Émission figée avec référence unique. 4) Envoi à la famille. 5) Avoirs liés pour corrections ; solde recalculé partout à l’identique.

```diagram
Grille publiée et réductions datées | R12
→
Factures préparées puis émises | R12 → famille
→
Impayés suivis, avoirs liés | R12
→
Soldes au portail parent | R26
```

## CIRC-12 — Dépenses

- **Objectif** : aucune dépense payée sans enveloppe, justificatif et validation distincte du demandeur.
- **Acteurs** : demandeur (service), finance (préparation/paiement), valideur désigné distinct.
- **Étapes** : 1) Demande justifiée rattachée à une enveloppe. 2) Validation dans les bornes (restant revérifié) ou transmission. 3) Paiement tracé. 4) Comptabilisation sur pièce confirmée.

## CIRC-13 — Documents

- **Objectif** : des documents officiels versionnés, signés par les désignés, partagés aux seuls nommés.
- **Acteurs** : auteurs des services, signataires désignés, destinataires nommés.
- **Étapes** : 1) Brouillon versionné. 2) Validation/signature selon le type. 3) Partage aux destinataires nommés avec motif. 4) Révocation de partage immédiate possible. 5) Archivage sans suppression des versions signées.

## CIRC-14 — Autorisations parentales

- **Objectif** : un consentement libre, éclairé par les pièces, pour l’enfant concerné seulement.
- **Acteurs** : école émettrice, responsable légal lié (R26), responsable d’activité destinataire de la décision.
- **Étapes** : 1) Demande publiée avec objet, date et pièces. 2) Parent choisit l’enfant, lit, confirme son identité. 3) Consentement ou refus daté avec accusé. 4) Activité informée pour cet enfant ; première décision valable par version.

```diagram
Demande publiée avec pièces | École
→
Parent choisit l'enfant et lit tout | R26
→
Consentement ou refus confirmé | R26
→
Accusé, activité informée (cet enfant) | Système
```

## CIRC-15 — Congés RH

- **Objectif** : des absences du personnel instruites avec soldes exacts et remplacements préparés.
- **Acteurs** : personne concernée, RH (R16, instruction), décideur désigné, direction pédagogique pour les remplacements de cours.
- **Étapes** : 1) Demande datée avec justificatif si exigé. 2) Solde et recevabilité vérifiés. 3) Transmission au décideur ; décision datée. 4) Décompte appliqué une fois ; remplacement préparé si poste critique.

## CIRC-16 — Transport

- **Objectif** : chaque élève affecté à une place, pointé à la montée et à la descente, sans dépassement de capacité.
- **Acteurs** : responsable transport (R22), chauffeurs, familles, finance (services facturables).
- **Étapes** : 1) Lignes/arrêts/horaires publiés. 2) Affectation dans les capacités ou liste d’attente datée. 3) Horaires communiqués aux familles ; service transmis à la finance. 4) Pointages quotidiens ; incidents instruits et notifiés.

```diagram
Lignes et capacités vérifiées | R22
→
Affectation confirmée ou attente datée | R22 → famille
→
Service transmis à la finance | R22 → R12
→
Pointages et incidents suivis | Chauffeur/R22
```

## CIRC-17 — Cantine

- **Objectif** : chaque repas réservé servi une fois avec le régime déclaré, facturé sur consommation réelle.
- **Acteurs** : responsable cantine (R23), cuisine, familles, finance.
- **Étapes** : 1) Menus publiés avec régimes proposés. 2) Réservations/annulations datées dans les capacités. 3) Pointage unique au passage. 4) Décompte des repas servis transmis à la finance ; historique visible aux familles.

## CIRC-18 — Bibliothèque

- **Objectif** : des exemplaires à état unique, des prêts horodatés, des retards relancés.
- **Acteurs** : bibliothécaire (R24), lecteurs élèves/personnel.
- **Étapes** : 1) Scan d’un exemplaire disponible et identification du lecteur. 2) Prêt enregistré avec échéance. 3) Relance si retard. 4) Retour pointé ; réservataire suivant averti. 5) Pertes consignées et inventaires rapprochés.

## CIRC-19 — Santé

- **Objectif** : des passages tracés en confidentialité, des transmissions minimales, des PAI suivis — sans aucun protocole du produit.
- **Acteurs** : infirmier habilité (R25), élèves concernés, familles contacts vérifiés, surveillant général (transmissions d’élèves, états neutres).
- **Étapes** : 1) Identité et contacts habilités vérifiés. 2) Passage consigné au dossier confidentiel. 3) Transmission du minimum nécessaire au destinataire nommé et tracé. 4) Suivi programmé ; PAI versionnés d’après pièces sources ; stock tenu par mouvements.

```diagram
Identité et contacts vérifiés | R25
→
Passage consigné confidentiellement | R25
→
Transmission minimale tracée | R25 → destinataire nommé
→
Suivi programmé | R25
```

## CIRC-20 — Groupe et consolidation

- **Objectif** : rattacher une école au groupe sur consentement versionné, consolider les seuls domaines consentis, retirer proprement.
- **Acteurs** : propriétaire du groupe (R02), Owner de l’école (consentement), responsables de groupe mandatés (R03–R08), auditeur en lecture.
- **Étapes** : 1) Demande motivée avec domaines et durée. 2) Consentement total, partiel ou refus motivé de l’Owner. 3) Activation sur la seule portée consentie. 4) Consolidations et exports bornés aux domaines et personnes mandatées. 5) Retrait/révocation : arrêt immédiat des remontées futures, historique conservé.

```diagram
Demande de rattachement motivée | R02 · BP-GRP-009
→
Consentement total, partiel ou refus | Owner école
→
Activation sur la portée consentie | R02
→
Consolidations bornées aux mandats | R03–R08
→
Retrait ou révocation : arrêt des remontées | Owner/R02
```

## Tests de référence des circuits

Chaque circuit est rejoué dans les fichiers Tests-Acceptation des rôles concernés (mêmes identifiants de scénarios) : ouverture (R09), admissions (R15), organisation et notes (R11/R20), absences/discipline (R18/R19), facturation/dépenses (R12), documents (R14/R09), autorisations (R26), congés (R16), transport/cantine/bibliothèque/santé (R22–R25), groupe (R02). Les cinq essais transversaux du dossier R02 s’appliquent à tous les circuits.
