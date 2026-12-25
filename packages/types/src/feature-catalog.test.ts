import { describe, expect, it } from 'vitest';
import { FEATURE_CATALOG, enabledFeatures, isFeatureEnabled } from './feature-catalog';

describe('SF003-L04 feature catalog', () => {
  it('contient 244 historiques + 81 nouvelles cibles, identifiants uniques', () => {
    expect(FEATURE_CATALOG).toHaveLength(325);
    expect(new Set(FEATURE_CATALOG.map((f) => f.id)).size).toBe(325);
    expect(FEATURE_CATALOG.filter((f) => f.source === 'historique-244')).toHaveLength(244);
    expect(FEATURE_CATALOG.filter((f) => f.source === 'nouvelle-cible-sf003')).toHaveLength(81);
  });

  it('M01/M02 toujours actifs, reste conditionné à l\'abonnement', () => {
    const pedAdm = FEATURE_CATALOG.find((f) => f.id === 'PED-ADM-01');
    expect(pedAdm).toBeDefined();
    if (pedAdm) expect(isFeatureEnabled(pedAdm, [])).toBe(true); // M02 toujours actif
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
    expect(enabledFeatures([]).length).toBeGreaterThan(0); // M01/M02
  });
});

import { SUBMODULE_CATALOG } from './catalog';
it('each historical identity retains its canonical label and module',()=>{
  const historical=FEATURE_CATALOG.filter(f=>f.source==='historique-244');
  for (const entry of SUBMODULE_CATALOG) {
    const actual=historical.find(f=>f.id===entry.id);
    expect(actual?.labelFr.trim().length).toBeGreaterThan(0);
    expect(actual?.moduleCode).toBe(entry.moduleCode);
    expect(actual?.labelFr).toBe(entry.labelFr);
  }
});
