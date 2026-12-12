# RAPPORT SMS-INT2-002-A — Correctifs INT2-001/008/009/010/011 (2026-12-12)

## Cause racine INT2-011 (confirmée)
`20261022151241_v1_platform_school_crud_audited.sql:58` révoque `INSERT,UPDATE,DELETE` sur `public.schools` à `authenticated,anon` (sécurité voulue : écritures uniquement via RPC `SECURITY DEFINER`). `createPlatformSchool` faisait un insert PostgREST direct → `permission denied for table schools` observé en navigateur réel (session Super Admin). Même cause pour `assignSchoolToGroup` (update direct).

## Correctifs appliqués (branche corrective, voir commits GitHub)
- **Migration** `supabase/migrations/20261212120000_int2_011_saas_create_school_rpc.sql` :
  - `saas_create_school` et `saas_assign_school_group` : `SECURITY DEFINER`, `search_path=''`, gardes `auth.uid()` + `is_platform_admin()` + `is_aal2_verified()` (AAL2, rôles sensibles), validations strictes, doublon géré (`SCHOOL_CODE_ALREADY_EXISTS`, y compris `unique_violation` concurrente), **audit critique atomique** dans la transaction (`audit_logs` via `_saas_actor_profile_id()`, aligné sur `saas_update_school_modules`), `REVOKE … FROM PUBLIC, anon` + `GRANT EXECUTE TO authenticated`. Aucun GRANT table supplémentaire, RLS inchangée.
- **INT2-001** : helper `dest()` (liste blanche `/platform/schools` via champ caché `next`, défaut `/platform` pour ne pas casser INT1 qui partage les mêmes actions) ; tous les redirects des actions plateforme + `revalidatePath('/platform/schools')`.
- **INT2-008** : pagination rendue (Précédent/Suivant + « Page x / y ») en conservant recherche+statut.
- **INT2-009** : messages par champ sur la création (nom/code/e-mail), doublon explicite, suppression de l'exposition des messages Postgres bruts sur les chemins corrigés.
- **INT2-010** : statuts traduits FR (Brouillon/Essai/Actif/Suspendu/Archivé) dans le filtre et les cartes, état vide explicite, `ConfirmSubmitButton` (client) sur Suspendre/Révoquer. Design/couleurs inchangés.
- Audit des autres écritures directes de `actions.ts` : aucune autre écriture sur `schools` ; les écritures `saas_*`/`school_groups`/`audit_logs` reposent sur des policies admin existantes (hors REVOKE).

## Tests exécutés (preuves, pnpm 11.2.2 du lockfile — pnpm 10 donnait des @types/react dupliqués, faux échecs)
- `pnpm install --frozen-lockfile` : OK (1085 paquets).
- `pnpm typecheck` (6 projets) : **PASS** (après correction d'une erreur TS7053 introduite par le patch sur le mapping de statuts).
- `pnpm lint` : **PASS** (exit 0, warnings préexistants dans `components/ui/*`).
- `pnpm test` : **PASS** — web 88/88 (19 fichiers, dont `platform-utils.test.ts`), packages verts.
- `pnpm build:web` : **PASS** (build Next complet, routes listées).

## Migration Supabase DEV — NON APPLIQUÉE (blocage d'accès, tracé)
Projet cible autorisé : `jnqxiggbzpbrbuydvlwf`. Vérifications faites : aucun `SUPABASE_ACCESS_TOKEN` dans l'environnement, pas de `.env`, pas de MCP Supabase dans la session ; `supabase projects list` (CLI 3.6.0 via npm) → `AccessTokenRequiredError`. **Commande manquante** : fournir `SUPABASE_ACCESS_TOKEN` (ou `supabase login`) puis :
`supabase link --project-ref jnqxiggbzpbrbuydvlwf && supabase migration list && supabase db push` (uniquement cette migration, après `migration list` pour vérifier son absence). Aucune autre migration n'a été poussée. Production non touchée.

## Publication
Voir la section GitHub/Vercel du rapport de session (SHA de branche, CI, déploiement). Le code déployé seul ne suffit pas : sans la migration, `saas_create_school` n'existe pas encore sur DEV.

## Recette navigateur (suite)
BLOCKED tant que la migration n'est pas appliquée sur DEV : la création échouera en `function saas_create_school … does not exist` (message désormais générique côté UI). Dès application : rejouer C02/C03 (invalide → message par champ + maintien INT2 ; valide → école créée, F5, doublon refusé proprement), puis accord+abonnement essai 0 MAD (INT1) → activation → modules M01–M14 → suspension/réactivation → invitations (adresses de test contrôlées uniquement). Aucun paiement réel.

## État réel d'École Démonstration
Non créée (voir ETAT-FINAL-ECOLE-DEMONSTRATION.md + addendum navigateur SMS-INT2-001). Compteur inchangé : 3 écoles de recette existantes, non modifiées.

## Anomalies restantes
INT2-002/003/004 (création directe user + permissions) : réservées à SMS-INT2-002-B. INT2-005/006/007 : comportement draft + parcours en plusieurs écrans, inchangés (P2). Pagination réelle >10 écoles : non testable avec 3 écoles.

## Verdict par fonctionnalité (à ce stade)
Création école : FAIL bloquant corrigé en code, **en attente d'application migration DEV** · INT2-001/008/009/010 : corrigés + build/tests verts, validation navigateur en attente du déploiement · Modules/activation/comptes : BLOCKED (dépendent de la création).
