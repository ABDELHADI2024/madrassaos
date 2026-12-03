import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import type { Session } from '@supabase/supabase-js';
import type { Locale } from '@sms-pro/types';
import { getDictionary, getDirection } from '@sms-pro/i18n';
import { supabaseMobile } from './src/lib/supabase';

const isSupabaseConfigured =
  typeof process.env.EXPO_PUBLIC_SUPABASE_URL === 'string' &&
  process.env.EXPO_PUBLIC_SUPABASE_URL.length > 0 &&
  !process.env.EXPO_PUBLIC_SUPABASE_URL.includes('placeholder') &&
  typeof process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY === 'string' &&
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY.length > 0 &&
  !process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY.includes('placeholder');

type TabKey = 'home' | 'grades' | 'payments' | 'context';

interface MobileSchool {
  id: string;
  name: string;
  commercial_name: string | null;
  primary_color: string | null;
  code: string | null;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>('fr');
  const [tab, setTab] = useState<TabKey>('home');
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [schools, setSchools] = useState<MobileSchool[]>([]);
  const [activeSchoolId, setActiveSchoolId] = useState<string | null>(null);
  const [stats, setStats] = useState({ students: 0, attendance: 0, invoices: 0 });
  const [schoolsLoading, setSchoolsLoading] = useState(false);
  const [schoolsError, setSchoolsError] = useState<string | null>(null);

  const t = getDictionary(locale);
  const isRtl = getDirection(locale) === 'rtl';

  useEffect(() => {
    supabaseMobile.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
    });
    const { data: sub } = supabaseMobile.auth.onAuthStateChange((_evt, s) => {
      setSession(s);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    setSchoolsLoading(true);
    setSchoolsError(null);
    supabaseMobile
      .from('schools')
      .select('id, name, commercial_name, primary_color, code')
      .order('name')
      .then(({ data, error }) => {
        setSchoolsLoading(false);
        if (error) {
          setSchoolsError(error.message);
          return;
        }
        const list = (data ?? []) as MobileSchool[];
        setSchools(list);
        if (list.length > 0 && !activeSchoolId) {
          setActiveSchoolId(list[0]!.id);
        }
      });
  }, [session, activeSchoolId]);

  useEffect(() => {
    if (!session || !activeSchoolId) return;
    Promise.all([
      supabaseMobile.from('students').select('*', { count: 'exact', head: true }).eq('school_id', activeSchoolId),
      supabaseMobile.from('attendance_records').select('*', { count: 'exact', head: true }).eq('school_id', activeSchoolId),
      supabaseMobile.from('school_invoices').select('*', { count: 'exact', head: true }).eq('school_id', activeSchoolId),
    ]).then(([st, att, inv]) => {
      setStats({
        students: st.count ?? 0,
        attendance: att.count ?? 0,
        invoices: inv.count ?? 0,
      });
    });
  }, [session, activeSchoolId]);

  const handleLogin = async () => {
    setAuthError(null);
    const { error } = await supabaseMobile.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    await supabaseMobile.auth.signOut();
    setSchools([]);
    setActiveSchoolId(null);
  };

  const activeSchool = schools.find((s) => s.id === activeSchoolId) ?? schools[0];
  const primary = activeSchool?.primary_color || '#087F78';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={[styles.header, { backgroundColor: '#10243A', flexDirection: isRtl ? 'row-reverse' : 'row' }]}>
        <View>
          <Text style={styles.headerTitle}>
            {activeSchool?.commercial_name ?? activeSchool?.name ?? 'MadrassaOS Horizon'}
          </Text>
          <Text style={styles.headerSubtitle}>{t.common.appName} · SMS-PRO V3</Text>
        </View>
        <View style={styles.langRow}>
          {(['fr', 'ar', 'en'] as Locale[]).map((l) => (
            <TouchableOpacity
              key={l}
              onPress={() => setLocale(l)}
              style={[styles.langPill, locale === l && styles.langPillActive]}
            >
              <Text style={[styles.langText, locale === l && { color: '#10243A' }]}>{l.toUpperCase()}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {!isSupabaseConfigured ? (
          <View style={[styles.card, { borderColor: '#FCA5A5' }]}>
            <Text style={[styles.cardTitle, { color: '#B91C1C' }]}>
              {locale === 'ar' ? 'التطبيق غير مهيأ' : locale === 'en' ? 'App not configured' : 'Application non configurée'}
            </Text>
            <Text style={styles.cardDesc}>
              {locale === 'ar'
                ? 'متغيرات EXPO_PUBLIC_SUPABASE_URL و EXPO_PUBLIC_SUPABASE_ANON_KEY مفقودة.'
                : locale === 'en'
                  ? 'EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY are missing.'
                  : 'Les variables EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY sont manquantes.'}
            </Text>
          </View>
        ) : null}

        {!session ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{t.auth.loginTitle}</Text>
            <Text style={styles.cardDesc}>{t.auth.loginSubtitle}</Text>
            <TextInput
              style={styles.input}
              placeholder="nom@etablissement.ma"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            {authError && <Text style={styles.errorText}>{authError}</Text>}
            <TouchableOpacity style={[styles.primaryBtn, { backgroundColor: primary }]} onPress={handleLogin}>
              <Text style={styles.primaryBtnText}>{t.auth.signIn}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {tab === 'home' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{t.nav.dashboard}</Text>
                <Text style={styles.cardDesc}>
                  Connecté en temps réel à Supabase ({session.user.email}) · RLS actif.
                </Text>
                <View style={styles.kpiRow}>
                  <View style={styles.kpiBox}>
                    <Text style={styles.kpiValue}>{stats.students}</Text>
                    <Text style={styles.kpiLabel}>Élèves</Text>
                  </View>
                  <View style={styles.kpiBox}>
                    <Text style={styles.kpiValue}>{stats.attendance}</Text>
                    <Text style={styles.kpiLabel}>{t.nav.attendance}</Text>
                  </View>
                </View>
              </View>
            )}

            {tab === 'grades' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{t.academics.reportCards}</Text>
                <Text style={styles.cardDesc}>{t.academics.visaRequired}</Text>
                <Text style={styles.itemText}>{locale === 'ar' ? 'عرض الدرجات غير متاح بعد' : locale === 'en' ? 'Grade details are not available yet' : 'Le détail des notes n’est pas encore disponible'}</Text>
              </View>
            )}

            {tab === 'payments' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{t.finance.schoolFinanceTitle}</Text>
                <Text style={styles.cardDesc}>{t.finance.strictSeparationNotice}</Text>
                <Text style={styles.itemText}>Factures scolaires accessibles : {stats.invoices}</Text>
              </View>
            )}

            {tab === 'context' && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>{t.auth.selectContextTitle}</Text>
                {schoolsLoading && <Text style={styles.cardDesc}>…</Text>}
                {schoolsError && <Text style={styles.errorText}>{schoolsError}</Text>}
                {!schoolsLoading && !schoolsError && schools.length === 0 && (
                  <Text style={styles.cardDesc}>
                    {locale === 'ar'
                      ? 'لا توجد مؤسسة مرتبطة بهذا الحساب.'
                      : locale === 'en'
                        ? 'No school is linked to this account.'
                        : 'Aucun établissement n’est lié à ce compte.'}
                  </Text>
                )}
                {schools.map((s) => (
                  <TouchableOpacity
                    key={s.id}
                    onPress={() => setActiveSchoolId(s.id)}
                    style={[styles.schoolBtn, s.id === activeSchool?.id && { borderColor: primary, borderWidth: 2 }]}
                  >
                    <Text style={styles.schoolBtnText}>{s.commercial_name ?? s.name}</Text>
                  </TouchableOpacity>
                ))}
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                  <Text style={styles.logoutBtnText}>Déconnexion</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </ScrollView>

      {session && (
        <View style={[styles.tabBar, { flexDirection: isRtl ? 'row-reverse' : 'row' }]}>
          {(['home', 'grades', 'payments', 'context'] as TabKey[]).map((k) => (
            <TouchableOpacity key={k} onPress={() => setTab(k)} style={[styles.tabItem, tab === k && styles.tabActive]} accessibilityRole="tab" accessibilityState={{ selected: tab === k }}>
              <Text style={[styles.tabText, tab === k && { color: primary, fontWeight: '700' }]}>
                {k === 'home' ? t.nav.dashboard : k === 'grades' ? t.nav.grades : k === 'payments' ? t.nav.finance : 'École'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7FB' },
  header: { paddingHorizontal: 16, paddingVertical: 14, justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  headerSubtitle: { color: '#CBD5E1', fontSize: 12, marginTop: 2 },
  langRow: { flexDirection: 'row', gap: 6 },
  langPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.2)' },
  langPillActive: { backgroundColor: '#FFFFFF' },
  langText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  content: { padding: 20, gap: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: '#DCE4ED', gap: 10 },
  cardTitle: { fontSize: 17, fontWeight: '700', color: '#10243A' },
  cardDesc: { fontSize: 13, color: '#475569' },
  input: { borderWidth: 1, borderColor: '#DCE4ED', borderRadius: 8, padding: 10, fontSize: 14, backgroundColor: '#FFFFFF' },
  errorText: { color: '#B91C1C', fontSize: 12 },
  primaryBtn: { borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  kpiRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  kpiBox: { flex: 1, backgroundColor: '#F4F7FB', padding: 12, borderRadius: 10 },
  kpiValue: { fontSize: 24, fontWeight: '700', color: '#10243A' },
  kpiLabel: { fontSize: 12, color: '#64748B', marginTop: 2 },
  itemText: { fontSize: 13, color: '#1E293B', paddingVertical: 4 },
  schoolBtn: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#DCE4ED', marginTop: 6 },
  schoolBtnText: { fontWeight: '600', color: '#10243A' },
  logoutBtn: { marginTop: 12, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#FCA5A5', alignItems: 'center' },
  logoutBtnText: { color: '#B91C1C', fontWeight: '600', fontSize: 13 },
  tabBar: { borderTopWidth: 1, borderTopColor: '#DCE4ED', backgroundColor: '#FFFFFF', paddingVertical: 10 },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 10, marginHorizontal: 3, borderRadius: 12 },
  tabActive: { backgroundColor: '#E5F3EF' },
  tabText: { fontSize: 12, color: '#64748B' },
});
