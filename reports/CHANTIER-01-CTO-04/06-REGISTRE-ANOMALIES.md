# CHANTIER 01 — CORRECTIF CTO 04 — Registre des anomalies

| ID | Anomalie | Gravité | Statut | Preuve / action |
|---|---|---|---|---|
| A-01 | `reports/CHANTIER-01-CTO-03-KILO/` absente localement et dans Git | Moyen | Documenté | `00-SYNTHESE.md`, aucun rapport inventé |
| A-02 | `.gitignore` ignore tout `reports/` | Moyen | Documenté | Publication forcée prévue pour CTO 04 |
| A-03 | Registre des 72 contrôles E2E introuvable | Moyen | Préparé | `preuves/registre-controles-e2e.json` |
| A-04 | 43 tests unitaires non réexécutés sur la branche avant ce correctif | Moyen | Corrigé | 35 tests domaine + 20 tests web exécutés |
| A-05 | Logs TypeScript/ESLint/build non produits pour CTO 04 | Moyen | Corrigé | `05-VALIDATION-TECHNIQUE.md` + preuves |
| A-06 | Callback Auth dans Server Component, cookies non écrits | Critique | Corrigé | `callback/route.ts`, tests route |
| A-07 | `next` redirection externe possible | Critique | Corrigé | Allowlist exacte, tests |
| A-08 | Callback redirige sans code ni session confirmée | Critique | Corrigé | `exchangeCodeForSession` + `getUser()` |
| A-09 | `school_id` non validé | Élevé | Corrigé | UUID + `INVALID_SCHOOL_ID` |
| A-10 | Réponse RPC vide considérée comme succès | Critique | Corrigé | `owner-invitation.ts`, tests |
| A-11 | Deux parcours d’invitation concurrents | Élevé | Corrigé | Canonique `accept-invitation`, redirection compatibilité |
| A-12 | Envois d’invitations non idempotents / doubles clics | Élevé | Corrigé | Réservation + verrou consultatif (migration préparée) |
| A-13 | Échec SMTP ou SQL après envoi non réconcilié | Élevé | Corrigé | Libération et réconciliation préparées |
| A-14 | Messages techniques bruts dans les URLs | Moyen | Corrigé | Codes d’erreur stables uniquement |
| A-15 | Affirmation “25 tables sans politiques” non reproductible | Moyen | Documenté | Matrice RLS + inventaire preuves |
| A-16 | Validation SQL/E2E bloquée | Critique | Bloqué | Aucun PostgreSQL local isolé, aucun identifiant E2E |

Aucune preuve n’a été inventée. Les anomalies bloquantes restantes sont A-16 et la validation distante associée.