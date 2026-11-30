'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const field = (f: FormData, k: string) => String(f.get(k) ?? '').trim();

export async function submitPublicProspect(formData: FormData) {
  const db = await createSupabaseServerClient();
  const school_name = field(formData, 'school_name');
  const contact_name = field(formData, 'contact_name');
  const contact_email = field(formData, 'contact_email');
  const contact_phone = field(formData, 'contact_phone');
  const city = field(formData, 'city');
  const notes = field(formData, 'notes');

  const { error } = await db.rpc('v3_submit_saas_prospect', {
    p_school_name: school_name,
    p_contact_name: contact_name,
    p_contact_email: contact_email,
    p_contact_phone: contact_phone || null,
    p_city: city || null,
    p_notes: notes || null,
  });

  if (error) {
    redirect('/?prospect_error=' + encodeURIComponent(error.message) + '#demo');
  }

  redirect('/?prospect_saved=1#demo');
}
