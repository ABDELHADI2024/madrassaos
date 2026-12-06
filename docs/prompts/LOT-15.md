# ORDRE DE MISSION — SMS PRO — LOT-15
## Applications mobiles Android et iOS
Agent : Kilo Code. Exécution autonome des corrections et développements, P0 puis P1. Ne pas s'arrêter au diagnostic.
## 1. Contexte
Dépôt https://github.com/ABDELHADI2024/madrassaos. Références : docs/madrassaos-master-reference, REF-002 à REF-005, docs/master-reference/08-PLAN-DIRECTEUR-16-LOTS.md.
Supabase DEV sms-pro-dev exclusivement : jnqxiggbzpbrbuydvlwf. Ancien projet zgdjnaycsydohikejskk interdit.
Prérequis LOTS 02,03,09,10,11,13,14. Vérifier rapports, SHA et GO; préparer les tâches indépendantes si bloqué, sans clôturer prématurément.
## 2. Règles
Pas de production, reset forcé, suppression destructive, fusion main, secret Git, service_role client, désactivation RLS, mocks masquant défaut ou faux PASS. Préserver modifications utilisateur et données. Migrations nouvelles, reproductibles; sauvegarde et restauration avant mutation DEV autorisée. Demander accord pour mutation distante non autorisée, destruction, arbitrage majeur, coût ou publication. Fixtures synthétiques, aucun email/SMS réel. Continuer tâches indépendantes.
## 3. Micro-mission A — Baseline
A01 git status --short, git remote -v, git branch --show-current, git log -1 --oneline, git fetch origin. Identifier baseline applicative intégrant prérequis; créer/reprendre fix/lot-15-implementation.
A02 Lire sections REF pertinentes, relever IDs officiels, routes, tables, RPC, types, services et tests réels; ne pas inventer noms ni refaire autopsie générale.
A03 Vérifier project ref et configurations Web/Mobile/CI sans secrets; capturer typecheck, tests et build initiaux.
A04 Matrice exigence → état réel → correction → test → preuve; prioriser P0 et distinguer régressions.
## 4. Micro-mission B — Baseline Expo
Baseline Expo : inspecter SDK, pnpm workspace, Metro et EAS; préserver correctif watchFolders; vérifier Expo Doctor, typecheck et export Android/iOS selon outils.
- Identifier règles métier, anomalies et dépendances exactes; résoudre causes racines.
- Implémenter modèle, contraintes/index, RPC/services, RLS/grants, types et interfaces nécessaires; préserver contrats et données.
- Tester cas nominal, refus, erreurs, limites et concurrence si applicable; vérifier états chargement/vide/erreur et accessibilité.
- Enregistrer fichiers, migrations, tests exécutés et preuves; signaler arbitrages et dépendances non livrées.

## 5. Micro-mission C — Auth et contexte
Auth et contexte : session sécurisée, refresh, déconnexion, deep links, multi-écoles et branding dynamique; aucune service_role; tester stockage sécurisé et révocation.
- Identifier règles métier, anomalies et dépendances exactes; résoudre causes racines.
- Implémenter modèle, contraintes/index, RPC/services, RLS/grants, types et interfaces nécessaires; préserver contrats et données.
- Tester cas nominal, refus, erreurs, limites et concurrence si applicable; vérifier états chargement/vide/erreur et accessibilité.
- Enregistrer fichiers, migrations, tests exécutés et preuves; signaler arbitrages et dépendances non livrées.

## 6. Micro-mission D — Parcours mobiles
Parcours mobiles : parent, enseignant, élève selon catalogue; réutiliser services/RPC, gérer réseau faible, erreurs, cache isolé et fichiers; tester changement de compte.
- Identifier règles métier, anomalies et dépendances exactes; résoudre causes racines.
- Implémenter modèle, contraintes/index, RPC/services, RLS/grants, types et interfaces nécessaires; préserver contrats et données.
- Tester cas nominal, refus, erreurs, limites et concurrence si applicable; vérifier états chargement/vide/erreur et accessibilité.
- Enregistrer fichiers, migrations, tests exécutés et preuves; signaler arbitrages et dépendances non livrées.

## 7. Micro-mission E — Push et permissions
Push et permissions : tokens par appareil/utilisateur, révocation, préférences, liens profonds autorisés; permissions minimales, aucune donnée sensible dans notification; sandbox.
- Identifier règles métier, anomalies et dépendances exactes; résoudre causes racines.
- Implémenter modèle, contraintes/index, RPC/services, RLS/grants, types et interfaces nécessaires; préserver contrats et données.
- Tester cas nominal, refus, erreurs, limites et concurrence si applicable; vérifier états chargement/vide/erreur et accessibilité.
- Enregistrer fichiers, migrations, tests exécutés et preuves; signaler arbitrages et dépendances non livrées.

## 8. Micro-mission F — Build et distribution
Build et distribution : vérifier EAS preview APK Android, iOS build/signature selon accès, variables DEV et identifiants app; tester appareils réels si disponibles; aucun build payant ni publication store sans accord.
- Identifier règles métier, anomalies et dépendances exactes; résoudre causes racines.
- Implémenter modèle, contraintes/index, RPC/services, RLS/grants, types et interfaces nécessaires; préserver contrats et données.
- Tester cas nominal, refus, erreurs, limites et concurrence si applicable; vérifier états chargement/vide/erreur et accessibilité.
- Enregistrer fichiers, migrations, tests exécutés et preuves; signaler arbitrages et dépendances non livrées.
## 9. Micro-mission G — Tests et intégration
G01 Fixtures TEST-A/TEST-B, comptes synthétiques autorisés, interdits, multi-écoles et révoqués; vrais JWT de test. Distinguer anon, authenticated, rôles métier et service_role.
G02 Tester CRUD, RPC, vues, relations et Storage applicables; falsifier identifiants tenant/utilisateur/rôle; vérifier absence de fuite et de mutation interdite, accès légitimes fonctionnels.
G03 Tester parcours métier, erreurs, concurrence, rollback, idempotence, F5 et changement de contexte selon périmètre.
G04 Rejouer migrations sur base isolée vierge et mise à niveau; vérifier schéma/grants/RLS, régénérer types sans any artificiel; DEV uniquement après autorisation et sauvegarde.
G05 Exécuter commandes officielles lint, typecheck Web/Mobile, tests unitaires/intégration/E2E/SQL, build Web et Expo si pertinent; vérifier CI réelle, aucun contrôle désactivé.
## 10. Micro-mission H — Livraison
Commits atomiques, rapport unique docs/lot-15/RAPPORT-LOT-15.md : baseline, SHA initial/final, projet DEV vérifié, anomalies, causes, corrections, migrations, fichiers, décisions, tests, CI, preuves expurgées, restauration et risques.
Matrice ID officiel | cause | correction | migration/commit | test | résultat. PASS/FAIL/BLOCKED/NOT IMPLEMENTED/NOT RUN; lecture statique distincte.
GO uniquement si axes B–F validés, prérequis satisfaits, aucun P0 ouvert, isolation et accès légitimes prouvés, données préservées, tests/builds requis verts et DEV vérifié si nécessaire. Sinon NO GO définitif.
Restitution : MISSION / STATUT / VERDICT / BRANCHE / SHA INITIAL-FINAL / DEV / P0 identifiés-corrigés-restants / migrations / axes / tests par statut / typecheck-build-CI / risques / rapport / autorisation de poursuivre.
## 11. Instruction finale
Exécuter A–H après validation des prérequis, corriger réellement, tester, commiter et attendre contre-vérification CTO. Ne pas lancer automatiquement le LOT suivant.
