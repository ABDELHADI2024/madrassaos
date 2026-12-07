import { describe, expect, it } from 'vitest';
import { MobileIsolatedCache } from './cache';
import { isDeepLinkAllowedForRole, parseMobileDeepLink } from './deepLinks';
import { formatMad, getMobileLabels, getRoleLabel } from './i18n-mobile';

describe('LOT-15 Mobile Deep Links', () => {
  it('parses valid smspro:// deep links with subTab and UUID params', () => {
    const schoolId = '11111111-1111-4111-8111-111111111111';
    const studentId = '22222222-2222-4222-8222-222222222222';
    const parsed = parseMobileDeepLink(
      `smspro://pedagogy/grades?schoolId=${schoolId}&studentId=${studentId}`
    );
    expect(parsed).toEqual({
      tab: 'pedagogy',
      subTab: 'grades',
      schoolId,
      studentId,
    });
  });

  it('rejects unknown schemes, unknown tabs, and malformed UUIDs', () => {
    expect(parseMobileDeepLink('https://evil.example/finance')).toBeNull();
    expect(parseMobileDeepLink('smspro://admin-secret')).toBeNull();
    const parsed = parseMobileDeepLink('smspro://finance?schoolId=not-a-uuid');
    expect(parsed).toEqual({ tab: 'finance' });
  });

  it('enforces role-based authorization on finance deep links', () => {
    const financeTarget = { tab: 'finance' as const };
    expect(isDeepLinkAllowedForRole(financeTarget, 'parent')).toBe(true);
    expect(isDeepLinkAllowedForRole(financeTarget, 'staff')).toBe(true);
    expect(isDeepLinkAllowedForRole(financeTarget, 'student')).toBe(false);
    expect(isDeepLinkAllowedForRole(financeTarget, 'teacher')).toBe(false);
  });
});

describe('LOT-15 Mobile Isolated Cache', () => {
  it('isolates cached entries by user and wipes completely on account switch or logout', () => {
    const cache = new MobileIsolatedCache();
    cache.setActiveUser('user-a');
    cache.set('user-a', 'school-1', 'grades', [{ id: 'g1' }]);
    expect(cache.get('user-a', 'school-1', 'grades')).toEqual([{ id: 'g1' }]);
    expect(cache.get('user-b', 'school-1', 'grades')).toBeNull();

    // Account switch must wipe user-a data immediately
    cache.setActiveUser('user-b');
    expect(cache.size()).toBe(0);
    expect(cache.get('user-a', 'school-1', 'grades')).toBeNull();

    cache.set('user-b', 'school-2', 'messages', [{ id: 'm1' }]);
    cache.clearAll();
    expect(cache.size()).toBe(0);
  });
});

describe('LOT-15 Mobile i18n & MAD Currency Formatting', () => {
  it('formats MAD amounts from integer cents without float drift', () => {
    expect(formatMad(150050, 'fr')).toBe('1500,50 MAD');
    expect(formatMad(0, 'ar')).toBe('0.00 MAD');
    expect(formatMad(250000, 'en', 'MAD')).toBe('2500.00 MAD');
  });

  it('provides complete bilingual FR/AR/EN labels and role names', () => {
    expect(getMobileLabels('fr').tabs.pedagogy).toBe('Pédagogie');
    expect(getMobileLabels('ar').tabs.pedagogy).toBe('البيداغوجيا');
    expect(getRoleLabel('parent', 'ar')).toBe('ولي الأمر');
    expect(getRoleLabel('teacher', 'fr')).toBe('Enseignant');
  });
});
