# Fiche page — Gouvernance de Groupe Scolaire

## 1. Nom et URL
- **Gouvernance de Groupe Scolaire** — `/group`
## 2. Espace et rôles concernés
Espace : **Groupe scolaire**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Gouvernance de Groupe Scolaire : écran de travail de l'espace Groupe scolaire (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Gouvernance de Groupe Scolaire    │
│ rôle   │ [Formulaire: group_id, school_id   ]│
│        │ Bouton: Attribuer mandat           │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Gouvernance de Groupe Scolaire
## 7. Formulaires et champs
- action `GET/serveur` : group_id, school_id
- action `GET/serveur` : group_id, link_id, decision
- action `GET/serveur` : group_id, link_id, decision
- action `GET/serveur` : group_id, link_id, decision
- action `GET/serveur` : group_id, user_id, role_code
## 8. Boutons
- « Attribuer mandat »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun groupe scolaire mandaté pour ce compte. »
- Vide : « Aucune demande de rattachement. »
- Vide : « Aucun mandat groupe additionnel. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `school_groups`, `group_school_links`, `group_memberships`.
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
*Source : `apps/web/src/app/group/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*
