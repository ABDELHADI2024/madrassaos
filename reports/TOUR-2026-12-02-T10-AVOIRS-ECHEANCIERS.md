# Tour 10 — Avoirs (CR) et échéanciers automatiques

Date : 2026-12-02
Environnement : Supabase **sms-pro-dev** (jnqxiggbzpbrbuydvlwf). SOURCE non touchée. Aucune donnée réelle.
Décisions utilisateur validées en début de tour :
- Avoirs : statut dédié `credit_note` + numérotation `CR-YYYY-####` via compteur dédié, relié à la facture d'origine.
- Priorité du tour : échéanciers automatiques.

## Verdict : PASS (backend finance), avec réserves frontend

## Travaux réalisés

### Migration A — Avoirs
Fichier : `supabase/migrations/20261202214329_sms_credit_notes_tour10.sql`
Appliquée en DEV le 2026-12-02 (migration Supabase `20261202214329 sms_credit_notes_tour10`) :
- `invoice_status` + valeur `credit_note`
- `school_invoices` : colonnes `origin_invoice_id`, `credit_note_number` (unique partielle), `reason`
- Table `school_credit_counters` (RLS activée, écritures réservées au RPC SECURITY DEFINER)
- RPC `sms_create_school_credit_note(p_school_id, p_year_id, p_origin_invoice_id, p_amount_cents, p_reason)`
  - Rôles : owner/director/finance/school_admin + module M05 requis
  - Verrous : facture d'origine FOR UPDATE, statut cancelled/credit_note interdits, montant <= restant dû
  - Effets : total de l'origine diminué + statut recalculé (issued/partial/paid), avoir créé `CR-<année>-<n>`, audit log `SCHOOL_CREDIT_NOTE_CREATED`

### Migration B — Échéanciers automatiques
Fichier : `supabase/migrations/20261202214334_sms_schedule_invoicing_tour10.sql`
Appliquée en DEV le 2026-12-02 (migration Supabase `20261202214334 sms_schedule_invoicing_tour10`) :
- `school_invoices` : colonnes `fee_schedule_id`, `installment_no` + index unique partiel (idempotence)
- RPC `sms_generate_schedule_invoices(p_school_id, p_year_id, p_student_id, p_first_due_date, p_interval_days default 30)`
  - Détecte le niveau via classes (level_name/level) pour l'année demandée
  - Génère une facture par tranche depuis `school_fee_schedules` (répartition : base + reste sur la dernière échéance)
  - Idempotent : ré-exécution = 0 facture ; numérotation via compteur existant ; audit log `SCHEDULE_INVOICES_GENERATED`

## Preuves d'exécution (2026-12-02, DEV, transaction rollback — aucun résidu)

11/11 PASS :

| Test | Résultat | Détail |
|---|---|---|
| T1 generate | PASS | created=3 |
| T1b idempotent | PASS | created=0 |
| T1c tranche amounts | PASS | 103333,103333,103334 (310000 / 3) |
| T1d numbering+link | PASS | 3 factures INV-…, 0 incohérence |
| T2 credit note | PASS | CR-2026-0001, statut credit_note, total 50000, origine liée |
| T2b origin reduced | PASS | origine 103333 -> 53333, statut issued |
| T2c credit exceeds outstanding | PASS | CREDIT_EXCEEDS_OUTSTANDING refusé |
| T3 anon denied (schedules) | PASS | access denied |
| T3b anon denied (credit note) | PASS | access denied |
| T4 cross-school denied | PASS | access denied (isolation) |
| T5 audit logs | PASS | credit=1, sched=2 |

Découverte utile de la recette :
- Le garde-fou `tg_guard_school_activation` interdit la création d'école active et exige abonnement + facture SaaS : la fixture de recette a dû suivre le chemin complet (plan d'essai + abonnement + facture 0 payée). Le contrôle d'activation fonctionne.

## Blocages (inchangés)
- BUG-011/012/014/015 et les ~29 migrations manquantes côté pnpm/frontend : nécessitent le Vibe desktop app (pnpm local). Non traités ce tour.

## Écarts restants (P1-P3)
- PDF factures/reçus (nécessite génération côté app) : non traité.
- Interface d'appel des nouveaux RPC (frontend) : à faire côté app.
- Axe 09 (documents privés, MIME types) : non démarré ce tour.

## Propreté de l'environnement
- Recette exécutée en transaction rollback : aucune donnée de test persistée.
- 2 migrations seulement ajoutées à DEV : `20261202214329`, `20261202214334`.

## Commit du rapport
Publié avec les fichiers ci-dessus sur main (commit tour 10).
