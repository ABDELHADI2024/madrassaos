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
