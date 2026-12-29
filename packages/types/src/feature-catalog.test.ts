import { describe, expect, it } from 'vitest';
import { FEATURE_CATALOG, enabledFeatures, isFeatureEnabled } from './feature-catalog';

describe('SF003-L04 feature catalog', () => {
  it('contient 244 historiques + 81 nouvelles cibles, identifiants uniques', () => {
    expect(FEATURE_CATALOG).toHaveLength(325);
    expect(new Set(FEATURE_CATALOG.map((f) => f.id)).size).toBe(325);
    expect(FEATURE_CATALOG.filter((f) => f.source === 'historique-244')).toHaveLength(244);
    expect(FEATURE_CATALOG.filter((f) => f.source === 'nouvelle-cible-sf003')).toHaveLength(81);
  });

  it('M01 et M02 suivent enabled_modules comme les autres interrupteurs', () => {
    const pedAdm = FEATURE_CATALOG.find((f) => f.id === 'PED-ADM-01');
    expect(pedAdm).toBeDefined();
    if (pedAdm) {
      expect(isFeatureEnabled(pedAdm, [])).toBe(false);
      expect(isFeatureEnabled(pedAdm, ['M02'])).toBe(true);
    }
    const students = FEATURE_CATALOG.find((f) => f.id === 'PED-STU-01');
    expect(students).toBeDefined();
    if (students) {
      expect(isFeatureEnabled(students, ['M03'])).toBe(false);
      expect(isFeatureEnabled(students, ['M01'])).toBe(true);
    }
    const fin = FEATURE_CATALOG.find((f) => f.id === 'FIN-INV-01');
    expect(fin).toBeDefined();
    if (fin) {
      expect(isFeatureEnabled(fin, [])).toBe(false); // M05 requis
      expect(isFeatureEnabled(fin, ['M05'])).toBe(true);
    }
  });

  it('enabledFeatures filtre sans doublon', () => {
    const all = enabledFeatures(['M01', 'M02', 'M03', 'M04', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10', 'M11', 'M12', 'M13', 'M14']);
    expect(all.length).toBeLessThanOrEqual(FEATURE_CATALOG.length);
    expect(enabledFeatures([]).every((f) => f.platformModules.length === 0)).toBe(true);
  });
});
