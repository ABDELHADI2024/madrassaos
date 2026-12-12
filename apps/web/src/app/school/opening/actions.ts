'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';

function schoolId(form: FormData) {
  return z.string().uuid().parse(form.get('school_id'));
}

export async function submitOpening(form: FormData) {
  const id = schoolId(form);
  const db = await createSupabaseServerClient();
  const { error } = await db.rpc('school_opening_submit', { p_school: id });
  redirect('/school/opening?school=' + id + (error ? '&error=' + encodeURIComponent(error.message) : ''));
}

export async function decideOpening(form: FormData) {
  const id = schoolId(form);
  const version = z.coerce.number().int().positive().parse(form.get('version'));
  const db = await createSupabaseServerClient();
  const { error } = await db.rpc('school_opening_decide', {
    p_school: id,
    p_version: version,
    p_category: form.get('category'),
    p_item: form.get('item'),
    p_correction: form.get('correction'),
  });
  redirect('/platform/opening?school=' + id + (error ? '&error=' + encodeURIComponent(error.message) : ''));
}

export async function openFamilies(form: FormData) {
  const id = schoolId(form);
  const db = await createSupabaseServerClient();
  const { error } = await db.rpc('school_opening_enable_families', { p_school: id });
  redirect('/school/opening?school=' + id + (error ? '&error=' + encodeURIComponent(error.message) : ''));
}

export async function confirmOpening(form: FormData) {
  const id = schoolId(form);
  const version = z.coerce.number().int().positive().parse(form.get('version'));
  const db = await createSupabaseServerClient();
  const { error } = await db.rpc('school_opening_confirm', { p_school: id, p_version: version });
  redirect('/school/opening?school=' + id + (error ? '&error=' + encodeURIComponent(error.message) : ''));
}
