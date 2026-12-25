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
