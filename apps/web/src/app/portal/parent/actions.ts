'use server';

import { isFamilyPortalOpen } from '@/lib/family-opening';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { validateJustificationAttachment } from '@sms-pro/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

function redirectParent(studentId: string, extra: { saved?: string; error?: string }): never {
  const sp = new URLSearchParams();
  if (studentId) sp.set('student', studentId);
  if (extra.saved) sp.set('saved', extra.saved);
  if (extra.error) sp.set('error', extra.error);
  redirect(`/portal/parent?${sp.toString()}`);
}

async function verifyParentOfStudent(
  db: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  userId: string,
  schoolId: string,
  studentId: string
): Promise<boolean> {
  if (!(await isFamilyPortalOpen(db, schoolId))) return false;
  const { data: guardians } = await db
    .from('guardians')
    .select('id')
    .eq('user_id', userId)
    .eq('school_id', schoolId);

  const guardianIds = (guardians ?? []).map((g) => g.id);
  if (guardianIds.length === 0) return false;

  const { data: student, error: studentError } = await db
    .from('students')
    .select('id')
    .eq('id', studentId)
    .eq('school_id', schoolId)
    .maybeSingle();
  if (studentError || !student) return false;

  const { data: link } = await db
    .from('student_guardians')
    .select('id')
    .eq('student_id', studentId)
    .in('guardian_id', guardianIds)
    .limit(1)
    .maybeSingle();

  return Boolean(link);
}

export async function submitAbsenceJustification(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const student_id = field(formData, 'student_id');
  const attendance_record_id = field(formData, 'attendance_record_id');
  const reason = field(formData, 'reason');

  if (!school_id || !student_id || !attendance_record_id || reason.length < 3) {
    redirectParent(student_id, { error: 'Motif et absence requis (min. 3 caractères)' });
  }

  const { data: attendance } = await db
    .from('attendance_records')
    .select('id, student_id, school_id')
    .eq('id', attendance_record_id)
    .eq('school_id', school_id)
    .eq('student_id', student_id)
    .maybeSingle();

  if (!attendance) {
    redirectParent(student_id, { error: 'Relevé d’absence introuvable' });
  }

  const allowed = await verifyParentOfStudent(db, user.id, school_id, student_id);
  if (!allowed) {
    redirectParent('', { error: 'Accès refusé : enfant non rattaché à votre compte' });
  }

  let attachment_path: string | null = null;
  const rawFile = formData.get('attachment');
  if (rawFile instanceof File && rawFile.size > 0) {
    const check = validateJustificationAttachment({
      name: rawFile.name,
      type: rawFile.type,
      size: rawFile.size,
    });
    if (!check.valid || !check.safeName) {
      redirectParent(student_id, {
        error: check.reason === 'FILE_TOO_LARGE' ? 'Fichier trop volumineux (max 5 Mo)' : 'Format fichier non autorisé (PDF/JPG/PNG/WEBP)',
      });
    }
    const storagePath = `${school_id}/justifications/${student_id}/${crypto.randomUUID()}-${check.safeName}`;
    const bytes = new Uint8Array(await rawFile.arrayBuffer());
    const { error: uploadErr } = await db.storage
      .from('school-documents')
      .upload(storagePath, bytes, { contentType: rawFile.type, upsert: false });
    if (uploadErr) {
      redirectParent(student_id, { error: `Téléversement impossible : ${uploadErr.message}` });
    }
    attachment_path = storagePath;
  }

  const { error } = await db.from('attendance_justifications').insert({
    school_id,
    attendance_record_id,
    submitted_by: user.id,
    reason,
    attachment_path,
    status: 'pending',
  });

  revalidatePath('/portal/parent');
  redirectParent(student_id, error ? { error: error.message } : { saved: '1' });
}

const authSchema = z.object({
  authorization_type: z.enum(['exit', 'pickup', 'trip', 'medical', 'other']),
  title: z.string().min(2).max(150),
  details: z.string().min(3).max(2000),
  valid_from: z.string().date().nullable().optional…8366 tokens truncated…cts) ? s.subjects[0] : s.subjects;
          const room = Array.isArray(s.rooms) ? s.rooms[0] : s.rooms;
          const teacher = Array.isArray(s.profiles) ? s.profiles[0] : s.profiles;
          return (
            <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
              <div>
                <span className="font-semibold text-[#10243A]">{dayNames[(s.day_of_week ?? 1) - 1] ?? `Jour ${s.day_of_week}`}</span>
                <span className="ms-2 text-slate-600">{s.start_time} → {s.end_time}</span>
              </div>
              <div className="text-xs text-slate-600">
                <span className="font-semibold text-slate-800">{(subj as { name?: string } | null)?.name ?? 'Matière'}</span>
                {(teacher as { full_name?: string } | null)?.full_name ? ` · ${(teacher as { full_name?: string }).full_name}` : ''}
                {(room as { name?: string } | null)?.name ? ` · Salle ${(room as { name?: string }).name}` : ''}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
