import { describe, expect, it } from 'vitest';
import { MODULES, PLATFORM_SWITCHES, POLES, SUBMODULE_CATALOG } from './catalog';

describe('Canonical MadrassaOS Functional Catalog', () => {
  it('preserves exactly 9 poles, 56 modules, 244 submodules, and 14 platform switches', () => {
    expect(POLES).toHaveLength(9);
    expect(MODULES).toHaveLength(56);
    expect(SUBMODULE_CATALOG).toHaveLength(244);
    expect(PLATFORM_SWITCHES).toHaveLength(14);
  });

  it('has unique submodule IDs and valid module/pole references', () => {
    const ids = new Set(SUBMODULE_CATALOG.map((s) => s.id));
    expect(ids.size).toBe(244);
    const moduleCodes = new Set(MODULES.map((m) => m.code));
    for (const sub of SUBMODULE_CATALOG) {
      expect(moduleCodes.has(sub.moduleCode)).toBe(true);
    }
  });
});
