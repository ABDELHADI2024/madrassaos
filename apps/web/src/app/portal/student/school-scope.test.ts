vi.mock('@/lib/family-opening', () => ({ isFamilyPortalOpen: async () => true }));
import { beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('@/lib/school-context', () => ({ requireSchoolContext: vi.fn() }));
vi.mock('./actions', () => ({ createStudentRequest: vi.fn(), submitHomework: vi.fn() }));
import { requireSchoolContext } from '@/lib/school-context';
import StudentPortalPage from './page';
import StudentTimetablePage from './timetable/page';

describe('student identity school scope', () => {
  const query = { select: vi.fn(), eq: vi.fn(), maybeSingle: vi.fn() };
  const from = vi.fn();
  beforeEach(() => {
    vi.resetAllMocks();
    query.select.mockReturnValue(query);
    query.eq.mockReturnValue(query);
    query.maybeSingle.mockResolvedValue({ data: null, error: null });
    from.mockReturnValue(query);
  });
  function context(school: { id: string } | null) {
    vi.mocked(requireSchoolContext).mockResolvedValue({
      db: { from }, user: { id: 'user-1' }, school,
    } as unknown as Awaited<ReturnType<typeof requireSchoolContext>>);
  }
  for (const [name, page] of [['portal', StudentPortalPage], ['timetable', StudentTimetablePage]] as const) {
    it(name + ' scopes identity to the selected school', async () => {
      context({ id: 'school-2' });
      await page({ searchParams: Promise.resolve({ school: 'school-2' }) });
      expect(from).toHaveBeenCalledWith('students');
      expect(query.eq).toHaveBeenCalledWith('user_id', 'user-1');
      expect(query.eq).toHaveBeenCalledWith('school_id', 'school-2');
    });
    it(name + ' does not query students without an accessible school', async () => {
      context(null);
      await page({ searchParams: Promise.resolve({}) });
      expect(from).not.toHaveBeenCalled();
    });
  }
});
