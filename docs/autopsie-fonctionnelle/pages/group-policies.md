# Fiche page — Politiques communes &amp; Autonomie locale

## 1. Nom et URL
- **Politiques communes &amp; Autonomie locale** — `/group/policies`
## 2. Espace et rôles concernés
Espace : **Groupe scolaire**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Politiques communes &amp; Autonomie locale : écran de travail de l'espace Groupe scolaire (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Politiques communes &amp; Autonomi│
│ rôle   │ [Formulaire: group_id, policy_key, ]│
│        │ Bouton: Publier la politique       │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Politiques communes &amp; Autonomie locale
## 7. Formulaires et champs
- action `GET/serveur` : group_id, policy_key, policy_value
- action `GET/serveur` : group_id, school_id, policy_key, status, custom_value, reason, effective_from, effective_to
## 8. Boutons
- « Publier la politique »
- « Enregistrer dérogation »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : géré dans le code (état vide par section).
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `school_groups`, `schools`, `group_policy_overrides`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Groupe scolaire ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/group/policies/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*
