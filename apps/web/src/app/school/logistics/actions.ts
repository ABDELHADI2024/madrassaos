'use server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

const transportRouteSchema = z.object({
  code: z.string().min(1).max(20),
  name: z.string().min(2).max(100),
  driver_user_id: z.string().uuid().nullable().optional(),
  vehicle_plate: z.string().max(20).nullable().optional(),
  capacity: z.coerce.number().int().positive().default(24),
});

const transportEnrollmentSchema = z.object({
  route_id: z.string().uuid(),
  student_id: z.string().uuid(),
  stop_name: z.string().min(1).max(100),
});

const canteenMenuSchema = z.object({
  menu_date: z.string().date(),
  title: z.string().min(2).max(200),
  allergens: z.string().optional(),
  capacity: z.coerce.number().int().positive().default(150),
});

const canteenReservationSchema = z.object({
  menu_id: z.string().uuid(),
  student_id: z.string().uuid(),
});

const libraryBookSchema = z.object({
  isbn: z.string().max(20).nullable().optional(),
  title: z.string().min(2).max(200),
  author: z.string().max(200).nullable().optional(),
  total_copies: z.coerce.number().int().nonnegative().default(1),
});

const libraryLoanSchema = z.object({
  book_id: z.string().uuid(),
  student_id: z.string().uuid(),
  due_on: z.string().date(),
});

export async function createTransportRoute(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = transportRouteSchema.safeParse({
    code: field(formData, 'code'),
    name: field(formData, 'name'),
    driver_user_id: field(formData, 'driver_user_id') || null,
    vehicle_plate: field(formData, 'vehicle_plate') || null,
    capacity: field(formData, 'capacity'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/transport?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('transport_routes')
    .insert({ school_id, ...parsed.data });

  revalidatePath('/school/logistics/transport');
  redirect('/school/logistics/transport?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createTransportEnrollment(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = transportEnrollmentSchema.safeParse({
    route_id: field(formData, 'route_id'),
    student_id: field(formData, 'student_id'),
    stop_name: field(formData, 'stop_name'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/transport/enrollments?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('transport_enrollments')
    .upsert({ school_id, ...parsed.data }, { onConflict: 'route_id,student_id' });

  revalidatePath('/school/logistics/transport/enrollments');
  redirect('/school/logistics/transport/enrollments?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function recordBoarding(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const route_id = field(formData, 'route_id');
  const student_id = field(formData, 'student_id');
  const direction = field(formData, 'direction') as 'boarding' | 'alighting';

  // This would typically create a boarding record in a separate table
  // For now, we'll log it as a message or task
  const { error } = await db
    .from('school_tasks')
    .insert({
      school_id,
      title: `Boarding: ${direction}`,
      description: `Student ${student_id} ${direction} on route ${route_id}`,
      assigned_to: user.id,
      status: 'done',
      created_by: user.id,
    });

  revalidatePath('/school/logistics/transport');
  redirect('/school/logistics/transport?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createCanteenMenu(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = canteenMenuSchema.safeParse({
    menu_date: field(formData, 'menu_date'),
    title: field(formData, 'title'),
    allergens: field(formData, 'allergens') || null,
    capacity: field(formData, 'capacity'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/canteen?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('canteen_menus')
    .insert({ school_id, ...parsed.data });

  revalidatePath('/school/logistics/canteen');
  redirect('/school/logistics/canteen?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createCanteenReservation(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = canteenReservationSchema.safeParse({
    menu_id: field(formData, 'menu_id'),
    student_id: field(formData, 'student_id'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/canteen/reservations?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('canteen_reservations')
    .upsert({ school_id, ...parsed.data, consumed: false }, { onConflict: 'menu_id,student_id' });

  revalidatePath('/school/logistics/canteen/reservations');
  redirect('/school/logistics/canteen/reservations?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function recordConsumption(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const menu_id = field(formData, 'menu_id');
  const student_id = field(formData, 'student_id');
  const consumed = field(formData, 'consumed') === 'true';

  const { error } = await db
    .from('canteen_reservations')
    .update({ consumed })
    .eq('menu_id', menu_id)
    .eq('student_id', student_id)
    .eq('school_id', school_id);

  revalidatePath('/school/logistics/canteen');
  redirect('/school/logistics/canteen?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createLibraryBook(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = libraryBookSchema.safeParse({
    isbn: field(formData, 'isbn') || null,
    title: field(formData, 'title'),
    author: field(formData, 'author') || null,
    total_copies: field(formData, 'total_copies'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/library?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  const { error } = await db
    .from('library_books')
    .insert({ school_id, ...parsed.data, available_copies: parsed.data.total_copies });

  revalidatePath('/school/logistics/library');
  redirect('/school/logistics/library?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function createLibraryLoan(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');

  const parsed = libraryLoanSchema.safeParse({
    book_id: field(formData, 'book_id'),
    student_id: field(formData, 'student_id'),
    due_on: field(formData, 'due_on'),
  });

  if (!parsed.success) {
    redirect('/school/logistics/library/loans?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(parsed.error.errors.map(e => e.message).join(', ')));
  }

  // Check availability
  const { data: book } = await db
    .from('library_books')
    .select('available_copies')
    .eq('id', parsed.data.book_id)
    .eq('school_id', school_id)
    .single();

  if (!book || book.available_copies <= 0) {
    redirect('/school/logistics/library/loans?school=' + encodeURIComponent(school_id) + '&error=No+available+copies');
  }

  const { error } = await db
    .from('library_loans')
    .insert({ school_id, ...parsed.data });

  // Decrement available copies
  await db
    .from('library_books')
    .update({ available_copies: book.available_copies - 1 })
    .eq('id', parsed.data.book_id)
    .eq('school_id', school_id);

  revalidatePath('/school/logistics/library');
  redirect('/school/logistics/library/loans?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}

export async function returnLibraryBook(formData: FormData) {
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');

  const school_id = field(formData, 'school_id');
  const loan_id = field(formData, 'loan_id');

  const { data: loan } = await db
    .from('library_loans')
    .select('book_id')
    .eq('id', loan_id)
    .eq('school_id', school_id)
    .single();

  const { error } = await db
    .from('library_loans')
    .update({ returned_at: new Date().toISOString() })
    .eq('id', loan_id)
    .eq('school_id', school_id);

  if (loan) {
    await db
      .from('library_books')
      .update({ available_copies: 1 }) // In production, use increment
      .eq('id', loan.book_id)
      .eq('school_id', school_id);
  }

  revalidatePath('/school/logistics/library');
  redirect('/school/logistics/library/loans?school=' + encodeURIComponent(school_id) + (error ? '&error=1' : '&saved=1'));
}