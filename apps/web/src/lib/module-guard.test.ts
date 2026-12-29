import { describe, expect, it } from 'vitest';
import { resolveModuleForPath } from './module-guard';

describe('resolveModuleForPath', () => {
  it('maps core school routes to commercial switches', () => {
    expect(resolveModuleForPath('/school/students')).toBe('M01');
    expect(resolveModuleForPath('/school/admissions')).toBe('M02');
    expect(resolveModuleForPath('/school/admissions/enrollments')).toBe('M02');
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
