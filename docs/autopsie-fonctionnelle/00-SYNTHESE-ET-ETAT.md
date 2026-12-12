# SMS-FONCTIONNEL-001 — Synthèse et état d'avancement

Dernière mise à jour : 2026-12-12 (lot 1 : déblocage démo + création de comptes + activation + premiers logins réels)

## Objectif 1 — Faire fonctionner le produit (école démo DEV)

### Déblocage École Démonstration (`ecole-demonstration`, id `75659aed-…`)
- **Ouverture simplifiée** : RPC `saas_demo_approve_opening` (migration `20261212140000`),
  gardes `is_platform_admin()` + `code='ecole-demonstration'` uniquement + audit atomique.
  Bouton INT2 « Approuver l'ouverture (démo) » → `?saved=demo-opening-approved` ✅
- **Création directe de comptes avec mot de passe initial** depuis INT2 :
  action serveur `createPlatformDemoUser` (Auth admin service-role côté serveur,
  `email_confirm:true`, rollback suppression Auth si le provisioning échoue),
  RPC `saas_provision_demo_user` (profil + membership + `owner_user_id` si owner, audit).
  Formulaire visible uniquement sur la carte de l'école démo. Mot de passe jamais journalisé.
- **11 comptes créés via l'UI** (emails fictifs `demo.*@recette.local`, mot de passe de recette
  communiqué hors dépôt, jamais dans les rapports) :
  owner, director, pedagogic_director, finance, admissions, school_admin, secretary, staff,
  teacher, parent, student — chacun : profil actif + membership active sur l'école démo ✅
- **Activation** : accord commercial démo validé (0 MAD) + abonnement essai TRIAL-30D
  (SMS-INT2-002-A) → statut **`trial`**, `is_active=true`, modules **M01–M14** ✅
  (correctif PR #8 : l'activation tente le statut cohérent avec le plan —
  trigger `tg_guard_school_activation` : essai ⇒ `trial`, payé ⇒ `active`).

### Connexions réelles testées (contextes isolés, session Super Admin préservée)
| Compte | Atterrissage réel | Menu observé |
|---|---|---|
| director | `/school/dashboard` « Tableau de bord · École Démonstration » | 42 liens (inventaire §02) |
| finance | `/school/dashboard` | 16 liens |
| teacher | `/portal/teacher` | 2 liens, aucun h1 — **à autopsier en priorité** |
| parent | `/portal/parent` « Portail Parents & Familles (M14) » | 2 liens — **à autopsier** |
| student | `/portal/student` « Portail Élève (COM-SPO) » | 2 liens — **à autopsier** |

**Lot 2 (2026-12-12, navigateur réel Vercel)** : les 6 restants testés → **11/11 ✅**.
Emails réels : `demo.pedagogic@` (pedagogic_director), `demo.admin@` (school_admin). Détail : `03-CONNEXIONS-ET-ROLES.md`.
**Lot 3** : année créée via UI après correctifs FONC-006/007/008 ; chaîne minimale semée en DEV
(classe→matières→affectations→EDT→élève→parent→inscription→assiduité→devoir→note→facture→paiement) — `07-PORTAILS-APRES-SEMENCE.md`.
**Crawl 79 pages** : `06-MATRICE-PAGES.md` (+ captures `captures/`). Portails élève/parent ✅ après semence ;
enseignant ❌ PORT-003 ; notes portails ❌ PORT-002.
**Continuation (Priorité 1)** : PORT-002 ✅, PORT-003 ✅, LAND-001 ✅, SCHEMA-001 ✅, GRP-001/002 ✅
(5 comptes groupe créés, KPI corrigés), memberships ✅, programs ✅, MOCK-001 partiel (audit réel).
**Autopsie** : 79/79 fiches individuelles (`pages/`), rapports par rôle (`roles/` : 11 école + 5 groupe + plateforme + fantômes).
**Parcours réels** : voir `08-PARCOURS-REELS.md` (devoir enseignant→élève prouvé via UI).

## Objectif 2 — Autopsie fonctionnelle exhaustive
En cours. Lots publiés dans ce dossier :
- `01-INTERFACE2-SUPERADMIN.md` — INT2 (démo) : pages, formulaires, boutons, résultats réels.
- `02-ESPACE-DIRECTEUR.md` — menu directeur complet + dashboard réel.
- `REGISTRE-DURCISSEMENT.md` — sécurité reportée (ne pas déployer en PROD en l'état).

## Corrections réalisées pendant la mission
| Réf | Intitulé | Statut |
|---|---|---|
| INT2-011 | RPC création école (REVOKE contourné proprement) | ✅ PR #3 + migration DEV |
| INT2-012 | Garde AAL2 incompatible (aucune UI MFA) alignée sur `saas_*` | ✅ PR #4 |
| FONC-001 | Ouverture démo simplifiée limitée à `ecole-demonstration` | ✅ PR #6 |
| FONC-002 | Création directe de comptes avec mot de passe initial (INT2) | ✅ PR #6 |
| FONC-003 | `profiles.role` enum : mapping rôle école → enum hérité | ✅ PR #7 (migration `20261212141000`) |
| FONC-004 | Activation : statut cohérent avec le plan (trial/active) | ✅ PR #8 |
| INT2-013 | Erreurs RPC brutes → messages FR (statut/modules) | ✅ PR #5 |

## Anomalies ouvertes (à autopsier page par page)
- Portails teacher/parent/student : navigation quasi absente (2 liens) à l'atterrissage.
- Finance atterrit sur `/school/dashboard` alors que `school_roles.route=/school/finance`.
- INT2 : bouton Suspendre absent pour une école en statut `trial` (affiché seulement si `active`).
- Dates par défaut des formulaires INT1 (2026-09-01→2027-08-31) imposées si saisie JS échoue.
- Aucune UI MFA : sessions toujours AAL1 (voir registre de durcissement).

## Périmètre respecté
Supabase DEV uniquement (`jnqxiggbzpbrbuydvlwf`) · 3 écoles préexistantes inchangées ·
couleurs inchangées · MFA non désactivé · Playwright non fermé.
