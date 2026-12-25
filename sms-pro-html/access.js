// Navigation only. Supabase RLS remains the authority for every operation.
(() => {
  const platform = ['super_admin'];
  const group = 'group_owner group_director group_pedagogy group_finance group_administration group_auditor group_secretary'.split(' ');
  const school = 'owner director pedagogic_director finance school_admin secretary admissions hr communication surveillant_general surveillant teacher staff transport_manager canteen_manager librarian nurse parent student'.split(' ');
  const sensitive = new Set(['super_admin','group_owner','group_director','group_finance','owner','director','finance']);
  function destinations(rows) {
    const result = [];
    for (const [roles, assignments, scope] of [[platform,rows[0],null],[group,rows[1],'organizations'],[school,rows[2],'schools']]) {
      for (const code of roles) {
        for (const row of assignments) {
          if (row.role_code !== code || row.status !== 'active') continue;
          if (scope && row[scope]?.status !== 'active') continue;
          result.push({code, schoolId:row.school_id, groupId:row.organization_id, label:scope ? row[scope].name : null});
        }
      }
    }
    return result;
  }
  const key = r => JSON.stringify([r.code,r.schoolId||null,r.groupId||null]);
  function choose(roles, saved, page, aliases=[]) {
    const candidates = roles.filter(r=>r.code===page || aliases.includes(r.code));
    const list = candidates.length ? candidates : roles;
    return list.find(r=>key(r)===saved) || list[0];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {destinations,platform,group,school,choose,key};
    return;
  }
  const el = id => document.getElementById(id);
  const page = location.pathname.split('/').pop().replace(/\.html$/, '');
  const login = page === 'login';
  const db = window.SMS?.client;
  const back = () => location.replace('login.html');
  const notice = text => { el('notice').textContent = text; };
  let factor;
  function unwrap({data,error}) {
    if (error || !data) throw new Error('Unavailable');
    return data;
  }
  async function permissions(id) {
    const get = async (table,fields) => unwrap(await db.from(table).select('role_code,status'+fields)
      .eq('user_id',id).eq('status','active').order('id'));
    return destinations(await Promise.all([
      get('platform_memberships',''),
      get('group_memberships',',organization_id,organizations!inner(status,name)'),
      get('school_memberships',',school_id,schools!inner(status,name)')
    ]));
  }
  async function route() {
    const {user} = unwrap(await db.auth.getUser());
    const roles = await permissions(user.id);
    if (!roles.length) {
      if (!login) return back();
      notice('Aucune affectation active. Contactez la direction.');
      return;
    }
    const mfa = db.auth.mfa;
    const level = unwrap(await mfa.getAuthenticatorAssuranceLevel());
    if (!level.currentLevel) throw new Error('Unknown assurance');
    if (level.currentLevel !== 'aal2' && (level.nextLevel === 'aal2' || roles.some(r=>sensitive.has(r.code)))) {
      if (!login) return back();
      const factors = unwrap(await mfa.listFactors());
      factor = factors.totp.find(f=>f.status === 'verified')?.id;
      if (!factor) {
        if (level.nextLevel === 'aal2') throw new Error('Unsupported factor');
        const setup = unwrap(await mfa.enroll({factorType:'totp'}));
        factor = setup.id;
        el('qr').src = setup.totp.qr_code;
        el('qr').hidden = el('setup').hidden = false;
      }
      el('mfa').hidden = false;
      notice('');
      return;
    }
    const aliases = new Map([['platform',['super_admin']],['admin',['owner','director','school_admin']],
      ['classes',['owner','director','pedagogic_director']],['students',['owner','director','admissions','school_admin']],
      ['modules',['super_admin','owner']],['settings',['owner','school_admin']],['pilotage',['owner','director']],
      ['logistics',['owner','director','transport_manager','canteen_manager']],['documents',['owner','director','secretary']]]);
    const preference = 'sms.assignment.'+user.id;
    const options = aliases.get(page) || [];
    const allowed = choose(roles,sessionStorage.getItem(preference),page,options);
    if (allowed.code!==page && !options.includes(allowed.code)) return location.replace(allowed.code+'.html');
    sessionStorage.setItem(preference,key(allowed));
    window.SMS.schoolId = allowed.schoolId || null;
    window.SMS.organizationId = allowed.groupId || null;
    if (page === 'super_admin') await window.initApp();
    el('pending').remove();
    if (roles.length>1) {
      const picker = document.createElement('select');
      picker.setAttribute('aria-label','Mes rôles');
      picker.style.cssText='position:fixed;bottom:8px;left:8px;max-width:46vw;z-index:9999;background:white;color:#10243a;padding:8px;border:1px solid #dce4ed;border-radius:8px';
      roles.forEach((role,i)=>{
        const name = role.code.replaceAll('_',' ');
        picker.add(new Option(name+' · '+(role.label || (i+1)),key(role),false,key(role)===key(allowed)));
      });
      picker.onchange = () => {
        const target = roles.find(r=>key(r)===picker.value);
        if (!target) return;
        sessionStorage.setItem(preference,key(target));
        location.replace(target.code+'.html');
      };
      document.body.append(picker);
    }
    let checking=false;
    const recheck = async () => {
      if (checking || document.hidden) return;
      checking=true;
      try {
        const current = unwrap(await db.auth.getUser()).user;
        if (current.id!==user.id) return back();
        const updated = await permissions(user.id);
        if (JSON.stringify(updated.map(key))!==JSON.stringify(roles.map(key))) return location.reload();
        const assurance = unwrap(await db.auth.mfa.getAuthenticatorAssuranceLevel());
        if (!assurance.currentLevel || (assurance.currentLevel!=='aal2' &&
          (assurance.nextLevel==='aal2' || updated.some(r=>sensitive.has(r.code))))) back();
      } catch { back(); }
      finally { checking=false; }
    };
    addEventListener('focus',recheck);
    document.addEventListener('visibilitychange',recheck);
    setInterval(recheck,60000);
    const exit = document.createElement('button');
    exit.textContent = 'Se déconnecter';
    exit.style.cssText='position:fixed;bottom:8px;right:10px;z-index:9999;background:#075b56;color:white;padding:8px;border-radius:8px';
    exit.onclick = logout;
    document.body.append(exit);
  }
  async function logout() {
    const {error} = await db.auth.signOut({scope:'local'});
    if (error) return alert('Déconnexion impossible. Réessayez.');
    back();
  }
  async function resume() {
    if (login) {
      el('access').hidden = true;
      el('exit').hidden = false;
      notice('Vérification des accès…');
    }
    try { await route(); }
    catch {
      if (!login) return back();
      notice('Accès non vérifié. Reconnectez-vous ou contactez la direction.');
    }
  }
  async function start() {
    if (!db) throw new Error('No client');
    db.auth.onAuthStateChange(event => {
      if (event === 'SIGNED_OUT' && !login) back();
    });
    if (!login) {
      addEventListener('pageshow',e=>{if(e.persisted) location.reload();});
      return resume();
    }
    el('exit').onclick = logout;
    el('access').onsubmit = async e => {
      e.preventDefault();
      const submit = el('access').querySelector('button');
      submit.disabled = true;
      try {
        unwrap(await db.auth.signInWithPassword({email:el('email').value.trim(),password:el('password').value}));
        el('password').value = '';
        await resume();
      } catch { notice('Connexion impossible. Vérifiez vos identifiants et votre réseau.'); }
      finally { submit.disabled = false; }
    };
    el('mfa').onsubmit = async e => {
      e.preventDefault();
      const submit = el('mfa').querySelector('button');
      submit.disabled = true;
      try {
        unwrap(await db.auth.mfa.challengeAndVerify({factorId:factor,code:el('otp').value}));
        el('mfa').hidden = true;
        await resume();
      } catch { notice('Code refusé ou expiré. Réessayez.'); }
      finally { submit.disabled = false; }
    };
    if (unwrap(await db.auth.getSession()).session) return resume();
    el('access').querySelector('button').disabled = false;
    notice('');
  }
  start().catch(()=>login ? notice('Service de connexion indisponible. Rechargez la page.') : back());
})();
