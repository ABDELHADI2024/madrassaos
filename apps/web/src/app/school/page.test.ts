import { describe, expect, it, vi } from 'vitest';
vi.mock('next/navigation', () => ({
  redirect: (url: string) => { throw new Error(url); },
}));
import SchoolPage from './page';

describe('school root redirect', () => {
  it.each([
    [{}, '/school/dashboard'],
    [{ school: 's1' }, '/school/dashboard?school=s1'],
    [{ year: 'y1' }, '/school/dashboard?year=y1'],
    [{ school: 's&1', year: 'y 1' }, '/school/dashboard?school=s%261&year=y+1'],
  ])('preserves context %j', async (params, expected) => {
    await expect(SchoolPage({ searchParams: Promise.resolve(params) })).rejects.toThrow(expected);
  });
});
