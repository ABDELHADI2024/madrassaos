# Fiche page — Portail Parents &amp; Familles (M14)

## 1. Nom et URL
- **Portail Parents &amp; Familles (M14)** — `/portal/parent`
## 2. Espace et rôles concernés
Espace : **Portail Parent**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Portail Parents &amp; Familles (M14) : écran de travail de l'espace Portail Parent (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Portail Parents &amp; Familles (M1│
│ rôle   │ [Formulaire: school_id, student_id,]│
│        │ Bouton: Soumettre le justificatif  │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Portail Parents &amp; Familles (M14)
- Suivi de {child.first_name} {child.last_name}
## 7. Formulaires et champs
- action `GET/serveur` : school_id, student_id, attendance_record_id, reason, attachment
- action `GET/serveur` : school_id, student_id, authorization_type, title, details
- action `GET/serveur` : school_id, student_id, subject, body
## 8. Boutons
- « Soumettre le justificatif »
- « Soumettre l&apos;autorisation »
- « Envoyer »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun enfant n&apos;est actuellement rattaché à votre compte parent. Contactez l&apos;administr »
- Vide : « Aucune note publiée. »
- Vide : « Aucun devoir en cours. »
- Vide : « Aucun créneau publié. »
- Vide : « Aucun relevé. »
- Vide : « Aucune facture. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `enrollments`, `grade_entries`, `homework_assignments`, `timetable_slots`, `attendance_records`, `attendance_justifications`, `school_invoices`, `school_payments`, `parent_authorizations`, `messages`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Portail Parent ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/portal/parent/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — recette finale (2026-12-12)
Test navigateur réel documenté dans RAPPORT-FINAL-SMS-FONCTIONNEL-001.md (parcours métier MISSION 04) et 08-PARCOURS-REELS.md.
