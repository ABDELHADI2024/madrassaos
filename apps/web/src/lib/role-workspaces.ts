export type DashboardRole = 'director' | 'finance' | 'surveillance';
export function availableDashboardRoles(codes: readonly string[]): DashboardRole[] {
  const result: DashboardRole[] = [];
  if (codes.some(c => ['director','owner','super_admin'].includes(c))) result.push('director');
  if (codes.includes('finance')) result.push('finance');
  if (codes.some(c => ['surveillant_general','surveillant'].includes(c))) result.push('surveillance');
  return result;
}
export function dashboardRole(codes: readonly string[], requested?: string): DashboardRole | null {
  const available = availableDashboardRoles(codes);
  const selected = available.find(role => role === requested);
  if (selected) return selected;
  if (codes.some(c => ['director','owner','super_admin'].includes(c))) return 'director';
  if (codes.includes('finance')) return 'finance';
  if (codes.some(c => ['surveillant_general','surveillant'].includes(c))) return 'surveillance';
  return null;
}
export const ROLE_WORKSPACES = {
  director: { title: 'Direction', description: 'Piloter les effectifs, la pédagogie et les décisions de votre établissement.', links: [
    {label:'Admissions',href:'/school/admissions',permission:'admissions.read'},
    {label:'Élèves et familles',href:'/school/students',permission:'students.read'},
    {label:'Classes et matières',href:'/school/academics/classes',permission:'academics.read'},
    {label:'Vie scolaire',href:'/school/attendance',permission:'attendance.read'},
    {label:'Finance scolaire',href:'/school/finance',permission:'finance.read'},
    {label:'Gouvernance',href:'/school/governance',permission:'governance.read'},
    {label:'Administration',href:'/school/workspace',permission:'students.read'},
    {label:'Ressources humaines',href:'/school/hr',permission:'hr.read'},
    {label:'Secrétariat et documents',href:'/school/documents',permission:'documents.read'},
    {label:'Communication',href:'/school/communication',permission:'communication.read'},
    {label:'Services et logistique',href:'/school/logistics',permission:'logistics.read'},
    {label:'Massar',href:'/school/massar',permission:'massar.read'},
    {label:'Évaluations',href:'/school/academics/evaluations',permission:'academics.read'},
    {label:'Bulletins',href:'/school/grades',permission:'grades.read'},
    {label:'Validations',href:'/school/governance/approvals',permission:'approvals.read'},
  ] },
  finance: { title:'Comptabilité', description:'Suivre les factures, les encaissements et les opérations de caisse.', links:[
    {label:'Factures',href:'/school/finance/invoices',permission:'finance.read'},
    {label:'Encaissements',href:'/school/finance/payments',permission:'finance.read'},
    {label:'Caisse',href:'/school/finance/cash',permission:'finance.read'},
    {label:'Dépenses et achats',href:'/school/finance/expenses',permission:'finance.read'},
    {label:'Tarifs et frais',href:'/school/finance/fees',permission:'finance.read'},
  ] },
  surveillance: { title:'Surveillance et vie scolaire', description:'Suivre les absences, les retards et les justificatifs.', links:[
    {label:'Appel, absences et retards',href:'/school/attendance',permission:'attendance.read'},
    {label:'Discipline',href:'/school/discipline',permission:'discipline.read'},
    {label:'Messagerie',href:'/school/communication/messages',permission:'communication.read'},
  ] },
} as const;
export const DIRECTOR_DOMAIN_PLAN = [
  ['Tableau de bord','/school/dashboard'],['Admissions','/school/admissions'],['Élèves et familles','/school/students'],['Administration','/school/workspace'],['Pédagogie','/school/academics'],['Vie scolaire','/school/attendance'],['Finance','/school/finance'],['RH','/school/hr'],['Secrétariat','/school/documents'],['Communication','/school/communication'],['Services et logistique','/school/logistics'],['Santé scolaire',null],['Massar','/school/massar'],['Documents et archives','/school/documents'],['Pilotage et rapports',null],['Paramètres et gouvernance','/school/governance'],
] as const;
// null = no approved dedicated entry point yet; never render as an active link.
export function workspaceLinks(role: DashboardRole, allowed: (permission:string)=>boolean, disabledRoutes: readonly string[]) {
  return ROLE_WORKSPACES[role].links.filter(link => allowed(link.permission) && !disabledRoutes.some(route=>link.href===route || link.href.startsWith(route+'/')));
}
