import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { School, ArrowRight, Check, Mail } from 'lucide-react';

export const dynamic = 'force-dynamic';

const STEPS = [
  { id: 'info', label: 'Informations' },
  { id: 'modules', label: 'Modules' },
  { id: 'owner', label: 'Propriétaire' },
  { id: 'confirm', label: 'Confirmation' },
];

export default async function SchoolWizardPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string; saved?: string; error?: string }>;
}) {
  const q = await searchParams;
  const step = (q.step ?? 'info') as 'info' | 'modules' | 'owner' | 'confirm';
  const stepIndex = STEPS.findIndex((s) => s.id === step);

  if (stepIndex === -1) {
    return redirect('/platform/schools/create/wizard?step=info');
  }

  const current = STEPS[stepIndex] ?? STEPS[0]!;

  if (q.saved) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">École créée</h1>
        <p className="mt-2 text-sm text-slate-500">L'établissement a été créé avec succès.</p>
        <Link href="/platform/schools" className="text-sm text-teal-700 underline">
          Voir la liste des établissements
        </Link>
      </div>
    );
  }

  if (q.error) {
    return (
      <div className="mx-auto max-w-4xl rounded-xl border border-[#DCE4ED] bg-white p-8 text-center">
        <h1 className="text-xl font-bold text-[#10243A]">Erreur</h1>
        <p className="mt-2 text-sm text-slate-500">{q.error}</p>
        <Link href="/platform/schools/create/wizard" className="text-sm text-teal-700 underline">
          Retour à l'assistant
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl p-4 md:p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-teal-700">MadrassaOS · Super Admin SaaS</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Assistant création école</h1>
          <p className="mt-1 text-sm text-slate-500">
            Étape {stepIndex + 1} sur {STEPS.length} - {current.label}
          </p>
        </div>
      </header>

      <div className="rounded-xl border bg-white shadow-sm p-6">
        {/* Progress bar */}
        <div className="flex items-center gap-4 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                i < stepIndex
                  ? 'bg-teal-700 text-white'
                  : i === stepIndex
                  ? 'bg-white border-2 border-teal-700 text-teal-700'
                  : 'bg-slate-100 text-slate-500 border-slate-200'
              }`}>
                {i < stepIndex ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${
                i < stepIndex ? 'text-slate-700' : 'text-slate-500'
              }`}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="space-y-6">
          {step === 'info' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Informations de l'école</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nom de l'établissement
                  </label>
                  <input
                    name="school_name"
                    required
                    className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Code établissement
                  </label>
                  <input
                    name="code"
                    required
                    className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email propriétaire
                  </label>
                  <input
                    name="owner_email"
                    type="email"
                    required
                    className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </form>
            </div>
          )}
          {step === 'modules' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Modules activés</h3>
              <p className="text-sm text-slate-500 mb-4">
                Sélectionnez les modules à activer pour cet établissement.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { id: 'M01', label: 'Pédagogie' },
                  { id: 'M02', label: 'Vie scolaire' },
                  { id: 'M03', label: 'Finance' },
                  { id: 'M04', label: 'RH' },
                  { id: 'M05', label: 'Admissions' },
                  { id: 'M06', label: 'Transport' },
                  { id: 'M07', label: 'Cantine' },
                  { id: 'M08', label: 'Bibliothèque' },
                  { id: 'M09', label: 'Infirmerie' },
                  { id: 'M10', label: 'Logistique' },
                  { id: 'M11', label: 'Communication' },
                  { id: 'M12', label: 'RH & Documents' },
                  { id: 'M13', label: 'Pilotage' },
                  { id: 'M14', label: 'Sécurité' },
                ].map((m) => (
                  <label key={m.id} className="flex items-start gap-3 p-3 rounded border border-slate-300 hover:border-teal-500 cursor-pointer transition-colors group">
                    <input
                      type="checkbox"
                      name="modules"
                      value={m.id}
                      defaultChecked
                      className="w-4 h-4 rounded border-slate-300 text-teal-700 focus:ring-teal-500"
                    />
                    <span className="text-sm text-slate-700">{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
          {step === 'owner' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Propriétaire de l'école</h3>
              <p className="text-sm text-slate-500 mb-4">
                Désignez le propriétaire de l'établissement qui pourra gérer l'école.
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email du propriétaire
                  </label>
                  <input
                    name="owner_email"
                    type="email"
                    required
                    className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Rôle initial
                  </label>
                  <select name="owner_role" className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500">
                    <option value="owner">Propriétaire / Fondateur</option>
                    <option value="director">Directeur</option>
                  </select>
                </div>
              </div>
            </div>
          )}
          {step === 'confirm' && (
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4">Confirmation</h3>
              <p className="text-sm text-slate-500 mb-4">
                Vérifiez les informations avant de créer l'école.
              </p>
              <div className="bg-slate-50 rounded p-4">
                <p className="text-sm text-slate-600">
                  L'école sera créée avec le statut<b> actif</b> et les modules sélectionnés.
                  Un email d'invitation sera envoyé au propriétaire.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex justify-between">
          {stepIndex > 0 && (
            <Link
              href={`/platform/schools/create/wizard?step=${STEPS[stepIndex - 1]!.id}`}
              className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Précédent
            </Link>
          )}
          {stepIndex < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => {
                redirect(
                  `/platform/schools/create/wizard?step=${STEPS[stepIndex + 1]!.id}`
                );
              }}
              className="rounded bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              Suivant <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                redirect('/platform/schools/create/wizard?saved=1');
              }}
              className="rounded bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
            >
              Terminer la création
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
