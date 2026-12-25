import { createSupabaseServerClient } from '@/lib/supabase/server';
import { requireSchoolPermission } from '@/lib/rbac';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function createSubject(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const code = String(formData.get('code') ?? '').trim().toUpperCase();
  const name = String(formData.get('name') ?? '').trim();
  const name_ar = String(formData.get('name_ar') ?? '').trim();
  const name_en = String(formData.get('name_en') ?? '').trim();
  const coefficient = Number(formData.get('coefficient') ?? 1);

  const ctx = await requireSchoolPermission(school_id, 'academics.manage');
  const { db } = ctx;

  const { error } = await db.from('subjects').insert({
    school_id,
    code,
    name,
    name_ar: name_ar || null,
    name_en: name_en || null,
    coefficient,
    is_active: true,
  });

  revalidatePath('/school/academics/subjects');
  redirect('/school/academics/subjects?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function SubjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolPermission(q.school, 'academics.read', 'read');
  const { db, school } = ctx;
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const { data: subjects } = await db
    .from('subjects')
    .select('id, code, name, name_ar, name_en, coefficient, is_active')
    .eq('school_id', school.id)
    .order('name');

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Matières &amp; Coefficients · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Référentiel multilingue FR / AR / EN et coefficients.</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Matière enregistrée.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={createSubject} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-5">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Code<input required name="code" className={input} placeholder="MATH" /></label>
        <label className="block text-xs font-medium">Nom (FR)<input required name="name" className={input} placeholder="Mathématiques" /></label>
        <label className="block text-xs font-medium">Nom (AR)<input name="name_ar" dir="rtl" className={input} placeholder="الرياضيات" /></label>
        <label className="block text-xs font-medium">Coeff.<input required type="number" step="0.5" min="0.5" name="coefficient" defaultValue={1} className={input} /></label>
        <div className="flex items-end">
          <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Ajouter</button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-[#DCE4ED] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DCE4ED] bg-[#F4F7FB] text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">Code</th><th className="px-4 py-3">Français</th><th className="px-4 py-3">Arabe</th><th className="px-4 py-3">Coeff.</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {(subjects ?? []).map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3 font-mono text-xs">{s.code}</td>
                <td className="px-4 py-3 font-semibold text-[#10243A]">{s.name}</td>
                <td className="px-4 py-3" dir="rtl">{s.name_ar ?? '—'}</td>
                <td className="px-4 py-3">{s.coefficient ?? 1}</td>
              </tr>
            ))}
            {(subjects ?? []).length === 0 && <tr><td colSpan={4} className="px-4 py-6 text-center text-slate-400">Aucune matière.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}



