import type { Locale } from '@sms-pro/types';

export interface TranslationDictionary {
  common: {
    appName: string;
    loading: string;
    save: string;
    cancel: string;
    confirm: string;
    delete: string;
    edit: string;
    search: string;
    exportXlsx: string;
    importXlsx: string;
    logout: string;
    switchContext: string;
    language: string;
    statusActive: string;
    statusSuspended: string;
    statusTrial: string;
    noData: string;
  };
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    email: string;
    password: string;
    signIn: string;
    mfaRequired: string;
    selectContextTitle: string;
  };
  nav: {
    platform: string;
    group: string;
    owner: string;
    dashboard: string;
    governance: string;
    academics: string;
    admissions: string;
    students: string;
    attendance: string;
    grades: string;
    finance: string;
    hr: string;
    logistics: string;
    communication: string;
    documents: string;
    massar: string;
    catalog: string;
    settings: string;
  };
  roles: {
    superAdmin: string;
    owner: string;
    directorGeneral: string;
    pedagogicDirector: string;
    adminDirector: string;
    financeDirector: string;
    accountant: string;
    cashier: string;
    teacher: string;
    parent: string;
    student: string;
  };
  finance: {
    schoolFinanceTitle: string;
    saasFinanceTitle: string;
    strictSeparationNotice: string;
    amountDue: string;
    amountPaid: string;
    balance: string;
    recordPayment: string;
    requestRefund: string;
  };
  academics: {
    activeYear: string;
    rolloverN1: string;
    evaluations: string;
    reportCards: string;
    visaRequired: string;
    publishSnapshot: string;
  };
}

export const dictionaries: Record<Locale, TranslationDictionary> = {
  fr: {
    common: {
      appName: 'MadrassaOS · SMS-PRO',
      loading: 'Chargement...',
      save: 'Enregistrer',
      cancel: 'Annuler',
      confirm: 'Confirmer',
      delete: 'Supprimer',
      edit: 'Modifier',
      search: 'Rechercher...',
      exportXlsx: 'Exporter XLSX',
      importXlsx: 'Importer XLSX',
      logout: 'Déconnexion',
      switchContext: 'Changer de contexte',
      language: 'Langue',
      statusActive: 'Actif',
      statusSuspended: 'Suspendu',
      statusTrial: 'Essai',
      noData: 'Aucune donnée disponible',
    },
    auth: {
      loginTitle: 'Connexion sécurisée',
      loginSubtitle: 'Accédez à votre espace plateforme, groupe, établissement ou famille',
      email: 'Adresse e-mail',
      password: 'Mot de passe',
      signIn: 'Se connecter',
      mfaRequired: 'Vérification MFA requise pour ce rôle sensible',
      selectContextTitle: 'Choisir votre établissement et fonction',
    },
    nav: {
      platform: 'Plateforme SaaS',
      group: 'Groupe scolaire',
      owner: 'Espace Propriétaire',
      dashboard: 'Tableau de bord',
      governance: 'Gouvernance & Droits',
      academics: 'Pédagogie & Classes',
      admissions: 'Admissions',
      students: 'Élèves & Familles',
      attendance: 'Présences & Vie scolaire',
      grades: 'Notes & Bulletins',
      finance: 'Paiement scolaire',
      hr: 'Ressources humaines',
      logistics: 'Services & Logistique',
      communication: 'Communication',
      documents: 'Documents',
      massar: 'Import / Export Massar',
      catalog: 'Catalogue 9/56/244',
      settings: 'Identité & Paramètres',
    },
    roles: {
      superAdmin: 'Super Admin Plateforme',
      owner: 'Propriétaire',
      directorGeneral: 'Directeur Général',
      pedagogicDirector: 'Directeur Pédagogique',
      adminDirector: 'Responsable Administration',
      financeDirector: 'Responsable Paiement',
      accountant: 'Comptable',
      cashier: 'Caissier',
      teacher: 'Enseignant',
      parent: 'Parent',
      student: 'Élève',
    },
    finance: {
      schoolFinanceTitle: 'Finance scolaire (Paiement)',
      saasFinanceTitle: 'Facturation & Abonnements SaaS',
      strictSeparationNotice: 'Séparation stricte : les encaissements scolaires sont isolés de la facturation SaaS.',
      amountDue: 'Montant dû',
      amountPaid: 'Montant payé',
      balance: 'Solde restant',
      recordPayment: 'Encaisser un règlement',
      requestRefund: 'Demander annulation / remboursement',
    },
    academics: {
      activeYear: 'Année scolaire active',
      rolloverN1: 'Préparation rentrée N+1',
      evaluations: 'Évaluations',
      reportCards: 'Bulletins versionnés',
      visaRequired: 'Visa de direction requis avant publication',
      publishSnapshot: 'Publier le cliché',
    },
  },
  ar: {
    common: {
      appName: 'مدرسة أو إس · SMS-PRO',
      loading: 'جاري التحميل...',
      save: 'حفظ',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      delete: 'حذف',
      edit: 'تعديل',
      search: 'بحث...',
      exportXlsx: 'تصدير XLSX',
      importXlsx: 'استيراد XLSX',
      logout: 'تسجيل الخروج',
      switchContext: 'تغيير السياق',
      language: 'اللغة',
      statusActive: 'نشط',
      statusSuspended: 'معلق',
      statusTrial: 'تجريبي',
      noData: 'لا توجد بيانات متاحة',
    },
    auth: {
      loginTitle: 'تسجيل الدخول الآمن',
      loginSubtitle: 'ولوج فضاء المنصة أو المجموعة أو المؤسسة أو الأسرة',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      signIn: 'دخول',
      mfaRequired: 'التحقق الثنائي مطلوب لهذا الدور الحساس',
      selectContextTitle: 'اختر المؤسسة والمهمة',
    },
    nav: {
      platform: 'إدارة المنصة SaaS',
      group: 'المجموعة المدرسية',
      owner: 'فضاء المالك',
      dashboard: 'لوحة القيادة',
      governance: 'الحكامة والصلاحيات',
      academics: 'البيداغوجيا والأقسام',
      admissions: 'القبول والتسجيل',
      students: 'التلاميذ والأسر',
      attendance: 'الحضور والحياة المدرسية',
      grades: 'النقط والبيانات',
      finance: 'الأداء المدرسي',
      hr: 'الموارد البشرية',
      logistics: 'الخدمات واللوجستيك',
      communication: 'التواصل',
      documents: 'الوثائق',
      massar: 'استيراد وتصدير مسار',
      catalog: 'الدليل 9/56/244',
      settings: 'الهوية والإعدادات',
    },
    roles: {
      superAdmin: 'المشرف العام للمنصة',
      owner: 'المالك',
      directorGeneral: 'المدير العام',
      pedagogicDirector: 'المدير التربوي',
      adminDirector: 'مسؤول الإدارة المدرسية',
      financeDirector: 'مسؤول الأداء',
      accountant: 'المحاسب',
      cashier: 'أمين الصندوق',
      teacher: 'الأستاذ',
      parent: 'ولي الأمر',
      student: 'التلميذ',
    },
    finance: {
      schoolFinanceTitle: 'المالية المدرسية (الأداء)',
      saasFinanceTitle: 'فوترة واشتراكات المنصة SaaS',
      strictSeparationNotice: 'فصل صارم: التحصيلات المدرسية معزولة تماما عن فوترة المنصة.',
      amountDue: 'المبلغ المستحق',
      amountPaid: 'المبلغ المؤدى',
      balance: 'الباقي',
      recordPayment: 'تسجيل أداء',
      requestRefund: 'طلب إلغاء أو استرداد',
    },
    academics: {
      activeYear: 'السنة الدراسية النشطة',
      rolloverN1: 'تحضير الدخول المدرسي المقبل',
      evaluations: 'التقييمات',
      reportCards: 'بيانات النقط المؤرشفة',
      visaRequired: 'تأشيرة الإدارة مطلوبة قبل النشر',
      publishSnapshot: 'نشر النسخة',
    },
  },
  en: {
    common: {
      appName: 'MadrassaOS · SMS-PRO',
      loading: 'Loading...',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      delete: 'Delete',
      edit: 'Edit',
      search: 'Search...',
      exportXlsx: 'Export XLSX',
      importXlsx: 'Import XLSX',
      logout: 'Sign out',
      switchContext: 'Switch context',
      language: 'Language',
      statusActive: 'Active',
      statusSuspended: 'Suspended',
      statusTrial: 'Trial',
      noData: 'No data available',
    },
    auth: {
      loginTitle: 'Secure Sign In',
      loginSubtitle: 'Access your platform, school group, school, or family workspace',
      email: 'Email address',
      password: 'Password',
      signIn: 'Sign in',
      mfaRequired: 'MFA verification required for this sensitive role',
      selectContextTitle: 'Select your school and role',
    },
    nav: {
      platform: 'SaaS Platform',
      group: 'School Group',
      owner: 'Owner Workspace',
      dashboard: 'Dashboard',
      governance: 'Governance & RBAC',
      academics: 'Academics & Classes',
      admissions: 'Admissions',
      students: 'Students & Families',
      attendance: 'Attendance & School Life',
      grades: 'Grades & Report Cards',
      finance: 'School Payments',
      hr: 'Human Resources',
      logistics: 'Services & Logistics',
      communication: 'Communication',
      documents: 'Documents',
      massar: 'Massar Import / Export',
      catalog: 'Catalog 9/56/244',
      settings: 'Branding & Settings',
    },
    roles: {
      superAdmin: 'Platform Super Admin',
      owner: 'Owner',
      directorGeneral: 'General Director',
      pedagogicDirector: 'Academic Director',
      adminDirector: 'School Admin Manager',
      financeDirector: 'Finance Manager',
      accountant: 'Accountant',
      cashier: 'Cashier',
      teacher: 'Teacher',
      parent: 'Parent',
      student: 'Student',
    },
    finance: {
      schoolFinanceTitle: 'School Finance (Payments)',
      saasFinanceTitle: 'SaaS Billing & Subscriptions',
      strictSeparationNotice: 'Strict separation: school fee collections are isolated from SaaS billing.',
      amountDue: 'Amount due',
      amountPaid: 'Amount paid',
      balance: 'Remaining balance',
      recordPayment: 'Record payment',
      requestRefund: 'Request cancellation / refund',
    },
    academics: {
      activeYear: 'Active academic year',
      rolloverN1: 'Next year rollover prep',
      evaluations: 'Assessments',
      reportCards: 'Versioned report cards',
      visaRequired: 'Director visa required before publishing',
      publishSnapshot: 'Publish snapshot',
    },
  },
};

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getDictionary(locale: Locale): TranslationDictionary {
  return dictionaries[locale] ?? dictionaries.fr;
}
