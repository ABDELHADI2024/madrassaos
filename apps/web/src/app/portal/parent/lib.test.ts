import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/supabase/server', () => ({ createSupabaseServerClient: vi.fn() }));
vi.mock('next/navigation', () => ({
  redirect: (url: string) => {
    throw new Error(url);
  },
}));

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { getParentPortalContext, isParentLinkedToStudent } from './lib';

type Row = Record<string, unknown>;

function createQuery(rows: Row[]) {
  const filters: Array<(row: Row) => boolean> = [];
  const apply = () => rows.filter((row) => filters.every((fn) => fn(row)));
  const q: {
    select: ReturnType<typeof vi.fn>;
    eq: ReturnType<typeof vi.fn>;
    in: ReturnType<typeof vi.fn>;
    order: ReturnType<typeof vi.fn>;
    limit: ReturnType<typeof vi.fn>;
    maybeSingle: ReturnType<typeof vi.fn>;
    then: (resolve: (value: { data: Row[]; error: null }) => unknown) => Promise<unknown>;
  } = {
    select: vi.fn(),
    eq: vi.fn(),
    in: vi.fn(),
    order: vi.fn(),
    limit: vi.fn(),
    maybeSingle: vi.fn(),
    then: (resolve) => Promise.resolve(resolve({ data: apply(), error: null })),
  };
  q.select.mockReturnValue(q);
  q.eq.mockImplementation((column: string, value: unknown) => {
    filters.push((row) => row[column] === value);
    return q;
  });
  q.in.mockImplementation((column: string, values: unknown[]) => {
    filters.push((row) => values.includes(row[column]));
    return q;
  });
  q.order.mockReturnValue(q);
  q.limit.mockReturnValue(q);
  q.maybeSingle.mockImplementation(async () => ({ data: apply()[0] ?? null, error: null }));
  return q;
}

function mockClient(tables: Record<string, Row[]>, options?: { admin?: boolean; familiesOpen?: boolean }) {
  const from = vi.fn((table: string) => createQuery(tables[table] ?? []));
  vi.mocked(createSupabaseServerClient).mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'parent-1' } } }) },
    from,
    rpc: vi.fn(async (fn: string) => {
      if (fn === 'is_platform_admin') return { data: options?.admin === true, error: null };
      if (fn === 'school_families_available') return { data: options?.familiesOpen !== false, error: null };
      return { data: null, error: null };
    }),
  } as unknown as Awaited<ReturnType<typeof createSupabaseServerClient>>);
  return from;
}

const ownStudent = {
  id: 'stu-own',
  school_id: 'sch-1',
  first_name: 'Amina',
  last_name: 'Alami',
  student_number: 'S1',
  class_id: 'cls-1',
  status: 'active',
  parent_user_id: 'parent-1',
};

const sibling = {
  id: 'stu-sib',
  school_id: 'sch-1',
  first_name: 'Youssef',
  last_name: 'Alami',
  student_number: 'S2',
  class_id: 'cls-1',
  status: 'active',
  parent_user_id: null,
};

const foreign = {
  id: 'stu-foreign',
  school_id: 'sch-2',
  first_name: 'Sara',
  last_name: 'Benali',
  student_number: 'S9',
  class_id: 'cls-9',
  status: 'active',
  parent_user_id: 'other-parent',
};

describe('parent portal child scoping', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('lists only children linked by guardian, parent_user_id or active relationship', async () => {
    mockClient({
      guardians: [{ id: 'g1', school_id: 'sch-1', user_id: 'parent-1' }],
      student_guardians: [
        {
          student_id: 'stu-sib',
          school_id: 'sch-1',
          guardian_id: 'g1',
          students: sibling,
        },
      ],
      students: [ownStudent, sibling, foreign],
      guardian_relationships: [],
      schools: [{ id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M14'] }],
    });

    const ctx = await getParentPortalContext();
    expect(ctx.children.map((c) => c.id).sort()).toEqual(['stu-own', 'stu-sib']);
    expect(ctx.children.some((c) => c.id === 'stu-foreign')).toBe(false);
    expect(ctx.selectedChild?.id).toBe('stu-own');
  });

  it('rejects a forged student id and keeps an authorized child selected', async () => {
    mockClient({
      guardians: [],
      student_guardians: [],
      students: [ownStudent, foreign],
      guardian_relationships: [],
      schools: [{ id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M14'] }],
    });

    const ctx = await getParentPortalContext('stu-foreign');
    expect(ctx.unauthorizedRequest).toBe(true);
    expect(ctx.selectedChild?.id).toBe('stu-own');
    expect(ctx.children.map((c) => c.id)).toEqual(['stu-own']);
  });

  it('drops a guardian link whose student belongs to another school', async () => {
    mockClient({
      guardians: [{ id: 'g1', school_id: 'sch-1', user_id: 'parent-1' }],
      student_guardians: [
        {
          student_id: 'stu-foreign',
          school_id: 'sch-1',
          guardian_id: 'g1',
          students: foreign,
        },
      ],
      students: [foreign],
      guardian_relationships: [],
      schools: [
        { id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M14'] },
        { id: 'sch-2', name: 'École B', commercial_name: 'École B', enabled_modules: ['M14'] },
      ],
    });

    const ctx = await getParentPortalContext();
    expect(ctx.children).toEqual([]);
    expect(ctx.selectedChild).toBeNull();
  });

  it('hides children when M14 is not subscribed and the caller is not a platform admin', async () => {
    mockClient(
      {
        guardians: [],
        student_guardians: [],
        students: [ownStudent],
        guardian_relationships: [],
        schools: [{ id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M01'] }],
      },
      { admin: false }
    );

    const ctx = await getParentPortalContext('stu-own');
    expect(ctx.moduleBlocked).toBe(true);
    expect(ctx.children).toEqual([]);
    expect(ctx.selectedChild).toBeNull();
  });

  it('does not invent a parent-portal bypass that lists every student for a platform admin', async () => {
    mockClient(
      {
        guardians: [],
        student_guardians: [],
        students: [ownStudent, foreign],
        guardian_relationships: [],
        schools: [
          { id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M01'] },
          { id: 'sch-2', name: 'École B', commercial_name: 'École B', enabled_modules: ['M01'] },
        ],
      },
      { admin: true }
    );

    const ctx = await getParentPortalContext();
    expect(ctx.isPlatformAdmin).toBe(true);
    expect(ctx.children.map((c) => c.id)).toEqual(['stu-own']);
    expect(ctx.children.some((c) => c.id === 'stu-foreign')).toBe(false);
  });

  it('accepts an active guardian_relationships link for the current user', async () => {
    mockClient({
      guardians: [],
      student_guardians: [],
      students: [sibling],
      guardian_relationships: [
        {
          student_id: 'stu-sib',
          school_id: 'sch-1',
          guardian_user_id: 'parent-1',
          is_active: true,
          students: sibling,
        },
      ],
      schools: [{ id: 'sch-1', name: 'École A', commercial_name: 'École A', enabled_modules: ['M14'] }],
    });

    const ctx = await getParentPortalContext('stu-sib');
    expect(ctx.unauthorizedRequest).toBe(false);
    expect(ctx.selectedChild?.id).toBe('stu-sib');
  });

  it('denies mutation linkage for a student outside the parent school', async () => {
    const from = mockClient({
      students: [foreign],
      guardians: [{ id: 'g1', school_id: 'sch-1', user_id: 'parent-1' }],
      student_guardians: [],
      guardian_relationships: [],
    });
    const db = await createSupabaseServerClient();
    await expect(isParentLinkedToStudent(db, 'parent-1', 'sch-1', 'stu-foreign')).resolves.toBe(false);
    expect(from).toHaveBeenCalledWith('students');
  });
});
