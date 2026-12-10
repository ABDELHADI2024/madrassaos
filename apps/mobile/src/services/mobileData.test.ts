import { beforeEach, describe, expect, it, vi } from 'vitest';

type Res = { data: unknown; error: { message: string } | null };
const tables: Record<string, Res> = {};

vi.mock('../lib/supabase', () => {
  const builder = (table: string) => {
    const b: Record<string, unknown> = {};
    for (const m of ['select', 'eq', 'in', 'order', 'limit']) b[m] = () => b;
    b.then = (resolve: (r: Res) => unknown) => resolve(tables[table] ?? { data: [], error: null });
    return b;
  };
  return { supabaseMobile: { from: (t: string) => builder(t) }, isSupabaseConfigured: true, supabaseConfigError: null };
});

import { fetchUserContext } from './mobileData';

const ok = (data: unknown): Res => ({ data, error: null });

describe('fetchUserContext', () => {
  beforeEach(() => {
    for (const k of Object.keys(tables)) delete tables[k];
    tables.schools = ok([{ id: 's1', name: 'École Recette A' }]);
    tables.guardians = ok([]);
    tables.students = ok([]);
    tables.platform_admins = ok([]);
    tables.enrollments = ok([]);
  });

  it('RÉGRESSION : une erreur de lecture des memberships est remontée, jamais ignorée', async () => {
    tables.memberships = { data: null, error: { message: 'column memberships.role does not exist' } };
    const res = await fetchUserContext('u1');
    expect(res.error).toContain('column memberships.role does not exist');
  });

  it('résout le rôle via memberships.role_id + school_roles.code', async () => {
    tables.memberships = ok([{ school_id: 's1', role_id: 'r-teacher', status: 'active' }]);
    tables.school_roles = ok([{ id: 'r-teacher', school_id: 's1', code: 'teacher' }]);
    const res = await fetchUserContext('u2');
    expect(res.error).toBeNull();
    expect(res.data.rolesBySchool['s1']).toEqual(['teacher']);
  });

  it('remonte une erreur de lecture de school_roles', async () => {
    tables.memberships = ok([{ school_id: 's1', role_id: 'r1', status: 'active' }]);
    tables.school_roles = { data: null, error: { message: 'permission denied for table school_roles' } };
    const res = await fetchUserContext('u3');
    expect(res.error).toContain('permission denied');
  });
});
