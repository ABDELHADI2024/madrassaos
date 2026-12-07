'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const taskSchema = z.object({
  school_id: z.string().uuid(),
  title: z.string().min(3).max(200),
  description: z.string().max(2000).optional().nullable(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  due_at: z.string().refine(v => Number.isFinite(Date.parse(v)), 'Échéance invalide').optional().nullable(),
  assignee_user_id: z.string().uuid().optional().nullable(),
});

export async function createTask(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const parsed = taskSchema.safeParse({
    school_id: field(formData, 'school_id'),
    title: field(formData, 'title'),
    description: field(formData, 'description') || null,
    priority: field(formData, 'priority') || 'normal',
    due_at: field(formData, 'due_at') || null,
    assignee_user_id: field(formData, 'assignee_user_id') || null,
  });

  if (!parsed.success) {
    redirect(
      `/school/tasks?school=${encodeURIComponent(field(formData, 'school_id'))}&error=${encodeURIComponent(parsed.error.errors.map((e) => e.message).join(', '))}`
    );
  }

  const { error } = await db.from('school_tasks').insert({
    ...parsed.data,
    due_at: parsed.data.due_at ? new Date(parsed.data.due_at).toISOString() : null,
    created_by: user.id,
    status: 'open',
  });

  revalidatePath('/school/tasks');
  redirect(
    `/school/tasks?school=${encodeURIComponent(parsed.data.school_id)}${error ? `&error=${encodeURIComponent(error.message)}` : '&saved=1'}`
  );
}

export async function updateTaskStatus(formData: FormData) {
  const db = await createSupabaseServerClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status');
  const allowed = ['open', 'in_progress', 'blocked', 'done', 'cancelled'];
  if (!z.string().uuid().safeParse(id).success || !z.string().uuid().safeParse(school_id).success || !allowed.includes(status)) {
    redirect(`/school/tasks?school=${encodeURIComponent(school_id)}&error=invalid_status`);
  }

  const patch: Record<string, unknown> = {
    status,
    updated_at: new Date().toISOString(),
  };
  if (status === 'done') patch.completed_at = new Date().toISOString();
  if (status === 'blocked') patch.escalated_at = new Date().toISOString();

  const { data: updated, error } = await db
    .from('school_tasks')
    .update(patch)
    .eq('id', id)
    .eq('school_id', school_id)
    .not('status', 'in', '(done,cancelled)')
    .select('id')
    .maybeSingle();

  revalidatePath('/school/tasks');
  redirect(
    `/school/tasks?school=${encodeURIComponent(school_id)}${error || !updated ? '&error=update_denied' : '&saved=status'}`
  );
}
