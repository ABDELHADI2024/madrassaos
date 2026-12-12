# Fiche page — Organigramme — Postes et Services

## 1. Nom et URL
- **Organigramme — Postes et Services** — `/school/governance/org`
## 2. Espace et rôles concernés
Espace : **École (app-shell)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Organigramme — Postes et Services : écran de travail de l'espace École (app-shell) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Organigramme — Postes et Services │
│ rôle   │ [Formulaire: school_id, active, cod]│
│        │ Données                            │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Organigramme — Postes et Services
## 7. Formulaires et champs
- action `GET/serveur` : school_id, active, code, name, department, parent_id, description
- action `GET/serveur` : school_id, id, name, department, description, parent_id, active
- action `GET/serveur` : school_id, position_id, employee_id, starts_on, ends_on
- action `GET/serveur` : school_id, id, ends_on
## 8. Boutons
- Aucun bouton libellé détecté.
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun poste enregistré. »
- Vide : « Aucune affectation enregistrée. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `school_org_positions`, `school_org_assignments`, `hr_employees`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace École (app-shell) ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/school/governance/org/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*
