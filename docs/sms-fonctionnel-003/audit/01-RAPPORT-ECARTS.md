# Rapport d'écarts — SMS-FONCTIONNEL-003 / REF-02 (audit lecture seule)

Base : HEAD `main` réel (branche d'audit issue de `origin/main`), Supabase DEV `jnqxiggbzpbrbuydvlwf` en lecture seule. Aucune mutation effectuée pendant cet audit.

## 1. État confirmé du dépôt
- Monorepo pnpm (`apps/web` Next.js 15 + React 19, `apps/mobile` Expo, packages `domain/i18n/types/ui`). 151 fichiers de migrations locaux, 30 fichiers d'actions serveur (+7 pages avec actions inline).
- Routes : **79 pages** (61 école, 8 portails, 5 auth, 2 plateforme, 2 groupe, 1 racine) + route handlers (`callback`, `logout`, export Massar).
- Tests : 44 fichiers (vitest + 6 specs Playwright) ; CI : 5 workflows GitHub présents (voir §5).

## 2. Catalogue historique réconcilié (244)
Source primaire `FUNCTIONAL-COVERAGE-V4.csv` : **244 lignes, 244 identifiants uniques (0 doublon)**, 9 pôles / 56 modules confirmés par dérivation des identifiants. Égalité d'ensemble vérifiée avec `catalogue/historique.json` et `docs/master-reference/07-CATALOGUE-FONCTIONNEL.md`.
- **168** sous-modules ont une route déclarée qui existe ; **14** déclarent une route absente (5 routes : `/school/academics/rollover`, `/school/grades/bulletins`, `/school/reports`, `/select-context`, `/school/settings/backup`) ; **62** n'ont aucune route déclarée (61 NON IMPLEMENTE + SEC-PRV-01).
- `resultat_reel` du CSV : INTERFACE UNIQUEMENT 159 · NON IMPLEMENTE 61 · IMPLEMENTE NON TESTE 24. Ces états sont **historiques (V4)** et non revalidés par cet audit — la matrice les conserve comme référence, l'état réel par lot doit être prouvé en recette (SF003-L16/L17).
- 47 routes web distinctes déclarées, 42 existantes. Plusieurs sous-modules partagent une page (ex. `/school/massar` ×9) : « route existe » ≠ « sous-module implémenté ».

## 3. Nouvelles cibles (vision 01-INTERFACES)
81 entrées de menus nouvelles ou restructurées inventoriées (`MATRICE-NOUVELLES-CIBLES.csv`, identifiants `SF003-NEW-xxx`), hors les sections déjà couvertes par les 79 pages. Les 97 entrées de menus annoncées (00) sont des **entrées de navigation**, pas 97 fonctionnalités uniques : la déduplication par route/page est faite dans la matrice (plusieurs entrées pointent vers la même page ou une section de page).
Écarts majeurs de la cible :
- **Profils** : la cible compte 19 profils école + 7 groupe ; la base n'en a que 11 + 5 (manquent notamment surveillant général/surveillant, RH, communication, bibliothécaire, transport, cantine, infirmier côté école — certains existent comme modules sans profil dédié).
- **Groupes de contenus supplémentaires** (base + 18 groupes école / 6 groupes groupe, configurables par le propriétaire) : aucun mécanisme équivalent aujourd'hui — les menus sont codés (`app-shell.tsx`, filtrage par code de rôle) et les modules sont des interrupteurs globaux M01–M14, pas des groupes de contenus par profil.
- **Portails** : la cible ajoute des entrées sans page équivalente (cours et ressources, agenda, documents, profil, transport/cantine/santé parent, bibliothèque élève…) — 81 cibles inventoriées, lots SF003-L11/L12/L13.

## 4. Moteur central : existant réutilisable et delta minimal
L'existant contient déjà les primitives, éparpillées : `memberships` + `school_roles`/`role_permissions` (droits par rôle, lus par `lib/rbac.ts`), `delegations` (octrois temporaires bornés, avec garde anti-auto-approbation), `approval_requests` (demandeur ≠ approbateur forcé par requête), `school_tasks` (priorité, échéance, assigné, escalade), `notifications_log` + outbox PH4, `audit_logs`, interrupteurs M01–M14 (`schools.enabled_modules`, garde middleware + `module-guard`).
Manques pour la cible 02-MOTEUR-CENTRAL :
1. **Aucune définition de circuit** : pas de table circuits/étapes/version de configuration ; les approbations sont des lignes ad hoc avec `action_type` libre, décidées par une action codée en dur (`governance/approvals/page.tsx`).
2. **Duplication des tâches** : création/statut implémentés deux fois (`communication/actions.ts` et `school/tasks/actions.ts`) contre la même table — à consolider avant tout moteur.
3. **Droits effectifs** : le calcul actuel (rôle + délégations) ne connaît ni refus explicites, ni périmètre au-delà de l'école (classe/enfant via RLS `is_parent_of_student` etc.), ni groupes de contenus par profil.
4. **Historique de configuration** : seul `audit_logs` existe (49 lignes DEV) ; pas de versioning des affectations.
Delta minimal proposé (détail en `02-ARCHITECTURE-CIBLE.md`) : ne pas créer de second système de memberships ; ajouter uniquement (a) `workflow_definitions`/`workflow_steps` versionnés, (b) `role_feature_groups` (groupes de contenus par profil, rattachements aux permissions existantes), (c) refus explicites dans `role_permissions` (effet négatif), (d) consolidation du service tâches existant. Tout le reste (auth, RLS, RPC `sms_*`, modules M01–M14) est conservé.

## 5. Base DEV (lecture seule) et dérive de migrations
- **124 migrations appliquées**, 138 tables publiques, **RLS activée partout** (aucune table sans RLS), 263 fonctions.
- **Dérive réelle des deux côtés** : 19 versions appliquées absentes du dépôt local ; **46 fichiers locaux non appliqués** (dont les correctifs de recette 20261212143000/144000, déjà appliqués par l'API Management mais jamais enregistrés dans `schema_migrations` — à réconcilier avant tout `db push`).
- École démo : 11 rôles système, 118 permissions au total (director 34, school_admin 18, pedagogic_director 16, teacher 11, secretary 10… ; owner = 1 ligne `*`).
- Groupe : 1 groupe (GRP-DEMO), 5 membres actifs (1 par rôle groupe).
- Tables de moteur : `approval_requests` **0 ligne**, `delegations` **0 ligne**, `notifications_log` **0 ligne**, `school_tasks` 1 ligne, `audit_logs` 49 lignes → les circuits configurables n'ont jamais tourné en données réelles sur DEV.

## 6. Anomalies documentées : preuve statique vs recette réelle
| Anomalie | Preuve statique (code) | Preuve recette (navigateur, SMS-FONCTIONNEL-001) | État au HEAD |
|---|---|---|---|
| Rôles/permissions « vide » | Requête scopée école | Page rendue, « Aucun rôle défini » | Ouverte |
| Menus école trop larges | Filtrage `app-shell` par clé de rôle incomplète | Menu complet observé pour 6 rôles | Ouverte |
| Landing groupe | `session-view` ne connaît pas les rôles groupe | Écran « Aucune affectation » puis `/group` direct | Ouverte |
| Menu groupe absent | Item `/group` filtré dans l'app-shell | Confirmé en navigation | Ouverte |
| `communication`/`hr` absents en base | Clés de menu sans `school_roles` | Aucun compte ne peut les porter | Ouverte |
| Compte parent non provisionné à l'inscription | Conversion RPC crée élève+lien, pas de compte Auth | Lien parent créé ; compte parent absent | Ouverte |
| Notifications temps réel | `notifications_log` 0 ligne en DEV | Non exercé | Ouverte |
| Erreurs génériques `error=1` | Actions `workspace` | Reproduit puis corrigé pour l'année (FONC-007/008) | Partielle |
| Invitation propriétaire e-mail | Page corrigée (redirection relative) | Redirection + page prouvées ; flux e-mail non rejoué | Partielle |
| Gouvernance locale et Security/Privacy simulées | Données mockées dans le code | Bandeaux « démonstration » visibles | Reportée (décision propriétaire) |
| MFA absent | Aucune UI de second facteur | Mention seule à l'écran de connexion | Reportée (durcissement phase finale) |

## 7. GitHub / Vercel / sauvegardes
Voir `03-INFRA-GITHUB-Vercel.md` (audit séparé) : workflows CI présents malgré la règle AGENTS.md historique les interdisant (« Aucun GitHub Actions ») — contradiction à trancher par le propriétaire ; une anon key publiable est présente dans un workflow `.bak` ; aucun dépôt miroir ni procédure de restauration testée n'a été trouvé dans le périmètre audité.

## 8. Ce que cet audit n'a PAS fait
Aucun test navigateur nouveau, aucune écriture SQL, aucune migration appliquée, aucune modification applicative. Les pourcentages de la matrice sont des états de code/routes/base, pas des preuves de recette.
