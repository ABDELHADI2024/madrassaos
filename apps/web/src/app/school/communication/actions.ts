'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const messageSchema = z.object({
  recipient_user_id: z.string().uuid(),
  student_id: z.string().uuid().nullable().optional(),
  subject: z.string().min(2).max(200),
  body: z.string().min(1).max(5000),
});

const taskSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  due_on: z.string().date().nullable().optional(),
});

export async function sendMessage(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = messageSchema.safeParse({
    recipient_user_id: field(formData, 'recipient_user_id'),
    student_id: field(formData, 'student_id') || null,
    subject: field(formData, 'subject'),
    body: field(formData, 'body'),
  });

  if (!parsed.success) {
    redirect('/school/communication/messages?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('messages')
    .insert({
      school_id,
      sender_user_id: user.id,
      ...parsed.data,
    });

  revalidatePath('/school/communication/messages');
  redirect('/school/communication/messages?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function markMessageRead(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const { error } = await db
    .from('messages')
    .update({ read_at: new Date().toISOString() })
    .eq('id', id)
    .eq('school_id', school_id)
    .eq('recipient_user_id', user.id);

  revalidatePath('/school/communication/messages');
  redirect('/school/communication/messages?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createTask(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = taskSchema.safeParse({
    title: field(formData, 'title'),
    description: field(formData, 'description') || null,
    assigned_to: field(formData, 'assigned_to') || null,
    priority: field(formData, 'priority') || 'normal',
    due_on: field(formData, 'due_on') || null,
  });

  if (!parsed.success) {
    redirect('/school/communication/tasks?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_tasks')
    .insert({
      school_id,
      ...parsed.data,
      created_by: user.id,
      status: 'todo',
    });

  revalidatePath('/school/communication/tasks');
  redirect('/school/communication/tasks?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateTask(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');

  const parsed = taskSchema.safeParse({
    title: field(formData, 'title'),
    description: field(formData, 'description') || null,
    assigned_to: field(formData, 'assigned_to') || null,
    priority: field(formData, 'priority') || 'normal',
    due_on: field(formData, 'due_on') || null,
  });

  if (!parsed.success) {
    redirect('/school/communication/tasks?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('school_tasks')
    .update({ ...parsed.data })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/communication/tasks');
  redirect('/school/communication/tasks?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function updateTaskStatus(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const id = field(formData, 'id');
  const status = field(formData, 'status') as 'todo' | 'in_progress' | 'done' | 'cancelled';

  const { error } = await db
    .from('school_tasks')
    .update({ status })
    .eq('id', id)
    .eq('school_id', school_id);

  revalidatePath('/school/communication/tasks');
  redirect('/school/communication/tasks?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}