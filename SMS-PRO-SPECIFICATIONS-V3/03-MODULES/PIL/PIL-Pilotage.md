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
