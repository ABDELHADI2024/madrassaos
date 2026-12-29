/**
 * Client données Supabase. Aucune donnée fictive.
 * En navigateur, supabase-js est chargé depuis /vendor/supabase.js (paquet local).
 */

import { describeError, AppError } from './errors.js';
import { validateLocalConfig } from './config-guard.js';

let cachedClient = null;
let cachedKey = null;

function getCreateClient() {
  const lib = globalThis.supabase;
  if (!lib || typeof lib.createClient !== 'function') {
    throw new AppError('Bibliothèque supabase-js indisponible. Servir l’application via `pnpm --filter @sms-pro/html dev`.', {
      code: 'SUPABASE_JS_MISSING',
    });
  }
  return lib.createClient;
}

export function createDataClient(config) {
  const validated = validateLocalConfig(config);
  if (!validated.ok) {
    throw new AppError(validated.error, { code: 'CONFIG_INVALID' });
  }
  const cacheId = `${validated.url}::${validated.anonKey}`;
  if (cachedClient && cachedKey === cacheId) return cachedClient;
  const createClient = getCreateClient();
  cachedClient = createClient(validated.url, validated.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
    },
  });
  cachedKey = cacheId;
  return cachedClient;
}

export async function probeLocalAuth(url, fetchImpl = fetch) {
  const target = `${url.replace(/\/$/, '')}/auth/v1/health`;
  try {
    const response = await fetchImpl(target, { method: 'GET' });
    return {
      reachable: true,
      ok: response.ok,
      status: response.status,
      error: response.ok ? null : `Santé Auth HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      reachable: false,
      ok: false,
      status: null,
      error: `Stack locale injoignable sur ${url} : ${describeError(error, 'connexion refusée')}`,
    };
  }
}

export function resetDataClientCache() {
  cachedClient = null;
  cachedKey = null;
}

export function queryError(error, operation) {
  if (!error) return null;
  return new AppError(`${operation} : ${describeError(error)}`, { code: error.code ?? 'QUERY_FAILED', cause: error });
}
