# Fiche page — Notes C05 &amp; Bulletins Versionnés · {school.commercial_name ?? school.name}

## 1. Nom et URL
- **Notes C05 &amp; Bulletins Versionnés · {school.commercial_name ?? school.name}** — `/school/grades`
## 2. Espace et rôles concernés
Espace : **École (app-shell)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Notes C05 &amp; Bulletins Versionnés : écran de travail de l'espace École (app-shell) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Notes C05 &amp; Bulletins Versionn│
│ rôle   │ [Formulaire: school_id, academic_ye]│
│        │ Bouton: Enregistrer la note        │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Notes C05 &amp; Bulletins Versionnés · {school.commercial_name ?? school.name}
## 7. Formulaires et champs
- action `GET/serveur` : school_id, academic_year_id, evaluation_id, student_id, special_status, score, comment
- action `GET/serveur` : school_id, academic_year_id, class_id, student_id, term
- action `GET/serveur` : school_id, academic_year_id, snapshot_id
## 8. Boutons
- « Enregistrer la note »
- « Générer cliché V+ »
- « Signer Visa &amp; Publier »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun établissement accessible. »
- Vide : « Aucun bulletin généré. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `evaluations`, `students`, `classes`, `report_card_snapshots`.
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
*Source : `apps/web/src/app/school/grades/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*
