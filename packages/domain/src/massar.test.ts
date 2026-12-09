import { describe, expect, it } from 'vitest';
import { previewMassarImport, neutralizeSpreadsheetCell } from './massar';

const row = { rowNumber: 2, externalId: 'EXT-1', massarCode: 'M1', firstName: 'Test', lastName: 'Student', classCode: 'A', parentRef: 'P1' };

describe('Massar import preview contract', () => {
  it('rejects missing identity in strict mode', () => {
    const result = previewMassarImport([{ ...row, externalId: '', massarCode: '' }], new Map(), 'strict');
    expect(result.canCommit).toBe(false);
    expect(result.errors.map(e => e.code)).toEqual(['MISSING_EXTERNAL_ID']);
  });
  it('rejects duplicate external identity', () => {
    const result = previewMassarImport([row, { ...row, rowNumber: 3 }], new Map(), 'strict');
    expect(result.canCommit).toBe(false);
    expect(result.validRows).toHaveLength(1);
    expect(result.errors.map(e => e.code)).toEqual(['DUPLICATE_IN_FILE']);
  });
  it('rejects divergent parent reference', () => {
    const result = previewMassarImport([row], new Map([['EXT-1', { parentRef: 'P2' }]]), 'partial');
    expect(result.canCommit).toBe(false);
    expect(result.errors.map(e => e.code)).toEqual(['DIVERGENT_PARENT_REF']);
  });
  it('allows only valid rows in partial mode', () => {
    const result = previewMassarImport([row, { ...row, rowNumber: 3, externalId: 'EXT-2', firstName: '' }], new Map(), 'partial');
    expect(result.canCommit).toBe(true);
    expect(result.validRows).toEqual([row]);
    expect(result.errors.map(e => e.code)).toEqual(['MISSING_REQUIRED_FIELDS']);
  });
  it('does not authorize empty imports', () => {
    for (const mode of ['strict', 'partial'] as const) expect(previewMassarImport([], new Map(), mode).canCommit).toBe(false);
  });
  it.each(['=1+1', '+1', '-1', '@SUM(A1)', '\t=1', '\r=1'])('neutralizes spreadsheet prefix %j', value => {
    expect(neutralizeSpreadsheetCell(value)).toBe("'" + value);
  });
});
