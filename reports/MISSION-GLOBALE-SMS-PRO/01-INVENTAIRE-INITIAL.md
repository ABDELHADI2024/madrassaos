# Mission 1 — Inventaire initial du référentiel

## Dépôt et branches distantes
| Branche | Commit | Statut |
|---------|--------|--------|
| `origin/dev/kilo/chantier-01-cto-03` | `9c8de30` | Source CTO 03 |
| `origin/dev/kilo/chantier-01-cto-04` | `9783810` | Branche applicative (travail précédent) |
| `origin/dev/supabase-live-baseline` | `43bf5b1` | **Vrai référentiel SQL (CTO confirmé)** |
| `origin/dev/supabase-schema-baseline` | `14658c7` | Branche schéma (précédente) |
| `origin/main` | `4637d49` | Non modifiée |

## Fichiers du live-baseline (récupérés)
- `supabase/live-baseline/01-enums.sql` à `11-storage.sql` : schéma de base (11 fichiers)
- `supabase/live-baseline/patches/` : 15 fichiers SQL (les véritables correctifs CTO 04)
- `supabase/live-baseline/DEV-SETUP.md` : configuration DEV (sms-pro-dev, jnqxiggbzpbrbuydvlwf)
- `supabase/live-baseline/DEV-07C-RESULTS.md` : 6 assertions invitation authorization (PASS)
- `supabase/live-baseline/DEV-07D-RESULTS.md` : 5 assertions commercial transition negative (PASS)
- `supabase/live-baseline/DEV-07E-PAID-RESULTS.md` : 21 assertions cumulative (PASS)
- `supabase/live-baseline/DEV-07E-TRIAL-RESULTS.md` : 16 assertions cumulative (PASS)
- `supabase/live-baseline/RESTORE-AUDIT.md` : audit restauration DEV (NO GO temporaire)
- `supabase/live-baseline/restore-dev.sql`, `restore-dev-v2.sql` : scripts restauration

## Constats
- 87 tables déclarées sur DEV source, 0 sur DEV vierge
- 92 tables sur DEV actuel (CTO confirmé)
- 0 table sans RLS sur DEV actuel (CTO confirmé)
- 21 assertions SQL précédemment réussies sur DEV (CTO confirmé)
- Aucun schéma initial (migration 0000) dans le dépôt Git
