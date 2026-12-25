const offers = ['Offres','saas_plans','name','code','price_cents','billing_cycle_months','max_students','is_active'] as const;
export const catalogs = {
  offers,plans:offers,
  agreements:['Accords commerciaux','saas_commercial_agreements','reference','status','agreed_amount_cents','currency_code','starts_on','ends_on'],
  payments:['Encaissements','saas_payments','reference','amount_cents','method','paid_at','saas_invoice_id'],
  invoices:['Factures','saas_invoices','invoice_number','status','amount_cents','paid_cents','period_start','period_end','school_id'],
  prospects:['Prospects','saas_prospects','school_name','stage','contact_name','contact_email','contact_phone','city'],
  subscriptions:['Abonnements','saas_subscriptions','status','starts_on','ends_on','auto_renew','school_id','plan_id'],
  support:['Assistance','saas_support_tickets','subject','priority','status','school_id','updated_at']
} as const;
export type Catalog = keyof typeof catalogs;
export function display(field:string, value:unknown,currency:unknown='MAD'){
  if(value==null || value==='')return '—';
  if(typeof value==='boolean')return value?'Oui':'Non';
  if(field.endsWith('_cents'))return (Number(value)/100).toLocaleString('fr-FR',{minimumFractionDigits:2})+' '+String(currency);
  return String(value);
}
