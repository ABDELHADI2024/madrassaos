import {describe,it,expect} from 'vitest';
import {availableDashboardRoles,dashboardRole} from './role-workspaces';
describe('cumulative role workspaces',()=>{it('allows switching only between assigned reference roles',()=>{expect(availableDashboardRoles(['director','finance'])).toEqual(['director','finance']);expect(dashboardRole(['director','finance'],'finance')).toBe('finance');expect(dashboardRole(['finance'],'director')).toBe('finance');});it('does not create a role from a URL parameter',()=>{expect(dashboardRole(['staff'],'director')).toBeNull();});});
