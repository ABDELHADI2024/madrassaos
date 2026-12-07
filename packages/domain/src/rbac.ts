export type CanonicalSchoolRoleCode =
  | 'owner'
  | 'director'
  | 'pedagogic_director'
  | 'school_admin'
  | 'secretary'
  | 'finance'
  | 'admissions'
  | 'staff'
  | 'teacher'
  | 'parent'
  | 'student';

export type PermissionScopeRule =
  | 'school'
  | 'assigned_classes'
  | 'assigned_subjects'
  | 'self'
  | 'children';

export interface RolePermissionGrant {
  code: string;
  scope: PermissionScopeRule;
}

export interface CanonicalSchoolRoleDefinition {
  code: CanonicalSchoolRoleCode;
  label: string;
  route: string;
  isSensitive: boolean;
  permissions: readonly RolePermissionGrant[];
}

export interface PermissionCatalogEntry {
  code: string;
  label: string;
  category: 'Gouvernance' | 'Pédagogie' | 'Finance' | 'RH' | 'Logistique' | 'Communication' | 'Administration' | 'Pilotage' | 'Portail';
  description: string;
}

export const PERMISSION_CATALOG: readonly PermissionCatalogEntry[] = [
  { code: 'governance.read', label: 'Lecture gouvernance', category: 'Gouvernance', description: 'Consultation des rôles, membres et délégations' },
  { code: 'roles.read', label: 'Lecture rôles', category: 'Gouvernance', description: 'Consultation du référentiel des rôles' },
  { code: 'memberships.read', label: 'Lecture affectations', category: 'Gouvernance', description: 'Consultation des membres et affectations' },
  { code: 'memberships.manage', label: 'Gestion affectations', category: 'Gouvernance', description: 'Attribution et révocation des adhésions' },
  { code: 'delegations.read', label: 'Lecture délégations', category: 'Gouvernance', description: 'Consultation des délégations temporaires' },
  { code: 'delegations.manage', label: 'Gestion délégations', category: 'Gouvernance', description: 'Création, approbation et révocation de délégations' },
  { code: 'approvals.read', label: 'Lecture validations', category: 'Gouvernance', description: 'Consultation des circuits d’approbation' },
  { code: 'approvals.decide', label: 'Décision validations', category: 'Gouvernance', description: 'Approbation ou rejet des demandes sensibles' },
  { code: 'audit.read', label: 'Lecture audit', category: 'Gouvernance', description: 'Consultation du journal d’audit' },
  { code: 'academics.read', label: 'Lecture pédagogie', category: 'Pédagogie', description: 'Consultation des classes, matières et emplois du temps' },
  { code: 'academics.manage', label: 'Gestion pédagogie', category: 'Pédagogie', description: 'Administration des classes, matières et emplois du temps' },
  { code: 'students.read', label: 'Lecture élèves', category: 'Pédagogie', description: 'Accès aux dossiers élèves' },
  { code: 'students.write', label: 'Écriture élèves', category: 'Pédagogie', description: 'Création et modification des dossiers élèves' },
  { code: 'admissions.read', label: 'Lecture admissions', category: 'Pédagogie', description: 'Consultation des candidatures et inscriptions' },
  { code: 'admissions.manage', label: 'Gestion admissions', category: 'Pédagogie', description: 'Traitement et conversion des admissions' },
  { code: 'attendance.read', label: 'Lecture présences', category: 'Pédagogie', description: 'Consultation de l’assiduité' },
  { code: 'attendance.manage', label: 'Gestion présences', category: 'Pédagogie', description: 'Saisie de l’appel et validation des justificatifs' },
  { code: 'grades.read', label: 'Lecture notes', category: 'Pédagogie', description: 'Consultation des notes et bulletins' },
  { code: 'grades.write', label: 'Saisie notes', category: 'Pédagogie', description: 'Saisie des évaluations et notes' },
  { code: 'grades.validate', label: 'Validation notes', category: 'Pédagogie', description: 'Validation officielle des bulletins' },
  { code: 'homework.read', label: 'Lecture devoirs', category: 'Pédagogie', description: 'Consultation du cahier de texte' },
  { code: 'homework.manage', label: 'Gestion devoirs', category: 'Pédagogie', description: 'Publication et suivi des devoirs' },
  { code: 'discipline.read', label: 'Lecture discipline', category: 'Pédagogie', description: 'Consultation des incidents disciplinaires' },
  { code: 'discipline.manage', label: 'Gestion discipline', category: 'Pédagogie', description: 'Enregistrement et suivi disciplinaire' },
  { code: 'documents.read', label: 'Lecture documents', category: 'Administration', description: 'Consultation des documents administratifs' },
  { code: 'documents.manage', label: 'Gestion documents', category: 'Administration', description: 'Émission et classement des documents' },
  { code: 'finance.read', label: 'Lecture finance', category: 'Finance', description: 'Consultation des factures et paiements' },
  { code: 'finance.write', label: 'Écriture finance', category: 'Finance', description: 'Facturation et encaissements scolaires' },
  { code: 'finance.approve', label: 'Validation finance', category: 'Finance', description: 'Approbation des dépenses et clôtures de caisse' },
  { code: 'hr.read', label: 'Lecture RH', category: 'RH', description: 'Consultation des dossiers du personnel' },
  { code: 'hr.manage', label: 'Gestion RH', category: 'RH', description: 'Gestion des contrats, congés et paie' },
  { code: 'logistics.read', label: 'Lecture logistique', category: 'Logistique', description: 'Consultation transport, cantine et bibliothèque' },
  { code: 'logistics.manage', label: 'Gestion logistique', category: 'Logistique', description: 'Administration des services logistiques' },
  { code: 'communication.read', label: 'Lecture messages', category: 'Communication', description: 'Consultation des annonces et messages' },
  { code: 'communication.send', label: 'Envoi messages', category: 'Communication', description: 'Envoi de notifications et messages' },
  { code: 'settings.read', label: 'Lecture paramètres', category: 'Administration', description: 'Consultation de la configuration établissement' },
  { code: 'settings.write', label: 'Configuration école', category: 'Administration', description: 'Modification des paramètres établissement' },
  { code: 'reports.read', label: 'Lecture rapports', category: 'Pilotage', description: 'Accès aux tableaux de bord et exports' },
  { code: 'portal.teacher', label: 'Portail enseignant', category: 'Portail', description: 'Accès au portail enseignant' },
  { code: 'portal.parent', label: 'Portail parent', category: 'Portail', description: 'Accès au portail parent' },
  { code: 'portal.student', label: 'Portail élève', category: 'Portail', description: 'Accès au portail élève' },
];

export const SCHOOL_ROLE_DEFINITIONS: readonly CanonicalSchoolRoleDefinition[] = [
  {
    code: 'owner',
    label: 'Propriétaire / Fondateur',
    route: '/school/dashboard',
    isSensitive: true,
    permissions: [{ code: '*', scope: 'school' }],
  },
  {
    code: 'director',
    label: 'Directeur Général',
    route: '/school/dashboard',
    isSensitive: true,
    permissions: [
      { code: 'governance.read', scope: 'school' },
      { code: 'roles.read', scope: 'school' },
      { code: 'memberships.read', scope: 'school' },
      { code: 'memberships.manage', scope: 'school' },
      { code: 'delegations.read', scope: 'school' },
      { code: 'delegations.manage', scope: 'school' },
      { code: 'approvals.read', scope: 'school' },
      { code: 'approvals.decide', scope: 'school' },
      { code: 'audit.read', scope: 'school' },
      { code: 'academics.read', scope: 'school' },
      { code: 'academics.manage', scope: 'school' },
      { code: 'students.read', scope: 'school' },
      { code: 'students.write', scope: 'school' },
      { code: 'admissions.read', scope: 'school' },
      { code: 'admissions.manage', scope: 'school' },
      { code: 'attendance.read', scope: 'school' },
      { code: 'attendance.manage', scope: 'school' },
      { code: 'grades.read', scope: 'school' },
      { code: 'grades.validate', scope: 'school' },
      { code: 'homework.read', scope: 'school' },
      { code: 'homework.manage', scope: 'school' },
      { code: 'discipline.read', scope: 'school' },
      { code: 'discipline.manage', scope: 'school' },
      { code: 'finance.read', scope: 'school' },
      { code: 'finance.approve', scope: 'school' },
      { code: 'hr.read', scope: 'school' },
      { code: 'hr.manage', scope: 'school' },
      { code: 'logistics.read', scope: 'school' },
      { code: 'logistics.manage', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
      { code: 'settings.read', scope: 'school' },
      { code: 'settings.write', scope: 'school' },
      { code: 'reports.read', scope: 'school' },
    ],
  },
  {
    code: 'pedagogic_director',
    label: 'Directeur Pédagogique',
    route: '/school/academics',
    isSensitive: false,
    permissions: [
      { code: 'academics.read', scope: 'school' },
      { code: 'academics.manage', scope: 'school' },
      { code: 'students.read', scope: 'school' },
      { code: 'students.write', scope: 'school' },
      { code: 'admissions.read', scope: 'school' },
      { code: 'attendance.read', scope: 'school' },
      { code: 'attendance.manage', scope: 'school' },
      { code: 'grades.read', scope: 'school' },
      { code: 'grades.validate', scope: 'school' },
      { code: 'homework.read', scope: 'school' },
      { code: 'homework.manage', scope: 'school' },
      { code: 'discipline.read', scope: 'school' },
      { code: 'discipline.manage', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
      { code: 'reports.read', scope: 'school' },
    ],
  },
  {
    code: 'school_admin',
    label: 'Administration',
    route: '/school/workspace',
    isSensitive: false,
    permissions: [
      { code: 'governance.read', scope: 'school' },
      { code: 'memberships.read', scope: 'school' },
      { code: 'academics.read', scope: 'school' },
      { code: 'academics.manage', scope: 'school' },
      { code: 'students.read', scope: 'school' },
      { code: 'students.write', scope: 'school' },
      { code: 'admissions.read', scope: 'school' },
      { code: 'admissions.manage', scope: 'school' },
      { code: 'attendance.read', scope: 'school' },
      { code: 'attendance.manage', scope: 'school' },
      { code: 'documents.read', scope: 'school' },
      { code: 'documents.manage', scope: 'school' },
      { code: 'hr.read', scope: 'school' },
      { code: 'logistics.read', scope: 'school' },
      { code: 'logistics.manage', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
      { code: 'settings.read', scope: 'school' },
    ],
  },
  {
    code: 'secretary',
    label: 'Secrétariat',
    route: '/school/admissions',
    isSensitive: false,
    permissions: [
      { code: 'students.read', scope: 'school' },
      { code: 'students.write', scope: 'school' },
      { code: 'admissions.read', scope: 'school' },
      { code: 'admissions.manage', scope: 'school' },
      { code: 'attendance.read', scope: 'school' },
      { code: 'attendance.manage', scope: 'school' },
      { code: 'documents.read', scope: 'school' },
      { code: 'documents.manage', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
    ],
  },
  {
    code: 'finance',
    label: 'Direction Financière / Économat',
    route: '/school/finance',
    isSensitive: true,
    permissions: [
      { code: 'students.read', scope: 'school' },
      { code: 'finance.read', scope: 'school' },
      { code: 'finance.write', scope: 'school' },
      { code: 'finance.approve', scope: 'school' },
      { code: 'reports.read', scope: 'school' },
    ],
  },
  {
    code: 'admissions',
    label: 'Admissions & Inscriptions',
    route: '/school/admissions',
    isSensitive: false,
    permissions: [
      { code: 'students.read', scope: 'school' },
      { code: 'students.write', scope: 'school' },
      { code: 'admissions.read', scope: 'school' },
      { code: 'admissions.manage', scope: 'school' },
      { code: 'documents.read', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
    ],
  },
  {
    code: 'staff',
    label: 'Personnel administratif',
    route: '/school/workspace',
    isSensitive: false,
    permissions: [
      { code: 'students.read', scope: 'school' },
      { code: 'attendance.read', scope: 'school' },
      { code: 'documents.read', scope: 'school' },
      { code: 'logistics.read', scope: 'school' },
      { code: 'communication.read', scope: 'school' },
    ],
  },
  {
    code: 'teacher',
    label: 'Enseignant',
    route: '/portal/teacher',
    isSensitive: false,
    permissions: [
      { code: 'students.read', scope: 'assigned_classes' },
      { code: 'attendance.read', scope: 'assigned_classes' },
      { code: 'attendance.manage', scope: 'assigned_classes' },
      { code: 'grades.read', scope: 'assigned_classes' },
      { code: 'grades.write', scope: 'assigned_subjects' },
      { code: 'homework.read', scope: 'assigned_classes' },
      { code: 'homework.manage', scope: 'assigned_subjects' },
      { code: 'discipline.read', scope: 'assigned_classes' },
      { code: 'communication.read', scope: 'school' },
      { code: 'communication.send', scope: 'school' },
      { code: 'portal.teacher', scope: 'self' },
    ],
  },
  {
    code: 'parent',
    label: 'Parent / Tuteur',
    route: '/portal/parent',
    isSensitive: false,
    permissions: [
      { code: 'grades.read', scope: 'children' },
      { code: 'attendance.read', scope: 'children' },
      { code: 'homework.read', scope: 'children' },
      { code: 'finance.read', scope: 'children' },
      { code: 'communication.read', scope: 'children' },
      { code: 'portal.parent', scope: 'self' },
    ],
  },
  {
    code: 'student',
    label: 'Élève',
    route: '/portal/student',
    isSensitive: false,
    permissions: [
      { code: 'grades.read', scope: 'self' },
      { code: 'attendance.read', scope: 'self' },
      { code: 'homework.read', scope: 'self' },
      { code: 'communication.read', scope: 'self' },
      { code: 'portal.student', scope: 'self' },
    ],
  },
];

export const SCHOOL_ROLE_CODES: readonly CanonicalSchoolRoleCode[] = SCHOOL_ROLE_DEFINITIONS.map(
  (r) => r.code
);

export function getDefaultPermissionsForRole(roleCode: string): readonly RolePermissionGrant[] {
  const found = SCHOOL_ROLE_DEFINITIONS.find((r) => r.code === roleCode);
  return found ? found.permissions : [];
}

export function isForbiddenDelegationTarget(permissionOrRole: string): boolean {
  const normalized = permissionOrRole.trim().replace(/^role:/i, '').toLowerCase();
  return !normalized || normalized === 'owner' || normalized === 'super_admin' || normalized === '*';
}
