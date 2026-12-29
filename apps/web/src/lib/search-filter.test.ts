import { describe, expect, it } from 'vitest';
import { sanitizeIlikeTerm } from './search-filter';

describe('sanitizeIlikeTerm', () => {
  it('rejects short or empty terms', () => {
    expect(sanitizeIlikeTerm('')).toBeNull();
    expect(sanitizeIlikeTerm('a')).toBeNull();
    expect(sanitizeIlikeTerm('  x ')).toBeNull();
  });

  it('keeps a normal name or matricule', () => {
    expect(sanitizeIlikeTerm('Benali')).toBe('Benali');
    expect(sanitizeIlikeTerm('LOC-A-001')).toBe('LOC-A-001');
  });

  it('strips PostgREST filter separators and wildcards', () => {
    expect(sanitizeIlikeTerm('ali,id.eq.1')).toBe('ali id eq 1');
    expect(sanitizeIlikeTerm('%admin%')).toBe('admin');
    expect(sanitizeIlikeTerm('nom_(test)')).toBe('nom test');
  });
});
