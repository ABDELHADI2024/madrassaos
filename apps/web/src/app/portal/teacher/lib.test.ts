import { resolveTeacherClassScope } from '@sms-pro/domain';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/school-context', () => ({ requireSchoolContext: vi.fn() }));
vi.mock('@/lib/rbac', () => ({ getEffectivePermissionsForUser: vi.fn() }));
vi.mock('@/lib/module-guard', () => ({ requireSchoolModule: vi.fn() }));

import { requireSchoolModule } from '@/lib/module-guard';
import { getEffectivePermissionsForUser } from '@/lib/rbac';
import { requireSchoolContext } from '@/lib/school-context';
import {
  filterTeacherAssignedSubjects,
  getTeacherPortalContext,
  loadTeacherMessageRecipients,
  resolveTeacherClassSelection,
  restrictTeacherScopeToClassIds,
} from './lib';

const assignedClass = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
const otherClass = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
const assignedSubject = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
const otherSubject = 'dddddddd-dddd-dddd-dddd-dddddddddddd';

function thenableQuery(result: { data: unknown }) {
  const q: Record<string, unknown> = {};
  const self = () => q;
  for (const method of ['select', 'eq', 'in', 'order', 'neq', 'limit']) {
    q[method] = vi.fn(self);
  }
  q.then = (resolve: (value: unknown) => unknown) => Promise.resolve({ data: result.data, error: null }).then(resolve);
  return q;
}

describe('teacher assignment helpers', () => {
  it('keeps only subjects present in the teacher scope', () => {
    const scope = resolveTeacherClassScope({
      membershipClassIds: [assignedClass],
      membershipSubjectIds: [assignedSubject],
    });
    expect(
      filterTeacherAssignedSubjects(
        [
          { id: assignedSubject, name: 'Maths' },
          { id: otherSubject, name: 'Physique' },
        ],
        scope,
        false
      )
    ).toEqual([{ id: assignedSubject, name: 'Maths' }]);
  });

  it('returns no subjects when the teacher has an empty assignment', () => {
    const scope = resolveTeacherClassScope({});
    expect(
      filterTeacherAssignedSubjects([{ id: assignedSubject, name: 'Maths' }], scope, false)
    ).toEqual([]);
  });

  it('refuses a requested class that is not assigned', () => {
    expect(
      resolveTeacherClassSelection([{ id: assignedClass, name: '6A', level_name: null }], otherClass)
    ).toEqual({ selected: null, denied: true });
  });

  it('drops scoped classes that are not in the visible year list', () => {
    const scope = resolveTeacherClassScope({
      membershipClassIds: [assignedClass, otherClass],
      membershipSubjectIds: [assignedSubject],
    });
    const restricted = restrictTeacherScopeToClassIds(scope, new Set([assignedClass]));
    expect(restricted.classIds).toEqual([assignedClass]);
    expect(restricted.subjectIdsByClass.has(otherClass)).toBe(false);
  });
});

describe('getTeacherPortalContext assignment loading', () => {
  const tables: Record<string, { data: unknown }> = {};

  beforeEach(() => {
    vi.resetAllMocks();
    tables.memberships = {
      data: [{ assigned_class_ids: [assignedClass], assigned_subject_ids: [assignedSubject] }],
    };
    tables.class_subject_coefficients = { data: [] };
    tables.timetable_slots = { data: [] };
    tables.classes = { data: [{ id: assignedClass, name: '6A', level_name: '6ème' }] };
    tables.subjects = {
      data: [
        { id: assignedSubject, name: 'Maths' },
        { id: otherSubject, name: 'Physique' },
      ],
    };
    tables.rooms = { data: [] };

    vi.mocked(requireSchoolModule).mockResolvedValue({} as Awaited<ReturnType<typeof requireSchoolModule>>);
    vi.mocked(getEffectivePermissionsForUser).mockResolvedValue({
      isPrivileged: false,
      roleCodes: ['teacher'],
      permissions: new Set(),
      role: 'teacher',
    });
    vi.mocked(requireSchoolContext).mockResolvedValue({
      db: {
        from: vi.fn((table: string) => thenableQuery(tables[table] ?? { data: [] })),
      },
      user: { id: 'teacher' },
      school: { id: 'school', name: 'École', commercial_name: null, enabled_modules: ['M03'] },
      schools: [],
      years: [],
      activeYear: { id: 'year' },
      isPlatformAdmin: false,
      isOwner: false,
    } as unknown as Awaited<ReturnType<typeof requireSchoolContext>>);
  });

  it('guards the portal with module M03 and returns only assigned classes and subjects', async () => {
    const ctx = await getTeacherPortalContext('school', 'year');
    expect(requireSchoolModule).toHaveBeenCalledWith('M03', 'school');
    expect(ctx.assignedClasses.map((cls) => cls.id)).toEqual([assignedClass]);
    expect(ctx.assignedSubjects.map((subject) => subject.id)).toEqual([assignedSubject]);
    expect(ctx.scope.classIds).toEqual([assignedClass]);
  });

  it('returns an empty assignment instead of demo classes', async () => {
    tables.memberships = { data: [{ assigned_class_ids: [], assigned_subject_ids: [] }] };
    tables.classes = { data: [] };
    const ctx = await getTeacherPortalContext('school', 'year');
    expect(ctx.assignedClasses).toEqual([]);
    expect(ctx.assignedSubjects).toEqual([]);
    expect(ctx.scope.classIds).toEqual([]);
  });
});

describe('teacher message recipients', () => {
  it('keeps direction staff and guardians of assigned students, and drops other teachers', async () => {
    const teacherId = 'teacher-user';
    const directorId = 'director-user';
    const otherTeacherId = 'other-teacher';
    const guardianId = 'guardian-user';
    const studentId = 'student-1';

    const tables: Record<string, { data: unknown }> = {
      memberships: {
        data: [
          {
            user_id: directorId,
            profiles: { full_name: 'Direction', email: 'dir@example.test' },
            school_roles: { code: 'director', label: 'Direction' },
          },
          {
            user_id: otherTeacherId,
            profiles: { full_name: 'Autre enseignant', email: 't@example.test' },
            school_roles: { code: 'teacher', label: 'Enseignant' },
          },
        ],
      },
      enrollments: {
        data: [
          {
            student_id: studentId,
            students: { id: studentId, first_name: 'Amina', last_name: 'Benali', parent_user_id: null },
          },
        ],
      },
      student_guardians: {
        data: [{ student_id: studentId, guardians: { user_id: guardianId, full_name: 'Samira Benali' } }],
      },
      guardian_relationships: { data: [] },
    };

    const db = {
      from: vi.fn((table: string) => thenableQuery(tables[table] ?? { data: [] })),
    };

    const recipients = await loadTeacherMessageRecipients({
      school: { id: 'school' },
      user: { id: teacherId },
      authorized: true,
      isManagement: false,
      activeYear: { id: 'year' },
      assignedClasses: [{ id: assignedClass, name: '6A', level_name: null }],
      db,
    } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);

    expect(recipients.map((recipient) => recipient.userId).sort()).toEqual([directorId, guardianId].sort());
    expect(recipients.some((recipient) => recipient.userId === otherTeacherId)).toBe(false);
  });
});
