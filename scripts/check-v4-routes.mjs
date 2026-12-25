import fs from 'node:fs';
import path from 'node:path';

const baseUrl = process.env.E2E_BASE_URL || 'http://127.0.0.1:3000';
const appDir = path.resolve('apps/web/src/app');
const routes = new Set(['/']);

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    if (entry.isFile() && entry.name === 'page.tsx') {
      const rel = path.relative(appDir, full).replace(/\\/g, '/');
      const route = '/' + rel.replace(/\/page\.tsx$/, '').replace(/\.tsx$/, '');
        routes.add(route === '/page' ? '/' : route);
    }
  }
}

walk(appDir);
const ordered = [...routes].sort();
const failures = [];

console.log(`Checking ${ordered.length} compiled App Router pages against ${baseUrl}`);
for (const route of ordered) {
  try {
    const response = await fetch(baseUrl + route, { redirect: 'manual' });
    const publicRoute = route === '/' || route.startsWith('/auth/');
    // Pages d'auth qui redirigent par conception vers /auth/login sans session
    // (307 attendu sans session, pas un échec) — DEV01 :
    // /auth/continue, /auth/owner-invitation, /auth/accept-invitation, /auth/set-password.
    const redirectByDesign = ['/auth/continue', '/auth/owner-invitation', '/auth/accept-invitation', '/auth/set-password'].includes(route);
    const valid = redirectByDesign
      ? response.status === 307 || response.status === 308
      : publicRoute ? response.status === 200 : response.status === 307 || response.status === 308;
    console.log(`${valid ? 'PASS' : 'FAIL'} ${response.status} ${route}`);
    if (!valid) failures.push({ route, status: response.status });
  } catch (error) {
    console.log(`FAIL ERR ${route}: ${error.message}`);
    failures.push({ route, status: 'ERR' });
  }
}

if (failures.length) {
  process.exitCode = 1;
} else {
  console.log(`ALL ${ordered.length} ROUTES PASSED ROUTE CHECK.`);
}
