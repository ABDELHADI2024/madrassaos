# 13 — Audit Web & Mobile (LOT 10)

## Web
- 92 routes (voir 04-) ; i18n FR/AR/EN (sélecteurs observés) ; responsive : projets Playwright du dépôt (Desktop/Laptop/Tablet/Mobile) non rejoués en audit (NOT TESTED).
- Auth/session : middleware + session-view (429 dégradé sur branche PR #30 uniquement ; sur main, le crash 500 sur erreurs Auth rate-limit reste présent — voir ANOM-2026-07).

## Mobile ('apps/mobile')
- Structure : 'App.tsx' monolithique + 'src/lib|services|components' (15 fichiers src) — **aucun écran séparé** ; services de données réels (messages, factures, pédagogie, justificatifs d'absence, préférences de notification, deep links par rôle).
- Garde-fou vérifié en code : refus d'une clé 'service_role' dans la configuration mobile (test unitaire présent).
- Runtime appareil/émulateur : **NOT TESTED** (aucun build mobile exécuté pendant cet audit ; un build réussi ne prouverait de toute façon pas le fonctionnement sur appareil).
- Verdict mobile : **PARTIAL côté code (socle services), MISSING côté écrans métier dédiés, NOT TESTED côté runtime**.
