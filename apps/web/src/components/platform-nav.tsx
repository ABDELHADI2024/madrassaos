import Link from 'next/link';

/**
 * SMS-ARCH-027 / M01-A — Navigation explicite entre les deux interfaces
 * Super Admin SaaS. Libellés visibles, état actif identifiable (aria-current).
 * Aucun changement de palette : réutilise les couleurs Horizon existantes.
 */
export function PlatformNav({ active }: { active: 'int1' | 'int2' }) {
  const base = 'rounded-lg border px-3.5 py-2 text-sm font-semibold';
  const on = 'border-[#10243A] bg-[#10243A] text-white';
  const off = 'border-[#DCE4ED] bg-white text-[#10243A] hover:border-[#087F78]';
  return (
    <nav aria-label="Interfaces Super Admin" className="flex flex-wrap items-center gap-2">
      <Link
        href="/platform"
        aria-current={active === 'int1' ? 'page' : undefined}
        className={`${base} ${active === 'int1' ? on : off}`}
      >
        Interface 1 — Console plateforme
      </Link>
      <Link
        href="/platform/schools"
        aria-current={active === 'int2' ? 'page' : undefined}
        className={`${base} ${active === 'int2' ? on : off}`}
      >
        Interface 2 — Établissements
      </Link>
    </nav>
  );
}
