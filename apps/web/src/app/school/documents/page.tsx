import { createIntegrationWebhook, deleteIntegrationWebhook, rotateIntegrationWebhookSecret } from './actions';
import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission, requireSchoolPermission } from '@/lib/rbac';
import { requireSchoolModule } from '@/lib/module-guard';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

async function registerDocument(formData: FormData) {
  'use server';
  const school_id = String(formData.get('school_id') ?? '').trim();
  const file_name = String(formData.get('file_name') ?? '').trim();
  const owner_entity_type = z
    .enum(['school', 'student', 'hr', 'finance'])
    .catch('school')
    .parse(String(formData.get('owner_entity_type') ?? 'school'));
  const file = formData.get('file') as File | null;
  const { db, user } = await requireSchoolPermission(school_id, 'documents.manage', 'mutation');

  if (file && file.size > MAX_UPLOAD_BYTES) {
    redirect('/school/documents?school=' + encodeURIComponent(school_id) + '&error=FILE_TOO_LARGE');
  }

  let storage_path = `${school_id}/${crypto.randomUUID()}-${file_name || 'document.pdf'}`;
  let mime_type = 'application/pdf';
  let size_bytes = 0;

  if (file && file.size > 0) {
    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    storage_path = `${school_id}/${crypto.randomUUID()}-${safeFileName}`;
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
  redirect(
    '/school/documents?school=' +
      encodeURIComponent(school_id) +
      (error ? '&error=' + encodeURIComponent(error.message) : '&saved=1')
  );
}

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; q?: string; category?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const { db, user, school, isPlatformAdmin, isOwner } = await requireSchoolContext(q.school, undefined, 'read');
  if (!school) return <p className="p-6">Aucun établissement accessible.</p>;

  await requireSchoolModule('M13', q.school);

  const effective = await getEffectivePermissionsForUser(db, school.id, user.id, isPlatformAdmin, isOwner);
  const canManageDocs = hasEffectivePermission(effective, 'documents.manage');

  let docQuery = db
    .from('school_documents')
    .select('id, file_name, owner_entity_type, storage_path, mime_type, size_bytes, version, created_at')
    .eq('school_id', school.id)
    .order('created_at', { ascending: false })
    .limit(100);

  if (q.category && ['school', 'student', 'hr', 'finance'].includes(q.category)) {
    docQuery = docQuery.eq('owner_entity_type', q.category);
  }
  if (q.q && q.q.trim().length >= 2) {
    docQuery = docQuery.ilike('file_name', `%${q.q.trim()}%`);
  }

  const { data: docs } = await docQuery;

  const webhookResult = canManageDocs
    ? await db.from('integration_webhooks')
        .select('id, name, url, events, is_active, failure_count')
        .eq('school_id', school.id)
        .order('name')
    : null;
  const signedUrls = new Map<string, string>();
  await Promise.all(
    (docs ?? [])
      .filter((d) => d.size_bytes > 0 && d.storage_path)
      .slice(0, 25)
      .map(async (d) => {
        const { data } = await db.storage.from('school-documents').createSignedUrl(d.storage_path, 300);
        if (data?.signedUrl) signedUrls.set(d.id, data.signedUrl);
      })
  );

  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-[#10243A]">
          Documents &amp; Archivage · {school.commercial_name ?? school.name}
        </h1>
        <p className="text-sm text-slate-500">
          Stockage privé isolé par établissement (<code>school-documents/&lt;school_id&gt;/...</code>).
        </p>
      </header>
      {q.saved && (
        <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
          Opération enregistrée.
        </p>
      )}
      {q.error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          Erreur : {q.error}
        </p>
      )}

      {canManageDocs && (
        <form action={registerDocument} className="grid gap-3 rounded-xl border border-[#DCE4ED] bg-white p-5 sm:grid-cols-4">
          <input type="hidden" name="school_id" value={school.id} />
          <label className="block text-xs font-medium">
            Nom du document
            <input required name="file_name" className={input} placeholder="Règlement intérieur 2026" />
          </label>
          <label className="block text-xs font-medium">
            Catégorie
            <select name="owner_entity_type" className={input}>
              <option value="school">Établissement</option>
              <option value="student">Dossier élève</option>
              <option value="hr">Ressources Humaines</option>
              <option value="finance">Finance</option>
            </select>
          </label>
          <label className="block text-xs font-medium">
            Fichier (max 10 Mo)
            <input type="file" name="file" className={input} />
          </label>
          <div className="flex items-end">
            <button type="submit" className="w-full rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">
              Archiver
            </button>
          </div>
        </form>
      )}

      {canManageDocs && (
        <section aria-labelledby="webhooks-heading" className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5">
          <h2 id="webhooks-heading" className="text-lg font-bold text-[#10243A]">Webhooks</h2>
          <form action={createIntegrationWebhook} className="grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="school_id" value={school.id} />
            <label>Nom<input required name="name" className={input} /></label>
            <label>URL<input required type="url" name="url" className={input} /></label>
            <label>Événements<input required name="events" defaultValue="document.uploaded" className={input} /></label>
            <label>Secret<input required type="password" name="secret" minLength={16} autoComplete="new-password" className={input} /></label>
            <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white">Créer le webhook</button>
          </form>
          {webhookResult?.error ? (
            <p role="alert" className="text-sm text-red-800">Impossible de charger les webhooks.</p>
          ) : (
            <>
              {(webhookResult?.data ?? []).map((hook) => (
                <div key={hook.id} className="space-y-2 rounded-lg border border-[#DCE4ED] p-3">
                  <p className="font-semibold text-[#10243A]">{hook.name}</p>
                  <p className="break-all text-sm text-slate-500">{hook.url}</p>
                  <p className="text-sm text-slate-500">{(hook.events ?? []).join(', ')} · {hook.is_active ? 'Actif' : 'Inactif'} · Échecs : {hook.failure_count}</p>
                  <form action={rotateIntegrationWebhookSecret} className="flex flex-wrap items-end gap-2">
                    <input type="hidden" name="school_id" value={school.id} />
                    <input type="hidden" name="webhook_id" value={hook.id} />
                    <label>Nouveau secret<input required type="password" name="secret" minLength={16} autoComplete="new-password" className={input} /></label>
                    <button type="submit" className="rounded-lg bg-[#087F78] px-3 py-2 text-sm text-white">Changer le secret</button>
                  </form>
                  <details>
                    <summary className="cursor-pointer text-sm text-[#10243A]">Supprimer le webhook</summary>
                    <form action={deleteIntegrationWebhook} className="mt-2">
                      <input type="hidden" name="school_id" value={school.id} />
                      <input type="hidden" name="webhook_id" value={hook.id} />
                      <button type="submit" className="rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm text-[#10243A]">Confirmer la suppression</button>
                    </form>
                  </details>
                </div>
              ))}
              {(webhookResult?.data ?? []).length === 0 && <p className="text-sm text-slate-500">Aucun webhook.</p>}
            </>
          )}
        </section>
      )}

      <form method="get" className="flex flex-wrap items-end gap-2 rounded-xl border border-[#DCE4ED] bg-white p-4">
        <input type="hidden" name="school" value={school.id} />
        <input
          name="q"
          defaultValue={q.q ?? ''}
          placeholder="Rechercher un document..."
          className="rounded-lg border border-[#DCE4ED] px-3 py-1.5 text-sm"
        />
        <select name="category" defaultValue={q.category ?? ''} className="rounded-lg border border-[#DCE4ED] px-3 py-1.5 text-sm">
          <option value="">Toutes catégories</option>
          <option value="school">Établissement</option>
          <option value="student">Dossier élève</option>
          <option value="hr">Ressources Humaines</option>
          <option value="finance">Finance</option>
        </select>
        <button type="submit" className="rounded-lg bg-[#10243A] px-3 py-1.5 text-sm font-semibold text-white">
          Filtrer
        </button>
      </form>

      <div className="space-y-2">
        {(docs ?? []).map((d) => {
          const downloadUrl = signedUrls.get(d.id);
          return (
            <div key={d.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE4ED] bg-white p-4 text-sm">
              <div>
                <p className="font-semibold text-[#10243A]">{d.file_name}</p>
                <p className="text-xs text-slate-500">
                  {d.owner_entity_type} · {d.mime_type} · {d.size_bytes} octets
                </p>
              </div>
              <div className="flex items-center gap-3">
                {downloadUrl && (
                  <a
                    href={downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-[#087F78] px-2.5 py-1 text-xs font-semibold text-[#087F78] hover:bg-teal-50"
                  >
                    Télécharger
                  </a>
                )}
                <span className="text-xs text-slate-400">{new Date(d.created_at).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          );
        })}
        {(docs ?? []).length === 0 && <p className="text-sm text-slate-400">Aucun document archivé.</p>}
      </div>
    </div>
  );
}



