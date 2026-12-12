# Fiche page — (titre dynamique ou absent)

## 1. Nom et URL
- **(titre dynamique ou absent)** — `/auth/owner-invitation`
## 2. Espace et rôles concernés
Espace : **Authentification**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
(titre dynamique ou absent) : écran de travail de l'espace Authentification (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ (titre dynamique ou absent)       │
│ rôle   │ [Contenu/liste                     ]│
│        │ Données                            │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- (titre rendu dynamiquement)
## 7. Formulaires et champs
- Aucun formulaire détecté dans le code source.
## 8. Boutons
- Aucun bouton libellé détecté.
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : géré dans le code (état vide par section).
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : aucune (données locales/statiques).
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Authentification ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/auth/owner-invitation/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — clôture définitive (2026-12-12)
ANOMALIE : navigation en ERR_CONNECTION_REFUSED (route en erreur serveur côté déploiement) — à corriger, non capturée.

## Résultat réel — correction (2026-12-12, commit d1da585)
Cause racine : redirection absolue vers http://localhost (ERR_CONNECTION_REFUSED en navigateur). Corrigé en redirection relative ; preuve curl : 307 vers le même domaine. Parcours vérifié en navigateur connecté : /auth/owner-invitation?school_id=... → /auth/accept-invitation avec l'identifiant pré-rempli, bouton « Activer mon accès propriétaire » présent ; capture produite (79/79). Soumission sans invitation en attente → RPC_ERROR affichée proprement. Le flux complet par e-mail (lien → définition du mot de passe → première connexion) n'est pas rejouable sans boîte de réception de recette.
