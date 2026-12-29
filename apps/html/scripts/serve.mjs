#!/usr/bin/env node
/**
 * Serveur statique local du socle HTML.
 * N'embarque aucun secret. config.local.js reste hors Git.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const REPO = resolve(ROOT, '../..');
const PORT = Number(process.env.SMS_HTML_PORT || 4173);
const HOST = process.env.SMS_HTML_HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function resolveSupabaseUmd() {
  const candidates = [
    join(ROOT, 'node_modules/@supabase/supabase-js/dist/umd/supabase.js'),
    join(REPO, 'node_modules/@supabase/supabase-js/dist/umd/supabase.js'),
    join(REPO, 'apps/web/node_modules/@supabase/supabase-js/dist/umd/supabase.js'),
  ];
  return candidates.find((path) => existsSync(path)) ?? null;
}

function send(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { 'content-type': type, 'cache-control': 'no-store' });
  res.end(body);
}

function safeJoin(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const relative = decoded === '/' ? '/index.html' : decoded;
  const resolved = resolve(ROOT, `.${normalize(relative)}`);
  if (!resolved.startsWith(ROOT)) return null;
  return resolved;
}

const server = createServer((req, res) => {
  const urlPath = req.url || '/';
  if (urlPath.startsWith('/vendor/supabase.js')) {
    const umd = resolveSupabaseUmd();
    if (!umd) {
      send(res, 500, 'supabase-js introuvable. Exécuter pnpm install à la racine du dépôt.');
      return;
    }
    res.writeHead(200, { 'content-type': MIME['.js'], 'cache-control': 'no-store' });
    createReadStream(umd).pipe(res);
    return;
  }

  const filePath = safeJoin(urlPath);
  if (!filePath) {
    send(res, 400, 'Chemin invalide');
    return;
  }
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    send(res, 404, 'Fichier introuvable');
    return;
  }
  const type = MIME[extname(filePath)] || 'application/octet-stream';
  res.writeHead(200, { 'content-type': type, 'cache-control': 'no-store' });
  createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  const umd = resolveSupabaseUmd();
  console.log(`SMS PRO HTML socle : http://${HOST}:${PORT}/login.html`);
  console.log(`Racine : ${ROOT}`);
  console.log(umd ? `supabase-js : ${umd}` : 'supabase-js : ABSENT');
  console.log(
    existsSync(join(ROOT, 'config.local.js'))
      ? 'config.local.js : présent (non versionné)'
      : 'config.local.js : absent — la connexion échouera clairement',
  );
});
