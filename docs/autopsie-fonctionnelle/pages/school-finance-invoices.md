# Fiche page — Factures, Échéanciers & Avoirs

## 1. Nom et URL
- **Factures, Échéanciers & Avoirs** — `/school/finance/invoices`
## 2. Espace et rôles concernés
Espace : **École (app-shell)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Factures, Échéanciers & Avoirs : écran de travail de l'espace École (app-shell) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Factures, Échéanciers & Avoirs    │
│ rôle   │ [Formulaire: school_id, academic_ye]│
│        │ Bouton: Détecter les retards       │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Factures, Échéanciers & Avoirs
## 7. Formulaires et champs
- action `GET/serveur` : school_id, academic_year_id
- action `GET/serveur` : school_id, academic_year_id, idempotency_key, student_id, label, amount_mad, due_date
- action `GET/serveur` : school_id, academic_year_id, fee_schedule_id, student_id, first_due_date
- action `GET/serveur` : school_id, academic_year_id, invoice_id, reason
- action `GET/serveur` : school_id, academic_year_id, invoice_id, idempotency_key, amount_mad, reason
## 8. Boutons
- « Détecter les retards »
- « Émettre la facture »
- « Générer les échéances »
- « Annuler »
- « Avoir »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun établissement accessible. »
- Vide : « Aucune facture. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `students`, `school_fee_schedules`, `school_invoices`.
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
*Source : `apps/web/src/app/school/finance/invoices/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — recette finale (2026-12-12)
Test navigateur réel documenté dans RAPPORT-FINAL-SMS-FONCTIONNEL-001.md (parcours métier MISSION 04) et 08-PARCOURS-REELS.md.
