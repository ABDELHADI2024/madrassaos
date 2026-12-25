'use server';
import { startCircuitInstance } from '@/lib/workflows';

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
    .eq('is_active', true)
    .eq('school_id', schoolId)
    .maybeSingle();
  if (studentError || !student) return false;

  const { data: link } = await db
    .from('student_guardians')
    .select('id')
    .eq('student_id', studentId)
    .eq('school_id', schoolId)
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
  valid_from: z.string().date().nullable().optional(),
  valid_until: z.string().date().nullable().optional(),
});

export async function submitAuthorizationRequest(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const student_id = field(formData, 'student_id');

  const allowed = await verifyParentOfStudent(db, user.id, school_id, student_id);
  if (!allowed) {
    redirectParent('', { error: 'Accès refusé : enfant non rattaché' });
  }

  const parsed = authSchema.safeParse({
    authorization_type: field(formData, 'authorization_type') || 'exit',
    title: field(formData, 'title'),
    details: field(formData, 'details'),
    valid_from: field(formData, 'valid_from') || null,
    valid_until: field(formData, 'valid_until') || null,
  });

  if (!parsed.success) {
    redirectParent(student_id, { error: parsed.error.errors.map((e) => e.message).join(', ') });
  }

  if (parsed.data.valid_from && parsed.data.valid_until && parsed.data.valid_from > parsed.data.valid_until) {
    redirectParent(student_id, { error: 'La date de fin précède la date de début' });
  }

  const { error } = await db.from('parent_authorizations').insert({
    school_id,
    student_id,
    guardian_user_id: user.id,
    ...parsed.data,
    status: 'pending',
  });

  if (!error) {
    await startCircuitInstance(db, school_id, 'autorisations_parentales', parsed.data.title, user.id, { student_id, authorization_type: parsed.data.authorization_type });
  }

  revalidatePath('/portal/parent');
  redirectParent(student_id, error ? { error: error.message } : { saved: '1' });
}

export async function sendParentMessage(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const student_id = field(formData, 'student_id');
  const subject = field(formData, 'subject');
  const body = field(formData, 'body');

  if (subject.length < 2 || body.length < 2) {
    redirectParent(student_id, { error: 'Objet et message requis' });
  }

  const allowed = await verifyParentOfStudent(db, user.id, school_id, student_id);
  if (!allowed) {
    redirectParent('', { error: 'Accès refusé : enfant non rattaché' });
  }

  const { data: schoolRow } = await db
    .from('schools')
    .select('owner_user_id')
    .eq('id', school_id)
    .maybeSingle();

  const recipientId = schoolRow?.owner_user_id ?? null;
  if (!recipientId) {
    redirectParent(student_id, { error: 'Aucun destinataire administratif configuré pour cet établissement' });
  }

  const { error } = await db.from('messages').insert({
    school_id,
    sender_user_id: user.id,
    recipient_user_id: recipientId,
    student_id,
    subject,
    body,
    is_announcement: false,
  });

  revalidatePath('/portal/parent');
  redirectParent(student_id, error ? { error: error.message } : { saved: '1' });
}
