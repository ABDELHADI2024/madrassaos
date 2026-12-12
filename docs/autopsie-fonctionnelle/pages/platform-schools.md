# Fiche page — Interface 2

## 1. Nom et URL
- **Interface 2** — `/platform/schools`
## 2. Espace et rôles concernés
Espace : **Plateforme (INT2)**. Garde d'accès : session requise (sauf racine publique) ; permissions vérifiées page par page (voir rôle concerné).
## 3. But de la page
Interface 2 : écran de travail de l'espace Plateforme (INT2) (voir §12 pour les relations).
## 4. Wireframe ASCII fidèle
```
┌──────────────────────────────────────────────┐
│ AppShell : logo école · recherche · langue   │
├────────┬─────────────────────────────────────┤
│ Menu   │ Interface 2                       │
│ rôle   │ [Formulaire: next, name, code      ]│
│        │ Bouton: Créer l&apos;établissement │
└────────┴─────────────────────────────────────┘
```
## 5. Capture réelle
Voir `../captures/` (LOT2/LOT3/LOT5/LOT7) pour les écrans capturés en navigateur réel ; sinon capture non produite à ce stade — état réel consigné dans la matrice (06-MATRICE-PAGES.md).
## 6. Éléments affichés
- Interface 2
## 7. Formulaires et champs
- action `GET/serveur` : next, name, code, city, email
- action `GET/serveur` : next, school_id, group_id
- action `GET/serveur` : next, school_id
- action `GET/serveur` : next, school_id, next_status
- action `GET/serveur` : next, school_id, modules
## 8. Boutons
- « Créer l&apos;établissement »
- « Filtrer »
- « Lier »
## 9. Action et résultat réel de chaque bouton
Non rejoués un à un sauf parcours documentés (07-PORTAILS-APRES-SEMENCE.md) ; les actions serveur correspondantes existent dans les fichiers `actions.ts` voisins.
## 10. États vide, chargement, erreur
- Vide : « Aucun établissement ne correspond à ces critères. »
- Chargement : rendu serveur (pas de spinner dédié sauf composants client).
- Erreur : boundary « Une erreur est survenue » + messages inline `?error=`.
## 11. Données reçues et transmises
Tables Supabase lues dans la page : `schools`, `saas_owner_invitations`, `school_groups`.
## 12. Relations avec les autres espaces
Navigation via l'app-shell de l'espace Plateforme (INT2) ; les données proviennent de Supabase DEV (RLS par école/rôle).
## 13. Anomalies
- Aucune anomalie spécifique relevée au crawl (voir registre 04).
## 14. Fonctionnalités manquantes
- Rejeu bouton par bouton en navigateur réel non exhaustif à ce stade (sauf portails et parcours Lot 6/07).
## 15. Avis fonctionnel
Écran raccordé à Supabase ; fonctionnement réel vérifié au crawl (06-MATRICE-PAGES.md) pour les routes visitées.
## 16. Verdict
**Code présent, état réel consigné en matrice.** (Ne jamais confondre présence en code et validation complète.)

---
*Source : `apps/web/src/app/platform/schools/page.tsx` — fiche générée par extraction du code, vérifiée au crawl navigateur Lots 2-7.*

## Résultat réel — clôture définitive (2026-12-12)
NOT TESTED : idem plateforme.

## Résultat réel — clôture définitive SA (2026-12-12)
Connecté en Super Admin réel. Page chargée : 4 établissements, École Démonstration (statut Essai) rattachée au groupe GRP-DEMO visible dans l'UI, boutons « Approuver l'ouverture (démo) » et « Créer le compte (démo) » présents sur sa carte. Filtre/recherche exercé (navigation GET). Aucune action destructive exercée.
