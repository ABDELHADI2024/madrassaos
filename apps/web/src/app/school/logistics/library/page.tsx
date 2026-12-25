import { requireSchoolContext } from '@/lib/school-context';
import { getEffectivePermissionsForUser, hasEffectivePermission } from '@/lib/rbac';
import Link from 'next/link';
import { createLibraryBook, createLibraryLoan, returnLibraryBook } from '../actions';

export const dynamic = 'force-dynamic';

export default async function LogisticsLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const ctx = await requireSchoolContext(q.school, undefined, 'read');
  if (!ctx.school) return <main className="p-6">Aucun établissement accessible.</main>;

  if (!(ctx.school.enabled_modules ?? []).includes('M09')) {
    return <main className="p-6 text-sm text-slate-500">Module Bibliothèque (M09) désactivé.</main>;
  }

  const effective = await getEffectivePermissionsForUser(ctx.db, ctx.school.id, ctx.user.id, ctx.isPlatformAdmin, ctx.isOwner);
  const canManage = (hasEffectivePermission(effective, 'library.manage') || hasEffectivePermission(effective, 'logistics.manage'));
  const schoolId = ctx.school.id;

  const [{ data: books }, { data: loans }, { data: members }] = await Promise.all([
    ctx.db.from('library_books').select('id, isbn, title, author, copies_total, copies_available').eq('school_id', schoolId).order('title'),
    ctx.db.from('library_loans').select('id, book_id, borrower_profile_id, due_date, returned_at').eq('school_id', schoolId).order('created_at', { ascending: false }).limit(100),
    ctx.db.from('memberships').select('user_id, profiles!inner(id, full_name)').eq('school_id', schoolId).eq('status', 'active').limit(200),
  ]);

  const bookMap = new Map((books ?? []).map((b) => [b.id, b.title]));

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Bibliothèque (M09)</p>
          <h1 className="text-2xl font-bold text-slate-900">Ouvrages &amp; Prêts atomiques</h1>
        </div>
        <Link href={`/school/logistics?school=${schoolId}`} className="text-sm text-teal-700 underline">← Logistique</Link>
      </header>
      {q.saved && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">Enregistrement effectué.</p>}
      {q.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{q.error}</p>}

      {canManage && (
        <div className="grid gap-6 md:grid-cols-2">
          <form action={createLibraryBook} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Ajouter un ouvrage</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <input name="title" required placeholder="Titre" className="rounded border px-3 py-2 text-sm" />
            <div className="grid grid-cols-3 gap-2">
              <input name="author" required placeholder="Auteur" className="rounded border px-3 py-2 text-sm" />
              <input name="isbn" placeholder="ISBN" className="rounded border px-3 py-2 text-sm" />
              <input type="number" min="1" name="copies_total" defaultValue="1" className="rounded border px-3 py-2 text-sm" />
            </div>
            <button className="rounded bg-teal-700 px-4 py-2 text-sm text-white">Ajouter</button>
          </form>

          <form action={createLibraryLoan} className="grid gap-3 rounded-xl border bg-white p-5">
            <h2 className="font-semibold">Enregistrer un prêt</h2>
            <input type="hidden" name="school_id" value={schoolId} />
            <select name="book_id" required className="rounded border px-3 py-2 text-sm">
              <option value="">Ouvrage…</option>
              {(books ?? []).filter((b) => b.copies_available > 0).map((b) => (
                <option key={b.id} value={b.id}>{b.title} ({b.copies_available}/{b.copies_total})</option>
              ))}
            </select>
            <select name="borrower_profile_id" required className="rounded border px-3 py-2 text-sm">
              <option value="">Emprunteur…</option>
              {(members ?? []).map((m) => {
                const p = Array.isArray(m.profiles) ? m.profiles[0] : m.profiles;
                return <option key={m.user_id} value={m.user_id}>{p?.full_name ?? m.user_id}</option>;
              })}
            </select>
            <input type="date" name="due_date" required className="rounded border px-3 py-2 text-sm" />
            <button className="rounded bg-slate-800 px-4 py-2 text-sm text-white">Prêter</button>
          </form>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Catalogue ({(books ?? []).length})</div>
          {(books ?? []).map((b) => (
            <div key={b.id} className="flex justify-between px-5 py-3 text-sm">
              <span><strong>{b.title}</strong> · {b.author}</span>
              <span className="text-xs text-slate-500">{b.copies_available}/{b.copies_total} dispo</span>
            </div>
          ))}
        </section>

        <section className="rounded-xl border bg-white divide-y">
          <div className="px-5 py-3 font-semibold">Prêts ({(loans ?? []).length})</div>
          {(loans ?? []).map((l) => (
            <div key={l.id} className="flex items-center justify-between px-5 py-3 text-sm">
              <span>{bookMap.get(l.book_id) ?? 'Ouvrage'} · retour {l.due_date}</span>
              {!l.returned_at && canManage ? (
                <form action={returnLibraryBook}>
                  <input type="hidden" name="school_id" value={schoolId} />
                  <input type="hidden" name="loan_id" value={l.id} />
                  <button className="rounded bg-slate-800 px-2.5 py-1 text-xs text-white">Retourner</button>
                </form>
              ) : (
                <span className="text-xs text-emerald-700">Retourné</span>
              )}
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}



