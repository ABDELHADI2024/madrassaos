# ORDRE DE MISSION — SMS PRO — LOT-07
## Pédagogie et vie scolaire
Agent : Kilo Code. Mode : exécution technique autonome, priorité aux P0, puis P1 du périmètre. Ne pas se limiter à un diagnostic.
## 1. Contexte et prérequis
Dépôt : https://github.com/ABDELHADI2024/madrassaos
Références : branche docs/madrassaos-master-reference, REF-002 à REF-005, docs/master-reference/08-PLAN-DIRECTEUR-16-LOTS.md.
Supabase DEV exclusivement : sms-pro-dev, project ref jnqxiggbzpbrbuydvlwf. Ancien projet zgdjnaycsydohikejskk interdit.
Dépendances obligatoires : LOTS 02,03,06. Vérifier leurs rapports, commits et preuves GO avant intégration; si absents, préparer les tâches indépendantes sans déclarer le LOT terminé. LOT-02 est une porte de sécurité obligatoire.
## 2. Règles impératives
Préserver l'existant et les modifications utilisateur. Pas de reset forcé, suppression destructive, production, fusion main, secret dans Git, service_role côté client, désactivation RLS, faux PASS ou mocks masquant un défaut. Migrations nouvelles et reproductibles, jamais de réécriture de migration appliquée. Autorisation explicite avant mutation distante non autorisée, opération destructive, arbitrage métier majeur ou build payant. Sauvegarde et restauration vérifiées avant mutation DEV. Données de test synthétiques, aucun email/SMS réel. Continuer les tâches indépendantes en cas de blocage.
## 3. Micro-mission A — Baseline et préparation
A01 : git status --short, git remote -v, git branch --show-current, git log -1 --oneline, git fetch origin. Identifier la baseline applicative intégrant les prérequis; créer ou reprendre fix/lot-07-implementation sans écraser le travail existant.
A02 : lire les sections pertinentes REF-002–005; relever les identifiants officiels, routes, tables, RPC, composants et tests réels. Ne pas inventer les noms ni recommencer l'audit général.
A03 : vérifier project ref DEV, configuration Web/Mobile et CI sans afficher de secrets. Capturer baseline typecheck, tests et build, distinguer erreurs préexistantes.
A04 : établir matrice exigence → état réel → correction → test → preuve. Pour chaque axe suivant, inspecter les consommateurs SQL/TypeScript/Web/Mobile, implémenter la correction, ajouter les tests positifs et négatifs, documenter les écarts restants.
## 4. Micro-mission B — Programmes et emplois du temps
Aligner matières, programmes, affectations, salles et créneaux; détecter conflits enseignant/classe/salle; tester modifications, périodes et accès par affectation.
- Identifier les règles métier exactes et anomalies REF correspondantes; arbitrer uniquement les contradictions non résolues.
- Implémenter les changements nécessaires dans le modèle de données, contraintes/index, RPC/services, RLS/grants, types générés et interfaces concernées; préserver les contrats compatibles.
- Vérifier validations serveur, états chargement/vide/erreur, accessibilité et absence de régression; ne pas créer de fonctionnalité hors périmètre pour masquer une dépendance.
- Livrer tests reproductibles, résultats réels, chemins des fichiers et références de commits; toute opération non exécutée reste NOT RUN.

## 5. Micro-mission C — Présences et retards
Implémenter saisie par séance, correction autorisée, justificatifs et notification retard; vérifier RPC et droits de validation; tester doublons, rollback et parent non lié.
- Identifier les règles métier exactes et anomalies REF correspondantes; arbitrer uniquement les contradictions non résolues.
- Implémenter les changements nécessaires dans le modèle de données, contraintes/index, RPC/services, RLS/grants, types générés et interfaces concernées; préserver les contrats compatibles.
- Vérifier validations serveur, états chargement/vide/erreur, accessibilité et absence de régression; ne pas créer de fonctionnalité hors périmètre pour masquer une dépendance.
- Livrer tests reproductibles, résultats réels, chemins des fichiers et références de commits; toute opération non exécutée reste NOT RUN.

## 6. Micro-mission D — Devoirs et ressources
Gérer publication, échéances, dépôt de fichiers, rendus, corrections et visibilité; vérifier Storage et tailles/types; tester retard, resoumission, accès étranger et brouillons.
- Identifier les règles métier exactes et anomalies REF correspondantes; arbitrer uniquement les contradictions non résolues.
- Implémenter les changements nécessaires dans le modèle de données, contraintes/index, RPC/services, RLS/grants, types générés et interfaces concernées; préserver les contrats compatibles.
- Vérifier validations serveur, états chargement/vide/erreur, accessibilité et absence de régression; ne pas créer de fonctionnalité hors périmètre pour masquer une dépendance.
- Livrer tests reproductibles, résultats réels, chemins des fichiers et références de commits; toute opération non exécutée reste NOT RUN.

## 7. Micro-mission E — Notes et bulletins
Valider barèmes, coefficients, arrondis, absences, moyennes et publication; verrouiller périodes selon règles documentées; tester calculs de référence, corrections et confidentialité.
- Identifier les règles métier exactes et anomalies REF correspondantes; arbitrer uniquement les contradictions non résolues.
- Implémenter les changements nécessaires dans le modèle de données, contraintes/index, RPC/services, RLS/grants, types générés et interfaces concernées; préserver les contrats compatibles.
- Vérifier validations serveur, états chargement/vide/erreur, accessibilité et absence de régression; ne pas créer de fonctionnalité hors périmètre pour masquer une dépendance.
- Livrer tests reproductibles, résultats réels, chemins des fichiers et références de commits; toute opération non exécutée reste NOT RUN.

## 8. Micro-mission F — Examens, compétences et vie scolaire
Traiter catalogue applicable : examens, compétences, discipline, orientation et LMS; distinguer périmètre validé et arbitrages; protéger dossiers sensibles; tester transitions, publication et accès par rôle.
- Identifier les règles métier exactes et anomalies REF correspondantes; arbitrer uniquement les contradictions non résolues.
- Implémenter les changements nécessaires dans le modèle de données, contraintes/index, RPC/services, RLS/grants, types générés et interfaces concernées; préserver les contrats compatibles.
- Vérifier validations serveur, états chargement/vide/erreur, accessibilité et absence de régression; ne pas créer de fonctionnalité hors périmètre pour masquer une dépendance.
- Livrer tests reproductibles, résultats réels, chemins des fichiers et références de commits; toute opération non exécutée reste NOT RUN.
## 9. Micro-mission G — Tests et intégration
G01 : fixtures TEST-A et TEST-B, utilisateurs synthétiques autorisés/interdits, multi-écoles et révoqués. Utiliser vrais JWT de test via Auth; tester anon, authenticated, rôles métier et service_role séparément.
G02 : tester SELECT/INSERT/UPDATE/DELETE, RPC, vues, relations imbriquées et Storage applicables; falsifier school_id, user_id, rôle et identifiants directs. Un 200 vide peut être un refus valide; vérifier absence de mutation interdite. Tester accès légitimes également.
G03 : tester parcours nominaux et erreurs, contraintes, concurrence, atomicité, rollback et idempotence selon domaine; tester F5 et changement de contexte, Web/Mobile selon périmètre.
G04 : appliquer migrations sur base isolée vierge et chemin de mise à niveau; comparer schéma, grants et RLS; régénérer types sans any/casts artificiels. DEV seulement après autorisation et sauvegarde; vérifier état distant après application.
G05 : exécuter commandes officielles du projet pour lint, typecheck monorepo/Web/Mobile, tests unitaires/intégration/E2E/SQL et build Web; Expo si pertinent. Vérifier CI réelle; ne pas désactiver les contrôles ni lancer EAS payant sans accord.
## 10. Micro-mission H — Livraison et clôture
Commits atomiques par correction et tests, pas de commit vide. Rapport unique docs/lot-07/RAPPORT-LOT-07.md : baseline, branche, SHA initial/final, projet DEV vérifié, anomalies et causes, migrations, fichiers, décisions, tests et preuves expurgées, CI, risques, restauration et verdict.
Matrice obligatoire : ID officiel | cause | correction | migration/commit | test | résultat. Statuts PASS, FAIL, BLOCKED, NOT IMPLEMENTED, NOT RUN. Ne pas assimiler lecture statique à exécution.
### Critères GO
Tous les axes B–F satisfaits avec preuves; prérequis GO; aucun P0 ouvert; accès autorisés fonctionnels et accès interdits bloqués; aucune fuite inter-écoles; données préservées; migrations et contrats cohérents; tests requis, typecheck et builds réussis; DEV vérifié si nécessaire. Si accès distant ou dépendance indispensable indisponible, NO GO définitif, même si local vert.
### Restitution finale
MISSION / STATUT / VERDICT / BRANCHE / SHA INITIAL / SHA FINAL / PROJET DEV / P0 identifiés-corrigés-restants / migrations créées-appliquées / axes B–F et résultats / tests PASS-FAIL-BLOCKED-NOT RUN / typecheck-build-CI / risques / rapport / autorisation de poursuivre OUI-NON.
## 11. Instruction finale
GO pour exécuter LOT-07 uniquement après validation de ses prérequis. Enchaîner A–H, corriger réellement, tester, enregistrer dans Git et attendre la contre-vérification CTO. Ne pas lancer automatiquement le LOT suivant.
