/**
 * Espaces métier par rôle établissement.
 * Un espace n’est ouvert que pour un rôle seedé. Les opérations restent
 * conditionnées aux tables live et à la RLS. Les 244 sous-modules ne sont pas livrés.
 */

export const SCHOOL_SPACE_PAGES = Object.freeze({
  surveillance: Object.freeze({
    key: 'surveillance',
    href: './school-surveillance.html',
    title: 'Espace surveillance',
    roles: Object.freeze(['surveillant', 'surveillant_general']),
    pageId: 'surveillance',
  }),
  admissions: Object.freeze({
    key: 'admissions',
    href: './school-admissions.html',
    title: 'Espace admissions',
    roles: Object.freeze(['admissions']),
    pageId: 'admissions',
  }),
  secretariat: Object.freeze({
    key: 'secretariat',
    href: './school-secretariat.html',
    title: 'Espace secrétariat',
    roles: Object.freeze(['secretary']),
    pageId: 'secretariat',
  }),
  nurse: Object.freeze({
    key: 'nurse',
    href: './school-nurse.html',
    title: 'Espace infirmerie',
    roles: Object.freeze(['nurse']),
    pageId: 'nurse',
  }),
  library: Object.freeze({
    key: 'library',
    href: './school-library.html',
    title: 'Espace bibliothèque',
    roles: Object.freeze(['librarian']),
    pageId: 'library',
  }),
  canteen: Object.freeze({
    key: 'canteen',
    href: './school-canteen.html',
    title: 'Espace cantine',
    roles: Object.freeze(['canteen_manager']),
    pageId: 'canteen',
  }),
  transport: Object.freeze({
    key: 'transport',
    href: './school-transport.html',
    title: 'Espace transport',
    roles: Object.freeze(['transport_manager']),
    pageId: 'transport',
  }),
  hr: Object.freeze({
    key: 'hr',
    href: './school-hr.html',
    title: 'Espace ressources humaines',
    roles: Object.freeze(['hr']),
    pageId: 'hr',
  }),
  communication: Object.freeze({
    key: 'communication',
    href: './school-communication.html',
    title: 'Espace communication',
    roles: Object.freeze(['communication']),
    pageId: 'communication',
  }),
  staff: Object.freeze({
    key: 'staff',
    href: './school-staff.html',
    title: 'Espace personnel',
    roles: Object.freeze(['staff']),
    pageId: 'staff',
  }),
  pedagogy: Object.freeze({
    key: 'pedagogy',
    href: './school-pedagogy.html',
    title: 'Espace direction pédagogique',
    roles: Object.freeze(['pedagogic_director']),
    pageId: 'pedagogy',
  }),
  finance: Object.freeze({
    key: 'finance',
    href: './school-finance.html',
    title: 'Finance scolaire',
    roles: Object.freeze(['finance']),
    pageId: 'finance',
  }),
});

export const SCHOOL_LANDING_ORDER = Object.freeze([
  'surveillant_general',
  'surveillant',
  'admissions',
  'secretary',
  'nurse',
  'librarian',
  'canteen_manager',
  'transport_manager',
  'hr',
  'communication',
  'staff',
  'pedagogic_director',
  'finance',
  'school_admin',
  'director',
  'owner',
]);

const ROLE_TO_SPACE = Object.freeze({
  surveillant_general: 'surveillance',
  surveillant: 'surveillance',
  admissions: 'admissions',
  secretary: 'secretariat',
  nurse: 'nurse',
  librarian: 'library',
  canteen_manager: 'canteen',
  transport_manager: 'transport',
  hr: 'hr',
  communication: 'communication',
  staff: 'staff',
  pedagogic_director: 'pedagogy',
  finance: 'finance',
});

export function activeSchoolRoleCodes(snapshot) {
  const codes = [];
  for (const membership of snapshot?.schoolMemberships ?? []) {
    if (membership.status && membership.status !== 'active') continue;
    if (membership.roleCode) codes.push(membership.roleCode);
  }
  if (snapshot?.ownsSchool && !codes.includes('owner')) codes.push('owner');
  return [...new Set(codes)];
}

export function schoolSpaceForRole(roleCode) {
  const key = ROLE_TO_SPACE[roleCode];
  return key ? SCHOOL_SPACE_PAGES[key] : null;
}

export function landingHrefForSchool(snapshot) {
  const codes = activeSchoolRoleCodes(snapshot);
  for (const role of SCHOOL_LANDING_ORDER) {
    if (!codes.includes(role)) continue;
    const space = schoolSpaceForRole(role);
    if (space) return space.href;
  }
  return './school.html';
}

export function schoolTitleForSnapshot(snapshot) {
  const codes = activeSchoolRoleCodes(snapshot);
  if (codes.includes('director')) return 'Espace direction';
  if (codes.includes('owner')) return 'Espace propriétaire';
  if (codes.includes('school_admin')) return 'Espace administration';
  return 'Espace établissement';
}

export function surveillanceTitle(snapshot) {
  const codes = activeSchoolRoleCodes(snapshot);
  if (codes.includes('surveillant_general')) return 'Espace surveillant général';
  return 'Espace surveillant';
}

export function roleSpaceLinks(snapshot) {
  const codes = new Set(activeSchoolRoleCodes(snapshot));
  const links = [];
  for (const space of Object.values(SCHOOL_SPACE_PAGES)) {
    if (space.roles.some((role) => codes.has(role))) {
      links.push({ href: space.href, id: space.pageId, text: space.title });
    }
  }
  return links;
}

const SPACE_OVERSIGHT_ROLES = Object.freeze(['director', 'owner', 'school_admin']);

/**
 * Une page d’espace de rôle s’ouvre seulement si la session a le rôle de cet
 * espace, ou director / owner / school_admin / super admin.
 */
export function canOpenSchoolRoleSpace(snapshot, spaceKey) {
  if (!snapshot) return false;
  if (snapshot.isPlatformAdmin) return true;
  const space = SCHOOL_SPACE_PAGES[spaceKey];
  if (!space) return false;
  const codes = activeSchoolRoleCodes(snapshot);
  if (SPACE_OVERSIGHT_ROLES.some((role) => codes.includes(role))) return true;
  return space.roles.some((role) => codes.includes(role));
}

export function schoolRoleSpaceRefusal(spaceKey) {
  const title = SCHOOL_SPACE_PAGES[spaceKey]?.title || spaceKey;
  return `Cette session n’a pas le rôle de l’espace « ${title} ». Aucune opération n’est tentée.`;
}

/**
 * Le hub des 20 circuits est un écran de pilotage.
 * Ouverture : director, owner, school_admin, ou super admin.
 */
export function canOpenSchoolCircuitsHub(snapshot) {
  if (!snapshot) return false;
  if (snapshot.isPlatformAdmin) return true;
  const codes = activeSchoolRoleCodes(snapshot);
  return SPACE_OVERSIGHT_ROLES.some((role) => codes.includes(role));
}

export function schoolCircuitsHubRefusal() {
  return 'Cette session n’a pas un rôle de pilotage (direction, propriétaire, administration) ni le super admin. Aucune opération n’est tentée.';
}
