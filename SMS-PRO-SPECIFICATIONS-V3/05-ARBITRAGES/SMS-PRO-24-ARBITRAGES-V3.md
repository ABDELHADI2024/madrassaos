# 04 — Registre des 24 arbitrages fonctionnels

> Attribution des responsabilités « à arbitrer avant ouverture des droits »
> relevée dans le V2 (24 lignes, vérifiées par script). Répartition :
> orientation 4 · enquêtes 2 · sécurité des installations 1 ·
> rapports/diffusion 3 · objectifs/qualité 2 · risques/conformité 3 ·
> API/intégrations 5 · continuité/sauvegardes 4.
> Aucune décision n’est déclarée validée par le propriétaire sans preuve.
> Chaque dossier de rôle concerné rédige la recommandation ci-dessous comme
> proposition et poursuit les travaux indépendants.

Convention : **Recommandation** = proposition motivée de l’agent (priorité 5).
**Décision attendue** = arbitrage propriétaire requis avant codage des droits.

---

## Groupe ORI — Orientation scolaire (module PED-ORI)

### ARB-01 · PED-ORI-01 Entretiens et conseils — attribution proposée : direction pédagogique

- **Problème** : qui conduit et consigne les entretiens d’orientation ?
  Le directeur pédagogique (R11) connaît les résultats ; le surveillant
  général (R18) connaît l’élève au quotidien ; l’enseignant principal
  connaît la classe.
- **Options** : (a) R11 seul ; (b) R11 définit le cadre, R18/enseignant
  conduisent les entretiens dans leur périmètre ; (c) nouveau poste
  « conseiller d’orientation » (nouveau rôle = arbitrage explicite requis).
- **Recommandation** : (b). R11 owns le référentiel et les modèles
  d’entretien ; la conduite est délégable par classe à l’enseignant
  principal ou au surveillant, avec compte rendu versé au dossier.
- **Conséquences** : R20 et R18 reçoivent un droit CONDITIONNEL limité à
  leurs classes/élèves ; aucun droit d’export individuel.
- **Décision attendue** : valider (b) ou imposer (a) ; trancher si un poste
  dédié est créé (hors 27 rôles canoniques).

### ARB-02 · PED-ORI-02 Parcours d’orientation — direction pédagogique

- **Problème** : qui définit les parcours types (seconde → spécialités,
  passerelles) et leurs prérequis ? Impacte les affectations de classes.
- **Recommandation** : R11 définit ; R10 (directeur) valide l’impact
  organisationnel ; information aux familles via R17. Les parcours ne
  créent aucun droit d’inscription automatique.
- **Conséquences** : R11 AUTORISÉ à publier un parcours ; R10 SUR VALIDATION
  pour les effets sur la structure.

### ARB-03 · PED-ORI-03 Accompagnement individualisé — direction pédagogique

- **Problème** : suivi nominatif d’élèves fragiles : qui écrit, qui lit ?
  Données sensibles (situations familiales, santé) adjacentes.
- **Recommandation** : rédaction R11 + R18 (surveillant général) dans le
  périmètre de l’élève ; lecture R10 ; R25 (infirmier) uniquement pour les
  volets santé déjà habilités par ailleurs. Export individuel INTERDIT.
- **Risque** : sur-exposition si le droit est accordé au rôle plutôt qu’à
  l’affectation. Le droit est donc CONDITIONNEL à l’affectation active.

### ARB-04 · PED-ORI-04 Suivi des décisions — direction pédagogique

- **Problème** : qui suit la mise en œuvre des décisions d’orientation
  (changements de filière, redoublement aidé) et relance les familles ?
- **Recommandation** : R11 suit ; R14 (secrétaire) relance administrativement
  les familles sur liste fournie par R11, sans accès au contenu des
  entretiens.

## Groupe SRV — Enquêtes et questionnaires (module COM-SRV)

### ARB-05 · COM-SRV-02 Campagnes et ciblage — responsable communication

- **Problème** : qui cible les destinataires d’une enquête (classe,
  niveau, parents, enseignants) ? Un mauvais ciblage expose des listes.
- **Recommandation** : R17 (communication) monte la campagne ; R10 valide
  le périmètre des destinataires ; R11 valide le contenu pédagogique des
  questions. Le ciblage nominatif est journalisé avant envoi.

### ARB-06 · COM-SRV-04 Anonymisation — responsable communication

- **Problème** : seuil d’anonymisation des résultats publiés (effectif
  minimal par groupe) et qui peut lever l’anonymat.
- **Recommandation** : seuil configurable par école (proposition : 5
  répondants minimum par cellule publiée) ; personne ne lève l’anonymat
  sur des réponses individuelles ; seul un mandat d’audit (R07, périmètre
  groupe) peut consulter les métadonnées non nominatives. Seuil exact :
  **décision propriétaire**.

## Groupe FAC — Sécurité des installations (module LOG-FAC)

### ARB-07 · LOG-FAC-03 Incidents de sécurité — direction de l’établissement

- **Problème** : qui déclare, qualifie et suit un incident de sécurité
  physique (intrusion, dégât, visiteur refusé) ? R18 (surveillant général)
  est sur le terrain ; R13 (administrateur scolaire) tient les locaux.
- **Recommandation** : déclaration par tout personnel habilité présent
  (R18, R19, R21) ; qualification et suivi par R13 ; information immédiate
  R10 ; traçabilité R07/R09 en lecture. Aucun droit de suppression.

## Groupe REP — Rapports et diffusion (module PIL-REP)

### ARB-08 · PIL-REP-01 Rapports personnalisés — direction

- **Problème** : qui peut construire un rapport libre croisant domaines
  (ex. résultats × assiduité × impayés) ? Risque de contournement des
  habilitations par composition.
- **Recommandation** : R10/R09 seulement, sur leurs périmètres ; chaque
  colonne du rapport hérite de l’habilitation de sa source ; un rapport
  dont une source est interdite est refusé en bloc, pas tronqué en silence.

### ARB-09 · PIL-REP-03 Rapports PDF — direction

- **Problème** : qui peut générer/imprimer un rapport officiel PDF
  (valeur documentaire) ?
- **Recommandation** : génération AUTORISÉE pour les rapports du référentiel
  écoles par leurs responsables ; PDF « officiels » (bulletins, états
  financiers arrêtés) SUR VALIDATION du décideur du domaine ; filigrane
  avec école, période, auteur et date sur chaque page.

### ARB-10 · PIL-REP-04 Planification de diffusion — direction

- **Problème** : diffusion programmée (hebdomadaire/mensuelle) vers des
  destinataires : qui programme, qui peut modifier les destinataires ?
- **Recommandation** : programmation par R09/R10 (ou R02/R03 au groupe) ;
  destinataires figés à la programmation ; toute modification de liste
  recrée un envoi à valider ; journal des envois émis/échoués consultable.

## Groupe OBJ — Objectifs et qualité (module PIL-OBJ)

### ARB-11 · PIL-OBJ-01 Objectifs par service — direction

- **Problème** : qui fixe les objectifs annuels par service (ex. taux de
  recouvrement, assiduité) ?
- **Recommandation** : proposition par le responsable du service
  (R11, R12, R16…), validation R10 à l’école, R02/R03 au groupe pour les
  objectifs communs. Un objectif validé n’est modifiable qu’en nouvelle
  version datée.

### ARB-12 · PIL-OBJ-03 Contrôles qualité — direction

- **Problème** : qui contrôle qualité (revue de dossiers, échantillonnage
  notes/appels) sans devenir juge et partie ?
- **Recommandation** : contrôles par R07 (groupe) ou par un responsable
  d’un autre service que celui contrôlé ; R11 ne contrôle pas ses propres
  publications ; résultats versés au rapport, pas de modification directe
  des données contrôlées.

## Groupe RSK — Risques et conformité (module PIL-RSK)

### ARB-13 · PIL-RSK-01 Registre des risques — direction avec visa du propriétaire

- **Problème** : qui tient le registre (risque financier, conformité,
  sécurité) ?
- **Recommandation** : tenue R10 (école) / R03 (groupe) ; visa R09/R02 pour
  les risques majeurs ; lecture R07. Le registre ne remplace pas les
  journaux d’audit.

### ARB-14 · PIL-RSK-02 Incidents et signalements — direction avec visa du propriétaire

- **Problème** : canal de signalement (y compris anonyme ?) et traitement.
- **Recommandation** : signalement nominatif par défaut ; mode anonyme
  uniquement si la politique de l’école l’active explicitement ; tri par
  R10, escalade R09/R02 ; aucun accusé ne révèle l’identité du signaleur
  au-delà du tri.

### ARB-15 · PIL-RSK-04 Suivi réglementaire par pays — direction avec visa du propriétaire

- **Problème** : obligations variables selon le pays d’implantation
  (ex. exports officiels). SMS PRO ne doit pas inventer d’obligations.
- **Recommandation** : référentiel déclaratif tenu par l’Owner, aucun
  contenu réglementaire figé dans le produit ; champs libres datés avec
  source documentaire jointe. **Contenu réglementaire : décision
  propriétaire/pays, hors produit.**

## Groupe API — API et intégrations (module DOC-API)

### ARB-16 · DOC-API-01 API autorisées — Super Admin sur mandat technique

- **Problème** : qui autorise une clé API sur une école ? Un accès API
  contourne les écrans si ses droits sont larges.
- **Recommandation** : création/révocation par le Super Admin sur mandat
  technique écrit, à la demande de l’Owner ; l’Owner visualise les clés
  actives (jamais les secrets) et peut demander la révocation ; périmètre
  minimal par clé, journalisée.

### ARB-17 · DOC-API-02 Webhooks — Super Admin sur mandat technique

- **Recommandation** : mêmes principes ; signature des événements,
  réessais bornés, journal d’échecs visible par l’Owner ; aucun webhook
  ne transporte de secret ni de donnée de santé.

### ARB-18 · DOC-API-03 Connecteurs paiement — Super Admin sur mandat technique

- **Problème** : encaissement en ligne : qui configure le prestataire et
  rapproche ?
- **Recommandation** : configuration Super Admin sur mandat ; rapprochement
  par R12 ; activation par R09 ; les preuves de paiement restent dans
  FIN-PAY, le connecteur ne crée aucune écriture seul.

### ARB-19 · DOC-API-04 Connecteurs SMS et e-mail — Super Admin sur mandat technique

- **Recommandation** : expédition via COM-NTF ; clés et quotas visibles
  par R17 en lecture masquée ; coûts signalés avant activation.

### ARB-20 · DOC-API-05 Journal d’intégration — Super Admin sur mandat technique

- **Recommandation** : journal technique consultable par le Super Admin ;
  vue école limitée aux incidents la concernant (R13) ; jamais de secret
  dans le journal ; conservation alignée sur SEC-AUD.

## Groupe BCP — Continuité et sauvegardes (module SEC-BCP)

### ARB-21 · SEC-BCP-01 Sauvegardes — Super Admin sur mandat de continuité

- **Recommandation** : sauvegardes pilotées plateforme ; l’Owner reçoit
  les rapports de réussite (dates, périmètre, état), jamais les archives
  brutes multi-écoles.

### ARB-22 · SEC-BCP-02 Restauration testée — Super Admin sur mandat de continuité

- **Recommandation** : tests de restauration sur écoles de démonstration
  ou copies isolées ; restauration réelle d’une école SUR VALIDATION de
  l’Owner avec plan daté (perte acceptée, reprise sans doublon).

### ARB-23 · SEC-BCP-03 Disponibilité et incidents — Super Admin sur mandat de continuité

- **Recommandation** : statuts publics internes par école ; communication
  d’incident par le Super Admin ; reprise des opérations interrompues
  selon le contrat commun (référence unique, pas de doublon).

### ARB-24 · SEC-BCP-04 Plan de continuité — Super Admin sur mandat de continuité

- **Recommandation** : plan plateforme + volet école validé par l’Owner
  (qui fait quoi si le service est indisponible une journée) ; exercice
  annuel consigné en lecture par R07.

---

## Synthèse des décisions attendues du propriétaire

1. Seuils : anonymisation des enquêtes (ARB-06) ; création d’un poste
   d’orientation dédié ou non (ARB-01).
2. Gouvernance : qui programme les diffusions et les rapports officiels
   PDF (ARB-09/10) au groupe comme à l’école.
3. Technique : périmètre exact des mandats Super Admin API/BCP
   (ARB-16 à 24) et information minimale due aux Owners.
4. Conformité : aucun contenu réglementaire figé (ARB-15) — confirmer
   l’approche déclarative.

Tant que ces décisions ne sont pas explicites, les permissions
correspondantes restent **À ARBITRER** dans les matrices des rôles.
