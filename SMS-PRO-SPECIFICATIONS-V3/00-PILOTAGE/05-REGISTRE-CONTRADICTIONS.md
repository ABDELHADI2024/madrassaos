# 05 — Registre des contradictions et incohérences relevées

> Chaque entrée cite les deux exigences, leurs références, les conséquences
> et la résolution proposée. Statut « À arbitrer » = décision du propriétaire
> requise ; les dossiers concernés rédigent la recommandation sans la
> déclarer validée.

## C-01 — Chemins du prototype vs chemins canoniques du Blueprint

- **Exigence A** : `ui/routes.js` du prototype local attribue à
  `group_owner` la route `/group/owner`, à `owner` `/school/owner`, etc.
- **Exigence B** : le Blueprint (§05, §09) et le V2 documentent
  `/group` pour l’espace groupe et `/school/dashboard` pour l’établissement,
  avec des sous-chemins fonctionnels (`/group/finance`, `/group/policies`…).
- **Conséquences** : si les développeurs suivent le prototype, les écrans
  groupe atterrissent sur des pages « par rôle » au lieu de l’espace commun
  filtré par mandat ; les liens inter-rôles se brisent.
- **Résolution proposée** : les chemins du Blueprint/V2 font foi dans V3 ;
  les routes du prototype sont citées uniquement comme historique.
  Les chemins compositeurs absents du référentiel sont marqués
  ROUTE CIBLE PROPOSÉE. **Statut : résolu par priorité des sources (mission §02), à confirmer au développement.**

## C-02 — Trois découpages « modules » à ne pas confondre

- **Exigence A** : `ui/catalogue.js` liste 29 codes de type `ACA-STU`,
  `FIN-FEE` (catalogue provisoire du prototype).
- **Exigence B** : le référentiel fonctionnel compte 56 modules et 244
  sous-modules en 9 pôles (GOV…SEC) ; R01 distingue en outre 14 lots
  commerciaux d’activation (M01–M14).
- **Conséquences** : une correspondance automatique entre les 29 codes,
  les 56 modules et les 14 lots fabriquerait de faux droits d’activation.
- **Résolution V3** : seuls les 56 modules / 244 sous-modules et les 9 pôles
  font foi ; les 14 lots restent un découpage commercial cité dans R01 ;
  les 29 codes du prototype ne sont pas repris. Aucune correspondance
  automatique n’est déduite. **Statut : résolu documentairement ; la table de correspondance commerciale éventuelle reste à arbitrer avec le Super Admin (hors périmètre R02–R27, déjà traité dans R01).**

## C-03 — Qui peut créer ou révoquer le premier `group_owner` ?

- **Exigence A** : V2 (fiche R02, « S'auto-attribuer le rôle `group_owner`
  sans être platform_admin » interdit) et Blueprint §05-R02 : création par
  le propriétaire du groupe lors de la constitution, ou désignation par un
  platform_admin ; auto-révocation interdite sans platform_admin.
- **Exigence B** : la mission V3 (§06.7, §21) fait du propriétaire du groupe
  le gouvernant qui nomme les responsables du groupe ; elle ne précise pas
  le bootstrap du premier mandat.
- **Conséquences** : sans règle de bootstrap, un groupe fraîchement créé
  peut rester sans gouvernant, ou un tiers peut s’auto-proclamer.
- **Résolution proposée** : constitution du groupe par le Super Admin OU
  auto-déclaration du fondateur propriétaire avec visa plateforme
  (email ou directe selon la politique plateforme) ; ensuite, nominatio
  des successeurs par le titulaire, révocation d’un titulaire uniquement
  par le Super Admin ou par un co-titulaire distinct avec visa.
  **Statut : À ARBITRER — appliqué dans R02 comme proposition motivée.**

## C-04 — Priorité d’atterrissage du prototype vs « Mes rôles »

- **Exigence A** : `ui/routes.js` choisit le « meilleur rôle » par priorité
  numérique (`super_admin` 200 … `group_auditor` 5) et redirige sans choix.
- **Exigence B** : la mission V3 (§06.3) impose un sélecteur « Mes rôles »
  avec changement de contexte sans déconnexion, et le V2 (§ Un compte)
  décrit le choix de l’organisation quand plusieurs contextes existent.
- **Conséquences** : l’auditeur de groupe multi-casquettes serait toujours
  relégué ; l’Owner cumulant direction et finance ne choisirait jamais
  son contexte financier.
- **Résolution V3** : la priorité du prototype ne gouverne pas V3 ; V3 décrit
  « Mes rôles » avec contexte mémorisé, brouillon conservé et rechargement
  du périmètre. La priorité sert seulement d’ordre d’affichage proposé
  dans le sélecteur. **Statut : résolu par décision propriétaire (§06.3).**

## C-05 — R01 : fiche école créée avant signature commerciale

- **Exigence A** : R01 (arbitrages proposés) autorise une fiche école « en
  préparation » avant signature pour éviter la dépendance circulaire
  accord ↔ établissement, sans aucun droit opérationnel.
- **Exigence B** : la chaîne métier §26-1 de la mission suppose
  Super Admin → Owner → Direction : l’Owner semble recevoir une école
  déjà ouverte.
- **Conséquences** : risque de fiches orphelines si l’accord échoue.
- **Résolution R01 reprise dans V3** : fiche en préparation sans accès,
  purge douce documentée (archivage avec motif), ouverture seulement après
  couverture et désignation de l’Owner. **Statut : arbitrage R01 assumé, repris tel quel ; décision propriétaire finale souhaitée.**

## C-06 — V2 : « platform_admin » cité pour les groupes

- Le V2 (R02) mentionne un « platform_admin » pour désigner/révoquer un
  `group_owner`, alors que le rôle canonique de la plateforme est
  `super_admin` (R01) dans les 27 rôles. V3 lit « platform_admin » comme
  le Super Admin agissant dans son mandat plateforme, et le signale.
  **Statut : résolu par alignement sur l’identifiant canonique.**

## C-07 — Matrice des rôles GitHub : comptes réels de démonstration

- `docs/arch-027/02-MATRICE-27-ROLES.md` liste des adresses
  `demo.*@recette.local` présentées comme comptes existants en base DEV.
  La mission V3 interdit d’inscrire des identifiants réels dans les
  livrables et de créer des comptes. V3 ne reprend aucune de ces adresses :
  les exemples utilisent des personnes fictives (Ahmed, Salma…) sans
  adresse réelle. **Statut : résolu (règle de rédaction).**

## C-09 — Droit d’export unique sur l’écran Export CSV groupe (V2)

- **Exigence A** : la fiche V2 BP-GRP-011 exige `group.audit.export` pour
  exporter n’importe quel domaine.
- **Exigence B** : le contrat R02 du Blueprint (§05) distingue les droits
  d’export par domaine (`group.admissions.export`, `group.finance.export`…).
- **Conséquences** : un droit unique d’audit ouvrirait la finance à un
  auditeur sans droit financier, ou bloquerait un responsable légitime.
- **Résolution V3 (R02)** : droit du domaine exporté exigé, périmètre
  recalculé avant téléchargement. **Statut : résolu dans R02 ; à appliquer aux exports de tous les rôles.**

## C-10 — Archive AUD01 introuvable (24/12/2026, seconde exécution)

- **Exigence** : la seconde instruction de mission demande d’exécuter « en utilisant SMS-PRO-AUD01.zip ».
- **Constat** : aucune archive de ce nom sur la machine (recherches exhaustives listées dans `06-SOURCES-ET-VERSIONS.md`). Le ZIP R01, lui, a été retrouvé dans les Téléchargements et intégré.
- **Conséquences** : impossible de prétendre avoir utilisé AUD01. La mission a été poursuivie avec toutes les sources disponibles et les compléments possibles (évaluation des 108 écrans canoniques), sans attendre de confirmation, comme demandé.
- **Résolution attendue** : déposer `SMS-PRO-AUD01.zip` dans `D:\SMS-PRO-V01\` ; son contenu sera alors confronté aux présentes spécifications et les écarts consignés ici. **Statut : BLOCAGE DOCUMENTÉ — seul point en attente d’un fichier du propriétaire.**

## C-08 — Écrans établissement : 60 écrans partagés entre Owner et directeur

- Le V2 associe les 60 écrans BP-SCH à l’Owner et 59 au directeur : les
  mêmes écrans servent plusieurs rôles avec des habilitations différentes.
  La mission impose une référence canonique unique par écran partagé,
  avec les différences par rôle décrites sans copies contradictoires.
  **Résolution V3** : fiche canonique dans `02-ECRANS/ETABLISSEMENT/`,
  points de vue par rôle dans chaque dossier. **Statut : règle d’organisation appliquée ; la fiche canonique de chaque écran est produite en phase 4.**
