import type { Locale } from '@sms-pro/types';
import type { MobileRole } from './types';

export interface MobileLabels {
  admin: {
    superAdmin: string;
    mobileOnlyTitle: string;
    mobileOnlyDescription: string;
    currentRole: string;
    activeSchool: string;
    webConsole: string;
    switchAccount: string;
    webConsoleError: string;
  };
  emptyStates: {
    roleLine: string;
    schoolLine: string;
    roleDescriptions: Record<MobileRole, string>;
  };
  tabs: {
    home: string;
    pedagogy: string;
    messages: string;
    finance: string;
    context: string;
  };
  pedagogy: {
    grades: string;
    homework: string;
    timetable: string;
    attendance: string;
    noGrades: string;
    noHomework: string;
    noTimetable: string;
    noAttendance: string;
    dueAt: string;
    absent: string;
    exempt: string;
    notEntered: string;
    present: string;
    late: string;
    excused: string;
    justifyBtn: string;
    justificationPlaceholder: string;
    sendJustification: string;
    justificationSent: string;
    justificationPending: string;
    justificationAccepted: string;
    justificationRejected: string;
    teacherClasses: string;
    noClasses: string;
    room: string;
  };
  messages: {
    title: string;
    announcements: string;
    inbox: string;
    newMessage: string;
    subjectPlaceholder: string;
    bodyPlaceholder: string;
    send: string;
    sentSuccess: string;
    empty: string;
  };
  finance: {
    totalDue: string;
    totalPaid: string;
    remaining: string;
    dueDate: string;
    noInvoices: string;
    paid: string;
    partial: string;
    issued: string;
    overdue: string;
    cancelled: string;
    studentRestricted: string;
  };
  context: {
    roleSection: string;
    schoolSection: string;
    childSection: string;
    noSchools: string;
    noChildren: string;
    notificationsSection: string;
    notifGrades: string;
    notifAttendance: string;
    notifHomework: string;
    notifFinance: string;
    notifMessages: string;
    notifPrivacyHint: string;
    savePrefs: string;
    prefsSaved: string;
    revokeDevice: string;
    deviceRevoked: string;
    logout: string;
  };
  states: {
    loading: string;
    retry: string;
    offlineBanner: string;
    cachedDataHint: string;
    notConfiguredTitle: string;
    notConfiguredDesc: string;
    deepLinkBlocked: string;
    refresh: string;
  };
  days: readonly string[];
}

const LABELS: Record<Locale, MobileLabels> = {
  fr: {
    admin: {
      superAdmin: 'Super Admin',
      mobileOnlyTitle: 'Espace mobile non disponible pour ce profil',
      mobileOnlyDescription:
        'L’application mobile est dédiée aux espaces Parent, Élève et Enseignant. Utilisez la console web pour gérer la plateforme et l’établissement.',
      currentRole: 'Rôle détecté',
      activeSchool: 'Établissement actif',
      webConsole: 'Ouvrir la console web',
      switchAccount: 'Changer de compte / Déconnexion',
      webConsoleError: 'Impossible d’ouvrir la console web. Réessayez depuis votre navigateur.',
    },
    emptyStates: {
      roleLine: 'Rôle connecté :',
      schoolLine: 'Établissement actif :',
      roleDescriptions: {
        parent: 'Les données dépendent des élèves rattachés à ce compte parent.',
        teacher: 'Seules les classes et données affectées à ce compte enseignant sont affichées.',
        student: 'Les données dépendent du dossier et de l’inscription active de l’élève.',
        director: 'Directeur',
        staff: 'Ce compte d’administration n’a pas de dossier Parent, Élève ou Enseignant associé.',
      },
    },
    tabs: {
      home: 'Tableau de bord',
      pedagogy: 'Notes & Bulletins',
      messages: 'Messages',
      finance: 'Paiement scolaire',
      context: 'École',
    },
    pedagogy: {
      grades: 'Notes',
      homework: 'Devoirs',
      timetable: 'Emploi',
      attendance: 'Assiduité',
      noGrades: 'Aucune note publiée pour cet élève.',
      noHomework: 'Aucun devoir publié pour cette classe.',
      noTimetable: 'Aucun créneau d’emploi du temps enregistré.',
      noAttendance: 'Aucun événement d’assiduité enregistré.',
      dueAt: 'À rendre le',
      absent: 'Absent',
      exempt: 'Dispensé',
      notEntered: 'Non saisi',
      present: 'Présent',
      late: 'Retard',
      excused: 'Justifié',
      justifyBtn: 'Justifier',
      justificationPlaceholder: 'Motif de l’absence ou du retard...',
      sendJustification: 'Envoyer le justificatif',
      justificationSent: 'Justificatif transmis à la vie scolaire.',
      justificationPending: 'Justificatif en attente',
      justificationAccepted: 'Justificatif accepté',
      justificationRejected: 'Justificatif refusé',
      teacherClasses: 'Mes classes affectées',
      noClasses: 'Aucune classe affectée pour ce compte.',
      room: 'Salle',
    },
    messages: {
      title: 'Messagerie & Annonces',
      announcements: 'Annonce',
      inbox: 'Message',
      newMessage: 'Nouveau message à l’établissement',
      subjectPlaceholder: 'Objet du message',
      bodyPlaceholder: 'Votre message...',
      send: 'Envoyer',
      sentSuccess: 'Message envoyé avec succès.',
      empty: 'Aucun message ou annonce pour le moment.',
    },
    finance: {
      totalDue: 'Total facturé',
      totalPaid: 'Total payé',
      remaining: 'Solde restant',
      dueDate: 'Échéance',
      noInvoices: 'Aucune facture scolaire enregistrée.',
      paid: 'Payée',
      partial: 'Partielle',
      issued: 'Émise',
      overdue: 'En retard',
      cancelled: 'Annulée',
      studentRestricted: 'La consultation financière est réservée aux parents et à l’administration.',
    },
    context: {
      roleSection: 'Espace / Rôle actif',
      schoolSection: 'Établissements rattachés',
      childSection: 'Enfants suivis',
      noSchools: 'Aucun établissement n’est lié à ce compte.',
      noChildren: 'Aucun élève rattaché dans cet établissement.',
      notificationsSection: 'Préférences de notifications push',
      notifGrades: 'Notes & bulletins publiés',
      notifAttendance: 'Absences & retards',
      notifHomework: 'Nouveaux devoirs',
      notifFinance: 'Factures & échéances MAD',
      notifMessages: 'Messages & annonces',
      notifPrivacyHint: 'Aucune donnée sensible (note, montant, motif) n’est transmise dans les notifications.',
      savePrefs: 'Enregistrer les préférences',
      prefsSaved: 'Préférences mises à jour.',
      revokeDevice: 'Révoquer cet appareil',
      deviceRevoked: 'Tokens push révoqués pour cet appareil.',
      logout: 'Déconnexion sécurisée',
    },
    states: {
      loading: 'Chargement des données...',
      retry: 'Réessayer',
      offlineBanner: 'Réseau indisponible ou faible — affichage du dernier état connu.',
      cachedDataHint: 'Données mises en cache (isolées par compte)',
      notConfiguredTitle: 'Application non configurée',
      notConfiguredDesc: 'Les variables EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY sont manquantes.',
      deepLinkBlocked: 'Lien profond refusé : accès non autorisé pour ce rôle.',
      refresh: 'Actualiser',
    },
    days: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  },
  ar: {
    admin: {
      superAdmin: 'المشرف العام',
      mobileOnlyTitle: 'هذا الملف غير متاح في تطبيق الهاتف',
      mobileOnlyDescription:
        'تطبيق الهاتف مخصص لفضاءات ولي الأمر والتلميذ والأستاذ. استخدم المنصة عبر الويب لإدارة المؤسسة والمنصة.',
      currentRole: 'الدور المكتشف',
      activeSchool: 'المؤسسة النشطة',
      webConsole: 'فتح المنصة عبر الويب',
      switchAccount: 'تغيير الحساب / تسجيل الخروج',
      webConsoleError: 'تعذر فتح المنصة عبر الويب. حاول مجددا من المتصفح.',
    },
    emptyStates: {
      roleLine: 'الدور الحالي:',
      schoolLine: 'المؤسسة النشطة:',
      roleDescriptions: {
        parent: 'تعتمد البيانات على التلاميذ المرتبطين بحساب ولي الأمر.',
        teacher: 'تظهر فقط الأقسام والبيانات المسندة إلى حساب الأستاذ.',
        student: 'تعتمد البيانات على ملف التلميذ وتسجيله الدراسي actif.',
        director: 'Directeur - Vue synthetique',
        staff: 'Ce compte d\'administration n\'a pas de fichier Père, Élève ou Enseignant.',
      },
    },
    tabs: {
      home: 'لوحة القيادة',
      pedagogy: 'النقط والبيانات',
      messages: 'الرسائل',
      finance: 'الأداء المدرسي',
      context: 'المؤسسة',
    },
    pedagogy: {
      grades: 'النقط',
      homework: 'الواجبات',
      timetable: 'الجدول',
      attendance: 'المواظبة',
      noGrades: 'لا توجد نقط منشورة لهذا التلميذ.',
      noHomework: 'لا توجد واجبات منشورة لهذا القسم.',
      noTimetable: 'لا توجد حصص مسجلة في استعمال الزمن.',
      noAttendance: 'لا توجد تسجيلات للمواظبة.',
      dueAt: 'آخر أجل',
      absent: 'غائب',
      exempt: 'معفى',
      notEntered: 'غير مسجل',
      present: 'حاضر',
      late: 'متأخر',
      excused: 'مبرر',
      justifyBtn: 'تبرير',
      justificationPlaceholder: 'سبب الغياب أو التأخر...',
      sendJustification: 'إرسال التبرير',
      justificationSent: 'تم إرسال التبرير إلى الحياة المدرسية.',
      justificationPending: 'التبرير قيد المراجعة',
      justificationAccepted: 'تم قبول التبرير',
      justificationRejected: 'تم رفض التبرير',
      teacherClasses: 'الأقسام المسندة إليّ',
      noClasses: 'لا توجد أقسام مسندة لهذا الحساب.',
      room: 'القاعة',
    },
    messages: {
      title: 'المراسلات والإعلانات',
      announcements: 'إعلان',
      inbox: 'رسالة',
      newMessage: 'رسالة جديدة إلى المؤسسة',
      subjectPlaceholder: 'موضوع الرسالة',
      bodyPlaceholder: 'نص الرسالة...',
      send: 'إرسال',
      sentSuccess: 'تم إرسال الرسالة بنجاح.',
      empty: 'لا توجد رسائل أو إعلانات حاليا.',
    },
    finance: {
      totalDue: 'المبلغ الإجمالي',
      totalPaid: 'المبلغ المؤدى',
      remaining: 'الباقي للأداء',
      dueDate: 'تاريخ الاستحقاق',
      noInvoices: 'لا توجد فواتير مدرسية مسجلة.',
      paid: 'مؤداة',
      partial: 'جزئية',
      issued: 'صادرة',
      overdue: 'متأخرة',
      cancelled: 'ملغاة',
      studentRestricted: 'الاطلاع على المالية مخصص لأولياء الأمور والإدارة فقط.',
    },
    context: {
      roleSection: 'الفضاء / الدور النشط',
      schoolSection: 'المؤسسات المرتبطة',
      childSection: 'الأبناء المتابعون',
      noSchools: 'لا توجد مؤسسة مرتبطة بهذا الحساب.',
      noChildren: 'لا يوجد تلميذ مرتبط بهذه المؤسسة.',
      notificationsSection: 'تفضيلات الإشعارات',
      notifGrades: 'النقط والبيانات المنشورة',
      notifAttendance: 'الغيابات والتأخرات',
      notifHomework: 'الواجبات الجديدة',
      notifFinance: 'الفواتير والاستحقاقات',
      notifMessages: 'الرسائل والإعلانات',
      notifPrivacyHint: 'لا يتم إرسال أي بيانات حساسة (نقطة، مبلغ، سبب) داخل الإشعارات.',
      savePrefs: 'حفظ التفضيلات',
      prefsSaved: 'تم تحديث التفضيلات.',
      revokeDevice: 'إلغاء صلاحية هذا الجهاز',
      deviceRevoked: 'تم إلغاء رموز الإشعارات لهذا الجهاز.',
      logout: 'تسجيل الخروج الآمن',
    },
    states: {
      loading: 'جاري تحميل البيانات...',
      retry: 'إعادة المحاولة',
      offlineBanner: 'الشبكة غير متاحة أو ضعيفة — عرض آخر حالة محفوظة.',
      cachedDataHint: 'بيانات محفوظة مؤقتا (معزولة حسب الحساب)',
      notConfiguredTitle: 'التطبيق غير مهيأ',
      notConfiguredDesc: 'متغيرات EXPO_PUBLIC_SUPABASE_URL و EXPO_PUBLIC_SUPABASE_ANON_KEY مفقودة.',
      deepLinkBlocked: 'تم رفض الرابط العميق: غير مصرح به لهذا الدور.',
      refresh: 'تحديث',
    },
    days: ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
  },
  en: {
    admin: {
      superAdmin: 'Super Admin',
      mobileOnlyTitle: 'This profile is not available in the mobile app',
      mobileOnlyDescription:
        'The mobile app is dedicated to Parent, Student, and Teacher workspaces. Use the web console to manage the platform and school.',
      currentRole: 'Detected role',
      activeSchool: 'Active school',
      webConsole: 'Open web console',
      switchAccount: 'Switch account / Sign out',
      webConsoleError: 'Could not open the web console. Please try again in your browser.',
    },
    emptyStates: {
      roleLine: 'Signed-in role:',
      schoolLine: 'Active school:',
      roleDescriptions: {
        parent: 'Data depends on the students linked to this parent account.',
        teacher: 'Only classes and data assigned to this teacher account are shown.',
        student: 'Data depends on the student record and active enrollment.',
        director: 'Synthetic school view with student/teacher counts, daily attendance, and summary receipts.',
        staff: 'This administrative account has no linked Parent, Student, or Teacher profile.',
      },
    },
    tabs: {
      home: 'Dashboard',
      pedagogy: 'Grades & Reports',
      messages: 'Messages',
      finance: 'School Payments',
      context: 'School',
    },
    pedagogy: {
      grades: 'Grades',
      homework: 'Homework',
      timetable: 'Schedule',
      attendance: 'Attendance',
      noGrades: 'No published grades for this student.',
      noHomework: 'No published homework for this class.',
      noTimetable: 'No timetable slots found.',
      noAttendance: 'No attendance records found.',
      dueAt: 'Due',
      absent: 'Absent',
      exempt: 'Exempt',
      notEntered: 'Not entered',
      present: 'Present',
      late: 'Late',
      excused: 'Excused',
      justifyBtn: 'Justify',
      justificationPlaceholder: 'Reason for absence or tardiness...',
      sendJustification: 'Submit justification',
      justificationSent: 'Justification submitted to school office.',
      justificationPending: 'Justification pending',
      justificationAccepted: 'Justification accepted',
      justificationRejected: 'Justification rejected',
      teacherClasses: 'My assigned classes',
      noClasses: 'No classes assigned to this account.',
      room: 'Room',
    },
    messages: {
      title: 'Messages & Announcements',
      announcements: 'Announcement',
      inbox: 'Message',
      newMessage: 'New message to school',
      subjectPlaceholder: 'Subject',
      bodyPlaceholder: 'Your message...',
      send: 'Send',
      sentSuccess: 'Message sent successfully.',
      empty: 'No messages or announcements yet.',
    },
    finance: {
      totalDue: 'Total billed',
      totalPaid: 'Total paid',
      remaining: 'Remaining balance',
      dueDate: 'Due date',
      noInvoices: 'No school invoices recorded.',
      paid: 'Paid',
      partial: 'Partial',
      issued: 'Issued',
      overdue: 'Overdue',
      cancelled: 'Cancelled',
      studentRestricted: 'Financial views are restricted to parents and school staff.',
    },
    context: {
      roleSection: 'Active Workspace / Role',
      schoolSection: 'Linked Schools',
      childSection: 'Tracked Students',
      noSchools: 'No school is linked to this account.',
      noChildren: 'No student linked in this school.',
      notificationsSection: 'Push notification preferences',
      notifGrades: 'Published grades & report cards',
      notifAttendance: 'Absences & tardiness',
      notifHomework: 'New homework assignments',
      notifFinance: 'Invoices & due dates (MAD)',
      notifMessages: 'Messages & announcements',
      notifPrivacyHint: 'No sensitive data (scores, amounts, reasons) is included in push payloads.',
      savePrefs: 'Save preferences',
      prefsSaved: 'Preferences updated.',
      revokeDevice: 'Revoke this device',
      deviceRevoked: 'Push tokens revoked for this device.',
      logout: 'Secure sign out',
    },
    states: {
      loading: 'Loading data...',
      retry: 'Retry',
      offlineBanner: 'Network unavailable or weak — showing last known state.',
      cachedDataHint: 'Cached data (isolated per account)',
      notConfiguredTitle: 'App not configured',
      notConfiguredDesc: 'EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are missing.',
      deepLinkBlocked: 'Deep link denied: unauthorized for this role.',
      refresh: 'Refresh',
    },
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },
};

export function getMobileLabels(locale: Locale): MobileLabels {
  return LABELS[locale] ?? LABELS.fr;
}

export function getRoleLabel(role: MobileRole, locale: Locale): string {
  const map: Record<Locale, Record<MobileRole, string>> = {
    fr: { parent: 'Parent', teacher: 'Enseignant', student: 'Élève', staff: 'Administration', director: 'Directeur' },
    ar: { parent: 'ولي الأمر', teacher: 'الأستاذ', student: 'التلميذ', staff: 'الإدارة', director: 'مدير' },
    en: { parent: 'Parent', teacher: 'Teacher', student: 'Student', staff: 'Staff', director: 'Director' },
  };
  return map[locale]?.[role] ?? role;
}

/**
 * Formats an integer amount in cents to Moroccan Dirham (MAD) without floating-point drift.
 */
export function formatMad(cents: number, locale: Locale, currencyCode = 'MAD'): string {
  const safeCents = Number.isFinite(cents) ? Math.trunc(cents) : 0;
  const units = (safeCents / 100).toFixed(2);
  const formatted = locale === 'fr' ? units.replace('.', ',') : units;
  return `${formatted} ${currencyCode}`;
}
