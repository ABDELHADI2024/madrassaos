const fs = require('fs');

const roles = [
  { code: 'group_pedagogy', label: 'Responsable pédagogie groupe', space: 'Groupe', route: '/group', pages: ['Tableau de bord', 'Communication', 'Pédagogie', 'Politiques communes'], perms: '7 perms M02' },
  { code: 'group_finance', label: 'Responsable financier du groupe', space: 'Groupe', route: '/group', pages: ['Tableau de bord', 'Finance scolaire', 'Politiques communes'], perms: 'read/export/validate finance' },
  { code: 'group_administration', label: 'Responsable administratif du groupe', space: 'Groupe', route: '/group', pages: ['Tableau de bord', 'Admissions', 'Communication', 'RH', 'Politiques'], perms: '5/7 routes M02' },
  { code: 'group_auditor', label: 'Auditeur du groupe', space: 'Groupe', route: '/group', pages: ['Tableau de bord', 'Admissions', 'Communication', 'Finance', 'RH', 'Pédagogie', 'Politiques'], perms: 'Lecture seule + audit export' },
  { code: 'group_secretary', label: 'Secrétaire du groupe', space: 'Groupe', route: '/group', pages: ['Tableau de bord', 'Admissions', 'Communication', 'Politiques'], perms: '4/7 routes M02' },
  { code: 'owner', label: 'Propriétaire de l’établissement', space: 'Établissement', route: '/school/dashboard', pages: ['Tableau de bord', 'Gouvernance', 'Pédagogie', 'Finance', 'RH', 'Logistique', 'Communication', 'Documents', 'Sécurité'], perms: '* (périmètre school)' },
  { code: 'director', label: 'Directeur général', space: 'Établissement', route: '/school/dashboard', pages: ['Tableau de bord', 'Gouvernance', 'Pédagogie', 'Élèves', 'Admissions', 'Finance', 'RH', 'Logistique', 'Communication'], perms: '34 perms' },
  { code: 'pedagogic_director', label: 'Directeur pédagogique', space: 'Établissement', route: '/school/academics', pages: ['Pédagogie', 'Classes', 'Notes & Bulletins', 'Présences', 'Devoirs', 'Discipline'], perms: '16 perms' },
  { code: 'finance', label: 'Responsable finance', space: 'Établissement', route: '/school/finance', pages: ['Finance scolaire', 'Frais', 'Factures', 'Encaissements', 'Caisse', 'Budgets'], perms: '5 perms' },
  { code: 'school_admin', label: 'Administration de l’école', space: 'Établissement', route: '/school/workspace', pages: ['Espace de travail', 'Élèves', 'Admissions', 'Présences', 'Documents', 'Logistique'], perms: '18 perms' },
  { code: 'secretary', label: 'Secrétaire d’établissement', space: 'Établissement', route: '/school/admissions', pages: ['Admissions', 'Élèves', 'Présences', 'Documents', 'Communication'], perms: '10 perms' },
  { code: 'admissions', label: 'Responsable admissions', space: 'Établissement', route: '/school/admissions', pages: ['Admissions', 'Élèves', 'Documents', 'Communication'], perms: '7 perms' },
  { code: 'hr', label: 'Responsable ressources humaines', space: 'Établissement', route: '/school/hr', pages: ['Employés', 'Congés', 'Paie', 'Recrutement'], perms: '2 perms (à confirmer)' },
  { code: 'communication', label: 'Responsable communication', space: 'Établissement', route: '/school/communication', pages: ['Messages', 'Notifications', 'Événements'], perms: '2 perms (à confirmer)' },
  { code: 'surveillant_general', label: 'Surveillant général', space: 'Établissement', route: '/school/attendance', pages: ['Présences', 'Absences', 'Discipline'], perms: '7 perms (à confirmer)' },
  { code: 'surveillant', label: 'Surveillant', space: 'Établissement', route: '/school/attendance', pages: ['Appel', 'Signalements'], perms: '2 perms (à confirmer)' },
  { code: 'staff', label: 'Personnel administratif', space: 'Établissement', route: '/school/workspace', pages: ['Élèves (lecture)', 'Présences (lecture)', 'Documents (lecture)'], perms: '5 perms lecture' },
  { code: 'transport_manager', label: 'Responsable transport', space: 'Établissement', route: '/school/logistics/transport', pages: ['Lignes & arrêts', 'Véhicules', 'Pointage'], perms: '2 perms (à confirmer)' },
  { code: 'canteen_manager', label: 'Responsable cantine', space: 'Établissement', route: '/school/logistics/canteen', pages: ['Menus', 'Réservations', 'Consommation'], perms: '2 perms (à confirmer)' },
  { code: 'librarian', label: 'Bibliothécaire', space: 'Établissement', route: '/school/logistics/library', pages: ['Catalogue', 'Prêts & retours', 'Relances'], perms: '2 perms (à confirmer)' },
  { code: 'nurse', label: 'Infirmier / infirmière', space: 'Établissement', route: '/school/logistics/infirmary', pages: ['Contacts d’urgence', 'Passages & soins', 'Stocks'], perms: '2 perms (à confirmer)' },
  { code: 'teacher', label: 'Enseignant', space: 'Portail enseignant', route: '/portal/teacher', pages: ['Accueil', 'Agenda', 'Présences', 'Notes', 'Devoirs', 'Messages'], perms: '11 perms' },
  { code: 'parent', label: 'Parent / tuteur', space: 'Portail parent', route: '/portal/parent', pages: ['Mes enfants', 'Notes', 'Présences', 'Devoirs', 'Factures'], perms: '6 perms lecture' },
  { code: 'student', label: 'Élève', space: 'Portail élève', route: '/portal/student', pages: ['Emploi du temps', 'Devoirs', 'Notes', 'Bibliothèque'], perms: '5 perms lecture' }
];

const tpl = (r) => `<!DOCTYPE html>
<html lang="fr" class="dark">
<head>
  <meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SMS PRO — ${r.label} (${r.code})</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>tailwind.config={darkMode:'class',theme:{extend:{fontFamily:{sans:['Inter','sans-serif']},colors:{brand:{500:'#6366f1',600:'#4f46e5'}}}}}</script>
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>.glass{background:rgba(255,255,255,.82);backdrop-filter:blur(12px)}.dark .glass{background:rgba(15,23,42,.82)}.nav-item.active{background:rgba(99,102,241,.16);color:#4f46e5;border-right:3px solid #6366f1;font-weight:600}.dark .nav-item.active{color:#a5b4fc}</style>
</head>
<body class="bg-slate-50 dark:bg-[#0b1120] text-slate-800 dark:text-slate-100 min-h-screen flex font-sans">
  <aside id="sidebar" class="w-72 shrink-0 bg-white dark:bg-[#0f172a] border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between sticky top-0 h-screen">
    <div>
      <div class="p-5 border-b border-slate-200 dark:border-slate-800 font-bold"><span class="text-brand-600">SMS</span> PRO <div class="text-[11px] font-normal text-slate-500">${r.space} · ${r.code}</div></div>
      <nav class="p-3 space-y-1 text-[13px]">
        ${r.pages.map((p, i) => `<button class="nav-item ${i === 0 ? 'active' : ''} w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left"><i data-lucide="chevron-right" class="w-4 h-4"></i>${p}</button>`).join('')}
      </nav>
    </div>
    <div class="p-4 border-t border-slate-200 dark:border-slate-800 text-xs"><div class="font-semibold">${r.label}</div><div class="text-slate-500">${r.perms}</div></div>
  </aside>
  <div class="flex-1 flex flex-col min-w-0">
    <header class="glass h-16 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between sticky top-0">
      <div class="flex items-center gap-3">
        <button onclick="toggleSidebar()" class="p-2 rounded-lg border border-slate-200 dark:border-slate-700"><i data-lucide="panel-left" class="w-4 h-4"></i></button>
        <div><h1 class="text-base font-bold">${r.label}</h1><p class="text-[11px] text-slate-500">${r.route}</p></div>
      </div>
      <button onclick="toggleTheme()" class="p-2 rounded-lg border border-slate-200 dark:border-slate-700"><i data-lucide="sun-moon" class="w-4 h-4"></i></button>
    </header>
    <main class="p-6 max-w-6xl w-full mx-auto space-y-6">
      <div class="bg-gradient-to-r from-indigo-700 to-violet-700 rounded-2xl p-6 text-white"><div class="text-xs uppercase opacity-80">${r.space}</div><h2 class="text-2xl font-bold mt-1">${r.label}</h2><p class="text-sm opacity-90 mt-1">Route d'arrivée : ${r.route} · Droits : ${r.perms}</p></div>
      <div class="grid sm:grid-cols-3 gap-4">${r.pages.slice(0, 3).map(p => `<div class="stat-card bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5"><div class="text-xs text-slate-500">Module</div><div class="text-lg font-bold mt-1">${p}</div></div>`).join('')}</div>
    </main>
  </div>
  <script>
    function toggleTheme(){document.documentElement.classList.toggle('dark')}
    function toggleSidebar(){document.getElementById('sidebar').classList.toggle('hidden')}
    lucide.createIcons();
  </script>
</body></html>`;

roles.forEach(r => fs.writeFileSync(`${r.code}.html`, tpl(r)));
fs.writeFileSync('index.html', `<!DOCTYPE html><html lang="fr" class="dark"><head><meta charset="UTF-8"/><title>SMS PRO — 27 Rôles</title><script src="https://cdn.tailwindcss.com"></script></head><body class="bg-[#0b1120] text-slate-100 p-8 font-sans"><h1 class="text-2xl font-bold mb-6">SMS PRO — Navigation des 27 rôles</h1><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">${['super_admin', 'group_owner', 'group_director', ...roles.map(r => r.code)].map(c => `<a href="${c}.html" class="p-4 rounded-xl bg-[#111827] border border-slate-800 hover:border-indigo-500 transition font-medium">${c}.html</a>`).join('')}</div></body></html>`);
console.log('✅ 24 fichiers de rôle + index.html générés !');
