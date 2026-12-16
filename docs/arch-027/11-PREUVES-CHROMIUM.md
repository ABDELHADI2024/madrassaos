# 11 — Preuves Chromium (Playwright MCP, Chromium visible, contextes isolés)

## Connexions des 27 rôles (script local, identifiants jamais affichés)
- 1er passage : **26/27 LOGGED_IN** ; parent : échec de timing → retest ciblé **PASS** (`/portal/parent`, données de l'enfant liée affichées).
- Sign-in API préalable : **27/27 PASS**.
- Captures : `recette-027/rec-roles/*.png` (27 écrans d'atterrissage) + `rec-parent-debug.png` — conservées en local (données démo fictives, non publiées sur GitHub).

## INT1 / INT2 (Super Admin) — inventaire réel par boutons
- **INT1** `/platform` — H1 « Console Opérateur Plateforme », 25 boutons : Créer l'établissement, Créer l'abonnement & Émettre la facture, Calculer & Enregistrer l'accord, Valider l'accord, Filtrer, Lier, Vérifier & activer, Enregistrer modules M01–M14, Préparer l'invitation propriétaire, Suspendre, Enregistrer le prospect… → interface **commerciale** distincte ✅.
- **INT2** `/platform/schools` — H1 « Interface 2 », 22 boutons : Créer l'établissement, Filtrer, Lier, Vérifier & activer, Enregistrer modules M01–M14, Approuver l'ouverture (démo), Créer le compte (démo, avec mot de passe), Préparer l'invitation propriétaire… → interface **écoles** distincte ✅.
- Navigation INT1↔INT2 : aucun lien ancre `/platform*` détecté (boutons d'action uniquement dans l'inventaire) — ANOM-006 résiduelle.
- Captures : `recette-027/arch-deep/int-1.png`, `int-2.png` (locales).

## Groupe scolaire (owner) — 7 pages visitées
`/group` (Gouvernance), `/group/admissions`, `/group/finance`, `/group/pedagogy`, `/group/hr`, `/group/communication` (« vue groupe »), `/group/policies` (Politiques communes & Autonomie locale, bouton « Publier la politique »). Dashboard : boutons Export CSV agrégé (sans PII), Révoquer, Attribuer mandat. Captures : `recette-027/arch-deep/grp-*.png`.

## Limites de cette session
- Inventaire = pages d'atterrissage + menus initiaux + boutons visibles. Les parcours détaillés par écran (formulaires CRUD, validations, circuits) sont **NOT TESTED** (voir 04-/15-).
- Aucune capture ne contient de mot de passe (champs masqués) ; les rapports ne contiennent aucun secret.
