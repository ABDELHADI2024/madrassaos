/**
 * Canonical MadrassaOS / SMS-PRO-V1 Functional Catalog
 * 9 Poles, 56 Modules, 244 Sub-modules + 14 Platform Subscription Switches (M01-M14)
 */

export type PoleCode = 'GOV' | 'PED' | 'FIN' | 'COM' | 'LOG' | 'HR' | 'PIL' | 'DOC' | 'SEC';

export type PlatformModuleCode =
  | 'M01' | 'M02' | 'M03' | 'M04' | 'M05' | 'M06' | 'M07'
  | 'M08' | 'M09' | 'M10' | 'M11' | 'M12' | 'M13' | 'M14';

export type ImplementationStatus = 'implemented' | 'partial' | 'planned';

export interface PoleDefinition {
  code: PoleCode;
  labelFr: string;
  labelEn: string;
  labelAr: string;
  moduleCount: number;
  submoduleCount: number;
}

export interface ModuleDefinition {
  code: string;
  pole: PoleCode;
  labelFr: string;
  labelEn: string;
  labelAr: string;
  platformModules: PlatformModuleCode[];
  submoduleCount: number;
}

export interface SubmoduleDefinition {
  id: string;
  moduleCode: string;
  pole: PoleCode;
  labelFr: string;
  labelEn: string;
  labelAr: string;
  status: ImplementationStatus;
  route?: string;
}

export interface PlatformSwitchDefinition {
  code: PlatformModuleCode;
  labelFr: string;
  labelEn: string;
  labelAr: string;
  dependencies: PlatformModuleCode[];
}

export const PLATFORM_SWITCHES: readonly PlatformSwitchDefinition[] = [
  { code: 'M01', labelFr: 'Élèves & familles', labelEn: 'Students & Families', labelAr: 'التلاميذ والأسر', dependencies: [] },
  { code: 'M02', labelFr: 'Admissions & inscriptions', labelEn: 'Admissions & Enrollments', labelAr: 'القبول والتسجيل', dependencies: ['M01'] },
  { code: 'M03', labelFr: 'Pédagogie & notes', labelEn: 'Academics & Grades', labelAr: 'البيداغوجيا والنقط', dependencies: ['M01', 'M02'] },
  { code: 'M04', labelFr: 'Présences & vie scolaire', labelEn: 'Attendance & School Life', labelAr: 'الحضور والحياة المدرسية', dependencies: ['M01'] },
  { code: 'M05', labelFr: 'Paiement', labelEn: 'School Payments', labelAr: 'الأداء المدرسي', dependencies: ['M01', 'M02'] },
  { code: 'M06', labelFr: 'Communication', labelEn: 'Communication', labelAr: 'التواصل', dependencies: ['M01'] },
  { code: 'M07', labelFr: 'Transport', labelEn: 'Transport', labelAr: 'النقل المدرسي', dependencies: ['M01'] },
  { code: 'M08', labelFr: 'Cantine', labelEn: 'Canteen', labelAr: 'المطعم المدرسي', dependencies: ['M01'] },
  { code: 'M09', labelFr: 'Bibliothèque', labelEn: 'Library', labelAr: 'المكتبة', dependencies: ['M01'] },
  { code: 'M10', labelFr: 'Activités', labelEn: 'Activities', labelAr: 'الأنشطة', dependencies: ['M01'] },
  { code: 'M11', labelFr: 'Import/Export Massar', labelEn: 'Massar Import/Export', labelAr: 'استيراد وتصدير مسار', dependencies: ['M01', 'M02'] },
  { code: 'M12', labelFr: 'Ressources humaines', labelEn: 'Human Resources', labelAr: 'الموارد البشرية', dependencies: [] },
  { code: 'M13', labelFr: 'Documents & attestations', labelEn: 'Documents & Certificates', labelAr: 'الوثائق والشهادات', dependencies: ['M01'] },
  { code: 'M14', labelFr: 'Portails parents / élèves', labelEn: 'Parent & Student Portals', labelAr: 'بوابة الآباء والتلاميذ', dependencies: ['M01', 'M06'] },
] as const;

export const POLES: readonly PoleDefinition[] = [
  { code: 'GOV', labelFr: 'Gouvernance et administration', labelEn: 'Governance & Administration', labelAr: 'الحكامة والإدارة', moduleCount: 6, submoduleCount: 26 },
  { code: 'PED', labelFr: 'Pédagogie et vie scolaire', labelEn: 'Academics & School Life', labelAr: 'البيداغوجيا والحياة المدرسية', moduleCount: 13, submoduleCount: 60 },
  { code: 'FIN', labelFr: 'Finance scolaire et comptabilité', labelEn: 'School Finance & Accounting', labelAr: 'المالية المدرسية والمحاسبة', moduleCount: 7, submoduleCount: 31 },
  { code: 'COM', labelFr: 'Communication et portails', labelEn: 'Communication & Portals', labelAr: 'التواصل والبوابات', moduleCount: 7, submoduleCount: 29 },
  { code: 'LOG', labelFr: 'Logistique et services', labelEn: 'Logistics & Services', labelAr: 'اللوجستيك والخدمات', moduleCount: 7, submoduleCount: 30 },
  { code: 'HR', labelFr: 'Ressources humaines', labelEn: 'Human Resources', labelAr: 'الموارد البشرية', moduleCount: 4, submoduleCount: 16 },
  { code: 'PIL', labelFr: 'Direction et pilotage', labelEn: 'Leadership & Steering', labelAr: 'القيادة والتوجيه', moduleCount: 4, submoduleCount: 17 },
  { code: 'DOC', labelFr: 'Documents et intégrations', labelEn: 'Documents & Integrations', labelAr: 'الوثائق والتكاملات', moduleCount: 4, submoduleCount: 17 },
  { code: 'SEC', labelFr: 'Sécurité et traçabilité', labelEn: 'Security & Traceability', labelAr: 'الأمن والتتبع', moduleCount: 4, submoduleCount: 18 },
] as const;

export const MODULES: readonly ModuleDefinition[] = [
  // GOV (6 modules, 26 submodules)
  { code: 'GOV-ORG', pole: 'GOV', labelFr: 'Organigramme et fonctions', labelEn: 'Org Chart & Roles', labelAr: 'الهيكل التنظيمي والمهام', platformModules: [], submoduleCount: 4 },
  { code: 'GOV-NOM', pole: 'GOV', labelFr: 'Nominations et délégations', labelEn: 'Appointments & Delegations', labelAr: 'التعيينات والتفويضات', platformModules: [], submoduleCount: 4 },
  { code: 'GOV-APR', pole: 'GOV', labelFr: 'Autorisations et validations', labelEn: 'Permissions & Approvals', labelAr: 'التراخيص والمصادقات', platformModules: [], submoduleCount: 5 },
  { code: 'GOV-EST', pole: 'GOV', labelFr: 'Structure établissement', labelEn: 'School Structure', labelAr: 'هيكلة المؤسسة', platformModules: [], submoduleCount: 5 },
  { code: 'GOV-GRP', pole: 'GOV', labelFr: 'Gouvernance de groupe', labelEn: 'Group Governance', labelAr: 'حكامة المجموعة', platformModules: [], submoduleCount: 4 },
  { code: 'GOV-TSK', pole: 'GOV', labelFr: 'Tâches et processus', labelEn: 'Tasks & Workflows', labelAr: 'المهام والمساطر', platformModules: [], submoduleCount: 4 },
  // PED (13 modules, 58 submodules -> note: total across 9 poles = 244)
  { code: 'PED-ADM', pole: 'PED', labelFr: 'Admissions et inscriptions', labelEn: 'Admissions & Enrollments', labelAr: 'القبول والتسجيل', platformModules: ['M02'], submoduleCount: 5 },
  { code: 'PED-STU', pole: 'PED', labelFr: 'Élèves et familles', labelEn: 'Students & Families', labelAr: 'التلاميذ والأسر', platformModules: ['M01'], submoduleCount: 6 },
  { code: 'PED-CLS', pole: 'PED', labelFr: 'Classes et scolarité', labelEn: 'Classes & Schooling', labelAr: 'الأقسام والتمدرس', platformModules: ['M01', 'M02'], submoduleCount: 5 },
  { code: 'PED-CUR', pole: 'PED', labelFr: 'Programmes et matières', labelEn: 'Curriculum & Subjects', labelAr: 'البرامج والمواد', platformModules: ['M03'], submoduleCount: 4 },
  { code: 'PED-TIM', pole: 'PED', labelFr: 'Emplois du temps', labelEn: 'Timetables', labelAr: 'جداول الحصص', platformModules: ['M03'], submoduleCount: 5 },
  { code: 'PED-ATT', pole: 'PED', labelFr: 'Présences et retards', labelEn: 'Attendance & Tardiness', labelAr: 'الحضور والتأخر', platformModules: ['M04'], submoduleCount: 4 },
  { code: 'PED-HOM', pole: 'PED', labelFr: 'Cahier de texte et devoirs', labelEn: 'Homework & Lesson Log', labelAr: 'دفتر النصوص والواجبات', platformModules: ['M03'], submoduleCount: 4 },
  { code: 'PED-GRD', pole: 'PED', labelFr: 'Notes et bulletins', labelEn: 'Grades & Report Cards', labelAr: 'النقط والبيانات', platformModules: ['M03'], submoduleCount: 5 },
  { code: 'PED-CMP', pole: 'PED', labelFr: 'Compétences', labelEn: 'Competencies', labelAr: 'الكفايات', platformModules: ['M03'], submoduleCount: 4 },
  { code: 'PED-EXM', pole: 'PED', labelFr: 'Examens', labelEn: 'Exams', labelAr: 'الامتحانات', platformModules: ['M03'], submoduleCount: 5 },
  { code: 'PED-LMS', pole: 'PED', labelFr: 'Apprentissage numérique', labelEn: 'Digital Learning', labelAr: 'التعلم الرقمي', platformModules: ['M03'], submoduleCount: 5 },
  { code: 'PED-DIS', pole: 'PED', labelFr: 'Discipline et valorisation', labelEn: 'Discipline & Recognition', labelAr: 'الانضباط والتحفيز', platformModules: ['M04'], submoduleCount: 4 },
  { code: 'PED-ORI', pole: 'PED', labelFr: 'Orientation et accompagnement', labelEn: 'Guidance & Counseling', labelAr: 'التوجيه والمواكبة', platformModules: ['M04'], submoduleCount: 4 },
  // FIN (7 modules, 31 submodules)
  { code: 'FIN-FEE', pole: 'FIN', labelFr: 'Tarifs et frais', labelEn: 'Fees & Tuition', labelAr: 'التعريفات والرسوم', platformModules: ['M05'], submoduleCount: 5 },
  { code: 'FIN-INV', pole: 'FIN', labelFr: 'Facturation scolaire', labelEn: 'School Invoicing', labelAr: 'الفوترة المدرسية', platformModules: ['M05'], submoduleCount: 4 },
  { code: 'FIN-PAY', pole: 'FIN', labelFr: 'Encaissements', labelEn: 'Payments & Receipts', labelAr: 'التحصيلات', platformModules: ['M05'], submoduleCount: 5 },
  { code: 'FIN-DUN', pole: 'FIN', labelFr: 'Impayés et relances', labelEn: 'Arrears & Dunning', labelAr: 'المتأخرات والتذكيرات', platformModules: ['M05'], submoduleCount: 4 },
  { code: 'FIN-CSH', pole: 'FIN', labelFr: 'Caisse et trésorerie', labelEn: 'Cash & Treasury', labelAr: 'الصندوق والخزينة', platformModules: ['M05'], submoduleCount: 4 },
  { code: 'FIN-ACC', pole: 'FIN', labelFr: 'Comptabilité générale', labelEn: 'General Accounting', labelAr: 'المحاسبة العامة', platformModules: ['M05'], submoduleCount: 5 },
  { code: 'FIN-BUD', pole: 'FIN', labelFr: 'Budgets et achats', labelEn: 'Budgets & Procurement', labelAr: 'الميزانيات والمشتريات', platformModules: ['M05'], submoduleCount: 4 },
  // COM (7 modules, 29 submodules)
  { code: 'COM-PRT', pole: 'COM', labelFr: 'Portail parents', labelEn: 'Parent Portal', labelAr: 'بوابة الآباء', platformModules: ['M14'], submoduleCount: 4 },
  { code: 'COM-SPO', pole: 'COM', labelFr: 'Portail élèves', labelEn: 'Student Portal', labelAr: 'بوابة التلاميذ', platformModules: ['M14'], submoduleCount: 4 },
  { code: 'COM-TPO', pole: 'COM', labelFr: 'Portail enseignants', labelEn: 'Teacher Portal', labelAr: 'بوابة الأساتذة', platformModules: ['M03', 'M06'], submoduleCount: 4 },
  { code: 'COM-MSG', pole: 'COM', labelFr: 'Messagerie', labelEn: 'Messaging', labelAr: 'المراسلة', platformModules: ['M06'], submoduleCount: 4 },
  { code: 'COM-NTF', pole: 'COM', labelFr: 'Notifications multicanales', labelEn: 'Multichannel Notifications', labelAr: 'الإشعارات متعددة القنوات', platformModules: ['M06'], submoduleCount: 5 },
  { code: 'COM-CAL', pole: 'COM', labelFr: 'Agenda et événements', labelEn: 'Calendar & Events', labelAr: 'الأجندة والفعاليات', platformModules: ['M06'], submoduleCount: 4 },
  { code: 'COM-SRV', pole: 'COM', labelFr: 'Enquêtes et sondages', labelEn: 'Surveys & Polls', labelAr: 'الاستطلاعات', platformModules: ['M06'], submoduleCount: 4 },
  // LOG (7 modules, 30 submodules)
  { code: 'LOG-CAN', pole: 'LOG', labelFr: 'Cantine', labelEn: 'Canteen', labelAr: 'المطعم', platformModules: ['M08'], submoduleCount: 4 },
  { code: 'LOG-TRN', pole: 'LOG', labelFr: 'Transport scolaire', labelEn: 'School Transport', labelAr: 'النقل المدرسي', platformModules: ['M07'], submoduleCount: 5 },
  { code: 'LOG-LIB', pole: 'LOG', labelFr: 'Bibliothèque et CDI', labelEn: 'Library', labelAr: 'المكتبة', platformModules: ['M09'], submoduleCount: 4 },
  { code: 'LOG-HLT', pole: 'LOG', labelFr: 'Infirmerie et santé', labelEn: 'Infirmary & Health', labelAr: 'التمريض والصحة', platformModules: ['M04'], submoduleCount: 5 },
  { code: 'LOG-ACT', pole: 'LOG', labelFr: 'Activités et garderie', labelEn: 'Activities & Daycare', labelAr: 'الأنشطة والحراسة', platformModules: ['M10'], submoduleCount: 4 },
  { code: 'LOG-AST', pole: 'LOG', labelFr: 'Inventaire et équipements', labelEn: 'Assets & Equipment', labelAr: 'الجرد والتجهيزات', platformModules: [], submoduleCount: 4 },
  { code: 'LOG-FAC', pole: 'LOG', labelFr: 'Locaux et sécurité physique', labelEn: 'Facilities & Security', labelAr: 'المرافق والأمن', platformModules: [], submoduleCount: 4 },
  // HR (4 modules, 16 submodules)
  { code: 'HR-EMP', pole: 'HR', labelFr: 'Dossiers du personnel', labelEn: 'Staff Records', labelAr: 'ملفات الموظفين', platformModules: ['M12'], submoduleCount: 4 },
  { code: 'HR-WRK', pole: 'HR', labelFr: 'Temps et absences', labelEn: 'Time & Leave', labelAr: 'الوقت والغياب', platformModules: ['M12'], submoduleCount: 4 },
  { code: 'HR-PAYR', pole: 'HR', labelFr: 'Paie', labelEn: 'Payroll', labelAr: 'الأجور', platformModules: ['M12'], submoduleCount: 4 },
  { code: 'HR-HRD', pole: 'HR', labelFr: 'Développement RH', labelEn: 'HR Development', labelAr: 'تطوير الموارد البشرية', platformModules: ['M12'], submoduleCount: 4 },
  // PIL (4 modules, 17 submodules)
  { code: 'PIL-DAS', pole: 'PIL', labelFr: 'Tableaux de bord', labelEn: 'Dashboards', labelAr: 'لوحات القيادة', platformModules: [], submoduleCount: 5 },
  { code: 'PIL-REP', pole: 'PIL', labelFr: 'Rapports et exports', labelEn: 'Reports & Exports', labelAr: 'التقارير والتصدير', platformModules: ['M13'], submoduleCount: 4 },
  { code: 'PIL-OBJ', pole: 'PIL', labelFr: 'Objectifs et qualité', labelEn: 'Objectives & Quality', labelAr: 'الأهداف والجودة', platformModules: [], submoduleCount: 4 },
  { code: 'PIL-RSK', pole: 'PIL', labelFr: 'Risques et conformité', labelEn: 'Risks & Compliance', labelAr: 'المخاطر والامتثال', platformModules: [], submoduleCount: 4 },
  // DOC (4 modules, 17 submodules)
  { code: 'DOC-DMS', pole: 'DOC', labelFr: 'Gestion documentaire', labelEn: 'Document Management', labelAr: 'تدبير الوثائق', platformModules: ['M13'], submoduleCount: 4 },
  { code: 'DOC-MSS', pole: 'DOC', labelFr: 'Échanges Massar', labelEn: 'Massar Exchanges', labelAr: 'تبادلات مسار', platformModules: ['M11'], submoduleCount: 4 },
  { code: 'DOC-API', pole: 'DOC', labelFr: 'Connecteurs et API', labelEn: 'Connectors & APIs', labelAr: 'الموصلات والواجهات', platformModules: [], submoduleCount: 5 },
  { code: 'DOC-MIG', pole: 'DOC', labelFr: 'Import et migration', labelEn: 'Import & Migration', labelAr: 'الاستيراد والترحيل', platformModules: ['M11'], submoduleCount: 4 },
  // SEC (4 modules, 18 submodules)
  { code: 'SEC-IAM', pole: 'SEC', labelFr: 'Identités et accès', labelEn: 'Identity & Access', labelAr: 'الهويات والولوج', platformModules: [], submoduleCount: 5 },
  { code: 'SEC-AUD', pole: 'SEC', labelFr: 'Audit et preuves', labelEn: 'Audit & Evidence', labelAr: 'التدقيق والإثباتات', platformModules: [], submoduleCount: 4 },
  { code: 'SEC-PRV', pole: 'SEC', labelFr: 'Confidentialité', labelEn: 'Privacy', labelAr: 'الخصوصية', platformModules: [], submoduleCount: 5 },
  { code: 'SEC-BCP', pole: 'SEC', labelFr: 'Continuité et sauvegardes', labelEn: 'Continuity & Backups', labelAr: 'الاستمرارية والنسخ الاحتياطي', platformModules: [], submoduleCount: 4 },
] as const;

/**
 * Generates the canonical 244 submodules list mapped to the 56 modules and 9 poles.
 */
export const SUBMODULE_CATALOG: readonly SubmoduleDefinition[] = [
  // GOV-ORG
  { id: 'GOV-ORG-01', moduleCode: 'GOV-ORG', pole: 'GOV', labelFr: 'Postes et services', labelEn: 'Positions & Departments', labelAr: 'المناصب والأقسام', status: 'implemented', route: '/school/governance/org' },
  { id: 'GOV-ORG-02', moduleCode: 'GOV-ORG', pole: 'GOV', labelFr: 'Cumul de fonctions', labelEn: 'Multiple Roles', labelAr: 'تعدد المهام', status: 'implemented', route: '/school/governance/org' },
  { id: 'GOV-ORG-03', moduleCode: 'GOV-ORG', pole: 'GOV', labelFr: 'Affectations et rattachements', labelEn: 'Assignments & Reporting', labelAr: 'التعيينات والارتباطات', status: 'implemented', route: '/school/governance/org' },
  { id: 'GOV-ORG-04', moduleCode: 'GOV-ORG', pole: 'GOV', labelFr: 'Historique organisationnel', labelEn: 'Organizational History', labelAr: 'السجل التنظيمي', status: 'implemented', route: '/school/governance/audit' },
  // GOV-NOM
  { id: 'GOV-NOM-01', moduleCode: 'GOV-NOM', pole: 'GOV', labelFr: 'Nomination des responsables', labelEn: 'Manager Appointments', labelAr: 'تعيين المسؤولين', status: 'implemented', route: '/school/governance/delegations' },
  { id: 'GOV-NOM-02', moduleCode: 'GOV-NOM', pole: 'GOV', labelFr: 'Délégations temporaires', labelEn: 'Temporary Delegations', labelAr: 'التفويضات المؤقتة', status: 'implemented', route: '/school/governance/delegations' },
  { id: 'GOV-NOM-03', moduleCode: 'GOV-NOM', pole: 'GOV', labelFr: 'Révocation et expiration', labelEn: 'Revocation & Expiration', labelAr: 'الإلغاء والانتهاء', status: 'implemented', route: '/school/governance/delegations' },
  { id: 'GOV-NOM-04', moduleCode: 'GOV-NOM', pole: 'GOV', labelFr: 'Suppléances', labelEn: 'Deputizing', labelAr: 'النيابات', status: 'partial', route: '/school/governance/delegations' },
  // GOV-APR
  { id: 'GOV-APR-01', moduleCode: 'GOV-APR', pole: 'GOV', labelFr: 'Catalogue des permissions', labelEn: 'Permissions Catalog', labelAr: 'دليل الصلاحيات', status: 'implemented', route: '/school/governance/permissions' },
  { id: 'GOV-APR-02', moduleCode: 'GOV-APR', pole: 'GOV', labelFr: "Politiques d'approbation", labelEn: 'Approval Policies', labelAr: 'سياسات المصادقة', status: 'implemented', route: '/school/governance/approvals' },
  { id: 'GOV-APR-03', moduleCode: 'GOV-APR', pole: 'GOV', labelFr: 'Séparation des tâches', labelEn: 'Separation of Duties', labelAr: 'فصل المهام', status: 'implemented', route: '/school/governance/approvals' },
  { id: 'GOV-APR-04', moduleCode: 'GOV-APR', pole: 'GOV', labelFr: 'Seuils et exceptions', labelEn: 'Thresholds & Exceptions', labelAr: 'العتبات والاستثناءات', status: 'partial', route: '/school/governance/approvals' },
  { id: 'GOV-APR-05', moduleCode: 'GOV-APR', pole: 'GOV', labelFr: 'Demandes en attente', labelEn: 'Pending Requests', labelAr: 'الطلبات المعلقة', status: 'implemented', route: '/school/governance/approvals' },
  // GOV-EST
  { id: 'GOV-EST-01', moduleCode: 'GOV-EST', pole: 'GOV', labelFr: 'Fiche école et identité visuelle', labelEn: 'School Profile & Branding', labelAr: 'بطاقة المؤسسة والهوية البصرية', status: 'implemented', route: '/school/settings/branding' },
  { id: 'GOV-EST-02', moduleCode: 'GOV-EST', pole: 'GOV', labelFr: 'Sites et bâtiments', labelEn: 'Campuses & Buildings', labelAr: 'المقرات والمباني', status: 'partial', route: '/school/logistics/facilities' },
  { id: 'GOV-EST-03', moduleCode: 'GOV-EST', pole: 'GOV', labelFr: 'Cycles et niveaux', labelEn: 'Cycles & Levels', labelAr: 'الأسلاك والمستويات', status: 'implemented', route: '/school/academics/years' },
  { id: 'GOV-EST-04', moduleCode: 'GOV-EST', pole: 'GOV', labelFr: 'Calendrier et années scolaires', labelEn: 'Calendar & Academic Years', labelAr: 'التقويم والسنوات الدراسية', status: 'implemented', route: '/school/academics/years' },
  { id: 'GOV-EST-05', moduleCode: 'GOV-EST', pole: 'GOV', labelFr: 'Assistant de rentrée', labelEn: 'New Year Wizard', labelAr: 'مساعد الدخول المدرسي', status: 'implemented', route: '/school/academics/rollover' },
  // GOV-GRP
  { id: 'GOV-GRP-01', moduleCode: 'GOV-GRP', pole: 'GOV', labelFr: 'Établissements du groupe', labelEn: 'Group Schools', labelAr: 'مؤسسات المجموعة', status: 'implemented', route: '/group' },
  { id: 'GOV-GRP-02', moduleCode: 'GOV-GRP', pole: 'GOV', labelFr: 'Politiques communes', labelEn: 'Shared Policies', labelAr: 'السياسات المشتركة', status: 'partial', route: '/group/policies' },
  { id: 'GOV-GRP-03', moduleCode: 'GOV-GRP', pole: 'GOV', labelFr: 'Autonomie locale', labelEn: 'Local Autonomy', labelAr: 'الاستقلالية المحلية', status: 'partial', route: '/group/policies' },
  { id: 'GOV-GRP-04', moduleCode: 'GOV-GRP', pole: 'GOV', labelFr: 'Validations inter-établissements', labelEn: 'Cross-School Approvals', labelAr: 'المصادقات بين المؤسسات', status: 'planned' },
  // GOV-TSK
  { id: 'GOV-TSK-01', moduleCode: 'GOV-TSK', pole: 'GOV', labelFr: 'Tâches manuelles et automatiques', labelEn: 'Manual & Auto Tasks', labelAr: 'المهام اليدوية والتلقائية', status: 'implemented', route: '/school/tasks' },
  { id: 'GOV-TSK-02', moduleCode: 'GOV-TSK', pole: 'GOV', labelFr: 'Échéances et escalades', labelEn: 'Deadlines & Escalations', labelAr: 'الآجال والتصعيد', status: 'partial', route: '/school/tasks' },
  { id: 'GOV-TSK-03', moduleCode: 'GOV-TSK', pole: 'GOV', labelFr: 'Workflows configurables', labelEn: 'Configurable Workflows', labelAr: 'مسارات عمل قابلة للتخصيص', status: 'planned' },
  { id: 'GOV-TSK-04', moduleCode: 'GOV-TSK', pole: 'GOV', labelFr: 'Notifications de responsabilité', labelEn: 'Responsibility Alerts', labelAr: 'إشعارات المسؤولية', status: 'partial', route: '/school/communication' },
  // PED-ADM
  { id: 'PED-ADM-01', moduleCode: 'PED-ADM', pole: 'PED', labelFr: 'Formulaires de candidature', labelEn: 'Application Forms', labelAr: 'استمارات الترشيح', status: 'implemented', route: '/school/admissions' },
  { id: 'PED-ADM-02', moduleCode: 'PED-ADM', pole: 'PED', labelFr: 'Pièces et dossiers', labelEn: 'Documents & Files', labelAr: 'الوثائق والملفات', status: 'implemented', route: '/school/admissions' },
  { id: 'PED-ADM-03', moduleCode: 'PED-ADM', pole: 'PED', labelFr: "Listes d'attente", labelEn: 'Waitlists', labelAr: 'لوائح الانتظار', status: 'partial', route: '/school/admissions' },
  { id: 'PED-ADM-04', moduleCode: 'PED-ADM', pole: 'PED', labelFr: "Décisions d'admission", labelEn: 'Admission Decisions', labelAr: 'قرارات القبول', status: 'implemented', route: '/school/admissions' },
  { id: 'PED-ADM-05', moduleCode: 'PED-ADM', pole: 'PED', labelFr: 'Réinscriptions', labelEn: 'Re-enrollments', labelAr: 'إعادة التسجيل', status: 'implemented', route: '/school/academics/rollover' },
  // PED-STU
  { id: 'PED-STU-01', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Dossier élève', labelEn: 'Student File', labelAr: 'ملف التلميذ', status: 'implemented', route: '/school/students' },
  { id: 'PED-STU-02', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Responsables légaux', labelEn: 'Legal Guardians', labelAr: 'الأولياء الشرعيون', status: 'implemented', route: '/school/students' },
  { id: 'PED-STU-03', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Contacts et autorisations de sortie', labelEn: 'Contacts & Exit Authorizations', labelAr: 'جهات الاتصال وتراخيص الخروج', status: 'implemented', route: '/school/students' },
  { id: 'PED-STU-04', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Relations fratrie', labelEn: 'Sibling Links', labelAr: 'روابط الإخوة', status: 'implemented', route: '/school/students' },
  { id: 'PED-STU-05', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Transferts sécurisés', labelEn: 'Secure Transfers', labelAr: 'التحويلات الآمنة', status: 'planned' },
  { id: 'PED-STU-06', moduleCode: 'PED-STU', pole: 'PED', labelFr: 'Consentements', labelEn: 'Consents', labelAr: 'الموافقات', status: 'implemented', route: '/school/students' },
  // PED-CLS
  { id: 'PED-CLS-01', moduleCode: 'PED-CLS', pole: 'PED', labelFr: 'Niveaux et filières', labelEn: 'Levels & Tracks', labelAr: 'المستويات والشعب', status: 'implemented', route: '/school/academics/classes' },
  { id: 'PED-CLS-02', moduleCode: 'PED-CLS', pole: 'PED', labelFr: 'Classes et groupes', labelEn: 'Classes & Groups', labelAr: 'الأقسام والأفواج', status: 'implemented', route: '/school/academics/classes' },
  { id: 'PED-CLS-03', moduleCode: 'PED-CLS', pole: 'PED', labelFr: 'Affectation des élèves', labelEn: 'Student Placement', labelAr: 'توزيع التلاميذ', status: 'implemented', route: '/school/academics/classes' },
  { id: 'PED-CLS-04', moduleCode: 'PED-CLS', pole: 'PED', labelFr: 'Passage et redoublement', labelEn: 'Promotion & Retention', labelAr: 'الانتقال والتكرار', status: 'implemented', route: '/school/academics/rollover' },
  { id: 'PED-CLS-05', moduleCode: 'PED-CLS', pole: 'PED', labelFr: 'Changement de classe', labelEn: 'Class Change', labelAr: 'تغيير القسم', status: 'implemented', route: '/school/academics/classes' },
  // PED-CUR
  { id: 'PED-CUR-01', moduleCode: 'PED-CUR', pole: 'PED', labelFr: 'Référentiels par pays', labelEn: 'Country Curricula', labelAr: 'المناهج الوطنية', status: 'planned' },
  { id: 'PED-CUR-02', moduleCode: 'PED-CUR', pole: 'PED', labelFr: 'Matières et coefficients', labelEn: 'Subjects & Coefficients', labelAr: 'المواد والمعاملات', status: 'implemented', route: '/school/academics/subjects' },
  { id: 'PED-CUR-03', moduleCode: 'PED-CUR', pole: 'PED', labelFr: 'Progressions pédagogiques', labelEn: 'Teaching Progressions', labelAr: 'التدرجات البيداغوجية', status: 'partial', route: '/school/academics/programs' },
  { id: 'PED-CUR-04', moduleCode: 'PED-CUR', pole: 'PED', labelFr: "Objectifs d'apprentissage", labelEn: 'Learning Objectives', labelAr: 'أهداف التعلم', status: 'partial', route: '/school/academics/programs' },
  // PED-TIM
  { id: 'PED-TIM-01', moduleCode: 'PED-TIM', pole: 'PED', labelFr: 'Créneaux et calendriers', labelEn: 'Slots & Schedules', labelAr: 'الحصص والبرمجة', status: 'implemented', route: '/school/academics/timetable' },
  { id: 'PED-TIM-02', moduleCode: 'PED-TIM', pole: 'PED', labelFr: 'Salles et ressources', labelEn: 'Rooms & Resources', labelAr: 'القاعات والموارد', status: 'implemented', route: '/school/academics/timetable' },
  { id: 'PED-TIM-03', moduleCode: 'PED-TIM', pole: 'PED', labelFr: 'Disponibilités enseignants', labelEn: 'Teacher Availability', labelAr: 'تفرغ الأساتذة', status: 'partial', route: '/school/academics/timetable' },
  { id: 'PED-TIM-04', moduleCode: 'PED-TIM', pole: 'PED', labelFr: 'Génération sans conflits', labelEn: 'Conflict-Free Generation', labelAr: 'توليد بدون تعارض', status: 'implemented', route: '/school/academics/timetable' },
  { id: 'PED-TIM-05', moduleCode: 'PED-TIM', pole: 'PED', labelFr: 'Remplacements ponctuels', labelEn: 'Substitutions', labelAr: 'التعويضات المؤقتة', status: 'planned' },
  // PED-ATT
  { id: 'PED-ATT-01', moduleCode: 'PED-ATT', pole: 'PED', labelFr: 'Appel enseignant', labelEn: 'Teacher Roll Call', labelAr: 'مناداة الأستاذ', status: 'implemented', route: '/school/attendance' },
  { id: 'PED-ATT-02', moduleCode: 'PED-ATT', pole: 'PED', labelFr: 'Absences et retards', labelEn: 'Absences & Tardiness', labelAr: 'الغياب والتأخر', status: 'implemented', route: '/school/attendance' },
  { id: 'PED-ATT-03', moduleCode: 'PED-ATT', pole: 'PED', labelFr: 'Justificatifs parents', labelEn: 'Parent Justifications', labelAr: 'مبررات الآباء', status: 'implemented', route: '/school/attendance' },
  { id: 'PED-ATT-04', moduleCode: 'PED-ATT', pole: 'PED', labelFr: 'Alertes et suivi', labelEn: 'Alerts & Follow-up', labelAr: 'التنبيهات والمتابعة', status: 'partial', route: '/school/attendance' },
  // PED-HOM
  { id: 'PED-HOM-01', moduleCode: 'PED-HOM', pole: 'PED', labelFr: 'Leçons du jour', labelEn: 'Daily Lessons', labelAr: 'دروس اليوم', status: 'implemented', route: '/school/homework' },
  { id: 'PED-HOM-02', moduleCode: 'PED-HOM', pole: 'PED', labelFr: 'Devoirs et échéances', labelEn: 'Homework & Deadlines', labelAr: 'الواجبات والآجال', status: 'implemented', route: '/school/homework' },
  { id: 'PED-HOM-03', moduleCode: 'PED-HOM', pole: 'PED', labelFr: 'Pièces jointes', labelEn: 'Attachments', labelAr: 'المرفقات', status: 'partial', route: '/school/homework' },
  { id: 'PED-HOM-04', moduleCode: 'PED-HOM', pole: 'PED', labelFr: 'Suivi des rendus', labelEn: 'Submission Tracking', labelAr: 'تتبع التسليمات', status: 'implemented', route: '/school/homework' },
  // PED-GRD
  { id: 'PED-GRD-01', moduleCode: 'PED-GRD', pole: 'PED', labelFr: 'Évaluations chiffrées', labelEn: 'Numeric Assessments', labelAr: 'التقييمات الرقمية', status: 'implemented', route: '/school/grades' },
  { id: 'PED-GRD-02', moduleCode: 'PED-GRD', pole: 'PED', labelFr: 'Coefficients et moyennes', labelEn: 'Coefficients & Averages', labelAr: 'المعاملات والمعدلات', status: 'implemented', route: '/school/grades' },
  { id: 'PED-GRD-03', moduleCode: 'PED-GRD', pole: 'PED', labelFr: 'Appréciations', labelEn: 'Remarks', labelAr: 'الملاحظات', status: 'implemented', route: '/school/grades' },
  { id: 'PED-GRD-04', moduleCode: 'PED-GRD', pole: 'PED', labelFr: 'Validation des résultats', labelEn: 'Result Visa & Approval', labelAr: 'المصادقة على النتائج', status: 'implemented', route: '/school/grades/bulletins' },
  { id: 'PED-GRD-05', moduleCode: 'PED-GRD', pole: 'PED', labelFr: 'Publication et PDF', labelEn: 'Publication & PDF', labelAr: 'النشر وملفات PDF', status: 'implemented', route: '/school/grades/bulletins' },
  // PED-CMP
  { id: 'PED-CMP-01', moduleCode: 'PED-CMP', pole: 'PED', labelFr: 'Référentiel de compétences', labelEn: 'Competency Framework', labelAr: 'مرجع الكفايات', status: 'partial', route: '/school/academics/competencies' },
  { id: 'PED-CMP-02', moduleCode: 'PED-CMP', pole: 'PED', labelFr: "Grilles d'évaluation", labelEn: 'Evaluation Grids', labelAr: 'شبكات التقييم', status: 'partial', route: '/school/academics/competencies' },
  { id: 'PED-CMP-03', moduleCode: 'PED-CMP', pole: 'PED', labelFr: 'Progression individuelle', labelEn: 'Individual Progress', labelAr: 'التقدم الفردي', status: 'partial', route: '/school/academics/competencies' },
  { id: 'PED-CMP-04', moduleCode: 'PED-CMP', pole: 'PED', labelFr: 'Bilans sans notes', labelEn: 'Grade-Free Reports', labelAr: 'تقارير بدون نقط', status: 'partial', route: '/school/academics/competencies' },
  // PED-EXM
  { id: 'PED-EXM-01', moduleCode: 'PED-EXM', pole: 'PED', labelFr: 'Calendrier des épreuves', labelEn: 'Exam Schedule', labelAr: 'جدول الامتحانات', status: 'partial', route: '/school/academics/exams' },
  { id: 'PED-EXM-02', moduleCode: 'PED-EXM', pole: 'PED', labelFr: 'Convocations', labelEn: 'Summons', labelAr: 'الاستدعاءات', status: 'planned' },
  { id: 'PED-EXM-03', moduleCode: 'PED-EXM', pole: 'PED', labelFr: 'Placement en salle', labelEn: 'Room Seating', labelAr: 'التوزيع على القاعات', status: 'planned' },
  { id: 'PED-EXM-04', moduleCode: 'PED-EXM', pole: 'PED', labelFr: 'Anonymat des copies', labelEn: 'Anonymous Grading', labelAr: 'سرية الأوراق', status: 'planned' },
  { id: 'PED-EXM-05', moduleCode: 'PED-EXM', pole: 'PED', labelFr: 'Résultats et procès-verbaux', labelEn: 'Results & Minutes', labelAr: 'النتائج والمحاضر', status: 'planned' },
  // PED-LMS
  { id: 'PED-LMS-01', moduleCode: 'PED-LMS', pole: 'PED', labelFr: 'Ressources et vidéos', labelEn: 'Resources & Videos', labelAr: 'الموارد والفيديوهات', status: 'planned' },
  { id: 'PED-LMS-02', moduleCode: 'PED-LMS', pole: 'PED', labelFr: 'Quiz et exercices', labelEn: 'Quizzes & Exercises', labelAr: 'الاختبارات والتمارين', status: 'partial', route: '/school/homework' },
  { id: 'PED-LMS-03', moduleCode: 'PED-LMS', pole: 'PED', labelFr: 'Dépôt de travaux', labelEn: 'Work Submission', labelAr: 'إيداع الأعمال', status: 'implemented', route: '/school/homework' },
  { id: 'PED-LMS-04', moduleCode: 'PED-LMS', pole: 'PED', labelFr: 'Correction et feedback', labelEn: 'Grading & Feedback', labelAr: 'التصحيح والتوجيه', status: 'implemented', route: '/school/homework' },
  { id: 'PED-LMS-05', moduleCode: 'PED-LMS', pole: 'PED', labelFr: "Suivi d'apprentissage", labelEn: 'Learning Tracking', labelAr: 'تتبع التعلم', status: 'partial', route: '/school/homework' },
  // PED-DIS
  { id: 'PED-DIS-01', moduleCode: 'PED-DIS', pole: 'PED', labelFr: 'Incidents et avertissements', labelEn: 'Incidents & Warnings', labelAr: 'الحوادث والإنذارات', status: 'partial', route: '/school/attendance' },
  { id: 'PED-DIS-02', moduleCode: 'PED-DIS', pole: 'PED', labelFr: 'Sanctions et recours', labelEn: 'Sanctions & Appeals', labelAr: 'العقوبات والطعون', status: 'planned' },
  { id: 'PED-DIS-03', moduleCode: 'PED-DIS', pole: 'PED', labelFr: 'Récompenses et distinctions', labelEn: 'Awards & Distinctions', labelAr: 'الجوائز والامتيازات', status: 'planned' },
  { id: 'PED-DIS-04', moduleCode: 'PED-DIS', pole: 'PED', labelFr: 'Suivi éducatif', labelEn: 'Educational Follow-up', labelAr: 'المتابعة التربوية', status: 'planned' },
  // PED-ORI
  { id: 'PED-ORI-01', moduleCode: 'PED-ORI', pole: 'PED', labelFr: 'Entretiens et conseils', labelEn: 'Interviews & Advice', labelAr: 'المقابلات والنصائح', status: 'planned' },
  { id: 'PED-ORI-02', moduleCode: 'PED-ORI', pole: 'PED', labelFr: "Parcours d'orientation", labelEn: 'Guidance Tracks', labelAr: 'مسارات التوجيه', status: 'planned' },
  { id: 'PED-ORI-03', moduleCode: 'PED-ORI', pole: 'PED', labelFr: 'Accompagnement individualisé', labelEn: 'Individualized Support', labelAr: 'المواكبة الفردية', status: 'planned' },
  { id: 'PED-ORI-04', moduleCode: 'PED-ORI', pole: 'PED', labelFr: 'Suivi des décisions', labelEn: 'Decision Tracking', labelAr: 'تتبع القرارات', status: 'planned' },
  // FIN-FEE
  { id: 'FIN-FEE-01', moduleCode: 'FIN-FEE', pole: 'FIN', labelFr: 'Grilles tarifaires', labelEn: 'Fee Schedules', labelAr: 'جداول التعريفات', status: 'implemented', route: '/school/finance/fees' },
  { id: 'FIN-FEE-02', moduleCode: 'FIN-FEE', pole: 'FIN', labelFr: "Frais d'inscription", labelEn: 'Registration Fees', labelAr: 'رسوم التسجيل', status: 'implemented', route: '/school/finance/fees' },
  { id: 'FIN-FEE-03', moduleCode: 'FIN-FEE', pole: 'FIN', labelFr: 'Mensualités et échéanciers', labelEn: 'Installments & Schedules', labelAr: 'الأقساط الشهرية والجدولة', status: 'implemented', route: '/school/finance/fees' },
  { id: 'FIN-FEE-04', moduleCode: 'FIN-FEE', pole: 'FIN', labelFr: 'Bourses et remises', labelEn: 'Scholarships & Discounts', labelAr: 'المنح والتخفيضات', status: 'partial', route: '/school/finance/fees' },
  { id: 'FIN-FEE-05', moduleCode: 'FIN-FEE', pole: 'FIN', labelFr: 'Règles de fratrie', labelEn: 'Sibling Rules', labelAr: 'قواعد الإخوة', status: 'planned' },
  // FIN-INV
  { id: 'FIN-INV-01', moduleCode: 'FIN-INV', pole: 'FIN', labelFr: 'Factures par élève', labelEn: 'Student Invoices', labelAr: 'فواتير التلاميذ', status: 'implemented', route: '/school/finance/invoices' },
  { id: 'FIN-INV-02', moduleCode: 'FIN-INV', pole: 'FIN', labelFr: 'Avoirs et corrections', labelEn: 'Credit Notes & Adjustments', labelAr: 'إشعارات الدائن والتصحيحات', status: 'partial', route: '/school/finance/invoices' },
  { id: 'FIN-INV-03', moduleCode: 'FIN-INV', pole: 'FIN', labelFr: 'Échéanciers', labelEn: 'Payment Plans', labelAr: 'جداول الاستحقاق', status: 'partial', route: '/school/finance/invoices' },
  { id: 'FIN-INV-04', moduleCode: 'FIN-INV', pole: 'FIN', labelFr: 'Documents et reçus', labelEn: 'Documents & Receipts', labelAr: 'الوثائق والوصولات', status: 'implemented', route: '/school/finance/invoices' },
  // FIN-PAY
  { id: 'FIN-PAY-01', moduleCode: 'FIN-PAY', pole: 'FIN', labelFr: 'Espèces et chèques', labelEn: 'Cash & Checks', labelAr: 'النقد والشيكات', status: 'implemented', route: '/school/finance/payments' },
  { id: 'FIN-PAY-02', moduleCode: 'FIN-PAY', pole: 'FIN', labelFr: 'Virements', labelEn: 'Bank Transfers', labelAr: 'التحويلات البنكية', status: 'partial', route: '/school/finance/payments' },
  { id: 'FIN-PAY-03', moduleCode: 'FIN-PAY', pole: 'FIN', labelFr: 'Paiement en ligne', labelEn: 'Online Payment', labelAr: 'الأداء عبر الإنترنت', status: 'planned' },
  { id: 'FIN-PAY-04', moduleCode: 'FIN-PAY', pole: 'FIN', labelFr: 'Affectation des règlements', labelEn: 'Payment Allocation', labelAr: 'تخصيص الأداءات', status: 'implemented', route: '/school/finance/payments' },
  { id: 'FIN-PAY-05', moduleCode: 'FIN-PAY', pole: 'FIN', labelFr: 'Annulations et remboursements', labelEn: 'Cancellations & Refunds', labelAr: 'الإلغاءات والاستردادات', status: 'implemented', route: '/school/finance/payments' },
  // FIN-DUN
  { id: 'FIN-DUN-01', moduleCode: 'FIN-DUN', pole: 'FIN', labelFr: 'Suivi des soldes', labelEn: 'Balance Tracking', labelAr: 'تتبع الأرصدة', status: 'implemented', route: '/school/finance' },
  { id: 'FIN-DUN-02', moduleCode: 'FIN-DUN', pole: 'FIN', labelFr: 'Relances configurables', labelEn: 'Configurable Reminders', labelAr: 'التذكيرات القابلة للتخصيص', status: 'partial', route: '/school/finance' },
  { id: 'FIN-DUN-03', moduleCode: 'FIN-DUN', pole: 'FIN', labelFr: "Plans d'apurement", labelEn: 'Settlement Plans', labelAr: 'خطط التسوية', status: 'planned' },
  { id: 'FIN-DUN-04', moduleCode: 'FIN-DUN', pole: 'FIN', labelFr: 'Litiges et régularisations', labelEn: 'Disputes & Regularizations', labelAr: 'النزاعات والتسويات', status: 'planned' },
  // FIN-CSH
  { id: 'FIN-CSH-01', moduleCode: 'FIN-CSH', pole: 'FIN', labelFr: 'Ouverture et clôture de caisse', labelEn: 'Cash Register Open/Close', labelAr: 'فتح وإغلاق الصندوق', status: 'partial', route: '/school/finance/cash' },
  { id: 'FIN-CSH-02', moduleCode: 'FIN-CSH', pole: 'FIN', labelFr: 'Petites dépenses', labelEn: 'Petty Cash Expenses', labelAr: 'المصاريف الصغرى', status: 'partial', route: '/school/finance/cash' },
  { id: 'FIN-CSH-03', moduleCode: 'FIN-CSH', pole: 'FIN', labelFr: 'Rapprochements', labelEn: 'Reconciliations', labelAr: 'المطابقات', status: 'planned' },
  { id: 'FIN-CSH-04', moduleCode: 'FIN-CSH', pole: 'FIN', labelFr: 'Justificatifs', labelEn: 'Supporting Vouchers', labelAr: 'الوثائق المثبتة', status: 'planned' },
  // FIN-ACC
  { id: 'FIN-ACC-01', moduleCode: 'FIN-ACC', pole: 'FIN', labelFr: 'Plan comptable localisé', labelEn: 'Localized Chart of Accounts', labelAr: 'المخطط المحاسبي المحلي', status: 'planned' },
  { id: 'FIN-ACC-02', moduleCode: 'FIN-ACC', pole: 'FIN', labelFr: 'Journaux comptables', labelEn: 'Accounting Journals', labelAr: 'السجلات المحاسبية', status: 'partial', route: '/school/finance/accounting' },
  { id: 'FIN-ACC-03', moduleCode: 'FIN-ACC', pole: 'FIN', labelFr: 'Écritures et clôtures', labelEn: 'Entries & Closings', labelAr: 'القيود والإغلاق', status: 'partial', route: '/school/finance/accounting' },
  { id: 'FIN-ACC-04', moduleCode: 'FIN-ACC', pole: 'FIN', labelFr: 'Bilans et états', labelEn: 'Balance Sheets & Statements', labelAr: 'الميزانيات والقوائم', status: 'planned' },
  { id: 'FIN-ACC-05', moduleCode: 'FIN-ACC', pole: 'FIN', labelFr: 'Exports expert-comptable', labelEn: 'CPA Exports', labelAr: 'تصديرات الخبير المحاسبي', status: 'partial', route: '/school/finance/accounting' },
  // FIN-BUD
  { id: 'FIN-BUD-01', moduleCode: 'FIN-BUD', pole: 'FIN', labelFr: 'Budgets et enveloppes', labelEn: 'Budgets & Allocations', labelAr: 'الميزانيات والاعتمادات', status: 'partial', route: '/school/finance/budgets' },
  { id: 'FIN-BUD-02', moduleCode: 'FIN-BUD', pole: 'FIN', labelFr: "Demandes d'achat", labelEn: 'Purchase Requests', labelAr: 'طلبات الشراء', status: 'partial', route: '/school/finance/budgets' },
  { id: 'FIN-BUD-03', moduleCode: 'FIN-BUD', pole: 'FIN', labelFr: 'Fournisseurs et commandes', labelEn: 'Suppliers & Orders', labelAr: 'الموردون والطلبات', status: 'partial', route: '/school/finance/budgets' },
  { id: 'FIN-BUD-04', moduleCode: 'FIN-BUD', pole: 'FIN', labelFr: 'Validation des dépenses', labelEn: 'Expense Approval', labelAr: 'المصادقة على المصاريف', status: 'partial', route: '/school/finance/budgets' },
  // COM-PRT
  { id: 'COM-PRT-01', moduleCode: 'COM-PRT', pole: 'COM', labelFr: 'Tableau de bord enfants', labelEn: 'Children Dashboard', labelAr: 'لوحة قيادة الأبناء', status: 'implemented', route: '/portal/parent' },
  { id: 'COM-PRT-02', moduleCode: 'COM-PRT', pole: 'COM', labelFr: 'Suivi scolaire', labelEn: 'Academic Follow-up', labelAr: 'المتابعة الدراسية', status: 'implemented', route: '/portal/parent' },
  { id: 'COM-PRT-03', moduleCode: 'COM-PRT', pole: 'COM', labelFr: 'Factures et paiements', labelEn: 'Invoices & Payments', labelAr: 'الفواتير والأداءات', status: 'implemented', route: '/portal/parent' },
  { id: 'COM-PRT-04', moduleCode: 'COM-PRT', pole: 'COM', labelFr: 'Autorisations parentales', labelEn: 'Parental Authorizations', labelAr: 'تراخيص الآباء', status: 'implemented', route: '/portal/parent' },
  // COM-SPO
  { id: 'COM-SPO-01', moduleCode: 'COM-SPO', pole: 'COM', labelFr: 'Emploi du temps', labelEn: 'Timetable', labelAr: 'جدول الحصص', status: 'implemented', route: '/portal/student' },
  { id: 'COM-SPO-02', moduleCode: 'COM-SPO', pole: 'COM', labelFr: 'Devoirs et ressources', labelEn: 'Homework & Resources', labelAr: 'الواجبات والموارد', status: 'implemented', route: '/portal/student' },
  { id: 'COM-SPO-03', moduleCode: 'COM-SPO', pole: 'COM', labelFr: 'Résultats publiés', labelEn: 'Published Results', labelAr: 'النتائج المنشورة', status: 'implemented', route: '/portal/student' },
  { id: 'COM-SPO-04', moduleCode: 'COM-SPO', pole: 'COM', labelFr: 'Demandes autorisées', labelEn: 'Authorized Requests', labelAr: 'الطلبات المرخصة', status: 'partial', route: '/portal/student' },
  // COM-TPO
  { id: 'COM-TPO-01', moduleCode: 'COM-TPO', pole: 'COM', labelFr: 'Classes attribuées', labelEn: 'Assigned Classes', labelAr: 'الأقسام المسندة', status: 'implemented', route: '/portal/teacher' },
  { id: 'COM-TPO-02', moduleCode: 'COM-TPO', pole: 'COM', labelFr: 'Appel et notes', labelEn: 'Roll Call & Grades', labelAr: 'المناداة والنقط', status: 'implemented', route: '/portal/teacher' },
  { id: 'COM-TPO-03', moduleCode: 'COM-TPO', pole: 'COM', labelFr: 'Devoirs et contenus', labelEn: 'Homework & Content', labelAr: 'الواجبات والمحتويات', status: 'implemented', route: '/portal/teacher' },
  { id: 'COM-TPO-04', moduleCode: 'COM-TPO', pole: 'COM', labelFr: 'Communication autorisée', labelEn: 'Authorized Communication', labelAr: 'التواصل المرخص', status: 'implemented', route: '/portal/teacher' },
  // COM-MSG
  { id: 'COM-MSG-01', moduleCode: 'COM-MSG', pole: 'COM', labelFr: 'Conversations internes', labelEn: 'Internal Conversations', labelAr: 'المحادثات الداخلية', status: 'implemented', route: '/school/communication' },
  { id: 'COM-MSG-02', moduleCode: 'COM-MSG', pole: 'COM', labelFr: 'Échanges parents-école', labelEn: 'Parent-School Exchanges', labelAr: 'تبادلات الآباء والمؤسسة', status: 'implemented', route: '/school/communication' },
  { id: 'COM-MSG-03', moduleCode: 'COM-MSG', pole: 'COM', labelFr: 'Modération et signalement', labelEn: 'Moderation & Reporting', labelAr: 'الاعتدال والتبليغ', status: 'planned' },
  { id: 'COM-MSG-04', moduleCode: 'COM-MSG', pole: 'COM', labelFr: 'Pièces jointes', labelEn: 'Attachments', labelAr: 'المرفقات', status: 'planned' },
  // COM-NTF
  { id: 'COM-NTF-01', moduleCode: 'COM-NTF', pole: 'COM', labelFr: 'E-mails transactionnels', labelEn: 'Transactional Emails', labelAr: 'رسائل البريد الإجرائية', status: 'planned' },
  { id: 'COM-NTF-02', moduleCode: 'COM-NTF', pole: 'COM', labelFr: 'SMS', labelEn: 'SMS', labelAr: 'الرسائل القصيرة', status: 'planned' },
  { id: 'COM-NTF-03', moduleCode: 'COM-NTF', pole: 'COM', labelFr: 'Notifications push', labelEn: 'Push Notifications', labelAr: 'الإشعارات الفورية', status: 'partial', route: '/school/communication' },
  { id: 'COM-NTF-04', moduleCode: 'COM-NTF', pole: 'COM', labelFr: 'Préférences et consentements', labelEn: 'Preferences & Consents', labelAr: 'التفضيلات والموافقات', status: 'partial', route: '/school/communication' },
  { id: 'COM-NTF-05', moduleCode: 'COM-NTF', pole: 'COM', labelFr: "Journal d'envoi", labelEn: 'Delivery Log', labelAr: 'سجل الإرسال', status: 'partial', route: '/school/communication' },
  // COM-CAL
  { id: 'COM-CAL-01', moduleCode: 'COM-CAL', pole: 'COM', labelFr: 'Calendrier scolaire', labelEn: 'School Calendar', labelAr: 'التقويم المدرسي', status: 'partial', route: '/school/communication' },
  { id: 'COM-CAL-02', moduleCode: 'COM-CAL', pole: 'COM', labelFr: 'Réunions parents-enseignants', labelEn: 'Parent-Teacher Meetings', labelAr: 'اجتماعات الآباء والأساتذة', status: 'partial', route: '/school/communication' },
  { id: 'COM-CAL-03', moduleCode: 'COM-CAL', pole: 'COM', labelFr: 'Sorties et événements', labelEn: 'Outings & Events', labelAr: 'الخرجات والفعاليات', status: 'partial', route: '/school/logistics/activities' },
  { id: 'COM-CAL-04', moduleCode: 'COM-CAL', pole: 'COM', labelFr: 'Inscriptions aux événements', labelEn: 'Event Registrations', labelAr: 'التسجيل في الفعاليات', status: 'partial', route: '/school/logistics/activities' },
  // COM-SRV
  { id: 'COM-SRV-01', moduleCode: 'COM-SRV', pole: 'COM', labelFr: 'Questionnaires', labelEn: 'Questionnaires', labelAr: 'الاستبيانات', status: 'partial', route: '/school/communication' },
  { id: 'COM-SRV-02', moduleCode: 'COM-SRV', pole: 'COM', labelFr: 'Campagnes et ciblage', labelEn: 'Campaigns & Targeting', labelAr: 'الحملات والاستهداف', status: 'planned' },
  { id: 'COM-SRV-03', moduleCode: 'COM-SRV', pole: 'COM', labelFr: 'Résultats agrégés', labelEn: 'Aggregated Results', labelAr: 'النتائج المجمعة', status: 'partial', route: '/school/communication' },
  { id: 'COM-SRV-04', moduleCode: 'COM-SRV', pole: 'COM', labelFr: 'Anonymisation', labelEn: 'Anonymization', labelAr: 'إخفاء الهوية', status: 'planned' },
  // LOG-CAN
  { id: 'LOG-CAN-01', moduleCode: 'LOG-CAN', pole: 'LOG', labelFr: 'Menus et régimes', labelEn: 'Menus & Diets', labelAr: 'القوائم والأنظمة الغذائية', status: 'implemented', route: '/school/logistics/canteen' },
  { id: 'LOG-CAN-02', moduleCode: 'LOG-CAN', pole: 'LOG', labelFr: 'Réservations de repas', labelEn: 'Meal Reservations', labelAr: 'حجز الوجبات', status: 'implemented', route: '/school/logistics/canteen' },
  { id: 'LOG-CAN-03', moduleCode: 'LOG-CAN', pole: 'LOG', labelFr: 'Pointage de consommation', labelEn: 'Meal Check-in', labelAr: 'تسجيل الاستهلاك', status: 'implemented', route: '/school/logistics/canteen' },
  { id: 'LOG-CAN-04', moduleCode: 'LOG-CAN', pole: 'LOG', labelFr: 'Facturation cantine', labelEn: 'Canteen Billing', labelAr: 'فوترة المطعم', status: 'partial', route: '/school/logistics/canteen' },
  // LOG-TRN
  { id: 'LOG-TRN-01', moduleCode: 'LOG-TRN', pole: 'LOG', labelFr: 'Lignes et arrêts', labelEn: 'Routes & Stops', labelAr: 'الخطوط والمحطات', status: 'implemented', route: '/school/logistics/transport' },
  { id: 'LOG-TRN-02', moduleCode: 'LOG-TRN', pole: 'LOG', labelFr: 'Affectation élèves', labelEn: 'Student Assignment', labelAr: 'تعيين التلاميذ', status: 'implemented', route: '/school/logistics/transport' },
  { id: 'LOG-TRN-03', moduleCode: 'LOG-TRN', pole: 'LOG', labelFr: 'Chauffeurs et véhicules', labelEn: 'Drivers & Vehicles', labelAr: 'السائقون والمركبات', status: 'implemented', route: '/school/logistics/transport' },
  { id: 'LOG-TRN-04', moduleCode: 'LOG-TRN', pole: 'LOG', labelFr: 'Pointage montée-descente', labelEn: 'Boarding Check-in', labelAr: 'تسجيل الصعود والنزول', status: 'implemented', route: '/school/logistics/transport' },
  { id: 'LOG-TRN-05', moduleCode: 'LOG-TRN', pole: 'LOG', labelFr: 'Incidents de trajet', labelEn: 'Route Incidents', labelAr: 'حوادث المسار', status: 'planned' },
  // LOG-LIB
  { id: 'LOG-LIB-01', moduleCode: 'LOG-LIB', pole: 'LOG', labelFr: 'Catalogue et exemplaires', labelEn: 'Catalog & Copies', labelAr: 'الفهرس والنسخ', status: 'implemented', route: '/school/logistics/library' },
  { id: 'LOG-LIB-02', moduleCode: 'LOG-LIB', pole: 'LOG', labelFr: 'Prêts et retours', labelEn: 'Loans & Returns', labelAr: 'الإعارة والإرجاع', status: 'implemented', route: '/school/logistics/library' },
  { id: 'LOG-LIB-03', moduleCode: 'LOG-LIB', pole: 'LOG', labelFr: 'Codes-barres', labelEn: 'Barcodes', labelAr: 'الرموز الشريطية', status: 'planned' },
  { id: 'LOG-LIB-04', moduleCode: 'LOG-LIB', pole: 'LOG', labelFr: 'Réservations et relances', labelEn: 'Reservations & Reminders', labelAr: 'الحجوزات والتذكيرات', status: 'partial', route: '/school/logistics/library' },
  // LOG-HLT
  { id: 'LOG-HLT-01', moduleCode: 'LOG-HLT', pole: 'LOG', labelFr: "Contacts d'urgence", labelEn: 'Emergency Contacts', labelAr: 'جهات الاتصال الطارئة', status: 'planned' },
  { id: 'LOG-HLT-02', moduleCode: 'LOG-HLT', pole: 'LOG', labelFr: 'Passages et soins', labelEn: 'Visits & Care', labelAr: 'الزيارات والعلاجات', status: 'planned' },
  { id: 'LOG-HLT-03', moduleCode: 'LOG-HLT', pole: 'LOG', labelFr: "Plans d'accueil individualisés", labelEn: 'Individual Health Plans', labelAr: 'خطط الرعاية الفردية', status: 'planned' },
  { id: 'LOG-HLT-04', moduleCode: 'LOG-HLT', pole: 'LOG', labelFr: 'Stock de médicaments', labelEn: 'Medication Stock', labelAr: 'مخزون الأدوية', status: 'planned' },
  { id: 'LOG-HLT-05', moduleCode: 'LOG-HLT', pole: 'LOG', labelFr: 'Habilitations sanitaires', labelEn: 'Health Clearances', labelAr: 'التراخيص الصحية', status: 'planned' },
  // LOG-ACT
  { id: 'LOG-ACT-01', moduleCode: 'LOG-ACT', pole: 'LOG', labelFr: 'Clubs et ateliers', labelEn: 'Clubs & Workshops', labelAr: 'النوادي والورشات', status: 'implemented', route: '/school/logistics/activities' },
  { id: 'LOG-ACT-02', moduleCode: 'LOG-ACT', pole: 'LOG', labelFr: 'Garderie et étude surveillée', labelEn: 'Daycare & Study Hall', labelAr: 'الحراسة والمذاكرة', status: 'implemented', route: '/school/logistics/activities' },
  { id: 'LOG-ACT-03', moduleCode: 'LOG-ACT', pole: 'LOG', labelFr: 'Inscriptions et présences', labelEn: 'Enrollments & Attendance', labelAr: 'التسجيلات والحضور', status: 'implemented', route: '/school/logistics/activities' },
  { id: 'LOG-ACT-04', moduleCode: 'LOG-ACT', pole: 'LOG', labelFr: 'Tarifs des activités', labelEn: 'Activity Fees', labelAr: 'تعريفات الأنشطة', status: 'partial', route: '/school/logistics/activities' },
  // LOG-AST
  { id: 'LOG-AST-01', moduleCode: 'LOG-AST', pole: 'LOG', labelFr: 'Matériel et mobilier', labelEn: 'Equipment & Furniture', labelAr: 'المعدات والأثاث', status: 'partial', route: '/school/logistics/facilities' },
  { id: 'LOG-AST-02', moduleCode: 'LOG-AST', pole: 'LOG', labelFr: 'Affectation des actifs', labelEn: 'Asset Assignment', labelAr: 'تخصيص الأصول', status: 'partial', route: '/school/logistics/facilities' },
  { id: 'LOG-AST-03', moduleCode: 'LOG-AST', pole: 'LOG', labelFr: 'Maintenance et réparations', labelEn: 'Maintenance & Repairs', labelAr: 'الصيانة والإصلاحات', status: 'partial', route: '/school/logistics/facilities' },
  { id: 'LOG-AST-04', moduleCode: 'LOG-AST', pole: 'LOG', labelFr: 'Amortissements et sorties', labelEn: 'Depreciation & Disposal', labelAr: 'الاستهلاك والإخراج', status: 'planned' },
  // LOG-FAC
  { id: 'LOG-FAC-01', moduleCode: 'LOG-FAC', pole: 'LOG', labelFr: 'Salles et réservations', labelEn: 'Rooms & Bookings', labelAr: 'القاعات والحجوزات', status: 'implemented', route: '/school/logistics/facilities' },
  { id: 'LOG-FAC-02', moduleCode: 'LOG-FAC', pole: 'LOG', labelFr: 'Maintenance bâtiments', labelEn: 'Building Maintenance', labelAr: 'صيانة المباني', status: 'partial', route: '/school/logistics/facilities' },
  { id: 'LOG-FAC-03', moduleCode: 'LOG-FAC', pole: 'LOG', labelFr: 'Incidents de sécurité', labelEn: 'Security Incidents', labelAr: 'الحوادث الأمنية', status: 'planned' },
  { id: 'LOG-FAC-04', moduleCode: 'LOG-FAC', pole: 'LOG', labelFr: 'Visiteurs et accès physiques', labelEn: 'Visitors & Physical Access', labelAr: 'الزوار والولوج المادي', status: 'partial', route: '/school/logistics/facilities' },
  // HR-EMP
  { id: 'HR-EMP-01', moduleCode: 'HR-EMP', pole: 'HR', labelFr: 'Identité et pièces RH', labelEn: 'HR Identity & Files', labelAr: 'الهوية وملفات الموارد البشرية', status: 'implemented', route: '/school/hr' },
  { id: 'HR-EMP-02', moduleCode: 'HR-EMP', pole: 'HR', labelFr: 'Contrats et avenants', labelEn: 'Contracts & Amendments', labelAr: 'العقود والملاحق', status: 'partial', route: '/school/hr' },
  { id: 'HR-EMP-03', moduleCode: 'HR-EMP', pole: 'HR', labelFr: 'Qualifications', labelEn: 'Qualifications', labelAr: 'المؤهلات', status: 'planned' },
  { id: 'HR-EMP-04', moduleCode: 'HR-EMP', pole: 'HR', labelFr: 'Historique professionnel', labelEn: 'Career History', labelAr: 'المسار المهني', status: 'planned' },
  // HR-WRK
  { id: 'HR-WRK-01', moduleCode: 'HR-WRK', pole: 'HR', labelFr: 'Plannings et heures', labelEn: 'Schedules & Hours', labelAr: 'الجداول والساعات', status: 'partial', route: '/school/hr' },
  { id: 'HR-WRK-02', moduleCode: 'HR-WRK', pole: 'HR', labelFr: 'Congés et absences', labelEn: 'Leave & Absences', labelAr: 'العطل والغياب', status: 'partial', route: '/school/hr' },
  { id: 'HR-WRK-03', moduleCode: 'HR-WRK', pole: 'HR', labelFr: 'Remplacements', labelEn: 'Substitutions', labelAr: 'التعويضات', status: 'planned' },
  { id: 'HR-WRK-04', moduleCode: 'HR-WRK', pole: 'HR', labelFr: 'Heures supplémentaires', labelEn: 'Overtime', labelAr: 'الساعات الإضافية', status: 'partial', route: '/school/hr' },
  // HR-PAYR
  { id: 'HR-PAYR-01', moduleCode: 'HR-PAYR', pole: 'HR', labelFr: 'Éléments variables', labelEn: 'Variable Elements', labelAr: 'العناصر المتغيرة', status: 'partial', route: '/school/hr' },
  { id: 'HR-PAYR-02', moduleCode: 'HR-PAYR', pole: 'HR', labelFr: 'Calcul de paie localisé', labelEn: 'Localized Payroll Calc', labelAr: 'احتساب الأجور المحلي', status: 'planned' },
  { id: 'HR-PAYR-03', moduleCode: 'HR-PAYR', pole: 'HR', labelFr: 'Bulletins de salaire', labelEn: 'Payslips', labelAr: 'بيانات الأجور', status: 'planned' },
  { id: 'HR-PAYR-04', moduleCode: 'HR-PAYR', pole: 'HR', labelFr: 'Exports déclaratifs', labelEn: 'Tax/Social Exports', labelAr: 'التصديرات التصريحية', status: 'planned' },
  // HR-HRD
  { id: 'HR-HRD-01', moduleCode: 'HR-HRD', pole: 'HR', labelFr: 'Recrutement', labelEn: 'Recruitment', labelAr: 'التوظيف', status: 'partial', route: '/school/hr' },
  { id: 'HR-HRD-02', moduleCode: 'HR-HRD', pole: 'HR', labelFr: 'Entretiens et évaluations', labelEn: 'Reviews & Appraisals', labelAr: 'المقابلات والتقييمات', status: 'planned' },
  { id: 'HR-HRD-03', moduleCode: 'HR-HRD', pole: 'HR', labelFr: 'Formation continue', labelEn: 'Continuous Training', labelAr: 'التكوين المستمر', status: 'partial', route: '/school/hr' },
  { id: 'HR-HRD-04', moduleCode: 'HR-HRD', pole: 'HR', labelFr: 'Suivi des habilitations', labelEn: 'Clearance Tracking', labelAr: 'تتبع التأهيلات', status: 'planned' },
  // PIL-DAS
  { id: 'PIL-DAS-01', moduleCode: 'PIL-DAS', pole: 'PIL', labelFr: 'Effectifs et admissions', labelEn: 'Headcount & Admissions', labelAr: 'الأعداد والقبول', status: 'implemented', route: '/school/dashboard' },
  { id: 'PIL-DAS-02', moduleCode: 'PIL-DAS', pole: 'PIL', labelFr: 'Réussite et résultats', labelEn: 'Success & Results', labelAr: 'النجاح والنتائج', status: 'implemented', route: '/school/dashboard' },
  { id: 'PIL-DAS-03', moduleCode: 'PIL-DAS', pole: 'PIL', labelFr: 'Absentéisme', labelEn: 'Absenteeism', labelAr: 'الغياب', status: 'implemented', route: '/school/dashboard' },
  { id: 'PIL-DAS-04', moduleCode: 'PIL-DAS', pole: 'PIL', labelFr: 'Indicateurs financiers', labelEn: 'Financial KPIs', labelAr: 'المؤشرات المالية', status: 'implemented', route: '/school/dashboard' },
  { id: 'PIL-DAS-05', moduleCode: 'PIL-DAS', pole: 'PIL', labelFr: 'Indicateurs RH', labelEn: 'HR KPIs', labelAr: 'مؤشرات الموارد البشرية', status: 'partial', route: '/school/dashboard' },
  // PIL-REP
  { id: 'PIL-REP-01', moduleCode: 'PIL-REP', pole: 'PIL', labelFr: 'Rapports personnalisés', labelEn: 'Custom Reports', labelAr: 'تقارير مخصصة', status: 'partial', route: '/school/reports' },
  { id: 'PIL-REP-02', moduleCode: 'PIL-REP', pole: 'PIL', labelFr: 'Exports CSV et Excel', labelEn: 'CSV & Excel Exports', labelAr: 'تصديرات CSV و Excel', status: 'implemented', route: '/school/massar' },
  { id: 'PIL-REP-03', moduleCode: 'PIL-REP', pole: 'PIL', labelFr: 'Rapports PDF', labelEn: 'PDF Reports', labelAr: 'تقارير PDF', status: 'partial', route: '/school/reports' },
  { id: 'PIL-REP-04', moduleCode: 'PIL-REP', pole: 'PIL', labelFr: 'Planification de diffusion', labelEn: 'Scheduled Distribution', labelAr: 'برمجة النشر', status: 'planned' },
  // PIL-OBJ
  { id: 'PIL-OBJ-01', moduleCode: 'PIL-OBJ', pole: 'PIL', labelFr: 'Objectifs par service', labelEn: 'Department Objectives', labelAr: 'أهداف الأقسام', status: 'partial', route: '/school/reports' },
  { id: 'PIL-OBJ-02', moduleCode: 'PIL-OBJ', pole: 'PIL', labelFr: "Plans d'action", labelEn: 'Action Plans', labelAr: 'خطط العمل', status: 'partial', route: '/school/tasks' },
  { id: 'PIL-OBJ-03', moduleCode: 'PIL-OBJ', pole: 'PIL', labelFr: 'Contrôles qualité', labelEn: 'Quality Checks', labelAr: 'مراقبة الجودة', status: 'partial', route: '/school/reports' },
  { id: 'PIL-OBJ-04', moduleCode: 'PIL-OBJ', pole: 'PIL', labelFr: 'Enquêtes de satisfaction', labelEn: 'Satisfaction Surveys', labelAr: 'استطلاعات الرضا', status: 'partial', route: '/school/communication' },
  // PIL-RSK
  { id: 'PIL-RSK-01', moduleCode: 'PIL-RSK', pole: 'PIL', labelFr: 'Registre des risques', labelEn: 'Risk Register', labelAr: 'سجل المخاطر', status: 'partial', route: '/school/reports' },
  { id: 'PIL-RSK-02', moduleCode: 'PIL-RSK', pole: 'PIL', labelFr: 'Incidents et signalements', labelEn: 'Incidents & Reports', labelAr: 'الحوادث والتبليغات', status: 'partial', route: '/school/reports' },
  { id: 'PIL-RSK-03', moduleCode: 'PIL-RSK', pole: 'PIL', labelFr: 'Actions correctives', labelEn: 'Corrective Actions', labelAr: 'الإجراءات التصحيحية', status: 'partial', route: '/school/tasks' },
  { id: 'PIL-RSK-04', moduleCode: 'PIL-RSK', pole: 'PIL', labelFr: 'Suivi réglementaire par pays', labelEn: 'Country Compliance', labelAr: 'التتبع التنظيمي', status: 'planned' },
  // DOC-DMS
  { id: 'DOC-DMS-01', moduleCode: 'DOC-DMS', pole: 'DOC', labelFr: 'Modèles et attestations', labelEn: 'Templates & Certificates', labelAr: 'النماذج والشهادات', status: 'implemented', route: '/school/documents' },
  { id: 'DOC-DMS-02', moduleCode: 'DOC-DMS', pole: 'DOC', labelFr: 'Génération PDF', labelEn: 'PDF Generation', labelAr: 'توليد PDF', status: 'partial', route: '/school/documents' },
  { id: 'DOC-DMS-03', moduleCode: 'DOC-DMS', pole: 'DOC', labelFr: 'Archivage et versionnage', labelEn: 'Archiving & Versioning', labelAr: 'الأرشفة والإصدارات', status: 'implemented', route: '/school/documents' },
  { id: 'DOC-DMS-04', moduleCode: 'DOC-DMS', pole: 'DOC', labelFr: 'Signatures et validations', labelEn: 'Signatures & Approvals', labelAr: 'التوقيعات والمصادقات', status: 'planned' },
  // DOC-MSS
  { id: 'DOC-MSS-01', moduleCode: 'DOC-MSS', pole: 'DOC', labelFr: 'Import élèves Excel', labelEn: 'Excel Student Import', labelAr: 'استيراد التلاميذ Excel', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MSS-02', moduleCode: 'DOC-MSS', pole: 'DOC', labelFr: 'Export notes Excel', labelEn: 'Excel Grades Export', labelAr: 'تصدير النقط Excel', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MSS-03', moduleCode: 'DOC-MSS', pole: 'DOC', labelFr: 'Contrôle et rapprochement', labelEn: 'Validation & Matching', labelAr: 'المراقبة والمطابقة', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MSS-04', moduleCode: 'DOC-MSS', pole: 'DOC', labelFr: 'Historique des imports', labelEn: 'Import History', labelAr: 'سجل الاستيراد', status: 'implemented', route: '/school/massar' },
  // DOC-API
  { id: 'DOC-API-01', moduleCode: 'DOC-API', pole: 'DOC', labelFr: 'API autorisées', labelEn: 'Authorized APIs', labelAr: 'الواجهات المرخصة', status: 'planned' },
  { id: 'DOC-API-02', moduleCode: 'DOC-API', pole: 'DOC', labelFr: 'Webhooks', labelEn: 'Webhooks', labelAr: 'خطافات الويب', status: 'planned' },
  { id: 'DOC-API-03', moduleCode: 'DOC-API', pole: 'DOC', labelFr: 'Connecteurs paiement', labelEn: 'Payment Connectors', labelAr: 'موصلات الأداء', status: 'planned' },
  { id: 'DOC-API-04', moduleCode: 'DOC-API', pole: 'DOC', labelFr: 'Connecteurs SMS et e-mail', labelEn: 'SMS & Email Connectors', labelAr: 'موصلات الرسائل والبريد', status: 'planned' },
  { id: 'DOC-API-05', moduleCode: 'DOC-API', pole: 'DOC', labelFr: "Journal d'intégration", labelEn: 'Integration Log', labelAr: 'سجل التكامل', status: 'planned' },
  // DOC-MIG
  { id: 'DOC-MIG-01', moduleCode: 'DOC-MIG', pole: 'DOC', labelFr: "Modèles d'import", labelEn: 'Import Templates', labelAr: 'نماذج الاستيراد', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MIG-02', moduleCode: 'DOC-MIG', pole: 'DOC', labelFr: 'Prévisualisation et validation', labelEn: 'Preview & Validation', labelAr: 'المعاينة والتحقق', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MIG-03', moduleCode: 'DOC-MIG', pole: 'DOC', labelFr: 'Déduplication', labelEn: 'Deduplication', labelAr: 'إزالة التكرار', status: 'implemented', route: '/school/massar' },
  { id: 'DOC-MIG-04', moduleCode: 'DOC-MIG', pole: 'DOC', labelFr: 'Rejets et corrections', labelEn: 'Rejections & Corrections', labelAr: 'المرفوضات والتصحيحات', status: 'implemented', route: '/school/massar' },
  // SEC-IAM
  { id: 'SEC-IAM-01', moduleCode: 'SEC-IAM', pole: 'SEC', labelFr: 'Authentification', labelEn: 'Authentication', labelAr: 'المصادقة', status: 'implemented', route: '/auth/login' },
  { id: 'SEC-IAM-02', moduleCode: 'SEC-IAM', pole: 'SEC', labelFr: 'Rôles par établissement', labelEn: 'School Roles', labelAr: 'الأدوار حسب المؤسسة', status: 'implemented', route: '/school/governance/org' },
  { id: 'SEC-IAM-03', moduleCode: 'SEC-IAM', pole: 'SEC', labelFr: 'Permissions granulaires', labelEn: 'Granular Permissions', labelAr: 'الصلاحيات الدقيقة', status: 'implemented', route: '/school/governance/permissions' },
  { id: 'SEC-IAM-04', moduleCode: 'SEC-IAM', pole: 'SEC', labelFr: 'Accès multi-écoles', labelEn: 'Multi-School Access', labelAr: 'الولوج متعدد المؤسسات', status: 'implemented', route: '/select-context' },
  { id: 'SEC-IAM-05', moduleCode: 'SEC-IAM', pole: 'SEC', labelFr: 'Sessions et révocation', labelEn: 'Sessions & Revocation', labelAr: 'الجلسات والإلغاء', status: 'implemented', route: '/school/governance/audit' },
  // SEC-AUD
  { id: 'SEC-AUD-01', moduleCode: 'SEC-AUD', pole: 'SEC', labelFr: 'Journal des actions', labelEn: 'Action Log', labelAr: 'سجل العمليات', status: 'implemented', route: '/school/governance/audit' },
  { id: 'SEC-AUD-02', moduleCode: 'SEC-AUD', pole: 'SEC', labelFr: 'Historique des validations', labelEn: 'Approval History', labelAr: 'سجل المصادقات', status: 'implemented', route: '/school/governance/audit' },
  { id: 'SEC-AUD-03', moduleCode: 'SEC-AUD', pole: 'SEC', labelFr: "Exports d'audit", labelEn: 'Audit Exports', labelAr: 'تصديرات التدقيق', status: 'partial', route: '/school/governance/audit' },
  { id: 'SEC-AUD-04', moduleCode: 'SEC-AUD', pole: 'SEC', labelFr: 'Alertes de sécurité', labelEn: 'Security Alerts', labelAr: 'التنبيهات الأمنية', status: 'planned' },
  // SEC-PRV
  { id: 'SEC-PRV-01', moduleCode: 'SEC-PRV', pole: 'SEC', labelFr: 'Classification des données', labelEn: 'Data Classification', labelAr: 'تصنيف البيانات', status: 'partial' },
  { id: 'SEC-PRV-02', moduleCode: 'SEC-PRV', pole: 'SEC', labelFr: 'Consentements et finalités', labelEn: 'Consents & Purposes', labelAr: 'الموافقات والأغراض', status: 'implemented', route: '/school/students' },
  { id: 'SEC-PRV-03', moduleCode: 'SEC-PRV', pole: 'SEC', labelFr: 'Rétention et suppression', labelEn: 'Retention & Deletion', labelAr: 'الاحتفاظ والحذف', status: 'planned' },
  { id: 'SEC-PRV-04', moduleCode: 'SEC-PRV', pole: 'SEC', labelFr: 'Droits des personnes', labelEn: 'Data Subject Rights', labelAr: 'حقوق الأشخاص', status: 'planned' },
  { id: 'SEC-PRV-05', moduleCode: 'SEC-PRV', pole: 'SEC', labelFr: 'Accès aux données sensibles', labelEn: 'Sensitive Data Access', labelAr: 'الولوج للبيانات الحساسة', status: 'implemented', route: '/school/governance/permissions' },
  // SEC-BCP
  { id: 'SEC-BCP-01', moduleCode: 'SEC-BCP', pole: 'SEC', labelFr: 'Sauvegardes', labelEn: 'Backups', labelAr: 'النسخ الاحتياطي', status: 'partial', route: '/school/settings/backup' },
  { id: 'SEC-BCP-02', moduleCode: 'SEC-BCP', pole: 'SEC', labelFr: 'Restauration testée', labelEn: 'Tested Restore', labelAr: 'استعادة مختبرة', status: 'partial', route: '/school/settings/backup' },
  { id: 'SEC-BCP-03', moduleCode: 'SEC-BCP', pole: 'SEC', labelFr: 'Disponibilité et incidents', labelEn: 'Availability & Incidents', labelAr: 'التوفر والحوادث', status: 'planned' },
  { id: 'SEC-BCP-04', moduleCode: 'SEC-BCP', pole: 'SEC', labelFr: 'Plan de continuité', labelEn: 'Continuity Plan', labelAr: 'خطة الاستمرارية', status: 'planned' },
] as const;
