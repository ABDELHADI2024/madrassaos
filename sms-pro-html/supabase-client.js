// =============================================================================
// SMS PRO (MadrassaOS) — Client Supabase partagé (D:\sms-pro-local\ui\supabase-client.js)
// =============================================================================
// 1) Remplace SUPABASE_URL et SUPABASE_ANON_KEY par tes clés :
//    Supabase Dashboard -> Project Settings -> API
// 2) Inclus dans chaque HTML avant ton <script> principal :
//    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
//    <script src="supabase-client.js"></script>
// =============================================================================

const SMS_CONFIG = {
  SUPABASE_URL: 'https://kvncfhvalheiyahyrlzd.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2bmNmaHZhbGhlaXlhaHlybHpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3Njg2ODIsImV4cCI6MjExMzM0NDY4Mn0.rFEDpYMXZUWPdFuiMHxzE-yQaempDu2-nJGBV-zDUZA',
  DEFAULT_SCHOOL_CODE: 'SCH-ATLAS'
};

window.SMS = {
  client: null,
  isConfigured: false,
  schoolId: null,
  schoolCode: SMS_CONFIG.DEFAULT_SCHOOL_CODE,

  init() {
    const validUrl = SMS_CONFIG.SUPABASE_URL && !SMS_CONFIG.SUPABASE_URL.includes('YOUR_PROJECT_REF');
    const validKey = SMS_CONFIG.SUPABASE_ANON_KEY && !SMS_CONFIG.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY');
    if (window.supabase && validUrl && validKey) {
      this.client = window.supabase.createClient(SMS_CONFIG.SUPABASE_URL, SMS_CONFIG.SUPABASE_ANON_KEY);
      this.isConfigured = true;
      console.info('[SMS PRO] Supabase JS initialisé.');
    } else {
      console.warn('[SMS PRO] Mode démo local actif : renseigne SUPABASE_URL et SUPABASE_ANON_KEY dans supabase-client.js');
    }
    return this.isConfigured;
  },

  async signIn(email, password) {
    if (!this.client) throw new Error('Supabase non configuré.');
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    await this.resolveSchoolId();
    return data;
  },

  async signOut() {
    if (!this.client) return;
    await this.client.auth.signOut();
    this.schoolId = null;
  },

  async getSession() {
    if (!this.client) return null;
    const { data } = await this.client.auth.getSession();
    return data?.session || null;
  },

  async resolveSchoolId(code = this.schoolCode) {
    if (!this.client) return null;
    if (this.schoolId && code === this.schoolCode) return this.schoolId;
    const { data, error } = await this.client
      .from('schools')
      .select('id, code, name')
      .eq('code', code)
      .maybeSingle();
    if (error) {
      console.error('[SMS PRO] Erreur resolveSchoolId:', error.message);
      return null;
    }
    if (data?.id) {
      this.schoolId = data.id;
      this.schoolCode = data.code;
    }
    return this.schoolId;
  },

  async fetchRows(table, { orderBy = 'created_at', ascending = false, limit = 100 } = {}) {
    if (!this.client) return null;
    const schoolId = await this.resolveSchoolId();
    let query = this.client.from(table).select('*').order(orderBy, { ascending }).limit(limit);
    if (schoolId && !['schools', 'school_groups'].includes(table)) {
      query = query.eq('school_id', schoolId);
    }
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async insertRow(table, payload) {
    if (!this.client) return null;
    const schoolId = await this.resolveSchoolId();
    const row = schoolId && !['schools', 'school_groups'].includes(table) && !payload.school_id
      ? { ...payload, school_id: schoolId }
      : payload;
    const { data, error } = await this.client.from(table).insert(row).select().single();
    if (error) throw error;
    return data;
  },

  async updateRow(table, id, patch) {
    if (!this.client) return null;
    const { data, error } = await this.client.from(table).update(patch).eq('id', id).select().single();
    if (error) throw error;
    return data;
  },

  async deleteRow(table, id) {
    if (!this.client) return null;
    const { error } = await this.client.from(table).delete().eq('id', id);
    if (error) throw error;
    return true;
  }
};

window.SMS.init();
