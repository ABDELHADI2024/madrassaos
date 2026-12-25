import {describe,expect,it} from 'vitest';
import {catalogs,display} from './catalog';
describe('SaaS',()=>{
 it('uses commercial agreements',()=>expect(catalogs.agreements[1]).toBe('saas_commercial_agreements'));
 it('links payments to SaaS invoices',()=>expect(catalogs.payments).toContain('saas_invoice_id'));
 it('preserves zero amounts',()=>expect(display('price_cents',0)).toBe('0,00 MAD'));
 it('distinguishes missing amounts',()=>expect(display('amount_cents',null)).toBe('—'));
 it('uses agreement currency',()=>expect(display('agreed_amount_cents',123,'EUR')).toBe('1,23 EUR'));
});
