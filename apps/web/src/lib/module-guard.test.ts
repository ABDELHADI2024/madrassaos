import { describe, expect, it } from 'vitest';
import { resolveModuleForPath } from './module-guard';

describe('resolveModuleForPath', () => {
  it('maps core school routes to commercial switches', () => {
    expect(resolveModuleForPath('/school/students')).toBe('M01');
    expect(resolveModuleForPath('/school/students/550e8400-e29b-41d4-a716-446655440010')).toBe('M01');
    expect(resolveModuleForPath('/school/admissions')).toBe('M02');
    expect(resolveModuleForPath('/school/admissions/enrollments')).toBe('M02');
    expect(resolveModuleForPath('/school/admissions/550e8400-e29b-41d4-a716-446655440002')).toBe('M02');
    expect(resolveModuleForPath('/school/academics/classes')).toBe('M03');
  });

  it('maps family and staff portals', () => {
    expect(resolveModuleForPath('/portal/parent')).toBe('M14');
    expect(resolveModuleForPath('/portal/parent/bulletins')).toBe('M14');
    expect(resolveModuleForPath('/portal/student')).toBe('M14');
    expect(resolveModuleForPath('/portal/student/timetable')).toBe('M14');
    expect(resolveModuleForPath('/portal/teacher')).toBe('M03');
    expect(resolveModuleForPath('/portal/teacher/grades')).toBe('M03');
  });

  it('does not invent a module for unrelated paths', () => {
    expect(resolveModuleForPath('/school/dashboard')).toBeNull();
    expect(resolveModuleForPath('/platform')).toBeNull();
  });
});

describe('M01 M02 subscription', () => {
  it('requires the school enabled_modules list', async () => {
    const { isModuleSubscribed } = await import('@sms-pro/domain');
    expect(isModuleSubscribed(['M01', 'M02'], 'M01')).toBe(true);
    expect(isModuleSubscribed(['M02'], 'M01')).toBe(false);
    expect(isModuleSubscribed(['M01'], 'M02')).toBe(false);
  });
});
