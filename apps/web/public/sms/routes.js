/**
 * SMS PRO — Routage centralisé par rôle
 * Source unique de vérité : rôle → route propre → fichier HTML local
 * Utilisé par login.html, index.html et (optionnel) les pages protégées.
 */
(function (global) {
  'use strict';

  const ROLE_ROUTES = {
    super_admin:          { scope: 'platform', route: '/platform',                  label: 'Super Admin',                 file: 'super_admin.html',          space: 'Plateforme' },
    group_owner:          { scope: 'group',    route: '/group/owner',               label: 'Propriétaire du groupe',      file: 'group_owner.html',          space: 'Groupe scolaire' },
    group_director:       { scope: 'group',    route: '/group/director',            label: 'Directeur de groupe',         file: 'group_director.html',       space: 'Groupe scolaire' },
    group_pedagogy:       { scope: 'group',    route: '/group/pedagogy',            label: 'Responsable pédagogie',       file: 'group_pedagogy.html',       space: 'Groupe scolaire' },
    group_finance:        { scope: 'group',    route: '/group/finance',             label: 'Responsable finance',         file: 'group_finance.html',        space: 'Groupe scolaire' },
    group_administration:{ scope: 'group',    route: '/group/administration',      label: 'Administration du groupe',    file: 'group_administration.html', space: 'Groupe scolaire' },
    group_auditor:        { scope: 'group',    route: '/group/auditor',             label: 'Auditeur de groupe',          file: 'group_auditor.html',        space: 'Groupe scolaire' },
    group_secretary:      { scope: 'group',    route: '/group/secretary',           label: 'Secrétaire de groupe',        file: 'group_secretary.html',      space: 'Groupe scolaire' },
    owner:                { scope: 'school',   route: '/school/owner',              label: 'Propriétaire d’établissement',file: 'owner.html',                space: 'Établissement' },
    director:             { scope: 'school',   route: '/school/director',           label: 'Directeur',                   file: 'director.html',             space: 'Établissement' },
    pedagogic_director:   { scope: 'school',   route: '/school/pedagogic-director', label: 'Directeur pédagogique',       file: 'pedagogic_director.html',   space: 'Établissement' },
    finance:              { scope: 'school',   route: '/school/finance',            label: 'Finance',                     file: 'finance.html',              space: 'Établissement' },
    school_admin:         { scope: 'school',   route: '/school/admin',              label: 'Administration scolaire',     file: 'school_admin.html',         space: 'Établissement' },
    secretary:            { scope: 'school',   route: '/school/secretary',          label: 'Secrétaire',                  file: 'secretary.html',            space: 'Établissement' },
    admissions:           { scope: 'school',   route: '/school/admissions',         label: 'Admissions',                  file: 'admissions.html',           space: 'Établissement' },
    hr:                   { scope: 'school',   route: '/school/hr',                 label: 'Ressources humaines',         file: 'hr.html',                   space: 'Établissement' },
    communication:        { scope: 'school',   route: '/school/communication',      label: 'Communication',               file: 'communication.html',        space: 'Établissement' },
    surveillant_general:  { scope: 'school',   route: '/school/surveillant-general',label: 'Surveillant général',         file: 'surveillant_general.html',  space: 'Établissement' },
    surveillant:          { scope: 'school',   route: '/school/surveillant',        label: 'Surveillant',                 file: 'surveillant.html',          space: 'Établissement' },
    staff:                { scope: 'school',   route: '/school/staff',              label: 'Personnel',                   file: 'staff.html',                space: 'Établissement' },
    transport_manager:    { scope: 'school',   route: '/school/transport',          label: 'Transport',                   file: 'transport_manager.html',    space: 'Établissement' },
    canteen_manager:      { scope: 'school',   route: '/school/canteen',            label: 'Cantine',                     file: 'canteen_manager.html',      space: 'Établissement' },
    librarian:            { scope: 'school',   route: '/school/library',            label: 'Bibliothèque',                file: 'librarian.html',            space: 'Établissement' },
    nurse:                { scope: 'school',   route: '/school/nurse',              label: 'Infirmerie',                  file: 'nurse.html',                space: 'Établissement' },
    teacher:              { scope: 'school',   route: '/portal/teacher',            label: 'Enseignant',                  file: 'teacher.html',              space: 'Portail' },
    parent:               { scope: 'school',   route: '/portal/parent',             label: 'Parent',                      file: 'parent.html',               space: 'Portail' },
    student:              { scope: 'school',   route: '/portal/student',            label: 'Élève',                       file: 'student.html',              space: 'Portail' }
  };

  /** Priorité décroissante : le rôle le plus élevé gagne en cas de multi-adhésions */
  const ROLE_PRIORITY = {
    super_admin: 200,
    owner: 100, group_owner: 100,
    director: 90, group_director: 90,
    pedagogic_director: 80, group_pedagogy: 80,
    finance: 70, group_finance: 70,
    school_admin: 65, group_administration: 65,
    admissions: 60,
    secretary: 55, group_secretary: 55,
    hr: 50,
    communication: 45,
    surveillant_general: 40,
    surveillant: 35,
    staff: 30,
    transport_manager: 25, canteen_manager: 25, librarian: 25, nurse: 25,
    teacher: 20,
    parent: 15,
    student: 10,
    group_auditor: 5
  };

  function isLocalStatic() {
    return location.pathname.startsWith('/sms/') || location.protocol === 'file:' ||
      location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1';
  }

  function hrefForRole(roleCode) {
    const def = ROLE_ROUTES[roleCode];
    if (!def) return isLocalStatic() ? 'index.html' : '/';
    return isLocalStatic() ? def.file : def.route;
  }

  function loginUrl(next, error) {
    const target = isLocalStatic() ? 'login.html' : '/login';
    const url = new URL(target, location.href);
    if (next) url.searchParams.set('next', next);
    if (error) url.searchParams.set('error', error);
    return url.href;
  }

  /**
   * Résout le meilleur rôle actif de l'utilisateur connecté.
   * @returns {{ roleCode, route, file, label, space, membership } | null}
   */
  async function resolveBestRole(client, preferredNext = '') {
    const requested = String(preferredNext).split(/[?#]/)[0];
    const matches = def => requested && requested === (isLocalStatic() ? def.file : def.route);
    let admin = false;
    if (!client) return null;

    // 1. Super Admin (RPC dédiée)
    try {
      const { data: isSA, error } = await client.rpc('is_super_admin');
      admin = !error && isSA === true;
      if (admin && (!requested || matches(ROLE_ROUTES.super_admin))) {
        return {
          roleCode: 'super_admin',
          route: ROLE_ROUTES.super_admin.route,
          file: ROLE_ROUTES.super_admin.file,
          label: ROLE_ROUTES.super_admin.label,
          space: ROLE_ROUTES.super_admin.space,
          membership: null
        };
      }
    } catch (_) { /* ignore */ }

    // 2. Adhésions actives sur les 3 périmètres
    const scopes = [
      { scope: 'platform', table: 'platform_memberships', columns: 'role_code,status' },
      { scope: 'group',    table: 'group_memberships',    columns: 'role_code,organization_id,status' },
      { scope: 'school',   table: 'school_memberships',   columns: 'role_code,school_id,status' }
    ];

    const { data: { user } = {} } = await client.auth.getUser();
    if (!user) return null;

    const responses = await Promise.all(
      scopes.map(async ({ scope, table, columns }) => {
        const res = await client.from(table).select(columns).eq('user_id', user.id).eq('status', 'active');
        return { scope, ...res };
      })
    );

    if (responses.some(r => r.error)) {
      console.warn('[SMS routes] Erreur lecture adhésions', responses.filter(r => r.error));
    }

    const accesses = admin ? [{roleCode:'super_admin', def:ROLE_ROUTES.super_admin, membership:null}] : [];
    for (const response of responses) {
      for (const membership of response.data || []) {
        const def = ROLE_ROUTES[membership.role_code];
        if (!def || def.scope !== response.scope || response.scope === 'platform') continue;
        accesses.push({ roleCode: membership.role_code, def, membership });
      }
    }

    if (!accesses.length && responses.some(r=>r.error)) throw Error('Lecture impossible');
    if (!accesses.length) return null;

    // Déduplication + tri par priorité
    const unique = new Map();
    for (const item of accesses) {
      const key = `${item.def.scope}:${item.def.route}`;
      if (!unique.has(key)) unique.set(key, item);
    }

    const sorted = [...unique.values()].sort((a, b) => {
      const pa = ROLE_PRIORITY[a.roleCode] ?? 0;
      const pb = ROLE_PRIORITY[b.roleCode] ?? 0;
      return pb - pa || a.def.route.localeCompare(b.def.route);
    });

    const best = sorted.find(item => matches(item.def)) || (admin ? accesses[0] : sorted[0]);
    return {
      roleCode: best.roleCode,
      route: best.def.route,
      file: best.def.file,
      label: best.def.label,
      space: best.def.space,
      membership: best.membership
    };
  }

  /**
   * Redirige vers la page du meilleur rôle.
   * @param {object} client - client Supabase
   * @param {object} [options]
   * @param {string} [options.preferredNext] - route ou fichier demandé (ex: /school/owner ou owner.html) ; utiliséé s’il est autorisé
   * @returns {Promise<'ok'|'no-access'|'error'>}
   */
  async function redirectToBestRole(client, options = {}) {
    try {
      const best = await resolveBestRole(client, options.preferredNext);
      if (!best) return 'no-access';

      const target = isLocalStatic() ? best.file : best.route;
      location.replace(target);
      return 'ok';
    } catch (err) {
      console.error('[SMS routes] redirectToBestRole', err);
      return 'error';
    }
  }

  global.SMSRoutes = {
    ROLE_ROUTES,
    ROLE_PRIORITY,
    isLocalStatic,
    hrefForRole,
    loginUrl,
    resolveBestRole,
    redirectToBestRole
  };
})(typeof window !== 'undefined' ? window : globalThis);
