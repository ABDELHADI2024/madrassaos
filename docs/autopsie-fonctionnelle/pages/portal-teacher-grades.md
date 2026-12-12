# Fiche page — Évaluations & Saisie des Notes

## 1. Nom et URL
- **Évaluations & Saisie des Notes** — `/portal/teacher/grades`
## 2. Espace et rôles concernés
Espace : **Portail Enseignant**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Évaluations & Saisie des Notes : écran de travail de l'espace Portail Enseignant (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Évaluations & Saisie des Notes    │
│ rôle   │ [Formulaire: school_id, academic_ye]│
│        │ Bouton: Créer                      │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Évaluations & Saisie des Notes
## 7. Formulaires et champs
- action `GET/serveur` : school_id, academic_year_id, class_id, subject_id, title, term, max_score
- action `GET/serveur` : school_id, evaluation_id
- action `GET/serveur` : school_id, evaluation_id
## 8. Boutons
- « Créer »
- « Enregistrer les notes »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun établissement accessible. »
- Vide : « Aucun élève inscrit dans cette classe. »
- Vide : « Aucune évaluation créée pour cette année. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `evaluations`, `enrollments`, `grade_entries`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Portail Enseignant ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/portal/teacher/grades/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — recette finale (2026-12-12)
Test navigateur réel documenté dans RAPPORT-FINAL-SMS-FONCTIONNEL-001.md (parcours métier MISSION 04) et 08-PARCOURS-REELS.md.
