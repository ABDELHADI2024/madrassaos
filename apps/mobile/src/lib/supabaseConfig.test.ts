import { describe, expect, it } from 'vitest';
import { validateSupabaseConfig } from './supabaseConfig';

const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
const jwt = (role: string) => `${b64({ alg: 'HS256' })}.${b64({ role })}.sig`;

describe('validateSupabaseConfig', () => {
  it('refuse une configuration absente et nomme les variables manquantes', () => {
    const r = validateSupabaseConfig(undefined, '');
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.error).toContain('EXPO_PUBLIC_SUPABASE_URL');
      expect(r.error).toContain('EXPO_PUBLIC_SUPABASE_ANON_KEY');
    }
  });
  it('refuse les valeurs placeholder', () => {
    expect(validateSupabaseConfig('https://placeholder.supabase.co', jwt('anon')).ok).toBe(false);
    expect(validateSupabaseConfig('https://jnqxiggbzpbrbuydvlwf.supabase.co', 'placeholder-anon-key').ok).toBe(false);
  });
  it('refuse http et les URL invalides', () => {
    expect(validateSupabaseConfig('http://jnqxiggbzpbrbuydvlwf.supabase.co', jwt('anon')).ok).toBe(false);
    expect(validateSupabaseConfig('pas une url', jwt('anon')).ok).toBe(false);
  });
  it("refuse l'ancien projet Supabase interdit", () => {
    expect(validateSupabaseConfig('https://zgdjnaycsydohikejskk.supabase.co', jwt('anon')).ok).toBe(false);
  });
  it('refuse une clé service_role', () => {
    const r = validateSupabaseConfig('https://jnqxiggbzpbrbuydvlwf.supabase.co', jwt('service_role'));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toContain('service_role');
  });
  it('accepte une configuration DEV valide (clé anon)', () => {
    const r = validateSupabaseConfig('https://jnqxiggbzpbrbuydvlwf.supabase.co', jwt('anon'));
    expect(r.ok).toBe(true);
  });
  it('accepte une clé publishable non-JWT', () => {
    expect(validateSupabaseConfig('https://jnqxiggbzpbrbuydvlwf.supabase.co', 'sb_publishable_abc123').ok).toBe(true);
  });
});
