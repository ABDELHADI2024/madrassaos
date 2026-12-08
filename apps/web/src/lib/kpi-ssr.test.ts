import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Users } from 'lucide-react';
import { KpiCard } from '@sms-pro/ui';
import { describe, expect, it } from 'vitest';

describe('KPI server rendering', () => {
  it('does not introduce a client boundary for component-valued icons', () => {
    const source = readFileSync(resolve(process.cwd(), '../../packages/ui/src/kpi-card.tsx'), 'utf8');
    expect(source).not.toMatch(/^\s*['"]use client['"]/);
  });
  it('renders the icon and KPI on the server', () => {
    const html = renderToStaticMarkup(createElement(KpiCard, { icon: Users, label: 'Élèves', value: 12 }));
    expect(html).toContain('<svg');
    expect(html).toContain('Élèves');
    expect(html).toContain('12');
  });
});
