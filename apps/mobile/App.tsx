import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import type { Session } from '@supabase/supabase-js';
import type { Locale } from '@sms-pro/types';
import { getDictionary, getDirection } from '@sms-pro/i18n';
import { isSupabaseConfigured, supabaseConfigError, supabaseMobile } from './src/lib/supabase';
import { mobileCache } from './src/lib/cache';
import { isDeepLinkAllowedForRole, parseMobileDeepLink } from './src/lib/deepLinks';
import { formatMad, getMobileLabels, getRoleLabel } from './src/lib/i18n-mobile';
import { isAdminOnlyMobileAccount } from './src/lib/mobileAccess';
import type {
  MobileInvoiceItem,
  MobileMessageItem,
  MobileNotificationPrefs,
  MobileRole,
  MobileTabKey,
  MobileTeacherOverview,
  MobileUserContext,
  PedagogySubTab,
} from './src/lib/types';
import {
  fetchMessages,
  fetchNotificationPrefs,
  fetchSchoolInvoices,
  fetchStudentPedagogy,
  fetchTeacherOverview,
  fetchUserContext,
  revokeUserDeviceTokens,
  saveNotificationPrefs,
  sendSchoolMessage,
  submitAttendanceJustification,
  type StudentPedagogyBundle,
} from './src/services/mobileData';
import { AppErrorBoundary } from './src/components/AppErrorBoundary';
import {
  EmptyState,
  ContextualEmptyState,
  ErrorState,
  HORIZON,
  LoadingState,
  OfflineBanner,
  StatusBadge,
} from './src/components/ScreenStates';

const EMPTY_CONTEXT: MobileUserContext = {
  schools: [],
  rolesBySchool: {},
  studentsBySchool: {},
  isPlatformAdmin: false,
};

const EMPTY_PEDAGOGY: StudentPedagogyBundle = {
  grades: [],
  homework: [],
  timetable: [],
  attendance: [],
};

const EMPTY_TEACHER: MobileTeacherOverview = {
  classes: [],
  timetable: [],
  homework: [],
  attendanceCount: 0,
};

const DEFAULT_PREFS: MobileNotificationPrefs = {
  grades_enabled: true,
  attendance_enabled: true,
  homework_enabled: true,
  finance_enabled: true,
  messages_enabled: true,
};

export default function App() {
  return (
    <AppErrorBoundary>
      <SafeAreaProvider>
        <MobileApp />
      </SafeAreaProvider>
    </AppErrorBoundary>
  );
}

const WEB_CONSOLE_URL = 'https://vercel.app/school/dashboard';

const TAB_ICONS: Record<MobileTabKey, keyof typeof Ionicons.glyphMap> = {
  home: 'home-outline',
  pedagogy: 'school-outline',
  messages: 'chatbubbles-outline',
  finance: 'wallet-outline',
  context: 'business-outline',
};

function MobileApp() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [tab, setTab] = useState<MobileTabKey>('home');
  const [subTab, setSubTab] = useState<PedagogySubTab>('grades');

  // Auth state
  const [session, setSession] = useState<Session | null>(null);
  const [authBooting, setAuthBooting] = useState(isSupabaseConfigured);
  const [authBootError, setAuthBootError] = useState<string | null>(null);
  const [bootAttempt, setBootAttempt] = useState(0);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Context state (multi-school, multi-role, multi-child)
  const [context, setContext] = useState<MobileUserContext>(EMPTY_CONTEXT);
  const [contextLoading, setContextLoading] = useState(false);
  const [contextError, setContextError] = useState<string | null>(null);
  const [isOfflineCache, setIsOfflineCache] = useState(false);
  const [deepLinkNotice, setDeepLinkNotice] = useState<string | null>(null);

  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<MobileRole>('parent');
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);

  // Feature data
  const [pedagogy, setPedagogy] = useState<StudentPedagogyBundle>(EMPTY_PEDAGOGY);
  const [teacherOverview, setTeacherOverview] = useState<MobileTeacherOverview>(EMPTY_TEACHER);
  const [messages, setMessages] = useState<MobileMessageItem[]>([]);
  const [invoices, setInvoices] = useState<MobileInvoiceItem[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Justification form
  const [justifyingRecordId, setJustifyingRecordId] = useState<string | null>(null);
  const [justificationText, setJustificationText] = useState('');
  const [justificationFeedback, setJustificationFeedback] = useState<string | null>(null);

  // Message composer
  const [msgSubject, setMsgSubject] = useState('');
  const [msgBody, setMsgBody] = useState('');
  const [msgFeedback, setMsgFeedback] = useState<string | null>(null);

  // Push notification preferences
  const [notifPrefs, setNotifPrefs] = useState<MobileNotificationPrefs>(DEFAULT_PREFS);
  const [prefsFeedback, setPrefsFeedback] = useState<string | null>(null);
  const [webConsoleError, setWebConsoleError] = useState<string | null>(null);

  const t = getDictionary(locale);
  const ml = getMobileLabels(locale);
  const isRtl = getDirection(locale) === 'rtl';

  const activeSchool = useMemo(
    () => context.schools.find((s) => s.id === activeSchoolId) ?? context.schools[0] ?? null,
    [context.schools, activeSchoolId]
  );

  const availableRoles = useMemo<MobileRole[]>(
    () => (activeSchool ? (context.rolesBySchool[activeSchool.id] ?? ['staff']) : []),
    [context.rolesBySchool, activeSchool]
  );

  const availableStudents = useMemo(
    () => (activeSchool ? (context.studentsBySchool[activeSchool.id] ?? []) : []),
    [context.studentsBySchool, activeSchool]
  );

  const activeStudent = useMemo(
    () => availableStudents.find((s) => s.id === activeStudentId) ?? availableStudents[0] ?? null,
    [availableStudents, activeStudentId]
  );

  const primary = activeSchool?.primary_color || HORIZON.primary;
  const currency = activeSchool?.currency_code || 'MAD';
  const canViewFinance = activeRole === 'parent' || activeRole === 'staff';
  const isAdminOnlyAccount = isAdminOnlyMobileAccount(context);
  const activeRoleLabel = context.isPlatformAdmin && isAdminOnlyAccount
    ? ml.admin.superAdmin
    : getRoleLabel(activeRole, locale);
  const activeSchoolName = activeSchool?.commercial_name ?? activeSchool?.name ?? null;
  const activeSchoolDetails = activeSchool
    ? [activeSchool.code, activeSchool.currency_code]
        .filter((value): value is string => Boolean(value))
        .join(' · ') || null
    : null;

  // 1. Bootstrap auth session (jamais d'attente infinie : erreur explicite + « Réessayer »)
  useEffect(() => {
    if (!isSupabaseConfigured) {
      // Configuration invalide : aucun appel Supabase, l'erreur est affichée à l'écran.
      setAuthBooting(false);
      return;
    }
    let mounted = true;
    if (__DEV__) console.log('[AUTH] Session loading started');
    setAuthBooting(true);
    setAuthBootError(null);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Délai dépassé lors de la lecture de la session (réseau indisponible ?).')), 12000);
    });
    Promise.race([supabaseMobile.auth.getSession(), timeout])
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) throw error;
        const nextSession = data.session ?? null;
        if (__DEV__) console.log('[AUTH] Session resolved:', nextSession ? 'active' : 'none');
        mobileCache.setActiveUser(nextSession?.user.id ?? null);
        setSession(nextSession);
        setAuthBooting(false);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        const message = err instanceof Error ? err.message : 'Erreur inconnue lors de la lecture de la session.';
        console.error('[AUTH] Session bootstrap failed:', message);
        setAuthBootError(message);
        setAuthBooting(false);
      })
      .finally(() => {
        if (timer) clearTimeout(timer);
      });

    const { data: sub } = supabaseMobile.auth.onAuthStateChange((_evt, s) => {
      mobileCache.setActiveUser(s?.user.id ?? null);
      setSession(s);
      if (!s) {
        setContext(EMPTY_CONTEXT);
        setContextError(null);
        setDataError(null);
        setWebConsoleError(null);
        setContextLoading(false);
        setDataLoading(false);
        setPedagogy(EMPTY_PEDAGOGY);
        setTeacherOverview(EMPTY_TEACHER);
        setMessages([]);
        setInvoices([]);
        setActiveSchoolId(null);
        setActiveRole('parent');
        setActiveStudentId(null);
      }
    });
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [bootAttempt]);

  // 2. Load user context (schools, roles, children)
  const loadContext = useCallback(async () => {
    if (!session) return;
    setContextLoading(true);
    setContextError(null);
    let res: Awaited<ReturnType<typeof fetchUserContext>>;
    try {
      res = await fetchUserContext(session.user.id);
    } catch (err) {
      // fetchUserContext capture déjà ses erreurs ; garde-fou contre un état « chargement » bloqué.
      setContextError(err instanceof Error ? err.message : 'Erreur de chargement du contexte.');
      setContextLoading(false);
      return;
    }
    setContextLoading(false);
    setContext(res.data);
    setIsOfflineCache(res.fromCache);
    if (res.error && !res.fromCache) {
      setContextError(res.error);
    }
    if (res.data.schools.length > 0) {
      const nextSchoolId =
        activeSchoolId && res.data.schools.some((s) => s.id === activeSchoolId)
          ? activeSchoolId
          : res.data.schools[0]!.id;
      setActiveSchoolId(nextSchoolId);
      const roles = res.data.rolesBySchool[nextSchoolId] ?? ['staff'];
      setActiveRole((prev) => (roles.includes(prev) ? prev : roles[0]!));
      const students = res.data.studentsBySchool[nextSchoolId] ?? [];
      setActiveStudentId((prev) =>
        prev && students.some((st) => st.id === prev) ? prev : (students[0]?.id ?? null)
      );
    } else if (res.data.isPlatformAdmin) {
      setActiveRole('staff');
    }
  }, [session, activeSchoolId]);

  useEffect(() => {
    if (session) {
      void loadContext();
    }
  }, [session, loadContext]);

  // 3. Load domain data for active school / role / student
  const loadActiveData = useCallback(async () => {
    if (!session || !activeSchool || isAdminOnlyAccount) return;
    setDataLoading(true);
    setDataError(null);

    const [msgRes, invRes, prefsRes] = await Promise.all([
      fetchMessages(session.user.id, activeSchool.id),
      canViewFinance
        ? fetchSchoolInvoices(session.user.id, activeSchool.id, activeRole === 'parent' ? activeStudent?.id : null)
        : Promise.resolve({ data: [], fromCache: false, error: null }),
      fetchNotificationPrefs(session.user.id, activeSchool.id).catch(() => null),
    ]);

    setMessages(msgRes.data);
    setInvoices(invRes.data);
    setNotifPrefs(prefsRes ?? DEFAULT_PREFS);
    if (!prefsRes) setPrefsFeedback('Préférences indisponibles. Rechargez avant de modifier.');

    let anyFromCache = msgRes.fromCache || invRes.fromCache;
    let firstError = msgRes.error ?? invRes.error;

    if (activeRole === 'teacher') {
      const tRes = await fetchTeacherOverview(session.user.id, activeSchool.id);
      setTeacherOverview(tRes.data);
      anyFromCache = anyFromCache || tRes.fromCache;
      firstError = firstError ?? tRes.error;
    } else if (activeStudent) {
      const pRes = await fetchStudentPedagogy(session.user.id, activeSchool.id, activeStudent);
      setPedagogy(pRes.data);
      anyFromCache = anyFromCache || pRes.fromCache;
      firstError = firstError ?? pRes.error;
    } else {
      setPedagogy(EMPTY_PEDAGOGY);
    }

    setIsOfflineCache(anyFromCache);
    if (firstError && !anyFromCache) {
      setDataError(firstError);
    }
    setDataLoading(false);
  }, [session, activeSchool, activeRole, activeStudent, canViewFinance, isAdminOnlyAccount]);

  useEffect(() => {
    if (session && activeSchool) {
      void loadActiveData();
    }
  }, [session, activeSchool, activeRole, activeStudent, loadActiveData]);

  // 4. Deep link handler (smspro://...)
  const handleDeepLinkUrl = useCallback(
    (url: string | null) => {
      if (!url || !session) return;
      const target = parseMobileDeepLink(url);
      if (!target) return;
      if (!isDeepLinkAllowedForRole(target, activeRole)) {
        setDeepLinkNotice(ml.states.deepLinkBlocked);
        return;
      }
      setDeepLinkNotice(null);
      if (target.schoolId && context.schools.some((s) => s.id === target.schoolId)) {
        setActiveSchoolId(target.schoolId);
      }
      if (target.studentId && availableStudents.some((st) => st.id === target.studentId)) {
        setActiveStudentId(target.studentId);
      }
      setTab(target.tab);
      if (target.subTab) {
        setSubTab(target.subTab);
      }
    },
    [session, activeRole, context.schools, availableStudents, ml.states.deepLinkBlocked]
  );

  useEffect(() => {
    Linking.getInitialURL().then(handleDeepLinkUrl).catch(() => {});
    const sub = Linking.addEventListener('url', ({ url }) => handleDeepLinkUrl(url));
    return () => {
      sub.remove();
    };
  }, [handleDeepLinkUrl]);

  // Actions
  const handleLogin = async () => {
    setAuthError(null);
    setAuthLoading(true);
    const { error } = await supabaseMobile.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    mobileCache.clearAll();
    await supabaseMobile.auth.signOut();
    setTab('home');
    setPassword('');
  };

  const handleOpenWebConsole = async () => {
    setWebConsoleError(null);
    try {
      await Linking.openURL(WEB_CONSOLE_URL);
    } catch {
      setWebConsoleError(ml.admin.webConsoleError);
    }
  };

  const handleSchoolSwitch = (schoolId: string) => {
    setActiveSchoolId(schoolId);
    const roles = context.rolesBySchool[schoolId] ?? ['staff'];
    setActiveRole(roles[0] ?? 'staff');
    const students = context.studentsBySchool[schoolId] ?? [];
    setActiveStudentId(students[0]?.id ?? null);
  };

  const handleSubmitJustification = async (attendanceRecordId: string) => {
    if (!session || !activeSchool) return;
    setJustificationFeedback(null);
    const { error } = await submitAttendanceJustification(
      activeSchool.id,
      attendanceRecordId,
      session.user.id,
      justificationText
    );
    if (error) {
      setJustificationFeedback(error);
      return;
    }
    setJustificationText('');
    setJustifyingRecordId(null);
    setJustificationFeedback(ml.pedagogy.justificationSent);
    void loadActiveData();
  };

  const handleSendMessage = async () => {
    if (!session || !activeSchool) return;
    setMsgFeedback(null);
    const { error } = await sendSchoolMessage(
      activeSchool.id,
      session.user.id,
      msgSubject,
      msgBody,
      activeStudent?.id ?? null
    );
    if (error) {
      setMsgFeedback(error);
      return;
    }
    setMsgSubject('');
    setMsgBody('');
    setMsgFeedback(ml.messages.sentSuccess);
    void loadActiveData();
  };

  const handleSavePrefs = async () => {
    if (!session || !activeSchool) return;
    setPrefsFeedback(null);
    const start=notifPrefs.quiet_hours_start?.trim()||null;
    const end=notifPrefs.quiet_hours_end?.trim()||null;
    const valid=(v:string)=>/^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/.test(v);
    if ((start===null)!==(end===null)||(start&&!valid(start))||(end&&!valid(end))) {setPrefsFeedback('Heures calmes : saisir deux heures HH:mm ou laisser les deux vides.');return;}
    const { error } = await saveNotificationPrefs(session.user.id, activeSchool.id, {...notifPrefs,quiet_hours_start:start,quiet_hours_end:end});
    setPrefsFeedback(error ?? ml.context.prefsSaved);
  };

  const handleRevokeDevice = async () => {
    if (!session) return;
    setPrefsFeedback(null);
    const { error } = await revokeUserDeviceTokens(session.user.id);
    setPrefsFeedback(error ?? ml.context.deviceRevoked);
  };

  // Finance totals (integer cents)
  const financeTotals = useMemo(() => {
    let totalDue = 0;
    let totalPaid = 0;
    for (const inv of invoices) {
      if (inv.status === 'cancelled') continue;
      totalDue += inv.total_cents;
      totalPaid += inv.paid_cents;
    }
    return { totalDue, totalPaid, remaining: Math.max(0, totalDue - totalPaid) };
  }, [invoices]);

  const visibleTabs: MobileTabKey[] = ['home', 'pedagogy', 'finance', 'context'];

  const rowDir = isRtl ? 'row-reverse' : 'row';
  const textAlignStyle = isRtl ? styles.rtlText : undefined;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar style="light" backgroundColor={HORIZON.ink} />
      <View style={[styles.header, { backgroundColor: HORIZON.ink, flexDirection: rowDir }]}>
        <View style={styles.headerMeta}>
          <Text style={[styles.headerTitle, textAlignStyle]} numberOfLines={1}>
            {activeSchool?.commercial_name ?? activeSchool?.name ?? 'MadrassaOS Horizon'}
          </Text>
          <Text style={[styles.headerSubtitle, textAlignStyle]}>
            {session ? `${activeRoleLabel} · ` : ''}
            {t.common.appName}
          </Text>
        </View>
        <View style={styles.langRow}>
          {(['fr', 'ar', 'en'] as Locale[]).map((l) => (
            <TouchableOpacity
              key={l}
              onPress={() => setLocale(l)}
              style={[styles.langPill, locale === l && styles.langPillActive]}
              accessibilityRole="button"
              accessibilityLabel={`Langue ${l.toUpperCase()}`}
            >
              <Text style={[styles.langText, locale === l && { color: HORIZON.ink }]}>
                {l.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {!isSupabaseConfigured ? (
          <View style={[styles.card, { borderColor: '#FCA5A5' }]}>
            <Text style={[styles.cardTitle, { color: HORIZON.danger }, textAlignStyle]}>
              {ml.states.notConfiguredTitle}
            </Text>
            <Text style={[styles.cardDesc, textAlignStyle]}>{ml.states.notConfiguredDesc}</Text>
            {supabaseConfigError ? (
              <Text selectable style={[styles.errorText, textAlignStyle]}>{supabaseConfigError}</Text>
            ) : null}
          </View>
        ) : null}

        {isOfflineCache ? <OfflineBanner message={ml.states.offlineBanner} /> : null}
        {deepLinkNotice ? <OfflineBanner message={deepLinkNotice} /> : null}

        {authBooting ? (
          <LoadingState label={ml.states.loading} />
        ) : !isSupabaseConfigured ? null : authBootError && !session ? (
          <ErrorState
            message={authBootError}
            retryLabel={ml.states.retry}
            onRetry={() => setBootAttempt((n) => n + 1)}
          />
        ) : !session ? (
          <View style={styles.card}>
            <Text style={[styles.cardTitle, textAlignStyle]}>{t.auth.loginTitle}</Text>
            <Text style={[styles.cardDesc, textAlignStyle]}>{t.auth.loginSubtitle}</Text>
            <TextInput
              style={[styles.input, textAlignStyle]}
              placeholder="nom@etablissement.ma"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              accessibilityLabel={t.auth.email}
            />
            <TextInput
              style={[styles.input, textAlignStyle]}
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              accessibilityLabel={t.auth.password}
            />
            {authError ? <Text style={[styles.errorText, textAlignStyle]}>{authError}</Text> : null}
            <TouchableOpacity
              style={[styles.primaryBtn, { backgroundColor: primary }]}
              onPress={() => void handleLogin()}
              disabled={authLoading}
              accessibilityRole="button"
            >
              <Text style={styles.primaryBtnText}>
                {authLoading ? ml.states.loading : t.auth.signIn}
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Quick child switcher bar when parent has multiple children */}
            {activeRole === 'parent' && availableStudents.length > 1 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={[styles.pillBar, { flexDirection: rowDir }]}
              >
                {availableStudents.map((st) => {
                  const selected = st.id === activeStudent?.id;
                  return (
                    <TouchableOpacity
                      key={st.id}
                      onPress={() => setActiveStudentId(st.id)}
                      style={[
                        styles.selectorPill,
                        selected && { backgroundColor: primary, borderColor: primary },
                      ]}
                    >
                      <Text style={[styles.selectorPillText, selected && { color: '#FFFFFF' }]}>
                        {st.first_name} {st.last_name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            ) : null}

            {contextLoading ? <LoadingState label={ml.states.loading} /> : null}
            {contextError ? (
              <ErrorState
                message={contextError}
                retryLabel={ml.states.retry}
                onRetry={() => void loadContext()}
              />
            ) : null}

            {/* TAB 1: HOME */}
            {tab === 'home' && (
              <View style={styles.card}>
                <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>{t.nav.dashboard}</Text>
                  {!isAdminOnlyAccount ? (
                    <TouchableOpacity
                      onPress={() => void loadActiveData()}
                      style={styles.smallGhostBtn}
                    >
                      <Text style={[styles.smallGhostText, { color: primary }]}>
                        {ml.states.refresh}
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
                <Text style={[styles.cardDesc, textAlignStyle]}>
                  {session.user.email} · {activeRoleLabel}
                  {activeStudent ? ` · ${activeStudent.first_name} ${activeStudent.last_name}` : ''}
                </Text>

                {isAdminOnlyAccount ? (
                  <View style={styles.adminNotice}>
                    <Ionicons name="shield-checkmark-outline" size={30} color={HORIZON.primary} />
                    <Text style={[styles.cardTitle, textAlignStyle]}>
                      {ml.admin.mobileOnlyTitle}
                    </Text>
                    <Text style={[styles.cardDesc, textAlignStyle]}>
                      {ml.admin.mobileOnlyDescription}
                    </Text>
                    <Text style={[styles.adminDetail, textAlignStyle]}>
                      {ml.admin.currentRole}: {activeRoleLabel}
                    </Text>
                    {activeSchoolName ? (
                      <Text style={[styles.adminDetail, textAlignStyle]}>
                        {ml.admin.activeSchool}: {activeSchoolName}
                        {activeSchoolDetails ? ` · ${activeSchoolDetails}` : ''}
                      </Text>
                    ) : (
                      <Text style={[styles.adminDetail, textAlignStyle]}>
                        {ml.context.noSchools}
                      </Text>
                    )}
                    {webConsoleError ? (
                      <Text style={[styles.errorText, textAlignStyle]}>{webConsoleError}</Text>
                    ) : null}
                    <TouchableOpacity
                      style={[styles.primaryBtn, { backgroundColor: primary }]}
                      onPress={() => void handleOpenWebConsole()}
                      accessibilityRole="button"
                    >
                      <Text style={styles.primaryBtnText}>{ml.admin.webConsole}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.logoutBtn}
                      onPress={() => void handleLogout()}
                      accessibilityRole="button"
                    >
                      <Text style={styles.logoutBtnText}>{ml.admin.switchAccount}</Text>
                    </TouchableOpacity>
                  </View>
                ) : dataLoading ? (
                  <LoadingState label={ml.states.loading} />
                ) : dataError ? (
                  <ErrorState
                    message={dataError}
                    retryLabel={ml.states.retry}
                    onRetry={() => void loadActiveData()}
                  />
                ) : activeRole === 'teacher' ? (
                  <View style={[styles.kpiRow, { flexDirection: rowDir }]}>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{teacherOverview.classes.length}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.teacherClasses}</Text>
                    </View>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{teacherOverview.homework.length}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.homework}</Text>
                    </View>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{teacherOverview.attendanceCount}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.attendance}</Text>
                    </View>
                  </View>
                ) : (
                  <View style={[styles.kpiRow, { flexDirection: rowDir }]}>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{pedagogy.grades.length}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.grades}</Text>
                    </View>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{pedagogy.homework.length}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.homework}</Text>
                    </View>
                    <View style={styles.kpiBox}>
                      <Text style={styles.kpiValue}>{pedagogy.attendance.length}</Text>
                      <Text style={styles.kpiLabel}>{ml.pedagogy.attendance}</Text>
                    </View>
                  </View>
                )}

                {activeRole === 'parent' && availableStudents.length === 0 ? (
                  <ContextualEmptyState
                    icon="people-outline"
                    title={ml.context.noChildren}
                    description={ml.emptyStates.roleDescriptions[activeRole]}
                    roleLine={ml.emptyStates.roleLine}
                    schoolLine={ml.emptyStates.schoolLine}
                    role={activeRoleLabel}
                    schoolName={activeSchoolName}
                    schoolDetails={activeSchoolDetails}
                    isRtl={isRtl}
                  />
                ) : null}

                {canViewFinance && invoices.length > 0 ? (
                  <View style={[styles.summaryStrip, { flexDirection: rowDir }]}>
                    <Text style={styles.summaryLabel}>{ml.finance.remaining}</Text>
                    <Text style={[styles.summaryAmount, { color: primary }]}>
                      {formatMad(financeTotals.remaining, locale, currency)}
                    </Text>
                  </View>
                ) : null}
              </View>
            )}

            {/* TAB 2: PEDAGOGY */}
            {tab === 'pedagogy' && (
              <View style={styles.card}>
                <View style={[styles.subTabBar, { flexDirection: rowDir }]}>
                  {(['grades', 'homework', 'timetable', 'attendance'] as PedagogySubTab[]).map(
                    (st) => (
                      <TouchableOpacity
                        key={st}
                        onPress={() => setSubTab(st)}
                        style={[
                          styles.subTabBtn,
                          subTab === st && { backgroundColor: primary },
                        ]}
                      >
                        <Text
                          style={[
                            styles.subTabText,
                            subTab === st && { color: '#FFFFFF', fontWeight: '700' },
                          ]}
                        >
                          {ml.pedagogy[st]}
                        </Text>
                      </TouchableOpacity>
                    )
                  )}
                </View>

                {dataLoading ? (
                  <LoadingState label={ml.states.loading} />
                ) : dataError ? (
                  <ErrorState
                    message={dataError}
                    retryLabel={ml.states.retry}
                    onRetry={() => void loadActiveData()}
                  />
                ) : activeRole === 'teacher' ? (
                  <>
                    <Text style={[styles.sectionHeading, textAlignStyle]}>
                      {ml.pedagogy.teacherClasses}
                    </Text>
                    {teacherOverview.classes.length === 0 ? (
                      <ContextualEmptyState
                        icon="people-outline"
                        title={ml.pedagogy.noClasses}
                        description={ml.emptyStates.roleDescriptions[activeRole]}
                        roleLine={ml.emptyStates.roleLine}
                        schoolLine={ml.emptyStates.schoolLine}
                        role={activeRoleLabel}
                        schoolName={activeSchoolName}
                        schoolDetails={activeSchoolDetails}
                        isRtl={isRtl}
                      />
                    ) : (
                      teacherOverview.classes.map((cls) => (
                        <View key={cls.id} style={styles.listItem}>
                          <Text style={[styles.itemTitle, textAlignStyle]}>{cls.name}</Text>
                          {cls.level ? (
                            <Text style={[styles.itemSub, textAlignStyle]}>{cls.level}</Text>
                          ) : null}
                        </View>
                      ))
                    )}
                  </>
                ) : subTab === 'grades' ? (
                  pedagogy.grades.length === 0 ? (
                    <ContextualEmptyState
                      icon="ribbon-outline"
                      title={ml.pedagogy.noGrades}
                      description={ml.emptyStates.roleDescriptions[activeRole]}
                      roleLine={ml.emptyStates.roleLine}
                      schoolLine={ml.emptyStates.schoolLine}
                      role={activeRoleLabel}
                      schoolName={activeSchoolName}
                      schoolDetails={activeSchoolDetails}
                      isRtl={isRtl}
                    />
                  ) : (
                    pedagogy.grades.map((g) => (
                      <View key={g.id} style={styles.listItem}>
                        <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                          <Text style={[styles.itemTitle, textAlignStyle]}>{g.subject_name}</Text>
                          <StatusBadge
                            label={
                              g.special_status === 'numeric' && g.score !== null
                                ? `${g.score}/${g.max_score}`
                                : g.special_status === 'absent'
                                  ? ml.pedagogy.absent
                                  : g.special_status === 'exempt'
                                    ? ml.pedagogy.exempt
                                    : ml.pedagogy.notEntered
                            }
                            tone={g.special_status === 'numeric' ? 'success' : 'warning'}
                          />
                        </View>
                        <Text style={[styles.itemSub, textAlignStyle]}>{g.evaluation_title}</Text>
                        {g.comment ? (
                          <Text style={[styles.itemNote, textAlignStyle]}>{g.comment}</Text>
                        ) : null}
                      </View>
                    ))
                  )
                ) : subTab === 'homework' ? (
                  pedagogy.homework.length === 0 ? (
                    <EmptyState message={ml.pedagogy.noHomework} isRtl={isRtl} />
                  ) : (
                    pedagogy.homework.map((hw) => (
                      <View key={hw.id} style={styles.listItem}>
                        <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                          <Text style={[styles.itemTitle, textAlignStyle]}>{hw.title}</Text>
                          <StatusBadge
                            label={hw.submission_status}
                            tone={hw.submission_status === 'reviewed' ? 'success' : 'neutral'}
                          />
                        </View>
                        <Text style={[styles.itemSub, textAlignStyle]}>
                          {hw.subject_name} · {ml.pedagogy.dueAt} {hw.due_at.slice(0, 10)}
                        </Text>
                        <Text style={[styles.itemNote, textAlignStyle]}>{hw.instructions}</Text>
                      </View>
                    ))
                  )
                ) : subTab === 'timetable' ? (
                  pedagogy.timetable.length === 0 ? (
                    <EmptyState message={ml.pedagogy.noTimetable} isRtl={isRtl} />
                  ) : (
                    pedagogy.timetable.map((slot) => (
                      <View key={slot.id} style={styles.listItem}>
                        <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                          <Text style={[styles.itemTitle, textAlignStyle]}>{slot.subject_name}</Text>
                          <Text style={styles.itemSub}>
                            {ml.days[slot.day_of_week % 7] ?? ''} · {slot.start_time.slice(0, 5)}–
                            {slot.end_time.slice(0, 5)}
                          </Text>
                        </View>
                        {slot.room ? (
                          <Text style={[styles.itemSub, textAlignStyle]}>
                            {ml.pedagogy.room}: {slot.room}
                          </Text>
                        ) : null}
                      </View>
                    ))
                  )
                ) : (
                  <>
                    {justificationFeedback ? (
                      <Text style={[styles.infoText, textAlignStyle]}>{justificationFeedback}</Text>
                    ) : null}
                    {pedagogy.attendance.length === 0 ? (
                      <EmptyState message={ml.pedagogy.noAttendance} isRtl={isRtl} />
                    ) : (
                      pedagogy.attendance.map((att) => (
                        <View key={att.id} style={styles.listItem}>
                          <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                            <Text style={[styles.itemTitle, textAlignStyle]}>
                              {att.attendance_date}
                            </Text>
                            <StatusBadge
                              label={
                                att.status === 'present'
                                  ? ml.pedagogy.present
                                  : att.status === 'absent'
                                    ? ml.pedagogy.absent
                                    : att.status === 'late'
                                      ? `${ml.pedagogy.late} (${att.late_minutes}m)`
                                      : ml.pedagogy.excused
                              }
                              tone={
                                att.status === 'present' || att.status === 'excused'
                                  ? 'success'
                                  : att.status === 'late'
                                    ? 'warning'
                                    : 'danger'
                              }
                            />
                          </View>

                          {att.justification_status !== 'none' ? (
                            <Text style={[styles.itemNote, textAlignStyle]}>
                              {att.justification_status === 'pending'
                                ? ml.pedagogy.justificationPending
                                : att.justification_status === 'accepted'
                                  ? ml.pedagogy.justificationAccepted
                                  : ml.pedagogy.justificationRejected}
                              {att.justification_reason ? ` — ${att.justification_reason}` : ''}
                            </Text>
                          ) : (att.status === 'absent' || att.status === 'late') &&
                            activeRole === 'parent' ? (
                            justifyingRecordId === att.id ? (
                              <View style={styles.inlineForm}>
                                <TextInput
                                  style={[styles.input, textAlignStyle]}
                                  placeholder={ml.pedagogy.justificationPlaceholder}
                                  value={justificationText}
                                  onChangeText={setJustificationText}
                                />
                                <TouchableOpacity
                                  style={[styles.primaryBtn, { backgroundColor: primary }]}
                                  onPress={() => void handleSubmitJustification(att.id)}
                                >
                                  <Text style={styles.primaryBtnText}>
                                    {ml.pedagogy.sendJustification}
                                  </Text>
                                </TouchableOpacity>
                              </View>
                            ) : (
                              <TouchableOpacity
                                onPress={() => {
                                  setJustifyingRecordId(att.id);
                                  setJustificationText('');
                                }}
                                style={styles.smallGhostBtn}
                              >
                                <Text style={[styles.smallGhostText, { color: primary }]}>
                                  {ml.pedagogy.justifyBtn}
                                </Text>
                              </TouchableOpacity>
                            )
                          ) : null}
                        </View>
                      ))
                    )}
                  </>
                )}
              </View>
            )}

            {/* TAB 3: MESSAGES */}
            {tab === 'messages' && (
              <>
                <View style={styles.card}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>{ml.messages.newMessage}</Text>
                  <TextInput
                    style={[styles.input, textAlignStyle]}
                    placeholder={ml.messages.subjectPlaceholder}
                    value={msgSubject}
                    onChangeText={setMsgSubject}
                  />
                  <TextInput
                    style={[styles.input, styles.textArea, textAlignStyle]}
                    placeholder={ml.messages.bodyPlaceholder}
                    value={msgBody}
                    onChangeText={setMsgBody}
                    multiline
                  />
                  {msgFeedback ? (
                    <Text style={[styles.infoText, textAlignStyle]}>{msgFeedback}</Text>
                  ) : null}
                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: primary }]}
                    onPress={() => void handleSendMessage()}
                  >
                    <Text style={styles.primaryBtnText}>{ml.messages.send}</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.card}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>{ml.messages.title}</Text>
                  {messages.length === 0 ? (
                    <EmptyState message={ml.messages.empty} isRtl={isRtl} />
                  ) : (
                    messages.map((m) => (
                      <View key={m.id} style={styles.listItem}>
                        <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                          <Text style={[styles.itemTitle, textAlignStyle]}>{m.subject}</Text>
                          <StatusBadge
                            label={m.is_announcement ? ml.messages.announcements : ml.messages.inbox}
                            tone={m.is_announcement ? 'warning' : 'neutral'}
                          />
                        </View>
                        <Text style={[styles.itemNote, textAlignStyle]}>{m.body}</Text>
                        <Text style={[styles.itemSub, textAlignStyle]}>
                          {m.created_at.slice(0, 10)}
                        </Text>
                      </View>
                    ))
                  )}
                </View>
              </>
            )}

            {/* TAB 4: FINANCE (MAD, strictly isolated school_invoices) */}
            {tab === 'finance' && (
              <View style={styles.card}>
                <Text style={[styles.cardTitle, textAlignStyle]}>
                  {t.finance.schoolFinanceTitle}
                </Text>
                <Text style={[styles.cardDesc, textAlignStyle]}>
                  {t.finance.strictSeparationNotice}
                </Text>

                {!canViewFinance || isAdminOnlyAccount ? (
                  <ContextualEmptyState
                    icon={isAdminOnlyAccount ? 'shield-checkmark-outline' : 'lock-closed-outline'}
                    title={
                      isAdminOnlyAccount ? ml.admin.mobileOnlyTitle : ml.finance.studentRestricted
                    }
                    description={
                      isAdminOnlyAccount
                        ? ml.admin.mobileOnlyDescription
                        : ml.emptyStates.roleDescriptions[activeRole]
                    }
                    roleLine={
                      isAdminOnlyAccount
                        ? `${ml.admin.currentRole}:`
                        : ml.emptyStates.roleLine
                    }
                    schoolLine={ml.emptyStates.schoolLine}
                    role={activeRoleLabel}
                    schoolName={activeSchoolName}
                    schoolDetails={activeSchoolDetails}
                    isRtl={isRtl}
                  />
                ) : (
                  <>
                    <View style={[styles.kpiRow, { flexDirection: rowDir }]}>
                      <View style={styles.kpiBox}>
                        <Text style={styles.kpiAmount}>
                          {formatMad(financeTotals.totalDue, locale, currency)}
                        </Text>
                        <Text style={styles.kpiLabel}>{ml.finance.totalDue}</Text>
                      </View>
                      <View style={styles.kpiBox}>
                        <Text style={[styles.kpiAmount, { color: HORIZON.success }]}>
                          {formatMad(financeTotals.totalPaid, locale, currency)}
                        </Text>
                        <Text style={styles.kpiLabel}>{ml.finance.totalPaid}</Text>
                      </View>
                    </View>
                    <View style={[styles.summaryStrip, { flexDirection: rowDir }]}>
                      <Text style={styles.summaryLabel}>{ml.finance.remaining}</Text>
                      <Text style={[styles.summaryAmount, { color: primary }]}>
                        {formatMad(financeTotals.remaining, locale, currency)}
                      </Text>
                    </View>

                    {invoices.length === 0 ? (
                      <ContextualEmptyState
                        icon="receipt-outline"
                        title={ml.finance.noInvoices}
                        description={ml.emptyStates.roleDescriptions[activeRole]}
                        roleLine={ml.emptyStates.roleLine}
                        schoolLine={ml.emptyStates.schoolLine}
                        role={activeRoleLabel}
                        schoolName={activeSchoolName}
                        schoolDetails={activeSchoolDetails}
                        isRtl={isRtl}
                      />
                    ) : (
                      invoices.map((inv) => {
                        const bal = Math.max(0, inv.total_cents - inv.paid_cents);
                        return (
                          <View key={inv.id} style={styles.listItem}>
                            <View style={[styles.rowBetween, { flexDirection: rowDir }]}>
                              <Text style={[styles.itemTitle, textAlignStyle]}>
                                {inv.invoice_number}
                              </Text>
                              <StatusBadge
                                label={inv.status}
                                tone={
                                  inv.status === 'paid'
                                    ? 'success'
                                    : inv.status === 'overdue'
                                      ? 'danger'
                                      : 'warning'
                                }
                              />
                            </View>
                            <Text style={[styles.itemSub, textAlignStyle]}>
                              {ml.finance.dueDate}: {inv.due_date} · {ml.finance.remaining}:{' '}
                              {formatMad(bal, locale, currency)}
                            </Text>
                          </View>
                        );
                      })
                    )}
                  </>
                )}
              </View>
            )}

            {/* TAB 5: CONTEXT & PUSH PREFERENCES */}
            {tab === 'context' && (
              <>
                <View style={styles.card}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>
                    {ml.context.schoolSection}
                  </Text>
                  {isAdminOnlyAccount ? (
                    <ContextualEmptyState
                      icon="shield-checkmark-outline"
                      title={ml.admin.mobileOnlyTitle}
                      description={ml.admin.mobileOnlyDescription}
                      roleLine={ml.admin.currentRole + ':'}
                      schoolLine={ml.admin.activeSchool + ':'}
                      role={activeRoleLabel}
                      schoolName={activeSchoolName}
                      schoolDetails={activeSchoolDetails}
                      isRtl={isRtl}
                    />
                  ) : null}
                  {context.schools.length === 0 ? (
                    <ContextualEmptyState
                      icon="business-outline"
                      title={ml.context.noSchools}
                      description={ml.emptyStates.roleDescriptions[activeRole]}
                      roleLine={ml.emptyStates.roleLine}
                      schoolLine={ml.emptyStates.schoolLine}
                      role={activeRoleLabel}
                      schoolName={null}
                      schoolDetails={null}
                      isRtl={isRtl}
                    />
                  ) : (
                    context.schools.map((s) => (
                      <TouchableOpacity
                        key={s.id}
                        onPress={() => handleSchoolSwitch(s.id)}
                        style={[
                          styles.schoolBtn,
                          s.id === activeSchool?.id && { borderColor: primary, borderWidth: 2 },
                        ]}
                      >
                        <Text style={[styles.schoolBtnText, textAlignStyle]}>
                          {s.commercial_name ?? s.name}
                        </Text>
                      </TouchableOpacity>
                    ))
                  )}

                  {availableRoles.length > 1 ? (
                    <>
                      <Text style={[styles.sectionHeading, textAlignStyle]}>
                        {ml.context.roleSection}
                      </Text>
                      <View style={[styles.pillWrap, { flexDirection: rowDir }]}>
                        {availableRoles.map((r) => (
                          <TouchableOpacity
                            key={r}
                            onPress={() => setActiveRole(r)}
                            style={[
                              styles.selectorPill,
                              activeRole === r && {
                                backgroundColor: primary,
                                borderColor: primary,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.selectorPillText,
                                activeRole === r && { color: '#FFFFFF' },
                              ]}
                            >
                              {getRoleLabel(r, locale)}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </>
                  ) : null}

                  {availableStudents.length > 0 ? (
                    <>
                      <Text style={[styles.sectionHeading, textAlignStyle]}>
                        {ml.context.childSection}
                      </Text>
                      {availableStudents.map((st) => (
                        <TouchableOpacity
                          key={st.id}
                          onPress={() => setActiveStudentId(st.id)}
                          style={[
                            styles.schoolBtn,
                            st.id === activeStudent?.id && { borderColor: primary, borderWidth: 2 },
                          ]}
                        >
                          <Text style={[styles.schoolBtnText, textAlignStyle]}>
                            {st.first_name} {st.last_name}
                            {st.class_name ? ` · ${st.class_name}` : ''}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </>
                  ) : null}
                </View>

                <View style={styles.card}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>{ml.messages.title}</Text>
                  <TouchableOpacity
                    style={styles.messageShortcut}
                    onPress={() => setTab('messages')}
                    accessibilityRole="button"
                  >
                    <Ionicons name="chatbubbles-outline" size={20} color={primary} />
                    <Text style={[styles.smallGhostText, { color: primary }]}>
                      {ml.messages.title}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.card}>
                  <Text style={[styles.cardTitle, textAlignStyle]}>
                    {ml.context.notificationsSection}
                  </Text>
                  <Text style={[styles.cardDesc, textAlignStyle]}>
                    {ml.context.notifPrivacyHint}
                  </Text>

                  {(
                    [
                      ['grades_enabled', ml.context.notifGrades],
                      ['attendance_enabled', ml.context.notifAttendance],
                      ['homework_enabled', ml.context.notifHomework],
                      ['finance_enabled', ml.context.notifFinance],
                      ['messages_enabled', ml.context.notifMessages],
                    ] as Array<[Exclude<keyof MobileNotificationPrefs, 'quiet_hours_start' | 'quiet_hours_end'>, string]>
                  ).map(([key, label]) => (
                    <View key={key} style={[styles.switchRow, { flexDirection: rowDir }]}>
                      <Text style={[styles.itemTitle, textAlignStyle]}>{label}</Text>
                      <Switch
                        value={notifPrefs[key]}
                        onValueChange={(val) =>
                          setNotifPrefs((prev) => ({ ...prev, [key]: val }))
                        }
                        trackColor={{ true: primary, false: HORIZON.line }}
                      />
                    </View>
                  ))}

                  <Text style={styles.itemTitle}>Heures calmes (Maroc, HH:mm)</Text>
                  <TextInput style={styles.input} placeholder="22:00" value={notifPrefs.quiet_hours_start?.slice(0,5) ?? ''} onChangeText={v=>setNotifPrefs(p=>({...p,quiet_hours_start:v}))}/>
                  <TextInput style={styles.input} placeholder="07:00" value={notifPrefs.quiet_hours_end?.slice(0,5) ?? ''} onChangeText={v=>setNotifPrefs(p=>({...p,quiet_hours_end:v}))}/>
                  {prefsFeedback ? (
                    <Text style={[styles.infoText, textAlignStyle]}>{prefsFeedback}</Text>
                  ) : null}

                  <TouchableOpacity
                    style={[styles.primaryBtn, { backgroundColor: primary }]}
                    onPress={() => void handleSavePrefs()}
                  >
                    <Text style={styles.primaryBtnText}>{ml.context.savePrefs}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.secondaryBtn}
                    onPress={() => void handleRevokeDevice()}
                  >
                    <Text style={styles.secondaryBtnText}>{ml.context.revokeDevice}</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => void handleLogout()}
                  >
                    <Text style={styles.logoutBtnText}>{ml.context.logout}</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </>
        )}
      </ScrollView>

      {session ? (
        <SafeAreaView edges={['bottom']} style={styles.tabBarSafe}>
          <View style={[styles.tabBar, { flexDirection: rowDir }]}>
            {visibleTabs.map((k) => (
              <TouchableOpacity
                key={k}
                onPress={() => setTab(k)}
                style={[styles.tabItem, tab === k && styles.tabActive]}
                accessibilityRole="tab"
                accessibilityState={{ selected: tab === k }}
              >
                <Ionicons
                  name={TAB_ICONS[k]}
                  size={21}
                  color={tab === k ? primary : HORIZON.inkMuted}
                />
                <Text
                  style={[styles.tabText, tab === k && { color: primary, fontWeight: '700' }]}
                  numberOfLines={1}
                >
                  {ml.tabs[k]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: HORIZON.ink },
  scrollView: { flex: 1, backgroundColor: HORIZON.bg },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  headerMeta: { flex: 1 },
  headerTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  headerSubtitle: { color: '#CBD5E1', fontSize: 12, marginTop: 2 },
  langRow: { flexDirection: 'row', gap: 6 },
  langPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  langPillActive: { backgroundColor: '#FFFFFF' },
  langText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  content: { padding: 16, gap: 14 },
  card: {
    backgroundColor: HORIZON.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: HORIZON.line,
    gap: 10,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: HORIZON.ink },
  cardDesc: { fontSize: 13, color: HORIZON.inkMuted },
  adminNotice: {
    alignItems: 'center',
    backgroundColor: HORIZON.primarySoft,
    padding: 14,
    borderRadius: 12,
    gap: 10,
  },
  adminDetail: { fontSize: 12, color: HORIZON.inkSoft, textAlign: 'center' },
  sectionHeading: { fontSize: 14, fontWeight: '700', color: HORIZON.ink, marginTop: 8 },
  input: {
    borderWidth: 1,
    borderColor: HORIZON.line,
    borderRadius: 10,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#FFFFFF',
    color: HORIZON.ink,
  },
  textArea: { minHeight: 72, textAlignVertical: 'top' },
  errorText: { color: HORIZON.danger, fontSize: 12 },
  infoText: { color: HORIZON.success, fontSize: 12, fontWeight: '600' },
  primaryBtn: { borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryBtn: {
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: HORIZON.line,
  },
  secondaryBtnText: { color: HORIZON.inkSoft, fontWeight: '600', fontSize: 13 },
  smallGhostBtn: { paddingVertical: 4, paddingHorizontal: 8 },
  smallGhostText: { fontSize: 12, fontWeight: '700' },
  kpiRow: { gap: 8, marginTop: 4 },
  kpiBox: {
    flex: 1,
    backgroundColor: HORIZON.bg,
    padding: 12,
    borderRadius: 12,
  },
  kpiValue: { fontSize: 22, fontWeight: '700', color: HORIZON.ink },
  kpiAmount: { fontSize: 15, fontWeight: '700', color: HORIZON.ink },
  kpiLabel: { fontSize: 11, color: HORIZON.inkMuted, marginTop: 2 },
  summaryStrip: {
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: HORIZON.primarySoft,
    padding: 12,
    borderRadius: 12,
    marginTop: 4,
  },
  summaryLabel: { fontSize: 13, fontWeight: '600', color: HORIZON.ink },
  summaryAmount: { fontSize: 15, fontWeight: '700' },
  rowBetween: { justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  subTabBar: { gap: 6 },
  subTabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: HORIZON.bg,
    alignItems: 'center',
  },
  subTabText: { fontSize: 12, color: HORIZON.inkSoft },
  listItem: {
    borderTopWidth: 1,
    borderTopColor: HORIZON.line,
    paddingTop: 10,
    gap: 4,
  },
  itemTitle: { fontSize: 14, fontWeight: '600', color: HORIZON.ink },
  itemSub: { fontSize: 12, color: HORIZON.inkMuted },
  itemNote: { fontSize: 13, color: HORIZON.inkSoft },
  inlineForm: { gap: 8, marginTop: 6 },
  pillBar: { gap: 8 },
  pillWrap: { flexWrap: 'wrap', gap: 8 },
  selectorPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: HORIZON.line,
    backgroundColor: '#FFFFFF',
  },
  selectorPillText: { fontSize: 12, fontWeight: '600', color: HORIZON.ink },
  schoolBtn: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: HORIZON.line,
  },
  schoolBtnText: { fontWeight: '600', color: HORIZON.ink },
  messageShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  switchRow: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  logoutBtn: {
    marginTop: 4,
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    alignItems: 'center',
  },
  logoutBtnText: { color: HORIZON.danger, fontWeight: '700', fontSize: 13 },
  tabBar: {
    borderTopWidth: 1,
    borderTopColor: HORIZON.line,
    backgroundColor: '#FFFFFF',
    paddingTop: 6,
    paddingHorizontal: 4,
  },
  tabBarSafe: { backgroundColor: '#FFFFFF' },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 58,
    paddingVertical: 7,
    marginHorizontal: 2,
    borderRadius: 10,
  },
  tabActive: { backgroundColor: HORIZON.primarySoft },
  tabText: { fontSize: 11, color: HORIZON.inkMuted },
  rtlText: { textAlign: 'right' },
});
