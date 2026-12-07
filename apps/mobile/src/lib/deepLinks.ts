import type { DeepLinkTarget, MobileRole, MobileTabKey, PedagogySubTab } from './types';

const ALLOWED_TABS: ReadonlySet<string> = new Set<MobileTabKey>([
  'home',
  'pedagogy',
  'messages',
  'finance',
  'context',
]);

const ALLOWED_SUBTABS: ReadonlySet<string> = new Set<PedagogySubTab>([
  'grades',
  'homework',
  'timetable',
  'attendance',
]);

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Parses a deep link such as:
 *   smspro://pedagogy/grades?schoolId=<uuid>&studentId=<uuid>
 *   smspro://finance?schoolId=<uuid>
 * Returns null if scheme or target is invalid.
 */
export function parseMobileDeepLink(rawUrl: string): DeepLinkTarget | null {
  if (!rawUrl || !rawUrl.startsWith('smspro://')) {
    return null;
  }

  try {
    const withoutScheme = rawUrl.slice('smspro://'.length);
    const [pathPart, queryPart] = withoutScheme.split('?');
    const segments = (pathPart ?? '')
      .split('/')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    const tabCandidate = segments[0] ?? 'home';
    if (!ALLOWED_TABS.has(tabCandidate)) {
      return null;
    }

    const result: DeepLinkTarget = {
      tab: tabCandidate as MobileTabKey,
    };

    const subTabCandidate = segments[1];
    if (result.tab === 'pedagogy' && subTabCandidate && ALLOWED_SUBTABS.has(subTabCandidate)) {
      result.subTab = subTabCandidate as PedagogySubTab;
    }

    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const schoolId = params.get('schoolId');
      const studentId = params.get('studentId');
      if (schoolId && UUID_REGEX.test(schoolId)) {
        result.schoolId = schoolId;
      }
      if (studentId && UUID_REGEX.test(studentId)) {
        result.studentId = studentId;
      }
    }

    return result;
  } catch {
    return null;
  }
}

/**
 * Enforces role-based access on deep links:
 * - Finance tab is only accessible to parent or staff roles (never student or teacher-only).
 */
export function isDeepLinkAllowedForRole(target: DeepLinkTarget, role: MobileRole): boolean {
  if (target.tab === 'finance') {
    return role === 'parent' || role === 'staff';
  }
  return true;
}
