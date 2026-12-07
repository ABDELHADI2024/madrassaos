export function validateAcademicYearDates(startsOn: string, endsOn: string): { valid: boolean; reason?: string } {
  const start = new Date(startsOn);
  const end = new Date(endsOn);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { valid: false, reason: 'INVALID_YEAR_DATES' };
  }
  if (end <= start) {
    return { valid: false, reason: 'END_BEFORE_START' };
  }
  return { valid: true };
}

export function hasClassCapacity(enrolledCount: number, capacity: number): boolean {
  return Number.isFinite(capacity) && capacity > 0 && enrolledCount < capacity;
}

const ADMISSION_TRANSITIONS: Record<string, readonly string[]> = {
  submitted: ['reviewing', 'waitlist', 'accepted', 'rejected'],
  reviewing: ['waitlist', 'accepted', 'rejected'],
  waitlist: ['reviewing', 'accepted', 'rejected'],
  accepted: ['waitlist', 'rejected'],
  rejected: ['reviewing'],
  converted: [],
};

export function canTransitionAdmissionStage(currentStage: string, nextStage: string): boolean {
  const allowed = ADMISSION_TRANSITIONS[currentStage];
  if (!allowed) return false;
  return allowed.includes(nextStage);
}

export interface StudentExportRow {
  studentNumber: string | null;
  lastName: string;
  firstName: string;
  birthDate: string | null;
  gender: string | null;
  guardianCount: number;
}

function neutralizeCsvCell(raw: string): string {
  const safe = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildStudentsExportCsv(rows: readonly StudentExportRow[]): string {
  const header = ['student_number', 'last_name', 'first_name', 'birth_date', 'gender', 'guardian_count'].join(',');
  const lines = rows.map((r) =>
    [
      neutralizeCsvCell(r.studentNumber ?? ''),
      neutralizeCsvCell(r.lastName),
      neutralizeCsvCell(r.firstName),
      neutralizeCsvCell(r.birthDate ?? ''),
      neutralizeCsvCell(r.gender ?? ''),
      String(r.guardianCount),
    ].join(',')
  );
  return [header, ...lines].join('\n');
}
