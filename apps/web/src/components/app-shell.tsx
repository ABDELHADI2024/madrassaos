'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  Building2,
  CreditCard,
  FileSpreadsheet,
  GraduationCap,
  LayoutDashboard,
  Layers,
  Menu,
  Palette,
  ShieldCheck,
  Truck,
  Users,
  X,
  Globe,
  UserCheck,
  Briefcase,
  ClipboardList,
  Home,
  Settings,
  MessageSquare,
  Calendar,
  Library,
  Utensils,
  Bus,
  Shield,
  UserCog,
  LayoutGrid,
  Workflow,
} from 'lucide-react';
import { cn } from '@sms-pro/ui';
import { useApp } from './app-provider';
import type { SessionView } from '@/lib/session-view';
import { navigationAllowed } from '@/lib/role-navigation';
import { logout } from '@/app/school/workspace/actions';
import type { Locale } from '@sms-pro/types';

export function AppShell({ children, session }: { children: React.ReactNode; session: SessionView }) {
  const pathname = usePathname();
  const { locale, setLocale, t, branding, activeRoleLabel } = useApp();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [navQuery, setNavQuery] = React.useState('');
  const menuButton = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', onKey); menuButton.current?.focus(); };
  }, [mobileOpen]);

  const roleBasedSections = {
    student: [
      'Portails',
      'Paramètres',
    ],
    parent: [
      'Portails',
      'Paramètres',
    ],
    teacher: [
      'Portails',
      'Paramètres',
    ],
    director: [
      'Général',
      'Gouvernance',
      'Pédagogie',
      'Vie Scolaire',
      'Finance Scolaire',
      'Services & Logistique',
      'Communication',
      'Ressources Humaines',
      'Massar & Documents',
      'Portails',
      'Paramètres',
    ],
    owner: [
      'Général',
      'Gouvernance',
      'Pédagogie',
      'Vie Scolaire',
      'Finance Scolaire',
      'Services & Logistique',
      'Communication',
      'Ressources Humaines',
      'Massar & Documents',
      'Portails',
      'Paramètres',
    ],
    pedagogic_director: [
      'Général',
      'Pédagogie',
      'Vie Scolaire',
      'Communication',
      'Paramètres',
    ],
    school_admin: [
      'Général',
      'Gouvernance',
      'Pédagogie',
      'Vie Scolaire',
      'Services & Logistique',
      'Communication',
      'Ressources Humaines',
      'Massar & Documents',
      'Paramètres',
    ],
    secretary: [
      'Général',
      'Vie Scolaire',
      'Communication',
      'Massar & Documents',
      'Paramètres',
    ],
    admissions: [
      'Général',
      'Vie Scolaire',
      'Communication',
      'Massar & Documents',
      'Paramètres',
    ],
    staff: [
      'Général',
      'Vie Scolaire',
      'Services & Logistique',
      'Communication',
      'Paramètres',
    ],
    finance: [
      'Général',
      'Finance Scolaire',
      'Paramètres',
    ],
    communication: [
      'Général',
      'Communication',
      'Paramètres',
    ],
    hr: [
      'Général',
      'Ressources Humaines',
      'Paramètres',
    ],
    surveillant_general: ['Général','Vie Scolaire','Communication'],
    surveillant: ['Général','Vie Scolaire','Communication'],
    librarian: ['Général','Services & Logistique'],
    transport_manager: ['Général','Services & Logistique'],
    canteen_manager: ['Général','Services & Logistique'],
    nurse: ['Général','Services & Logistique'],
    unknown: [],
  };

  const navSections = [
    {
      label: 'Général',
      items: [
        { href: '/school/catalog', label: t.nav.catalog, icon: BookOpen },
        { href: '/school/workspace', label: 'Espace de gestion', icon: Building2 },
        { href: '/group', label: 'Groupe scolaire', icon: Layers },
        { href: '/platform', label: 'Interface 1 — Super Admin SaaS', icon: Shield },
        { href: '/platform/schools', label: 'Interface 2', icon: Building2 },
        { href: '/school/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
      ].sort((a, b) => a.label.localeCompare(b.label, 'fr')),
    },
    {
      label: 'Gouvernance',
      items: [
        { href: '/school/governance', label: t.nav.governance, icon: ShieldCheck },
        { href: '/school/governance/roles', label: 'Rôles & Permissions', icon: UserCog },
        { href: '/school/governance/memberships', label: 'Membres & Affectations', icon: Users },
        { href: '/school/governance/delegations', label: 'Délégations', icon: Shield },
        { href: '/school/governance/approvals', label: 'Circuits validation', icon: ClipboardList },
        { href: '/school/governance/features', label: 'Catalogue & fonctionnalités', icon: LayoutGrid },
        { href: '/school/governance/workflows', label: 'Circuits métier', icon: Workflow },
      ],
    },
    {
      label: 'Pédagogie',
      items: [
        { href: '/school/academics', label: t.nav.academics, icon: GraduationCap },
        { href: '/school/academics/years', label: 'Années scolaires', icon: Calendar },
        { href: '/school/academics/classes', label: 'Classes & Groupes', icon: Users },
        { href: '/school/academics/subjects', label: 'Matières & Coefficients', icon: BookOpen },
        { href: '/school/academics/timetable', label: 'Emplois du temps', icon: Calendar },
        { href: '/school/academics/evaluations', label: 'Évaluations', icon: ClipboardList },
        { href: '/school/academics/competencies', label: 'Compétences', icon: Shield },
      ],
    },
    {
      label: 'Vie Scolaire',
      items: [
        { href: '/school/admissions', label: t.nav.admissions, icon: UserCheck },
        { href: '/school/attendance', label: t.nav.attendance, icon: ClipboardList },
        { href: '/school/grades', label: t.nav.grades, icon: FileSpreadsheet },
        { href: '/school/homework', label: 'Cahier de texte', icon: BookOpen },
        { href: '/school/discipline', label: 'Discipline', icon: Shield },
      ],
    },
    {
      label: 'Finance Scolaire',
      items: [
        { href: '/school/finance', label: t.nav.finance, icon: CreditCard },
        { href: '/school/finance/fees', label: 'Tarifs & Frais', icon: CreditCard },
        { href: '/school/finance/invoices', label: 'Facturation', icon: FileSpreadsheet },
        { href: '/school/finance/payments', label: 'Encaissements', icon: CreditCard },
        { href: '/school/finance/cash', label: 'Caisse', icon: Home },
        { href: '/school/finance/expenses', label: 'Dépenses & Achats', icon: ClipboardList },
      ],
    },
    {
      label: 'Services & Logistique',
      items: [
        { href: '/school/logistics', label: t.nav.logistics, icon: Truck },
        { href: '/school/logistics/transport', label: 'Transport', icon: Bus },
        { href: '/school/logistics/canteen', label: 'Cantine', icon: Utensils },
        { href: '/school/logistics/library', label: 'Bibliothèque', icon: Library },
        { href: '/school/logistics/infirmary', label: 'Infirmerie', icon: ShieldCheck },
        { href: '/school/logistics/activities', label: 'Activités', icon: Calendar },
      ],
    },
    {
      label: 'Communication',
      items: [
        { href: '/school/communication', label: t.nav.communication, icon: MessageSquare },
        { href: '/school/communication/messages', label: 'Messagerie', icon: MessageSquare },
        { href: '/school/communication/tasks', label: 'Tâches', icon: ClipboardList },
        { href: '/school/communication/notifications', label: 'Notifications', icon: Calendar },
      ],
    },
    {
      label: 'Ressources Humaines',
      items: [
        { href: '/school/hr', label: t.nav.hr, icon: Users },
        { href: '/school/hr/employees', label: 'Personnel', icon: Users },
        { href: '/school/hr/leaves', label: 'Congés & Absences', icon: Calendar },
      ],
    },
    {
      label: 'Massar & Documents',
      items: [
        { href: '/school/year-transition', label: 'Clôture & Transition N+1', icon: Calendar },
        { href: '/school/documents', label: t.nav.documents, icon: BookOpen },
        { href: '/school/massar', label: t.nav.massar, icon: FileSpreadsheet },
      ],
    },
    {
      label: 'Portails',
      items: [
        { href: '/portal/teacher', label: t.roles.teacher, icon: Briefcase },
        { href: '/portal/parent', label: t.roles.parent, icon: Users },
        { href: '/portal/student', label: t.roles.student, icon: GraduationCap },
      ],
    },
    {
      label: 'Paramètres',
      items: [
        { href: '/school/settings/branding', label: t.nav.settings, icon: Palette },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex h-full flex-col premium-sidebar text-slate-100">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
        <div
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-bold text-white shadow"
          style={{ backgroundColor: branding.primaryColor }}
        >
          {(session?.schoolName ?? branding.commercialName).slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">{session?.schoolName ?? branding.commercialName}</p>
          <p className="truncate text-[11px] text-slate-400">Horizon · {session?.label ?? "Non connecté"}</p>
        </div>
      </div>

      <div className="px-4 pt-4"><input aria-label="Rechercher dans le menu" value={navQuery} onChange={e => setNavQuery(e.target.value)} placeholder={locale === 'ar' ? 'بحث' : locale === 'en' ? 'Find a page' : 'Rechercher une page'} className="horizon-nav-search" /></div>
      <nav aria-label="Navigation" className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
        {navSections.map(section => {
          const disabledRoutes = (session as { disabledRoutes?: string[] })?.disabledRoutes ?? [];
          let filteredItems = section.items.filter(item => (session?.code === "platform" ? item.href.startsWith("/platform") : !item.href.startsWith("/platform")) && (item.href !== "/group" || session?.code?.startsWith("group_")) && (!item.href.startsWith("/portal/") || item.href === "/portal/" + session?.code) && !disabledRoutes.some((r) => item.href === r || item.href.startsWith(r + '/')) && item.label.toLocaleLowerCase(locale).includes(navQuery.toLocaleLowerCase(locale)));

          if (session?.code !== 'platform') filteredItems = filteredItems.filter(item => navigationAllowed(item.href, session?.navigationPermissions ?? []));

          // Specialized profiles without configured groups must not inherit unrelated service links.
          const specialistRoutes: Record<string, string> = {
            librarian: '/school/logistics/library',
            transport_manager: '/school/logistics/transport',
            canteen_manager: '/school/logistics/canteen',
            nurse: '/school/logistics/infirmary',
          };
          const specialistRoute = specialistRoutes[session?.code ?? ''];
          if (specialistRoute && !session?.featureGroups?.length) {
            filteredItems = filteredItems.filter(item => item.href === specialistRoute || item.href === '/school/dashboard');
          }

          // SF003-L05 : groupes de contenus configurés en base (prioritaires sur le filtrage par code de rôle)
          const sectionGroupCode: Record<string, string> = {
            'Général': 'general',
            'Gouvernance': 'gouvernance',
            'Pédagogie': 'pedagogie',
            'Vie Scolaire': 'vie-scolaire',
            'Finance Scolaire': 'finance',
            'Services & Logistique': 'services',
            'Communication': 'communication',
            'Ressources Humaines': 'rh',
            'Massar & Documents': 'documents',
            'Portails': 'portails',
            'Paramètres': 'parametres',
          };
          const configuredGroups = (session as { featureGroups?: string[] })?.featureGroups;
          if (configuredGroups && configuredGroups.length > 0 && session?.code !== 'platform') {
            if (!configuredGroups.includes(sectionGroupCode[section.label] ?? '')) {
              filteredItems = [];
            }
          } else {
            // Role-based section filtering (repli historique)
            const role = session?.code.toLowerCase();
            const visibleForRole = role ? ((roleBasedSections as Record<string, string[]>)[role] ?? []) : [];
            if (visibleForRole && !visibleForRole.includes(section.label)) {
              filteredItems = [];
            }
          }

          return { ...section, items: filteredItems };
        }).filter(section => section.items.length > 0).map((section) => (
          <details key={section.label + pathname} open={Boolean(navQuery) || section.items.some(item => pathname === item.href || pathname.startsWith(item.href + "/"))} className="group">
            <summary className="cursor-pointer rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:bg-slate-800 focus-visible:outline focus-visible:outline-teal-400">
              {section.label}
            </summary>
            {[...section.items].sort((a,b) => a.label.localeCompare(b.label, locale)).map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'bg-teal-600/20 text-teal-100'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  )}
                >
                  <Icon className={cn('h-4 w-4 shrink-0', active ? 'text-teal-300' : 'text-slate-400')} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </details>
        ))}
      </nav>

      <div className="border-t border-slate-800 p-4 text-xs text-slate-400">
        <p className="font-medium text-slate-300">Votre espace scolaire</p>
        <p className="mt-0.5">MadrassaOS · Horizon</p>
      </div>
    </div>
  );

  if (pathname === "/" || pathname.startsWith("/auth/")) return <div className="premium-public">{children}</div>;

  return (
    <div className="premium-workspace flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:start-0 lg:z-40 lg:block lg:w-72">
        <div className="h-dvh">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-72 max-w-[85vw]">
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="absolute end-3 top-3 rounded-md p-1 text-slate-300 hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col lg:ms-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-2.5 sm:px-4 lg:px-6 backdrop-blur">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
            <button
              ref={menuButton}
              aria-expanded={mobileOpen}
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="shrink-0 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="truncate text-xs font-semibold text-slate-800 sm:text-sm">{t.common.appName}</span>
          </div>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div className="flex items-center gap-0.5 sm:gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1 sm:px-2">
              <Globe className="hidden h-3.5 w-3.5 text-slate-500 sm:block" />
              {(['fr', 'ar', 'en'] as Locale[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={locale === l}
                  onClick={() => setLocale(l)}
                  className={cn(
                    'rounded px-1 sm:px-1.5 py-0.5 text-[11px] sm:text-xs font-semibold uppercase transition-colors',
                    locale === l ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
            {session ? (
              <form action={logout} className="flex items-center gap-2 sm:gap-3">
                <span className="hidden max-w-40 truncate text-sm font-medium sm:block">{session.name}</span>
                <button className="rounded-lg border px-2 py-1.5 text-[11px] font-semibold sm:px-3 sm:py-2 sm:text-xs">
                  Déconnexion
                </button>
              </form>
            ) : (
              <Link href="/auth/login" className="text-xs font-semibold sm:text-sm">{t.auth.signIn}</Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}