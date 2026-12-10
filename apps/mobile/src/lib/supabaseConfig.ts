/**
 * Validation pure (sans import React Native) de la configuration Supabase mobile.
 * Aucun fallback silencieux : une configuration invalide produit un message d'erreur explicite.
 */

/** Ancien projet Supabase : ne doit JAMAIS être utilisé. */
export const FORBIDDEN_SUPABASE_REFS = ['zgdjnaycsydohikejskk'] as const;

export type SupabaseConfigResult =
  | { ok: true; url: string; anonKey: string }
  | { ok: false; error: string };

function decodeJwtRole(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 3 || !parts[1]) return null;
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    if (typeof atob !== 'function') return null;
    const json = atob(padded);
    const payload = JSON.parse(json) as { role?: unknown };
    return typeof payload.role === 'string' ? payload.role : null;
  } catch {
    return null;
  }
}

export function validateSupabaseConfig(
  rawUrl: string | undefined,
  rawAnonKey: string | undefined
): SupabaseConfigResult {
  const url = (rawUrl ?? '').trim();
  const anonKey = (rawAnonKey ?? '').trim();
  const missing: string[] = [];
  if (!url) missing.push('EXPO_PUBLIC_SUPABASE_URL');
  if (!anonKey) missing.push('EXPO_PUBLIC_SUPABASE_ANON_KEY');
  if (missing.length > 0) {
    return {
      ok: false,
      error: `Configuration Supabase manquante : ${missing.join(', ')}. Définissez ces variables (fichier apps/mobile/.env pour Metro, variables d'environnement EAS pour les builds), puis relancez avec --clear.`,
    };
  }
  if (url.includes('placeholder') || anonKey.includes('placeholder')) {
    return { ok: false, error: 'Configuration Supabase invalide : valeur « placeholder » détectée.' };
  }
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { ok: false, error: 'EXPO_PUBLIC_SUPABASE_URL n\'est pas une URL valide.' };
  }
  if (parsed.protocol !== 'https:') {
    return { ok: false, error: 'EXPO_PUBLIC_SUPABASE_URL doit utiliser https.' };
  }
  const forbidden = FORBIDDEN_SUPABASE_REFS.find((ref) => parsed.hostname.startsWith(`${ref}.`));
  if (forbidden) {
    return { ok: false, error: 'EXPO_PUBLIC_SUPABASE_URL pointe vers un ancien projet Supabase interdit.' };
  }
  if (decodeJwtRole(anonKey) === 'service_role') {
    return {
      ok: false,
      error: 'EXPO_PUBLIC_SUPABASE_ANON_KEY contient une clé service_role : interdit dans une application mobile.',
    };
  }
  return { ok: true, url, anonKey };
}
