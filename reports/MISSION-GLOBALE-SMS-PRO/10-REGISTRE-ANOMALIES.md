# Lot F — Registre des anomalies

| ID | Lot | Anomalie | Gravité | Statut | Action / Correctif |
|----|-----|----------|---------|--------|--------------------|
| A-01 | A | 19ème correction annoncée non identifiée (18 trouvées) | Moyen | Ouvert | Liste explicite demandée au CTO |
| A-02 | B | 45/50 tables sans RLS dans les migrations | Élevée | Ouvert | Activer RLS sur les tables préexistantes (schéma hors migrations) |
| A-03 | B | 72 politiques RLS supprimées (régression migration 0010) | Élevée | Partiel | Restaurées via v4 + chantier01 dans les migrations |
| A-04 | B | 2 fonctions SECURITY DEFINER sur `anon` | Moyenne | Accepté | Points d'entrée publics légitimes (branding, prospect) |
| A-05 | C | CTO04 fonctions SECURITY DEFINER sans vérification admin | Critique | Corrigé | Ajout `is_platform_admin()` sur 3 fonctions |
| A-06 | C | Conflit callback page.tsx / route.ts | Élevée | Corrigé | page.tsx supprimé, route.ts conservé |
| A-07 | C | Réponse RPC vide considérée comme succès | Critique | Corrigé | `status === 'accepted'` requis, 12 tests |
| A-08 | C | Deux parcours d'invitation concurrents | Élevée | Corrigé | owner-invitation redirige vers accept-invitation |
| A-09 | D | Aucun (workflow commercial complet) | — | — | — |
| A-10 | E | Aucun (structure cohérente, pas de doublon) | — | — | — |
| A-11 | F | Validation SQL/E2E bloquée | Critique | Bloqué | Instance PostgreSQL + identifiants E2E requis |
| A-12 | F | Recette Playwright non exécutée | Élevée | Bloqué | Identifiants E2E + serveur dev requis |
| A-13 | G | Couverture faible HR / PIL / DOC | Moyen | Ouvert | Développement selon spécifications (pas d'invention) |
| A-14 | A | Schéma initial (migration 0000) absent | Élevé | Ouvert | Tables présumées préexistantes, non versionnées |

## Anomalies critiques résiduelles
- A-11 : pas de validation SQL/E2E sur DEV
- A-02 : 45 tables sans RLS (dépend du schéma préexistant)
- A-01 : 19ème correction non confirmée

## Aucune donnée réelle, aucun secret dans ce registre.
