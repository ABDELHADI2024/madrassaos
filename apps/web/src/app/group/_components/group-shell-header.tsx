import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { buildGroupHref, type GroupContextResult } from '@/lib/group-context';

export function GroupShellHeader({
  ctx,
  title,
  subtitle,
  activePath,
}: {
  ctx: GroupContextResult;
  title: string;
  subtitle: string;
  activePath: string;
}) {
  const {
    groups,
    activeGroup,
    roleLabel,
    roleCode,
    visibleLinks,
    groupSchools,
    selectedSchoolId,
    invalidGroupRequested,
    invalidSchoolRequested,
  } = ctx;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#087F78]">
              Espace Groupe Scolaire
            </span>
            {activeGroup && (
              <Badge variant="outline">
                {activeGroup.code} · {activeGroup.name}
              </Badge>
            )}
            <Badge variant="secondary" data-testid="group-role-badge">
              {roleLabel}
              {roleCode ? ` (${roleCode})` : ''}
            </Badge>
          </div>
          <h1 className="mt-1 text-2xl font-bold text-[#10243A]">{title}</h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>

      {/* Role-adaptive navigation built strictly from effective permissions (M02-F028) */}
      {activeGroup && (
        <nav aria-label="Navigation groupe" className="flex flex-wrap gap-2 text-xs">
          <Link
            href={buildGroupHref('/group', activeGroup.id, selectedSchoolId)}
            className={`rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
              activePath === '/group'
                ? 'border-[#087F78] bg-[#087F78] text-white'
                : 'border-[#DCE4ED] bg-white text-[#10243A] hover:bg-slate-50'
            }`}
          >
            Tableau de bord
          </Link>
          {visibleLinks.map((link) => (
            <Link
              key={link.href}
              href={buildGroupHref(link.href, activeGroup.id, selectedSchoolId)}
              className={`rounded-lg border px-3 py-1.5 font-semibold transition-colors ${
                activePath === link.href
                  ? 'border-[#087F78] bg-[#087F78] text-white'
                  : 'border-[#DCE4ED] bg-white text-[#10243A] hover:bg-slate-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}

      {/* Multi-group switcher */}
      {groups.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-slate-500">Groupe actif :</span>
          {groups.map((g) => (
            <Link
              key={g.id}
              href={buildGroupHref(activePath, g.id, null)}
              className={`rounded-lg border px-2.5 py-1 font-semibold ${
                g.id === activeGroup?.id
                  ? 'border-[#10243A] bg-[#10243A] text-white'
                  : 'border-[#DCE4ED] bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {g.code} · {g.name}
            </Link>
          ))}
        </div>
      )}

      {/* Authorized school scope selector (M02-F012) */}
      {activeGroup && groupSchools.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#DCE4ED] bg-slate-50/70 px-3 py-2 text-xs">
          <span className="font-semibold text-[#10243A]">Périmètre établissement :</span>
          <Link
            href={buildGroupHref(activePath, activeGroup.id, null)}
            className={`rounded-md px-2.5 py-1 font-medium ${
              !selectedSchoolId && !invalidSchoolRequested
                ? 'bg-[#087F78] text-white'
                : 'bg-white text-slate-700 border border-[#DCE4ED] hover:bg-slate-100'
            }`}
          >
            Tous ({groupSchools.length})
          </Link>
          {groupSchools.map((s) => (
            <Link
              key={s.id}
              href={buildGroupHref(activePath, activeGroup.id, s.id)}
              className={`rounded-md px-2.5 py-1 font-medium ${
                selectedSchoolId === s.id
                  ? 'bg-[#087F78] text-white'
                  : 'bg-white text-slate-700 border border-[#DCE4ED] hover:bg-slate-100'
              }`}
            >
              {s.commercial_name ?? s.name}
              {s.code ? ` (${s.code})` : ''}
            </Link>
          ))}
        </div>
      )}

      {invalidGroupRequested && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          Accès refusé : le groupe demandé n’appartient pas à votre périmètre autorisé.
        </p>
      )}

      {invalidSchoolRequested && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          Accès refusé : l’établissement demandé dans l’URL ne fait pas partie de ce groupe scolaire.
        </p>
      )}
    </div>
  );
}

export function GroupAccessDeniedCard({
  roleLabel,
  groupId,
  domainLabel,
}: {
  roleLabel: string;
  groupId?: string | null;
  domainLabel: string;
}) {
  return (
    <section
      role="alert"
      data-testid="group-access-denied"
      className="rounded-xl border border-red-200 bg-red-50/70 p-6 text-sm text-red-900 space-y-3"
    >
      <h2 className="text-base font-bold">Accès non autorisé — {domainLabel}</h2>
      <p>
        Votre mandat actif (<strong>{roleLabel}</strong>) ne dispose pas des droits requis pour consulter ou
        modifier le domaine <strong>{domainLabel}</strong>.
      </p>
      <div>
        <Link
          href={buildGroupHref('/group', groupId, null)}
          className="inline-flex rounded-lg bg-[#10243A] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
        >
          Retour au tableau de bord groupe
        </Link>
      </div>
    </section>
  );
}
