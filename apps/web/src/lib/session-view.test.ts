import { describe, expect, it } from 'vitest';
import { isAuthRateLimit } from './session-view';

describe('isAuthRateLimit (SMS-ARCH-027 T08)', () => {
  it('reconnaît le code Supabase over_request_rate_limit', () => {
    expect(isAuthRateLimit({ code: 'over_request_rate_limit', message: 'Request rate limit reached' })).toBe(true);
  });
  it('reconnaît un statut HTTP 429', () => {
    expect(isAuthRateLimit({ status: 429, message: 'Too Many Requests' })).toBe(true);
  });
  it('reconnaît un message rate limit', () => {
    expect(isAuthRateLimit({ message: 'Auth rate limit exceeded' })).toBe(true);
  });
  it('refuse les autres erreurs et null', () => {
    expect(isAuthRateLimit(null)).toBe(false);
    expect(isAuthRateLimit({ code: 'invalid_credentials', message: 'Invalid login credentials' })).toBe(false);
    expect(isAuthRateLimit({ code: 'session_not_found', message: 'Session not found' })).toBe(false);
  });
});
