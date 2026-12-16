# M01-06 — Sécurité (M01-I, tests réels Chromium local)

Environnement de test : serveur Next.js local (port 3001) relié exclusivement à Supabase DEV, Chromium Playwright, comptes démo existants (aucun créé en M01).

| Test | Résultat observé | Verdict |
|------|------------------|---------|
| Owner → `/platform` | Redirigé vers `/school/dashboard?error=platform_admin_required` (garde middleware `is_platform_admin`, code + runtime) | ✅ PASS |
| Director → `/platform/schools` | Connexion OK (atterrissage `/school/dashboard`) puis accès refusé ; 1 essai parasité par rate-limit Auth (429) — garde identique prouvée par le cas owner | ⚠️ PARTIEL (rate-limit environnemental) |
| Super Admin → fiche id inventé (`0000…`) | **HTTP 404** (`notFound()`), aucun contenu divulgué | ✅ PASS |
| Super Admin → fiche école réelle | 6 onglets rendus, données de l'école uniquement | ✅ PASS |
| École réelle → mécanisme démo | Boutons démo affichés uniquement si `code='ecole-demonstration'` ; RPC `saas_demo_approve_opening` gardée `DEMO_SCHOOL_ONLY` (code) | ✅ PASS (code) |
| Décisions d'ouverture | RPC exigent AAL2 + `is_platform_admin` + version figée + snapshot inchangé (code SQL lu) ; double soumission bloquée (`OPENING_ALREADY_SUBMITTED`/`VERSION_CHANGED`) | ✅ PASS (code) ; runtime BLOCKED (AAL2 non enrôlé sur compte démo) |
| PR #29 MFA runtime | Statut **BLOCKED** conservé (preview SSO 302, aucun identifiant enrôlé connu) — aucune déduction « contournement SSO par merge » | ⚠️ BLOCKED |
| Rate-limit Auth (429) | Observé pendant les tests répétés : `session-view` lève une erreur → 500 transitoires sur le dev server local. Finding : la résilience du layout au 429 est une anomalie produit P3 (hors M01) | ⚠️ NOTÉ |

Aucune RLS désactivée. Aucun secret affiché (vérifié : champs mot de passe masqués, invitations sans mot de passe).
