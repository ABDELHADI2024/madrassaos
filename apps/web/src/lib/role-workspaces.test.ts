import { describe, expect, it } from 'vitest';
import { dashboardRole, workspaceLinks } from './role-workspaces';
describe('role workspace reference',()=>{
 it('selects distinct workspaces and preserves unknown roles',()=>{
  expect(dashboardRole(['director'])).toBe('director');
  expect(dashboardRole(['finance'])).toBe('finance');
  expect(dashboardRole(['surveillant_general'])).toBe('surveillance');
  expect(dashboardRole(['parent'])).toBeNull();
 });
 it('does not show links without permission or for disabled routes',()=>{
  expect(workspaceLinks('finance',()=>false,[])).toEqual([]);
  expect(workspaceLinks('finance',()=>true,['/school/finance'])).toEqual([]);
  expect(workspaceLinks('finance',()=>true,['/school/finance/cash']).some(x=>x.href.endsWith('/cash'))).toBe(false);
 });
});
