import { bootCatalogModule } from '../catalog-module.js';
import { asLiveUuid } from '../live-table.js';

bootCatalogModule({
  code: 'PED-LMS',
  title: 'Apprentissage numérique',
  pageId: 'lms',
  hint: 'lecture et écriture homework_submissions',
  tables: ['homework_submissions'],
  columns: 'id, assignment_id, student_id, content, status',
  describe: (row) => `${row.content || ''} · ${row.status} · devoir ${row.assignment_id} · id ${row.id}`,
  write: true,
  writeTitle: 'Tenter un dépôt de travaux PED-LMS',
  submitLabel: 'Enregistrer le dépôt PED-LMS',
  rereadColumns: 'id, assignment_id, student_id, content, status',
  prepare: async ({ client, schoolId }) => {
    const assignments = await client.from('homework_assignments').select('id, title, is_published').eq('school_id', schoolId).eq('is_published', true);
    const students = await client.from('students').select('id, first_name, last_name, matricule').eq('school_id', schoolId);
    if (assignments.error || students.error) {
      return { error: `Erreur réelle de lecture PED-LMS : ${(assignments.error || students.error).message}` };
    }
    if (!(assignments.data ?? []).length || !(students.data ?? []).length) {
      return { skip: 'Devoir publié ou élève absent. L’écriture homework_submissions n’est pas tentée.' };
    }
    return { ok: true, assignments: assignments.data, students: students.data };
  },
  fields: ({ el, context }) => [
    el('select', { name: 'assignment_id', required: 'required' }, (context.assignments || []).map((row) =>
      el('option', { value: row.id, text: `${row.title} · ${row.id}` }),
    )),
    el('select', { name: 'student_id', required: 'required' }, (context.students || []).map((row) =>
      el('option', { value: row.id, text: `${row.last_name} ${row.first_name} · ${row.matricule}` }),
    )),
    el('input', { name: 'content', type: 'text', required: 'required', placeholder: 'Rendu texte' }),
  ],
  payload: ({ data, schoolId }) => {
    const assignmentId = asLiveUuid(data.get('assignment_id'));
    const studentId = asLiveUuid(data.get('student_id'));
    if (!assignmentId || !studentId) return { error: 'Devoir ou élève sans uuid. L’écriture n’est pas tentée.' };
    return {
      school_id: schoolId,
      assignment_id: assignmentId,
      student_id: studentId,
      content: String(data.get('content') || '').trim(),
      status: 'submitted',
    };
  },
  banner: (row) => `Dépôt PED-LMS relu en base : ${row.content} · ${row.status} · id ${row.id}`,
});
