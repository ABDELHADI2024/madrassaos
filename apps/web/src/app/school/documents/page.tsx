import { requireSchoolContext } from '@/lib/school-context';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function registerDocument(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '');
  const file_name = String(formData.get('file_name') ?? '').trim();
  const owner_entity_type = String(formData.get('owner_entity_type') ?? 'school');
  const file = formData.get('file') as File | null;
  const { db, user } = await requireSchoolContext(school_id);

  let storage_path = `${school_id}/${crypto.randomUUID()}-${file_name || 'document.pdf'}`;
  let mime_type = 'application/pdf';
  let size_bytes = 0;

  if (file && file.size > 0) {
    storage_path = `${school_id}/${crypto.randomUUID()}-${file.name}`;
    mime_type = file.type || 'application/octet-stream';
    size_bytes = file.size;
    const { error: upErr } = await db.storage.from('school-documents').upload(storage_path, file);
    if (upErr) {
      redirect('/school/documents?school=' + encodeURIComponent(school_id) + '&error=' + encodeURIComponent(upErr.message));
    }
  }

  const { error } = await db.from('school_documents').insert({
    school_id,
    owner_entity_type,
    storage_bucket: 'school-documents',
    storage_path,
    file_name: file_name || file?.name || 'Document',
    mime_type,
    size_bytes,
    uploaded_by: user.id,
  });

  revalidatePath('/school/documents');
  redirect('/school/documents?school=' + encodeURIComponent(school_id) + (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1'));
}

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, school } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  const { data: docs } = await db
    .from('school_documents')
    .select('id, file_name, owner_entity_type, storage_path, mime_type, size_bytes, created_at')
    .eq('school_id', school.id)
    .order('created_at', { ascending: false });

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">Documents &amp; Archivage · {school.commercial_name ?? school.name}</h1>
        <p className="text-sm text-slate-500">Stockage privé isolé par établissement (`school-documents/&lt;school_id&gt;/...`).</p>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Document archivé.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Erreur : {q.error}</p>}

      <form action={registerDocument} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
        <input type="hidden" name="school_id" value={school.id} />
        <label className="block text-xs font-medium">Nom du document<input required name="file_name" className={input} placeholder="Règlement intérieur 2026" /></label>
        <label className="block text-xs font-medium">Catégorie<select name="owner_entity_type" className={input}><option value="school">Établissement</option><option value="student">Dossier élève</option><option value="hr">Ressources Humaines</option><option value="finance">Finance</option></select></label>
        <label className="block text-xs font-medium">Fichier<input type="file" name="file" className={input} /></label>
        <div className="flex items-end">
          <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Archiver</button>
        </div>
      </form>

      <div className="space-y-2">
        {(docs ?? []).map((d) => (
          <div key={d.id} className="flex items-center justify-between rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
            <div>
              <p className="font-semibold text-[#10243A]">{d.file_name}</p>
              <p className="text-xs text-slate-500">{d.owner_entity_type} · {d.mime_type} · {d.size_bytes} octets</p>
            </div>
            <span className="text-xs text-slate-400">{new Date(d.created_at).toLocaleDateString('fr-FR')}</span>
          </div>
        ))}
        {(docs ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun document archivé.</p>}
      </div>
    </div>
  );
}
