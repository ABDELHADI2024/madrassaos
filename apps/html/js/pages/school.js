import { el } from '../layout.js';
import { mountSpacePage } from './space.js';

mountSpacePage({
  space: 'school',
  title: 'Espace établissement',
  intro: 'Opérations scolaires. Le premier écran métier liste les élèves depuis la table students, sous réserve de session et de RLS.',
  extra() {
    return el('p', {}, [
      el('a', { href: './school-students.html', text: 'Ouvrir la liste des élèves' }),
    ]);
  },
});
