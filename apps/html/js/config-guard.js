/**
 * Garde de configuration : Supabase local uniquement.
 * Aucun hôte distant n'est accepté.
 */

export const EXPECTED_LOCAL_URL = 'http://127.0.0.1:54321';

const FORBIDDEN_HOST_MARKERS = [
  'supabase.co',
  'kvncfhvalheiyahyrlzd',
  'jnqxiggbzpbrbuydvlwf',
];

export function isPlaceholderKey(anonKey) {
  if (!anonKey || typeof anonKey !== 'string') return true;
  const trimmed = anonKey.trim();
  return (
    trimmed.length < 20 ||
    trimmed === 'REPLACE_WITH_LOCAL_ANON_KEY' ||
    trimmed.includes('REPLACE_WITH')
  );
}

export function normalizeLocalUrl(url) {
  if (!url || typeof url !== 'string') return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'http:') return null;
    if (parsed.hostname !== '127.0.0.1' && parsed.hostname !== 'localhost') return null;
    if (parsed.port && parsed.port !== '54321') return null;
    if (!parsed.port && parsed.hostname) {
      // URL sans port explicite : refuser, le port local attendu est 54321.
      return null;
    }
    return `${parsed.protocol}//${parsed.hostname}:${parsed.port}`;
  } catch {
    return null;
  }
}

export function validateLocalConfig(config) {
  if (!config || typeof config !== 'object') {
    return { ok: false, error: 'Configuration locale absente. Copier config.example.js vers config.local.js.' };
  }
  const url = typeof config.url === 'string' ? config.url.trim() : '';
  const anonKey = typeof config.anonKey === 'string' ? config.anonKey.trim() : '';
  const lowered = url.toLowerCase();
  for (const marker of FORBIDDEN_HOST_MARKERS) {
    if (lowered.includes(marker)) {
      return { ok: false, error: `Hôte distant refusé (${marker}). Le socle n'accepte que ${EXPECTED_LOCAL_URL}.` };
    }
  }
  const normalized = normalizeLocalUrl(url);
  if (!normalized) {
    return {
      ok: false,
      error: `URL locale invalide. Attendu ${EXPECTED_LOCAL_URL} (ou http://localhost:54321). Reçu : ${url || '(vide)'}.`,
    };
  }
  if (isPlaceholderKey(anonKey)) {
    return {
      ok: false,
      error: 'Clé anon locale absente ou encore à l’état d’exemple. Renseigner la clé de `supabase status` dans config.local.js.',
    };
  }
  return { ok: true, url: normalized, anonKey };
}

export function readBrowserConfig(globalObject = globalThis) {
  const missing = globalObject.SMS_PRO_CONFIG_MISSING === true;
  const config = globalObject.SMS_PRO_LOCAL_CONFIG;
  if (missing || !config) {
    return {
      ok: false,
      error: 'Fichier config.local.js introuvable. Copier config.example.js vers config.local.js (non versionné).',
    };
  }
  return validateLocalConfig(config);
}
