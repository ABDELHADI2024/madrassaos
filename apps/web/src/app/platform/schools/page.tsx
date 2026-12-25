import { createSupabaseServerClient } from '@/lib/supabase/server';
import { PlatformNav } from '@/components/platform-nav';
import { redirect } from 'next/navigation';
import { PLATFORM_SWITCHES } from '@sms-pro/types';
import { filterAndPaginateSchools } from '@/lib/platform-utils';
import { ConfirmSubmitButton } from '@/components/confirm-submit-button';
import {
  createPlatformSchool,
  togglePlatformSchoolStatus,
  updateSchoolEnabledModules,
  activatePlatformSchool,
  prepareOwnerInvitation,
  sendOwnerInvitation,
  revokeOwnerInvitation,
  assignSchoolToGroup,
  approveDemoOpening,
  createPlatformDemoUser,
} from '../actions';

export const dynamic = 'force-dynamic';

export default async function PlatformPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const first = (value: string | string[] | undefined): string | undefined =>
    Array.isArray(value) ? value[0] : value;
  const q = {
    saved: first(params.saved),
    error: first(params.error),
    prospect: first(params.prospect),
    stage: first(params.stage),
    schoolQuery: first(params.schoolQuery),
    schoolStatus: first(params.schoolStatus),
    page: first(params.page),
  };
  const db = await createSupabaseServerClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect('/auth/login');
  const admin = await db.rpc('is_platform_admin');
  if (admin.error || admin.data !== true) redirect('/school/dashboard');

  const [{ data: schools }, { data: invitations }, { data: schoolGroups }] = await Promise.all([
    db.from('schools').select('id, name, commercial_name, code, city, status, is_active, group_id, enabled_modules, created_at').order('created_at', { ascending: false }),
    db.from('saas_owner_invitations').select('id, school_id, email, first_name, last_name, status, resend_count, expires_at').order('created_at', { ascending: false }),
    db.from('school_groups').select('id, code, name, created_at').order('name'),
  ]);
  const pagedSchools = filterAndPaginateSchools(schools ?? [], { query: q.schoolQuery, status: q.schoolStatus, page: Number(q.page) || 1, pageSize: 10 });
  const STATUS_LABELS = { draft: 'Brouillon', trial: 'Essai', active: 'Actif', suspended: 'Suspendu', archived: 'Archivé' } as const;
  const input = 'w-full rounded-lg border border-[#DCE4ED] px-3 py-2 text-sm';
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <h1 className="text-2xl font-bold text-[#10243A]">Interface 2</h1>
      <p>Gestion des écoles et activation des modules</p>
      <PlatformNav active="int2" />
      {q.saved && <p role="status">Opération enregistrée ({q.saved}).</p>}
      {q.error && <p role="alert">Erreur : {q.error}</p>}
        <form action={createPlatformSchool} className="space-y-3 rounded-xl border border-[#DCE4ED] bg-white p-5"><input type="hidden" name="next" value="/platform/schools" />
          <h2 className="text-lg font-semibold text-[#10243A]">Nouvel Établissement (brouillon)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium">Nom<input required name="name" className={input} placeholder="École Horizon" /></label>
            <label className="block text-xs font-medium">Code (slug)<input required name="code" className={input} placeholder="ecole-horizon" /></label>
            <label className="block text-xs font-medium">Ville<input name="city" className={input} placeholder="Casablanca" /></label>
            <label className="block text-xs font-medium">Email<input type="email" name="email" className={input} placeholder="contact@horizon.ma" /></label>
            <label className="block text-xs font-medium sm:col-span-2">Adresse<input name="address" className={input} placeholder="12, rue des Fleurs" /></label>
            <label className="block text-xs font-medium">Pays
              <select name="country_code" className={input} defaultValue="MA">
                <option value="MA">Maroc (MA)</option><option value="FR">France (FR)</option><option value="BE">Belgique (BE)</option><option value="CA">Canada (CA)</option><option value="DZ">Algérie (DZ)</option><option value="TN">Tunisie (TN)</option><option value="SN">Sénégal (SN)</option><option value="CI">Côte d’Ivoire (CI)</option>
              </select>
            </label>
            <label className="block text-xs font-medium">Téléphone<input name="phone" className={input} placeholder="+212 6 00 00 00 00" /></label>
            <label className="block text-xs font-medium sm:col-span-2">Nom commercial (si différent du nom officiel)<input name="commercial_name" className={input} placeholder="École Horizon" /></label>
          </div>
          <button type="submit" className="rounded-lg bg-[#087F78] px-4 py-2 text-sm font-semibold text-white hover:bg-[#10243A]">
            Créer l&apos;établissement
          </button>
        </form>
      {/* Schools & M01-M14 Switches */}
      <section className="space-y-4 rounded-xl border border-[#DCE4ED] bg-white p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#10243A]">
            Établissements &amp; Activations M01–M14 ({pagedSchools.total})
          </h2>
          <form className="flex flex-wrap gap-2" method="get">
            <input
              name="schoolQuery"
              defaultValue={q.schoolQuery}
              placeholder="Rechercher école, code, ville"
              className="rounded border border-[#DCE4ED] px-2.5 py-1 text-xs"
            />
            <select name="schoolStatus" defaultValue={q.schoolStatus} className="rounded border border-[#DCE4ED] px-2 py-1 text-xs">
              <option value="">Tous les statuts</option>
              {([['draft','Brouillon'],['trial','Essai'],['active','Actif'],['suspended','Suspendu'],['archived','Archivé']] as [string,string][]).map(([st, label]) => (
                <option key={st} value={st}>{label}</option>
              ))}
            </select>
            <button type="submit" className="rounded bg-[#10243A] px-2.5 py-1 text-xs font-semibold text-white">
              Filtrer
            </button>
          </form>
        </div>
        <div className="space-y-4">
          {pagedSchools.items.map((s) => {
            const mods = new Set(s.enabled_modules ?? ['M01', 'M02']);
            const schoolInvitations = (invitations ?? []).filter((inv) => inv.school_id === s.id);
            const canInvite = s.status === 'active' || s.status === 'trial';
            return (
              <div key={s.id} className="rounded-lg border border-[#DCE4ED] bg-[#F4F7FB] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#10243A]">{s.commercial_name ?? s.name} <span className="text-xs text-slate-500">({s.code})</span></p>
                    <p className="text-xs text-slate-500">{s.city ?? '—'} · Statut : <span className="font-semibold">{{draft:'Brouillon',trial:'Essai',active:'Actif',suspended:'Suspendu',archived:'Archivé'}[s.status as keyof typeof STATUS_LABELS] ?? s.status}</span></p>
                    <p className="mt-1"><a href={`/platform/schools/${s.id}`} className="text-xs font-semibold text-[#087F78] hover:underline">Fiche établissement →</a></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <form action={assignSchoolToGroup} className="flex items-center gap-1"><input type="hidden" name="next" value="/platform/schools" />
                      <input type="hidden" name="school_id" value={s.id} />
                      <select
                        name="group_id"
                        defaultValue={s.group_id ?? ''}
                        className="rounded border border-[#DCE4ED] bg-white px-2 py-1 text-xs"
                        aria-label="Groupe scolaire"
                      >
                        <option value="">Indépendant (sans groupe)</option>
                        {(schoolGroups ?? []).map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.code} · {g.name}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="rounded border border-[#DCE4ED] bg-white px-2 py-1 text-xs font-medium text-[#10243A]">
                        Lier
                      </button>
                    </form>
                    {s.status !== 'active' && (
                      <form action={activatePlatformSchool}><input type="hidden" name="next" value="/platform/schools" />
                        <input type="hidden" name="school_id" value={s.id} />
                        <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                          {s.status === 'suspended' ? 'Vérifier & réactiver' : 'Vérifier & activer'}
                        </button>
                      </form>
                    )}
                    {s.status === 'active' && (
                      <form action={togglePlatformSchoolStatus}><input type="hidden" name="next" value="/platform/schools" />
                        <input type="hidden" name="school_id" value={s.id} />
                        <input type="hidden" name="next_status" value="suspended" />
                        <ConfirmSubmitButton message="Suspendre cet établissement ? Les utilisateurs ne pourront plus se connecter." className="rounded border border-[#DCE4ED] bg-white px-3 py-1.5 text-xs font-semibold text-[#10243A]">
                          Suspendre
                        </ConfirmSubmitButton>
                      </form>
                    )}
                  </div>
                </div>

                <form action={updateSchoolEnabledModules} className="space-y-2"><input type="hidden" name="next" value="/platform/schools" />
                  <input type="hidden" name="school_id" value={s.id} />
                  <div className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
                    {PLATFORM_SWITCHES.map((sw) => (
                      <label key={sw.code} className="flex items-center gap-1.5 rounded bg-white px-2 py-1 text-xs border border-[#DCE4ED]">
                        <input type="checkbox" name="modules" value={sw.code} defaultChecked={mods.has(sw.code)} />
                        <span className="font-semibold text-[#087F78]">{sw.code}</span>
                        <span className="truncate text-slate-700">{sw.labelFr}</span>
                      </label>
                    ))}
                  </div>
                  <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                    Enregistrer modules M01–M14
                  </button>
                </form>

                {s.code === 'ecole-demonstration' && (
                  <div className="space-y-2 rounded-lg border border-dashed border-[#087F78] bg-white p-3">
                    <p className="text-xs font-semibold text-[#10243A]">Déblocage démonstration (DEV uniquement, SMS-FONCTIONNEL-001)</p>
                    <form action={approveDemoOpening} className="flex flex-wrap items-center gap-2"><input type="hidden" name="next" value="/platform/schools" />
                      <input type="hidden" name="school_id" value={s.id} />
                      <button type="submit" className="rounded bg-[#087F78] px-3 py-1.5 text-xs font-semibold text-white">
                        Approuver l&apos;ouverture (démo)
                      </button>
                      <span className="text-xs text-slate-500">Simplifié : limité à l&apos;École Démonstration, audité. L&apos;activation reste ensuite « Vérifier &amp; activer ».</span>
                    </form>
                    <form action={createPlatformDemoUser} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4"><input type="hidden" name="next" value="/platform/schools" />
                      <input type="hidden" name="school_id" value={s.id} />
                      <label className="text-xs font-medium">Prénom<input required name="first_name" className={input} /></label>
                      <label className="text-xs font-medium">Nom<input required name="last_name" className={input} /></label>
                      <label className="text-xs font-medium">Email (recette)<input required type="email" name="email" className={input} placeholder="demo.owner@recette.local" /></label>
                      <label className="text-xs font-medium">Téléphone<input name="phone" className={input} /></label>
                      <label className="text-xs font-medium">Rôle
                        <select required name="role_code" className={input} defaultValue="director">
                          <option value="owner">Propriétaire / Fondateur</option>
                          <option value="director">Directeur Général</option>
                          <option value="pedagogic_director">Directeur Pédagogique</option>
                          <option value="finance">Direction Financière / Économat</option>
                          <option value="admissions">Admissions &amp; Inscriptions</option>
                          <option value="school_admin">Administration</option>
                          <option value="secretary">Secrétariat</option>
                          <option value="staff">Personnel administratif</option>
                          <option value="teacher">Enseignant</option>
                          <option value="parent">Parent / Tuteur</option>
                          <option value="student">Élève</option>
                        </select>
                      </label>
                      <label className="text-xs font-medium">Mot de passe initial<input required type="password" name="password" autoComplete="new-password" minLength={8} className={input} /></label>
                      <div className="flex items-end">
                        <button type="submit" className="w-full rounded bg-[#10243A] px-3 py-2 text-xs font-semibold text-white">
                          Créer le compte (démo, avec mot de passe)
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {canInvite && (
                  <div className="space-y-2">
                    <form action={prepareOwnerInvitation} className="grid gap-2 rounded-lg border border-[#DCE4ED] bg-white p-3 sm:grid-cols-2 lg:grid-cols-4"><input type="hidden" name="next" value="/platform/schools" />
                      <input type="hidden" name="school_id" value={s.id} />
                      <label className="text-xs font-medium">Prénom<input required name="first_name" className={input} /></label>
                      <label className="text-xs font-medium">Nom<input required name="last_name" className={input} /></label>
                      <label className="text-xs font-medium">Adresse électronique<input required type="email" name="email" className={input} /></label>
                      <div className="flex items-end">
                        <button type="submit" className="w-full rounded bg-[#10243A] px-3 py-2 text-xs font-semibold text-white">
                          Préparer l&apos;invitation propriétaire
                        </button>
                      </div>
                    </form>
                    {schoolInvitations.map((inv) => (
                      <div key={inv.id} className="flex flex-wrap items-center justify-between gap-2 rounded border border-[#DCE4ED] bg-white px-3 py-2 text-xs">
                        <span>
                          <strong>{inv.first_name} {inv.last_name}</strong> ({inv.email}) · Statut : <span className="font-semibold text-[#087F78]">{inv.status}</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {(inv.status === 'pending' || inv.status === 'sent' || inv.status === 'expired') && (
                            <form action={sendOwnerInvitation}><input type="hidden" name="next" value="/platform/schools" />
                              <input type="hidden" name="school_id" value={s.id} />
                              <input type="hidden" name="email" value={inv.email} />
                              <input type="hidden" name="resend" value={inv.status === 'pending' ? 'false' : 'true'} />
                              <button type="submit" className="rounded bg-[#087F78] px-2.5 py-1 text-white">
                                {inv.status === 'pending' ? 'Envoyer' : 'Renvoyer'}
                              </button>
                            </form>
                          )}
                          {inv.status !== 'accepted' && inv.status !== 'revoked' && (
                            <form action={revokeOwnerInvitation}><input type="hidden" name="next" value="/platform/schools" />
                              <input type="hidden" name="school_id" value={s.id} />
                              <input type="hidden" name="email" value={inv.email} />
                              <ConfirmSubmitButton message="Révoquer cette invitation propriétaire ?" className="rounded border border-red-200 px-2.5 py-1 text-red-700">
                                Révoquer
                              </ConfirmSubmitButton>
                            </form>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
                    })}
          {pagedSchools.items.length === 0 && (
            <p className="rounded-lg border border-[#DCE4ED] bg-white p-4 text-sm text-slate-500">Aucun établissement ne correspond à ces critères.</p>
          )}
          {pagedSchools.totalPages > 1 && (
            <nav className="flex items-center gap-2 text-xs" aria-label="Pagination des établissements">
              {pagedSchools.page > 1 && (
                <a className="rounded border border-[#DCE4ED] bg-white px-2.5 py-1" href={`/platform/schools?schoolQuery=${encodeURIComponent(q.schoolQuery ?? '')}&schoolStatus=${encodeURIComponent(q.schoolStatus ?? '')}&page=${pagedSchools.page - 1}`}>Précédent</a>
              )}
              <span>Page {pagedSchools.page} / {pagedSchools.totalPages}</span>
              {pagedSchools.page < pagedSchools.totalPages && (
                <a className="rounded border border-[#DCE4ED] bg-white px-2.5 py-1" href={`/platform/schools?schoolQuery=${encodeURIComponent(q.schoolQuery ?? '')}&schoolStatus=${encodeURIComponent(q.schoolStatus ?? '')}&page=${pagedSchools.page + 1}`}>Suivant</a>
              )}
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}



