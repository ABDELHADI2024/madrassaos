# Registre des anomalies — SMS-FONCTIONNEL-001 (Lots 2-3, preuves réelles 2026-12-12)

| Réf | Anomalie | Preuve | Gravité | Statut |
|---|---|---|---|---|
| CONN-001 | Emails réels `demo.pedagogic@` / `demo.admin@` (≠ `demo.<code>@`) | Base DEV + logins réels §03 | — | ✅ Résolue (11/11) |
| FONC-005 | Imports circulaires `cn` depuis `@sms-pro/ui` dans 10 composants du package ui | `git diff` branche fix/fonctionnel-001-ui-cn-imports | Majeur | ✅ Corrigé f162276 (poussé main, typecheck OK) |
| FONC-006 | `DataTable` Client Component recevant `render`/`keyExtractor` depuis des Server Components → pages en erreur (`/school/academics/years`, `/school/governance/roles`, `/school/governance/memberships` redirection) | Logs Vercel prod : « Functions cannot be passed directly to Client Components » (digests RSC) | Bloquant (création année impossible via UI dédiée) | ✅ Corrigé aecfc24 (retrait `'use client'` + useMemo→calcul direct) — retest post-déploiement en cours |
| SEED-001 | Création d'année refusée (`error=1`) : (a) statut `preparation` hors contrainte DEV `draft/active/closed` ; (b) GRANT `authenticated` absents sur les tables école (42501) | SQL DEV : contrainte + reproduction d'insert authentifié | Bloquant | ✅ Corrigé FONC-007 (ba91962) + FONC-008 (45f2a9d) ; année créée via UI `saved=1` |
| PORT-002 | Notes publiées invisibles dans portails élève/parent malgré évaluation `published` + note numérique en base | Réel portails vs SQL DEV | Majeur | Ouvert — jointure `evaluations!inner`/RLS silencieuse |
| PORT-003 | Portail enseignant : « Accès refusé » malgré membership teacher active + affectations complètes | Réel + policies memberships | Bloquant | Ouvert |
| SCHEMA-001 | `classes.code` absent en DEV alors que l'action workspace l'insère (échec création classe via workspace) | SQL 42703 reproductible | Majeur | Ouvert |
| LAND-001 | Routes d'atterrissage DB ignorées : tous rôles école (hors portails) → `/school/dashboard` | `auth/continue/page.tsx` + réel finance | Mineur fonctionnel | Ouvert |
| MENU-001 | Rôles sans clé de filtrage (`owner, pedagogic_director, school_admin, secretary, admissions, staff`) : menu école complet (42 liens) malgré des permissions DB restreintes | Réel navigateur + `app-shell.tsx:55-230` | Majeur (sur-exposition, hors RLS) | Ouvert |
| MENU-002 | Rôles fantômes `communication`, `hr` dans l'app-shell sans rôle DB correspondant | `app-shell.tsx:86-95` vs seed LOT03 | Mineur | Ouvert |
| GRP-001 | Espace Groupe : aucun compte démo `group_*` ; `/group` absent de l'app-shell ; `canManageGroup` ignore `group_memberships` | Code + §03 | Majeur (espace intestable) | Ouvert |
| PORT-001 | Portails teacher/parent/student : navigation app-shell réduite à 2 liens (fonctionnement réel plus riche côté page — voir 06) ; états vides faute de données (aucune classe affectée / aucun enfant / aucun dossier élève) | Réel + code | Majeur | Ouvert — dépend de SEED-001 |
| FIN-001 | `/school/finance` pour director : 1er crawl « Accès refusé : permission finance.read requise », 2e crawl (session owner) OK | Navigateur | À confirmer (director a `finance.read` au seed LOT03) | Ouvert — vérifier cohorte membership director |
| MOCK-001 | Pages gouvernance `audit/security/privacy` + racine `governance` : données mockées/locales, aucun accès Supabase | Code source (inventaire) | Majeur (fausse preuve fonctionnelle) | Ouvert — signalé, non corrigé (hors périmètre démo) |
| ERR-001 | Erreurs serveur masquées : `error=1` / « Une erreur est survenue » sans détail côté UI (logs Vercel seuls à révéler la cause) | Réel + logs | Mineur | Ouvert |
