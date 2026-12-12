# Fiche page — Confidentialité — Classification, Consentements, Rétention, Suppression & Droits

## 1. Nom et URL
- **Confidentialité — Classification, Consentements, Rétention, Suppression & Droits** — `/school/governance/privacy`
## 2. Espace et rôles concernés
Espace : **École (app-shell)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Confidentialité — Classification, Consentements, Rétention, Suppression & Droits : écran de travail de l'espace École (app-shell) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Confidentialité — Classification, │
│ rôle   │ [Contenu/liste                     ]│
│        │ Données                            │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Confidentialité — Classification, Consentements, Rétention, Suppression & Droits
## 7. Formulaires et champs
- Aucun formulaire détecté dans le code source.
## 8. Boutons
- Aucun bouton libellé détecté.
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucune restriction', 'Peut être publiée librement'], retentionRef: 'ret-6', isActive: true }, »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : aucune (données locales/statiques).
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace École (app-shell) ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- ⚠️ Données simulées/locales détectées dans le code (MOCK-001).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran de démonstration tant que le raccordement réel n'est pas fait.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/school/governance/privacy/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — clôture définitive (2026-12-12)
MOCK-001 documenté : classifications/consentements/rétention/suppressions/droits simulés, bandeau démo affiché en réel. Aucun raccordement.
