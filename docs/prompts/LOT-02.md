# ORDRE DE MISSION — SMS PRO — LOT-02
## SOCLE SUPABASE, INTÉGRITÉ DES DONNÉES ET SÉCURITÉ P0
Identifiant SMS-LOT-02. Agent Kilo Code, CTO, architecte backend, expert PostgreSQL/Supabase et ingénieur sécurité. Exécution technique, correction, tests et validation.
## 1. Contexte
Dépôt https://github.com/ABDELHADI2024/madrassaos ; branche documentaire docs/madrassaos-master-reference ; plan docs/master-reference/08-PLAN-DIRECTEUR-16-LOTS.md, commit 46a9586ad3bef2144117750d5647069bde71d50b. Branche applicative historique dev/supabase-live-baseline-integration. DEV sms-pro-dev jnqxiggbzpbrbuydvlwf ; ancien projet interdit zgdjnaycsydohikejskk. Vérifier avant intervention. Lire REF-002–005 ciblés, pas de nouvelle autopsie générale.
## 2. Objectifs
Réconcilier migrations et schéma, nettoyer double système d'adhésion, verrouiller grants/RPC/RLS, aligner colonnes SQL/TypeScript/services/interfaces. Preuves obligatoires.
## 3. Règles
Ne pas refaire catalogue 244 sous-modules, remplacer Supabase, créer architecture inutile, toucher production, supprimer données, modifier migrations appliquées, reset DEV distant, désactiver RLS, exposer service_role côté client ou secrets, affaiblir tests, masquer défauts par mocks, fusionner main, déclarer PASS non exécuté, écraser modifications locales ou lancer LOT suivant. Autonomie technique courante; autorisation explicite pour destruction, mutation distante non autorisée, arbitrage irréversible et changement majeur. Continuer tâches indépendantes si bloqué.
## Micro-mission A — Préparation, baseline et protection
A01 git status --short, git remote -v, git branch --show-current, git log -1 --oneline, git fetch origin. Vérifier dépôt, branche, HEAD, modifications et divergences; aucun reset forcé.
A02 Lire REF-002–005 ciblés : migrations, adhésions, isolation, grants, SECURITY DEFINER, colonnes, P0, RPC financières, invitations et pièces jointes. Reprendre IDs officiels.
A03 Créer/reprendre fix/lot-02-supabase-security-p0 depuis baseline applicative vérifiée; ne pas développer sur branche documentaire.
A04 Vérifier project ref, URL, CLI, variables Web/Mobile, CI et références; ne jamais afficher secrets.
A05 Capturer typecheck, tests backend/sécurité, build Web, outils et migrations locales/distantes; distinguer erreurs préexistantes.
A06 Avant mutation distante : autorisation, sauvegarde, restauration vérifiable, rollback, transactions et contrôles préalables. Sinon poursuivre localement.
## Micro-mission B — Réconciliation migrations
B01 Inventorier supabase/migrations : timestamp, ordre, objets, dépendances, fonctions, RLS, grants, risques et doublons.
B02 Comparer historique distant (supabase migration list --linked si configuré) : présente des deux côtés, locale absente distante, distante absente locale, enregistrée mais objets absents, objet sans migration, définition divergente. 74/74 historique non probant.
B03 Diff exhaustif : schémas, tables, colonnes, types, defaults, nullabilité, PK/FK/UNIQUE/CHECK, index, vues/matérialisées, fonctions/signatures, triggers, extensions, séquences, RLS, grants/default privileges, propriétaires et sécurité. Utiliser information_schema.columns, table_constraints, role_table_grants, pg_class, pg_namespace, pg_proc, pg_constraint, pg_indexes, pg_policies, pg_trigger, pg_extension, pg_default_acl.
B04 Classer cause, impact métier/sécurité/Web/Mobile, correction, risque de perte et test; priorité P0.
B05 Vérifier RPC historiques : paiement scolaire atomique, conversion admission, review justificatif absence, notification retard. Identifier signatures réelles, paramètres, retour, transaction, autorisation, grants, isolation, consommateurs; ne pas recréer si correcte.
B06 Nouvelles migrations additives compatibles, ordre dépendances. Pas de db push, migration repair ou db reset aveugle; repair seulement si preuve correspondance réelle, jamais pour masquer erreur.
B07 Rejouer sur base isolée vierge et mise à niveau; comparer schéma, fonctions, politiques. Aucun drift P0 inexpliqué.
## Micro-mission C — Double système d'adhésion
C01 Identifier tables, vues, fonctions, types et services réels via SQL, RLS, auth, hooks, Web/Mobile, invitations, tests, changement école.
C02 Cartographier producteurs/consommateurs, lectures/écritures, création, révocation, rôles, invitations, contrôles et divergences.
C03 Lecture seule DEV anonymisée : volumes, doublons, orphelins, utilisateurs sans école, écoles inexistantes, rôles/statuts contradictoires, invitations et multi-écoles légitimes.
C04 Choisir source canonique selon architecture, intégrité, RLS, Web/Mobile, rôles et invitations; justifier; conflits métier non résolus à arbitrer sans perte.
C05 Préserver données, isoler conflits, migrer non conflictuels, contraintes, rediriger lectures/écritures, fonctions, RLS, services; empêcher divergence, déprécier historique. Pas de suppression immédiate; compatibilité temporaire sécurisée si nécessaire.
C06 FK, unicité métier, statuts, index, dates, révocations, rôle/périmètre, protection écriture; préserver multi-écoles et multi-rôles légitimes.
C07 Tester propriétaire, directeur, enseignant, administratif, financier, parent mono/multi-écoles, utilisateur multi-écoles, sans adhésion, révoqué, invitation en attente/acceptée, changement rôle/école, auto-promotion et adhésion étrangère. Une source effective, aucune divergence nouvelle ni extension de droits.
## Micro-mission D — Grants et sécurité
D01 Inventorier PUBLIC, anon, authenticated, service_role, rôles personnalisés, propriétaires, BYPASSRLS; distinguer rôles métier.
D02 Vérifier droits effectifs tables/colonnes/vues/séquences/fonctions/schémas/default privileges; moindre privilège sans révocation globale aveugle.
D03 Recenser SECURITY DEFINER exposées : propriétaire, signature, EXECUTE PUBLIC/anon/authenticated, auth.uid(), adhésion, rôle, école, paramètres, injection SQL, search_path sûr, schémas explicites, bypass RLS. Vérifier huit fonctions historiquement signalées.
D04 Révoquer EXECUTE PUBLIC/anon sur signatures confirmées, GRANT authenticated seulement si nécessaire; exceptions publiques légitimes ou backend exclusif documentées; vérifier héritage PUBLIC.
D05 RLS tables métier : SELECT/INSERT/UPDATE/DELETE, USING/WITH CHECK, permissives/restrictives, école, parent-enfant, enseignant-classe, finance, groupe, plateforme; conditions inconditionnelles privées et contournements via vues/fonctions.
D06 Factures, paiements, remises, avoirs, transactions, caisse si présente : opérations atomiques contrôlées; bloquer écritures directes PostgREST interdites, préserver RPC autorisées. Caisse absente : arbitrage LOT-08, pas de table inventée.
D07 Invitations : rôle, école, expiration, rejeu, modification interdite. Pièces jointes : métadonnées, Storage privé, téléchargement/suppression, isolation. Corriger P0 socle sans GED complète.
D08 Chercher secrets service_role, JWT, mots de passe, connexions, bundles Web/Mobile sans valeurs; signaler rotation/révocation, pas de réécriture Git sans accord.
## Micro-mission E — Colonnes et contrats
E01 Comparer PostgreSQL, migrations, types générés, interfaces TS, requêtes, hooks, formulaires, Web/Mobile et tests.
E02 Colonnes absentes/renommées/dupliquées, types, UUID, nullabilité, defaults, enums/statuts, dates/fuseaux, école/utilisateur/adhésion/rôle et filtres PostgREST.
E03 Définir contrat canonique par divergence, données, correction SQL/TS, compatibilité, consommateurs et tests; pas de colonne pour masquer nommage.
E04 Ajouter colonnes nécessaires, backfill, conversions, contraintes/index, NOT NULL après validation, renommages compatibles; suppression avec accord distinct.
E05 Régénérer types Supabase officiels, vérifier Web/Mobile; pas de any, casts dangereux, ts-ignore ou ts-nocheck artificiels.
E06 Corriger services, requêtes, hooks, formulaires, composants, Mobile, tests et fixtures impactés; pas de refonte UI.
## Micro-mission F — Tests réels
F01 Fixtures isolées/autorisées TEST-A/B, propriétaires A/B, directeur, enseignant, financier, parent A, multi-écoles, sans adhésion, révoqué, admin plateforme; aucun compte réel ni email/SMS réel.
F02 Vrais JWT de test, HTTP PostgREST/RPC sans session, anon, authentifié sans adhésion, autorisé/interdit, autre école, révoqué, plateforme, service_role serveur distinct; service_role non probant pour RLS ordinaire.
F03 Pour chaque ressource sensible tester CRUD autorisé/interdit, changement école/propriétaire/rôle, identifiant direct, RPC, vue, relation imbriquée, Storage. 200 vide peut être refus valide; données étrangères = échec critique; vérifier absence de mutation.
F04 Auto-promotion propriétaire/plateforme, adhésion révoquée/étrangère, paramètres tenant, métadonnées non fiables, RPC réservée, contournement financier, documents étrangers.
F05 RPC : nominal, paramètres invalides, refus, erreur intermédiaire, rollback, concurrence, idempotence, doublons et intégrité après échec.
F06 Non-régression auth, changement école, adhésions, permissions, admissions, élèves, facturation/paiement, justificatifs, notifications, invitations, parent et Mobile; ajouter tests P0 manquants.
## Micro-mission G — Intégration et CI
G01 Commandes officielles typecheck monorepo/Web/Mobile, lint, unitaires, intégration, SQL, sécurité, build Web.
G02 Mobile : auth, session, changement école, services, types, RPC et données; Expo si possible; aucun EAS payant sans accord.
G03 Vérifier workflows et couverture CI; ajouter contrôles P0 nécessaires, ne rien désactiver.
G04 Commits atomiques : fix(db): reconcile confirmed schema and migration drift ; fix(auth): consolidate canonical school memberships ; fix(security): restrict unsafe grants and RPC execution ; fix(types): align database and application contracts ; test(security): cover authenticated tenant isolation ; docs(lot-02): record validation evidence and residual risks. Adapter aux changements réels, pas de commit vide.
## Micro-mission H — Livraison
H01 Rapport unique docs/lot-02/RAPPORT-LOT-02.md : résumé, branche/SHA initial-final, DEV vérifié, P0 initiaux, causes, migrations, drift corrigé, adhésion canonique, grants, fonctions, RLS, colonnes/types, fichiers, tests/résultats, migrations locales/DEV, résiduels, risques/blocages, restauration, verdict. Preuves expurgées associées.
H02 Matrice ID officiel | cause | correction | migration/commit | test | résultat. PASS, FAIL, BLOCKED, NOT IMPLEMENTED, NOT RUN; statique distinct de runtime.
H03 GO seulement si migrations reproductibles, drift P0 corrigé, adhésion canonique opérationnelle, données préservées, grants/RPC/RLS sécurisés, HTTP authentifiés exécutés, isolation inter-écoles, écritures financières interdites bloquées, colonnes/types alignés, typecheck/build verts, aucune régression P0, DEV appliqué/vérifié lorsque autorisé, preuves et commits. Sinon NO GO définitif; local seul ne certifie pas DEV.
H04 Restitution : MISSION / STATUT / VERDICT / BRANCHE / COMMIT INITIAL / COMMIT FINAL / PROJET SUPABASE / P0 IDENTIFIÉS-CORRIGÉS-RESTANTS / MIGRATIONS CRÉÉES-APPLIQUÉES / DIVERGENCES / ADHÉSION CANONIQUE / GRANTS / RPC / RLS / COLONNES / TESTS PASS-FAIL-BLOCKED-NOT RUN / TYPECHECK / BUILD WEB / MOBILE / CI / BLOCAGES / RISQUES / RAPPORT / AUTORISATION LOT-03 OUI-NON.
## Instruction finale
Commencer A, enchaîner A–H sans validation intermédiaire ordinaire, implémenter corrections autorisées, tester, corriger régressions, enregistrer Git, rapport final. Ne pas lancer LOT-03. Attendre validation CTO/utilisateur. GO EXÉCUTION LOT-02.
