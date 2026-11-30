import { describe, expect, it } from 'vitest';
import { dictionaries, getDirection } from './index';

describe('i18n FR / AR RTL / EN', () => {
  it('returns RTL for Arabic and LTR for French/English', () => {
    expect(getDirection('ar')).toBe('rtl');
    expect(getDirection('fr')).toBe('ltr');
    expect(getDirection('en')).toBe('ltr');
  });

  it('has matching top-level and nested keys across all 3 locales', () => {
    const frKeys = Object.keys(dictionaries.fr);
    expect(Object.keys(dictionaries.ar)).toEqual(frKeys);
    expect(Object.keys(dictionaries.en)).toEqual(frKeys);
    for (const section of frKeys as (keyof typeof dictionaries.fr)[]) {
      expect(Object.keys(dictionaries.ar[section])).toEqual(Object.keys(dictionaries.fr[section]));
      expect(Object.keys(dictionaries.en[section])).toEqual(Object.keys(dictionaries.fr[section]));
    }
  });
});
