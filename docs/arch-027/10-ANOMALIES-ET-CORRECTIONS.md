# 10 — Anomalies et corrections (MACV)

| ID | Priorité | Titre | Cause racine | Correction | Preuve | Statut |
|----|----------|-------|--------------|------------|--------|--------|
| ANOM-027-001 | P1 | Mots de passe démo ≠ Démo2026 | Comptes créés via UI avec mot de passe hors dépôt (autopsie FPS-001) | Reset via Auth Admin API (mots forts distincts, locaux) | Sign-in API 27/27 + Chromium 27/27 | ✅ CORRIGÉE |
| ANOM-027-002 | P2 | demo.surveillant = surveillant_general | Provisioning initial | Membership → surveillant + création surveillant.general | Requête consolidée 27 rôles exacts | ✅ CORRIGÉE |
| ANOM-027-003 | P3 | Emails groupe avec tirets (≠ points demandés) | Nommage historique | Équivalences documentées, aucun doublon | 02-MATRICE-27-ROLES.md | ✅ DOCUMENTÉE |
| ANOM-004 | P1 | MFA AAL2 non appliquée aux rôles sensibles | **Aucun contrôle d'assurance dans le flux** : bannière statique login (`auth/login/page.tsx` l.84-87), `/auth/continue` redirige sans `getAuthenticatorAssuranceLevel`, middleware sans garde AAL ; aucune page `/auth/mfa` | Garde AAL2 durcie (`lib/mfa-guard.ts`) : facteur vérifié en session AAL1 → challenge ; **rôle sensible sans facteur → enrôlement forcé** via `/auth/mfa` (platform_admin ou `school_roles.is_sensitive`) ; appliquée dans middleware + `/auth/continue` ; nouvelle page `/auth/mfa` (challenge TOTP + enrôlement) — branche `feat/arch-027-conformite` | Typecheck ✅, tests web 102/102 ✅, build ✅ (route /auth/mfa compilée) ; cas « sensible sans facteur » : vérifié par lecture de code (redirige vers /auth/mfa) ; retest runtime enrôlé : BLOCKED (preview SSO 302, aucun identifiant enrôlé connu) | ⚠️ CORRECTION IMPLÉMENTÉE + PR SOUMISE À REVUE (merge non automatique) |
| ANOM-006 | P3 | Inventaire menus INT1/INT2/Groupe incomplet | Navigation par boutons/formulaires (0 lien `/platform*`), sélecteur limité | Inventaire approfondi Chromium (boutons réels capturés) | 11-PREUVES-CHROMIUM.md | ⚠️ PARTIELLE (navigation INT1↔INT2 par liens non détectée — à confirmer visuellement) |

## Anomalies structurelles issues du catalogue V4 (LOT 11)
- 61 sous-modules **NON IMPLEMENTE** (dont 15 PED, 9 LOG, 8 FIN, 8 HR) — aucun code, aucune route : à développer par lots (voir 05-).
- 159 sous-modules **INTERFACE UNIQUEMENT** : pages présentes, validation métier E2E non prouvée.
- 24 **IMPLEMENTE NON TESTE** : base réelle, recette restant à faire.
- `school_feature_settings` : 1 seule ligne activée (325 fonctionnalités catalogue non semées par école).
- Permissions fines minimales (2) pour finance/hr/communication/transport/cantine/bibliothèque/infirmerie/surveillant alors que leurs pôles comptent 16–35 sous-modules.
- Workflows : 17/20 définitions sans aucune instance exécutée.

Aucune de ces anomalies n'est déclarée corrigée sans preuve. Les corrections de code de SMS-ARCH-027 sont limitées à ANOM-004 (branche dédiée, tests verts, preview à valider).
