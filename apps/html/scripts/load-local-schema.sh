#!/usr/bin/env bash
# Recette locale du socle HTML. Aucun supabase link. Aucune base distante.
# 1. restore supabase/live-baseline/restore-dev-v2.sql
# 2. rejeu de chaque fichier supabase/migrations/*.sql dont le nom est
#    antérieur ou égal à 20261229180000_html_announcements_rls_no_recursion.sql,
#    dans l'ordre des noms.
# Les 52 fichiers de verified-post-checkpoint.txt et les fichiers postérieurs
# au dernier fichier du checkpoint doivent s'appliquer sans erreur.
# Un fichier hors checkpoint et antérieur ou égal au dernier fichier du
# checkpoint peut échouer si le restore contient déjà l'objet ; l'échec est
# enregistré, le rejeu continue. Aucun CREATE OR REPLACE manuel.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
DSN="${SMS_HTML_LOCAL_DSN:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}"
TARGET="20261229180000_html_announcements_rls_no_recursion.sql"
LAST_CHECKPOINT="20261209191000_p0_webhook_secret_column_acl_final.sql"
LOG_DIR="${SMS_HTML_LOAD_LOG_DIR:-/tmp/sms-html-logs}"
PLAN="$ROOT/supabase/baseline/verified-post-checkpoint.txt"

case "$DSN" in
  *127.0.0.1*|*localhost*) ;;
  *) echo "DSN locale uniquement." >&2; exit 1 ;;
esac

mkdir -p "$LOG_DIR"
RESTORE_LOG="$LOG_DIR/restore.log"
REPLAY_LOG="$LOG_DIR/replay.log"
APPLIED="$LOG_DIR/migrations-applied.txt"
FAILED="$LOG_DIR/migrations-failed.txt"
: > "$REPLAY_LOG"
: > "$APPLIED"
: > "$FAILED"

echo "=== PRIVILEGES PAR DEFAUT public ==="
# Un DROP SCHEMA public local efface les default privileges Supabase.
# Sans eux, les tables créées par les migrations n'ont pas de GRANT authenticated.
psql "$DSN" -X -v ON_ERROR_STOP=1 <<'SQL'
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT ALL ON FUNCTIONS TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;
SQL
echo "DEFAULT_PRIVILEGES_OK"

echo "=== RESTORE restore-dev-v2.sql ==="
psql "$DSN" -X -v ON_ERROR_STOP=1 --single-transaction \
  -f "$ROOT/supabase/live-baseline/restore-dev-v2.sql" > "$RESTORE_LOG" 2>&1
echo "RESTORE_OK"

python3 - "$ROOT" "$PLAN" "$TARGET" <<'PY' > "$LOG_DIR/replay-plan.txt"
import sys
from pathlib import Path
root, plan, target = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
ckpt = [line.strip() for line in plan.read_text().splitlines() if line.strip()]
ckpt_set = set(ckpt)
files = sorted(p.name for p in (root / "supabase/migrations").glob("*.sql") if p.name <= target)
missing = [name for name in ckpt if name not in files]
if missing:
    raise SystemExit("checkpoint file missing: " + ", ".join(missing))
for name in files:
    kind = "checkpoint" if name in ckpt_set else ("post" if name > "20261209191000_p0_webhook_secret_column_acl_final.sql" else "pre-checkpoint-hors-liste")
    print(f"{kind}\t{name}")
PY

ok=0
fail=0
skipped_fail=0
while IFS=$'\t' read -r kind migration; do
  [ -z "${migration:-}" ] && continue
  echo "==> [$kind] $migration" | tee -a "$REPLAY_LOG"
  if psql "$DSN" -X -v ON_ERROR_STOP=1 -f "$ROOT/supabase/migrations/$migration" >> "$REPLAY_LOG" 2>&1; then
    echo "$migration" >> "$APPLIED"
    ok=$((ok + 1))
    echo "OK $migration" | tee -a "$REPLAY_LOG"
  else
    echo "$migration" >> "$FAILED"
    fail=$((fail + 1))
    echo "FAIL $migration" | tee -a "$REPLAY_LOG"
    if [ "$kind" != "pre-checkpoint-hors-liste" ]; then
      echo "Échec bloquant sur $migration ($kind)." >&2
      exit 1
    fi
    skipped_fail=$((skipped_fail + 1))
  fi
done < "$LOG_DIR/replay-plan.txt"

echo "REPLAY_OK=$ok FAIL=$fail SKIPPED_PRECHECKPOINT_FAIL=$skipped_fail"
echo "=== SIGNATURES ==="
psql "$DSN" -X -v ON_ERROR_STOP=1 -c "
select p.proname, pg_get_function_identity_arguments(p.oid) as args
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.proname in (
    'has_permission',
    'sms_review_attendance_justification',
    'sms_publish_report_card_snapshot',
    'sms_convert_admission',
    'sms_create_school_expense',
    'sms_approve_school_expense',
    'is_school_member'
  )
order by 1, 2;"
echo "LOAD_LOCAL_SCHEMA_DONE"
