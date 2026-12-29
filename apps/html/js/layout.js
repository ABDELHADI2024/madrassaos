import { SPACE_HREFS, SPACE_LABELS } from './roles.js';
import { canOpenSchoolCircuitsHub, canOpenSchoolRoleSpace, roleSpaceLinks } from './role-spaces.js';
import { signOut } from './session.js';

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key.startsWith('on') && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
    else if (value !== undefined && value !== null) node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child == null) continue;
    node.append(child);
  }
  return node;
}

export function renderStatus(target, kind, message) {
  target.replaceChildren();
  target.append(el('p', { className: `status status-${kind}`, text: message }));
}

export function spaceLabelForPage(space, currentPage) {
  if (currentPage === 'teacher' && (space === 'family' || space === 'teacher')) return 'Enseignant';
  return SPACE_LABELS[space] || space;
}

function familyLinks(view, currentPage) {
  const roles = view.roles || [];
  const links = [{ href: './family.html', id: 'family', text: 'Famille' }];
  if (roles.includes('teacher')) links.push({ href: './teacher.html', id: 'teacher', text: 'Enseignant' });
  if (roles.includes('parent')) links.push({ href: './parent.html', id: 'parent', text: 'Parent' });
  if (roles.includes('student')) links.push({ href: './student.html', id: 'student', text: 'Élève' });
  const navLabel = currentPage === 'teacher' ? 'Espace enseignant' : 'Espaces famille';
  return el('nav', { className: 'sub-nav', 'aria-label': navLabel }, links.map((link) =>
    el('a', {
      href: link.href,
      className: link.id === currentPage ? 'active' : '',
      text: link.text,
    }),
  ));
}

function schoolLinks(view, currentPage) {
  const links = [
    { href: './school.html', id: 'school', text: 'Établissement' },
    { href: './school-students.html', id: 'students', text: 'Élèves' },
    { href: './school-classes.html', id: 'classes', text: 'Classes' },
    { href: './school-life.html', id: 'life', text: 'Vie scolaire' },
    { href: './school-grades.html', id: 'grades', text: 'Notes' },
    { href: './school-attendance.html', id: 'attendance', text: 'Absences' },
    { href: './school-delegations.html', id: 'delegations', text: 'Délégations' },
    { href: './school-tasks.html', id: 'tasks', text: 'Tâches' },
    { href: './school-subjects.html', id: 'subjects', text: 'Matières' },
    { href: './school-exams.html', id: 'exams', text: 'Examens' },
    { href: './school-homework.html', id: 'homework', text: 'Devoirs' },
    { href: './school-timetable.html', id: 'timetable', text: 'Emplois du temps' },
    { href: './school-competencies.html', id: 'competencies', text: 'Compétences' },
    { href: './school-discipline.html', id: 'discipline', text: 'Discipline' },
    { href: './school-messages.html', id: 'messages', text: 'Messagerie' },
    { href: './school-notifications.html', id: 'notifications', text: 'Notifications' },
    { href: './school-lms.html', id: 'lms', text: 'LMS' },
    { href: './school-orientation.html', id: 'orientation', text: 'Orientation' },
    { href: './school-calendar.html', id: 'calendar', text: 'Agenda' },
    { href: './school-surveys.html', id: 'surveys', text: 'Enquêtes' },
    { href: './school-activities.html', id: 'activities', text: 'Activités' },
    { href: './school-assets.html', id: 'assets', text: 'Inventaire' },
    { href: './school-facilities.html', id: 'facilities', text: 'Locaux' },
    { href: './school-hr-work.html', id: 'hr-work', text: 'Temps RH' },
    { href: './school-fees.html', id: 'fees', text: 'Tarifs' },
    { href: './school-dunning.html', id: 'dunning', text: 'Impayés' },
    { href: './school-documents.html', id: 'documents', text: 'Documents' },
    { href: './school-massar.html', id: 'massar', text: 'Massar' },
    ...(canOpenSchoolRoleSpace(view.snapshot, 'finance')
      ? [{ href: './school-finance.html', id: 'finance', text: 'Finance scolaire' }]
      : []),
    ...(canOpenSchoolCircuitsHub(view.snapshot)
      ? [{ href: './school-circuits.html', id: 'circuits', text: 'Circuits' }]
      : []),
    ...roleSpaceLinks(view.snapshot),
  ];
  const seen = new Set();
  const unique = links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
  return el('nav', { className: 'sub-nav', 'aria-label': 'Écrans établissement' }, unique.map((link) =>
    el('a', {
      href: link.href,
      className: link.id === currentPage ? 'active' : '',
      text: link.text,
    }),
  ));
}

export function renderAppShell({ root, view, currentSpace, client, title, body, currentPage }) {
  const header = el('header', { className: 'app-header' }, [
    el('div', { className: 'brand' }, [
      el('strong', { text: 'SMS PRO' }),
      el('span', { className: 'muted', text: 'Socle HTML local' }),
    ]),
    el('nav', { className: 'space-nav', 'aria-label': 'Espaces' }, view.spaces.map((space) =>
      el('a', {
        href: SPACE_HREFS[space],
        className: space === currentSpace ? 'active' : '',
        text: spaceLabelForPage(space, currentPage),
      }),
    )),
    el('div', { className: 'session-meta' }, [
      el('span', { text: view.snapshot.profile?.full_name || view.user.email || view.user.id }),
      el('button', {
        type: 'button',
        className: 'btn btn-ghost',
        text: 'Déconnexion',
        onClick: async () => {
          try {
            await signOut(client);
            window.location.href = './login.html';
          } catch (error) {
            window.alert(error.message);
          }
        },
      }),
    ]),
  ]);

  const roles = el('p', { className: 'roles-line' }, [
    el('span', { className: 'muted', text: 'Rôles cumulés : ' }),
    el('span', { text: view.roles.length ? view.roles.join(', ') : 'aucun code lu' }),
  ]);

  const subnav = currentSpace === 'family'
    ? familyLinks(view, currentPage || 'family')
    : currentSpace === 'school'
      ? schoolLinks(view, currentPage || 'school')
      : null;

  const displayedSpace = spaceLabelForPage(currentSpace, currentPage);
  const main = el('main', { className: 'app-main' }, [
    el('h1', { text: title }),
    el('p', { className: 'space-line', id: 'space-label', text: `Espace : ${displayedSpace}` }),
    roles,
    subnav,
    body,
  ]);

  root.replaceChildren(header, main);
}

export function createPanel(children) {
  return el('section', { className: 'panel' }, children);
}

export { el };
