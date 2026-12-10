import * as SecureStore from 'expo-secure-store';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { validateSupabaseConfig } from './supabaseConfig';

const SecureStoreAdapter = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch {
      // Ignore secure store errors on unsupported environments
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      // Ignore deletion errors
    }
  },
};

// Accès littéraux obligatoires : Expo n'inline les EXPO_PUBLIC_* qu'à cette condition.
const config = validateSupabaseConfig(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
);

export const isSupabaseConfigured: boolean = config.ok;
/** Message explicite affiché par l'application quand la configuration est invalide, sinon null. */
export const supabaseConfigError: string | null = config.ok ? null : config.error;

/**
 * Client Supabase mobile : clé publique anon + JWT utilisateur uniquement (jamais service_role).
 * Session persistée dans Expo SecureStore (Keychain / Keystore).
 * Si la configuration est invalide, AUCUN client n'est créé (plus de fallback placeholder) :
 * l'application affiche l'erreur et toute utilisation accidentelle lève une erreur explicite.
 */
const client: SupabaseClient | null = config.ok
  ? createClient(config.url, config.anonKey, {
      auth: {
        storage: SecureStoreAdapter,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

export const supabaseMobile: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    if (!client) {
      throw new Error(supabaseConfigError ?? 'Supabase non configuré.');
    }
    const value = Reflect.get(client, prop, client) as unknown;
    return typeof value === 'function' ? (value as (...a: unknown[]) => unknown).bind(client) : value;
  },
});
