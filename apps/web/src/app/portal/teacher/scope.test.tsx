import { resolveTeacherClassScope } from '@sms-pro/domain';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./lib', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./lib')>();
  return {
    ...actual,
    getTeacherPortalContext: vi.fn(),
    loadTeacherClassRoster: vi.fn(),
  };
});

import TeacherAttendancePage from './attendance/page';
import TeacherGradesPage from './grades/page';
import TeacherHomeworkPage from './homework/page';
import { getTeacherPortalContext, loadTeacherClassRoster } from './lib';
import TeacherPortalPage from './page';
import TeacherRosterPage from './roster/page';

const assignedClass = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
const otherClass = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
const assignedSubject = 'cccccccc-cccc-cccc-cccc-cccccccccccc';
const otherSubject = 'dddddddd-dddd-dddd-dddd-dddddddddddd';

function teacherContext(overrides: Record<string, unknown> = {}) {
  vi.mocked(getTeacherPortalContext).mockResolvedValue({
    school: { id: 'school', name: 'École', commercial_name: null },
    schools: [],
    years: [],
    activeYear: { id: 'year', label: '2026-2027', name: '2026-2027' },
    authorized: true,
    isManagement: false,
    user: { id: 'teacher' },
    db: { from: vi.fn() },
    assignedClasses: [{ id: assignedClass, name: '6A', level_name: '6ème' }],
    assignedSubjects: [{ id: assignedSubject, name: 'Maths' }],
    slots: [],
    roomNames: new Map(),
    scope: resolveTeacherClassScope({
      membershipClassIds: [assignedClass],
      membershipSubjectIds: [assignedSubject],
    }),
    ...overrides,
  } as unknown as Awaited<ReturnType<typeof getTeacherPortalContext>>);
}

describe('teacher portal assignment pages', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(loadTeacherClassRoster).mockResolvedValue([
      { id: 'student-1', first_name: 'Amina', last_name: 'Benali', student_number: 'A1' },
    ]);
  });

  it('shows an empty assignment state without demo classes', async () => {
    teacherContext({ assignedClasses: [], assignedSubjects: [], scope: resolveTeacherClassScope({}) });
    const html = renderToStaticMarkup(await TeacherPortalPage({ searchParams: Promise.resolve({ school: 'school' }) }));
    expect(html).toContain('Aucune classe ni matière affectée');
    expect(html).not.toContain('6A');
  });

  it('opens the assigned class roster from real enrollments', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherRosterPage({ searchParams: Promise.resolve({ school: 'school', class: assignedClass }) })
    );
    expect(loadTeacherClassRoster).toHaveBeenCalled();
    expect(html).toContain('Benali Amina');
    expect(html).toContain('Liste des élèves');
  });

  it('refuses a roster for a class outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherRosterPage({ searchParams: Promise.resolve({ school: 'school', class: otherClass }) })
    );
    expect(html).toContain('Classe non affectée');
    expect(loadTeacherClassRoster).not.toHaveBeenCalled();
  });

  it('refuses attendance for a class outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherAttendancePage({ searchParams: Promise.resolve({ school: 'school', class: otherClass }) })
    );
    expect(html).toContain('Classe non affectée');
    expect(loadTeacherClassRoster).not.toHaveBeenCalled();
  });

  it('refuses homework for a class outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherHomeworkPage({ searchParams: Promise.resolve({ school: 'school', class: otherClass }) })
    );
    expect(html).toContain('Classe non affectée');
  });

  it('refuses homework for a subject outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherHomeworkPage({
        searchParams: Promise.resolve({ school: 'school', class: assignedClass, subject: otherSubject }),
      })
    );
    expect(html).toContain('Matière non affectée');
  });

  it('refuses grades for a class outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherGradesPage({ searchParams: Promise.resolve({ school: 'school', class: otherClass }) })
    );
    expect(html).toContain('Classe non affectée');
  });

  it('refuses grades for a subject outside the assignment', async () => {
    teacherContext();
    const html = renderToStaticMarkup(
      await TeacherGradesPage({
        searchParams: Promise.resolve({ school: 'school', class: assignedClass, subject: otherSubject }),
      })
    );
    expect(html).toContain('Matière non affectée');
  });
});
