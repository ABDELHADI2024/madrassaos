# 14 — Couverture web / mobile

## Web (apps/web)
- 92 routes `page.tsx` inventoriées (voir 03-). Espaces : platform (2), group (7), school (~60), portal parent (4) / student (3) / teacher (7), auth (6).
- i18n FR/AR(LTR→RTL)/EN présent (sélecteurs fr/ar/en observés sur login/plateforme/groupe).
- Responsive : projets Playwright du dépôt (Desktop/Laptop/Tablet/Mobile) — recette responsive **NOT TESTED** dans cette session.
- Accessibilité : snapshots d'accessibilité lus en recette (labels/charts) ; audit complet NOT TESTED.

## Mobile (apps/mobile)
- Application présente dans le dépôt (`apps/mobile`), garde-fous service_role côté client vérifiés dans le code (refus d'une clé service_role dans l'app mobile).
- Couverture fonctionnelle mobile : **NOT TESTED** (aucune exécution mobile dans cette session).
- Règle catalogue : une saisie unique, pas de duplication par portail ; push notifications (tables `mobile_push_tokens` présentes, 0 ligne).

## Verdict
Web : PARTIEL (connexions + inventaires prouvés ; parcours détaillés restants). Mobile : NOT TESTED.
