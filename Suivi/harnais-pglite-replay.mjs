// DEV01 — Rejeu réel isolé (PGlite/Postgres WASM) : restauration snapshot + plan vérifié + contrôle DEV00.
// Aucune connexion distante. Schéma auth minimal pré-créé (équivalent local du schéma Supabase Auth).
import { PGlite } from '@electric-sql/pglite';
import { vector } from '@electric-sql/pglite/vector';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WT = process.cwd();
const LOG = [];
const log = (s) => { console.log(s); LOG.push(s); };

const db = process.env.PGLITE_DIR
  ? new PGlite(process.env.PGLITE_DIR, { extensions: { vector } })
  : new PGlite({ extensions: { vector } });
log('PGlite démarré.');

const PREAMBLE = `
CREATE SCHEMA IF NOT EXISTS auth;
CREATE TABLE IF NOT EXISTS auth.users (
  id uuid PRIMARY KEY,
  email text,
  encrypted_password text,
  email_confirmed_at timestamptz,
  raw_user_meta_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  raw_app_meta_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
-- auth.uid() équivalent Supabase : lit le sujet JWT simulé (GUC request.jwt.claim.sub)
CREATE OR REPLACE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$
  SELECT NULLIF(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
CREATE OR REPLACE FUNCTION auth.role() RETURNS text LANGUAGE sql STABLE AS $$ SELECT NULL::text $$;
CREATE SCHEMA IF NOT EXISTS extensions;
CREATE OR REPLACE FUNCTION extensions.gen_random_uuid() RETURNS uuid LANGUAGE sql AS $$ SELECT pg_catalog.gen_random_uuid() $$;
-- Schéma storage minimal (équivalent local requis par les politiques du snapshot)
CREATE SCHEMA IF NOT EXISTS storage;
CREATE TABLE IF NOT EXISTS storage.buckets (
  id text PRIMARY KEY,
  name text NOT NULL,
  owner uuid,
  public boolean NOT NULL DEFAULT false,
  file_size_limit bigint,
  allowed_mime_types text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE OR REPLACE FUNCTION storage.foldername(name text) RETURNS text[] LANGUAGE sql IMMUTABLE AS $$ SELECT string_to_array(name, '/') $$;
CREATE OR REPLACE FUNCTION storage.extension(name text) RETURNS text LANGUAGE sql IMMUTABLE AS $$ SELECT split_part(name, '.', -1) $$;
CREATE TABLE IF NOT EXISTS storage.objects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bucket_id text REFERENCES storage.buckets(id),
  name text,
  owner uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb,
  mime_type text
);
-- Rôles standards Supabase (équivalents locaux nologin) requis par les GRANT du snapshot
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN CREATE ROLE anon NOLOGIN; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN CREATE ROLE authenticated NOLOGIN; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'service_role') THEN CREATE ROLE service_role NOLOGIN BYPASSRLS; END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticator') THEN CREATE ROLE authenticator NOLOGIN; END IF;
END $$;
GRANT USAGE ON SCHEMA auth TO authenticated, anon;
SET madrassaos.isolated_test = 'on';
`;
await db.exec(PREAMBLE);
log('Preamble auth minimal OK.');

// Découpe SQL en instructions autonomes (respecte $$..$$, $tag$..$tag$, '...' et commentaires --).
function splitStatements(sql) {
  const stmts = []; let cur = ''; let i = 0;
  const len = sql.length;
  while (i < len) {
    const ch = sql[i];
    // dollar-quote ?
    if (ch === '$') {
      const m = sql.slice(i).match(/^\$[A-Za-z_][A-Za-z0-9_]*\$|^\$\$/);
      if (m) {
        const tag = m[0];
        const end = sql.indexOf(tag, i + tag.length);
        if (end === -1) { cur += sql.slice(i); i = len; break; }
        cur += sql.slice(i, end + tag.length); i = end + tag.length; continue;
      }
    }
    if (ch === "'") {
      let j = i + 1;
      while (j < len) { if (sql[j] === "'") { if (sql[j + 1] === "'") { j += 2; continue; } break; } j++; }
      cur += sql.slice(i, j + 1); i = j + 1; continue;
    }
    if (ch === '-' && sql[i + 1] === '-') { const nl = sql.indexOf('\n', i); const e = nl === -1 ? len : nl; cur += sql.slice(i, e); i = e; continue; }
    if (ch === '/' && sql[i + 1] === '*') { const e = sql.indexOf('*/', i + 2); const ee = e === -1 ? len : e + 2; cur += sql.slice(i, ee); i = ee; continue; }
    if (ch === ';') { cur += ch; if (cur.trim()) stmts.push(cur); cur = ''; i++; continue; }
    cur += ch; i++;
  }
  if (cur.trim()) stmts.push(cur);
  return stmts;
}

async function runFile(label, path) {
  // Adaptations harnais PGlite (documentées) :
  // - pgcrypto/uuid-ossp absents du build WASM ; gen_random_uuid() natif PG13+, aucun appel uuid_generate_v4/digest dans le dump.
  // - Privilège PG17 MAINTAIN retiré des GRANT.
  // - Exécution instruction par instruction (autocommit comme psql -f sans --single-transaction) pour les ALTER TYPE ... ADD VALUE.
  const sql = readFileSync(path, 'utf8')
    .replace(/CREATE EXTENSION IF NOT EXISTS "?(pgcrypto|uuid-ossp)"?[^;]*;/gi, '-- [harnais PGlite] extension omise: $1')
    .replace(/GRANT\s+MAINTAIN\s+ON[^;]*;/gi, '-- [harnais PGlite] GRANT MAINTAIN omis (PG17)')
    .replace(/,\s*MAINTAIN\b/gi, '');
  const tryWhole = async () => { await db.exec(sql); };
  try {
    await tryWhole();
    log(`PASS ${label}`);
    return true;
  } catch (e) {
    const msg = String(e?.message ?? e);
    // Cas ALTER TYPE ... ADD VALUE utilisé dans la même transaction (interdit par PG) :
    // pré-appliquer les ADD VALUE (IF NOT EXISTS, idempotent) en autocommit, puis rejouer le fichier entier.
    if (/unsafe use of new value/i.test(msg)) {
      const adds = splitStatements(sql).map(s => s.trim()).filter(s => /alter\s+type[^;]*add\s+value/i.test(s));
      for (const a of adds) { try { await db.exec(a); } catch (e2) { log(`  ADD VALUE pré-appeler échoué: ${String(e2?.message ?? e2).slice(0, 200)}`); } }
      try {
        await tryWhole();
        log(`PASS ${label} (après pré-application ADD VALUE: ${adds.join(' | ')})`);
        return true;
      } catch (e3) {
        log(`FAIL ${label} (retry) :: ${String(e3?.message ?? e3).slice(0, 300)}`);
        return false;
      }
    }
    log(`FAIL ${label} :: ${msg.slice(0, 300)}`);
    return false;
  }
}

let ok = false;
if (process.env.SKIP_REPLAY === '1') {
  log('SKIP_REPLAY : base persistée réutilisée (PGLITE_DIR)');
} else {
ok = await runFile('restore-dev-v2.sql', join(WT, 'supabase/live-baseline/restore-dev-v2.sql'));
if (ok) {
  const plan = readFileSync(join(WT, 'supabase/baseline/verified-post-checkpoint.txt'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  let passed = 0, failed = [];
  for (const f of plan) {
    const good = await runFile(f, join(WT, 'supabase/migrations', f));
    if (good) passed++; else failed.push(f);
  }
  log(`Plan vérifié : ${passed}/${plan.length} migrations appliquées. Échecs: ${failed.join(', ') || 'aucun'}`);
}
} // fin else (non SKIP_REPLAY)

// Contrôle DEV00 (03-Controle-lecture.sql) sur la base reconstruite
try {
  const control = readFileSync(join(WT,'Suivi','03-Controle-lecture.sql'),'utf8');
  // Requête complète : du WITH attendus jusqu'à la fin (commentaires d'en-tête retirés)
  const selStart = control.indexOf('WITH attendus');
  const query = control.slice(selStart).trim().replace(/;$/, '');
  const res = await db.query(query);
  log(`Contrôle DEV00 sur base reconstruite : ${res.rows.length} écart(s).`);
  for (const r of res.rows) log(`  ECART ${r.objet} :: ${r.champ ?? '(relation)'} :: ${r.constat}`);
  writeFileSync(join(WT, 'Suivi', 'dev00-controle-sur-base-reconstruite.json'), JSON.stringify(res.rows, null, 2));
} catch (e) {
  log(`Contrôle DEV00 impossible : ${String(e?.message ?? e).slice(0, 400)}`);
}

// ---- Phase RLS fonctionnelle (tests du dépôt : sec_eleve_functional) ----
if (process.env.RUN_RLS === '1' && process.env.SKIP_REPLAY !== '1') {
  try {
    const addr = await db.query("SELECT inet_server_addr()::text AS a");
    log(`inet_server_addr() = ${addr.rows[0]?.a ?? 'NULL'}`);
  } catch (e) { log(`inet_server_addr erreur: ${String(e?.message ?? e).slice(0, 200)}`); }
  // Si le moteur ne fournit pas d'adresse loopback, shim public.* + search_path explicite (harnais uniquement)
  await db.exec(`
    CREATE OR REPLACE FUNCTION public.inet_server_addr() RETURNS inet LANGUAGE sql AS $$ SELECT '127.0.0.1'::inet $$;
    SET search_path = public, pg_catalog;
  `).catch(e => log(`shim inet indispo: ${String(e?.message ?? e).slice(0, 200)}`));

  const stripMeta = (sql) => sql.split(/\r?\n/).filter(l => !l.trimStart().startsWith('\\')).join('\n');
  const runSql = async (label, rel) => {
    const sql = stripMeta(readFileSync(join(WT, rel), 'utf8'));
    try { await db.exec(sql); log(`PASS ${label}`); return true; }
    catch (e) { log(`FAIL ${label} :: ${String(e?.message ?? e).slice(0, 400)}`); return false; }
  };
  const b = await runSql('RLS bootstrap.sql', 'supabase/tests/sec_eleve_functional/bootstrap.sql');
  if (b) {
    const f = await runSql('RLS fixtures.sql', 'supabase/tests/sec_eleve_functional/fixtures.sql');
    if (f) {
      await db.exec('BEGIN');
      const first = await runSql('RLS t01_t06.sql', 'supabase/tests/sec_eleve_functional/t01_t06.sql');
      await db.exec(first ? 'COMMIT' : 'ROLLBACK');
      await runSql('RLS t07_t12.sql', 'supabase/tests/sec_eleve_functional/t07_t12.sql');
      await runSql('RLS c01_c03_functional.sql', 'supabase/tests/sec_eleve_functional/c01_c03_functional.sql');
      await runSql('RLS webhook_confidentiality.sql', 'supabase/tests/sec_eleve_functional/webhook_confidentiality.sql');
    }
  }
}

if (process.env.RUN_RLS === '1') {
  await db.exec(readFileSync(join(WT, 'supabase/tests/personal_requests.sql'), 'utf8'));
  log('PASS DEV02 personal_requests.sql');
}
if (LOG.some(line => /FAIL|impossible|^  ECART/.test(line))) process.exitCode = 1;
writeFileSync(join(WT, 'Suivi', 'dev01-replay-pglite.log'), LOG.join('\n'));
await db.close();
log('Rejeu terminé. Journal : Suivi/dev01-replay-pglite.log');
