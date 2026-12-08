'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const homeworkSchema = z.object({
  school_id: z.string().uuid(),
  class_id: z.string().uuid(),
  subject_id: z.string().uuid(),
  title: z.string().min(2).max(200),
  instructions: z.string().min(1).max(5000),
  due_at: z.string().datetime(),
});

const submissionSchema = z.object({
  school_id: z.string().uuid(),
  assignment_id: z.string().uuid(),
  student_id: z.string().uuid(),
  content: z.string().optional().nullable(),
  attachment_path: z.string().url().optional().nullable(),
});

const gradeSchema = z.object({
  school_id: z.string().uuid(),
  assignment_id: z.string().uuid(),
  student_id: z.string().uuid(),
  teacher_feedback: z.string().optional().nullable(),
  status: z.enum(['submitted', 'reviewed', 'returned']),
});

export async function createHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = homeworkSchema.safeParse({
    school_id,
    class_id: field(formData, 'class_id'),
    subject_id: field(formData, 'subject_id'),
    title: field(formData, 'title'),
    instructions: field(formData, 'instructions'),
    due_at: field(formData, 'due_at'),
  });

  if (!parsed.success) {
    redirect('/school/homework?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db.from('homework_assignments').insert({
    ...parsed.data,
    teacher_user_id: user.id,
  });

  revalidatePath('/school/homework');
  redirect('/school/homework?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function submitHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  // Get student ID from user
  const { data: student } = await db
    .from('students')
    .select('id')
    .eq('user_id', user.id)
    .eq('school_id', school_id)
    .single();

  if (!student) {
    redirect('/school/homework?school=' + encodeURIComponent(school_id) + '&error=Student+not+found');
  }

  const parsed = submissionSchema.safeParse({
    school_id,
    assignment_id: field(formData, 'assignment_id'),
    student_id: student.id,
    content: field(formData, 'content') || null,
    attachment_path: field(formData, 'attachment_path') || null,
  });

  if (!parsed.success) {
    redirect('/school/homework?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('homework_submissions')
    .upsert({
      ...parsed.data,
      submitted_at: new Date().toISOString(),
      status: 'submitted',
    }, { onConflict: 'assignment_id,student_id' });

  revalidatePath('/school/homework');
  redirect('/school/homework?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function gradeHomework(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = gradeSchema.safeParse({
    school_id,
    assignment_id: field(formData, 'assignment_id'),
    student_id: field(formData, 'student_id'),
    teacher_feedback: field(formData, 'teacher_feedback') || null,
    status: field(formData, 'status') || 'reviewed',
  });

  if (!parsed.success) {
    redirect('/school/homework?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('homework_submissions')
    .update({
      teacher_feedback: parsed.data.teacher_feedback,
      status: parsed.data.status,
    })
    .eq('assignment_id', parsed.data.assignment_id)
    .eq('student_id', parsed.data.student_id)
    .eq('school_id', school_id);

  revalidatePath('/school/homework');
  redirect('/school/homework?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}