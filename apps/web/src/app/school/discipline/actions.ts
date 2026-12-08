'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const disciplineEventSchema = z.object({
  school_id: z.string().uuid(),
  student_id: z.string().uuid(),
  event_type: z.enum(['incident', 'warning', 'sanction', 'reward']),
  severity: z.enum(['low', 'medium', 'high']),
  description: z.string().min(5).max(2000),
});

const sanctionSchema = z.object({
  school_id: z.string().uuid(),
  event_id: z.string().uuid(),
  sanction_type: z.enum(['detention', 'suspension', 'expulsion', 'community_service', 'warning_letter', 'other']),
  description: z.string().min(5).max(2000),
  authority_role: z.string().min(2).max(100),
  starts_at: z.string().date(),
  ends_at: z.string().date().nullable().optional(),
});

const appealSchema = z.object({
  school_id: z.string().uuid(),
  sanction_id: z.string().uuid(),
  reason: z.string().min(10).max(3000),
});

export async function recordDiscipline(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = disciplineEventSchema.safeParse({
    school_id,
    student_id: field(formData, 'student_id'),
    event_type: field(formData, 'event_type'),
    severity: field(formData, 'severity'),
    description: field(formData, 'description'),
  });

  if (!parsed.success) {
    redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('discipline_events').insert({
    ...parsed.data,
    recorded_by: user.id,
  });

  revalidatePath('/school/discipline');
  redirect('/school/discipline?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createSanction(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = sanctionSchema.safeParse({
    school_id,
    event_id: field(formData, 'event_id'),
    sanction_type: field(formData, 'sanction_type'),
    description: field(formData, 'description'),
    authority_role: field(formData, 'authority_role'),
    starts_at: field(formData, 'starts_at'),
    ends_at: field(formData, 'ends_at') || null,
  });

  if (!parsed.success) {
    redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=sanctions&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('discipline_sanctions').insert({
    ...parsed.data,
    authority_user_id: user.id,
  });

  revalidatePath('/school/discipline');
  redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=sanctions' + (error ? '&error=1' : '&saved=1'));
}

export async function createAppeal(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = appealSchema.safeParse({
    school_id,
    sanction_id: field(formData, 'sanction_id'),
    reason: field(formData, 'reason'),
  });

  if (!parsed.success) {
    redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=appeals&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('discipline_appeals').insert({
    ...parsed.data,
    appealed_by: user.id,
    status: 'submitted',
  });

  revalidatePath('/school/discipline');
  redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=appeals' + (error ? '&error=1' : '&saved=1'));
}

export async function reviewAppeal(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const review_status = field(formData, 'review_status') as 'accepted' | 'rejected';
  const decision = field(formData, 'decision');

  if (!['accepted', 'rejected'].includes(review_status)) {
    redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=appeals&error=invalid_status');
  }

  const { error } = await db.from('discipline_appeals').update({
    status: review_status,
    reviewed_by: user.id,
    reviewed_at: new Date().toISOString(),
    decision,
  }).eq('id', id).eq('school_id', school_id);

  revalidatePath('/school/discipline');
  redirect('/school/discipline?school=' + encodeURIComponent(school_id) + '&tab=appeals' + (error ? '&error=1' : '&saved=1'));
}