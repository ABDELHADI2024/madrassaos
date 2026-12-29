(() => {
  const root = document.documentElement;
  const role = root.dataset.smsRequiredRole;
  const scope = root.dataset.smsScope;
  if (!role || !scope) return;

  const tableByScope = {
    platform: 'platform_memberships',
    group: 'group_memberships',
    school: 'school_memberships',
    any: 'school_memberships'
  };

  function isLocalStatic() {
    if (window.SMSRoutes) return window.SMSRoutes.isLocalStatic();
    return location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  }

  function loginUrl(next, error) {
    if (window.SMSRoutes) return window.SMSRoutes.loginUrl(next, error);
    const local = isLocalStatic();
    const target = local ? 'login.html' : '/login';
    const url = new URL(target, location.href);
    if (next) url.searchParams.set('next', next);
    if (error) url.searchParams.set('error', error);
    return url.href;
  }

  async function protect() {
    try {
      const client = window.SMS?.client;
      const table = tableByScope[scope];
      if (!client || !table) {
        location.replace(loginUrl(location.pathname, 'config'));
        return;
      }

      const { data: { user } = {}, error: authError } = await client.auth.getUser();
      if (authError || !user) {
        const next = isLocalStatic()
          ? location.pathname.split('/').pop()
          : `${location.pathname}${location.search}`;
        location.replace(loginUrl(next, 'session'));
        return;
      }

      let membership;
      if(scope==='platform'){
        const result=await client.rpc('is_super_admin');
        membership=!result.error && result.data===true;
      } else 
      if (scope === 'any' && role === 'active_member') {
        const results = await Promise.all(
          ['platform_memberships', 'group_memberships', 'school_memberships'].map(name =>
            client.from(name).select('id').eq('user_id', user.id).eq('status', 'active').limit(1)
          )
        );
        membership = results.some(result => !result.error && result.data?.length);
      } else {
        const { data, error } = await client
          .from(table)
          .select(scope==='school'?'id,school_id':'id,organization_id')
          .order('id')
          .eq('user_id', user.id)
          .eq('role_code', role)
          .eq('status', 'active')
          .limit(1);
        membership = !error && Boolean(data?.length);
        if(membership)SMS.schoolId=data[0].school_id||null;
      }

      if (!membership) {
        const next = isLocalStatic()
          ? location.pathname.split('/').pop()
          : `${location.pathname}${location.search}`;
        location.replace(loginUrl(next, 'access'));
        return;
      }

      root.classList.remove('sms-auth-checking');
      root.dataset.smsAuthenticated = 'true';
      document.dispatchEvent(new CustomEvent('sms:authenticated', { detail: { user, role, scope } }));
      if(role!=='super_admin'||!document.getElementById('app-view'))addLogoutButton(client);
    } catch (_) {
      location.replace(loginUrl(location.pathname, 'config'));
    }
  }

  function addLogoutButton(client) {
    const attach = () => {
      if (document.getElementById('sms-auth-logout')) return;
      const button = document.createElement('button');
      button.id = 'sms-auth-logout';
      button.type = 'button';
      button.textContent = 'Déconnexion';
      button.setAttribute('aria-label', 'Se déconnecter de SMS PRO');
      Object.assign(button.style, {
        position: 'fixed', right: '14px', bottom: '14px', zIndex: '99999',
        border: '1px solid #dce4ed', borderRadius: '10px', padding: '9px 13px',
        background: '#ffffff', color: '#10243a', font: '600 13px/1.2 system-ui,sans-serif',
        boxShadow: '0 4px 14px rgba(15,23,42,.12)', cursor: 'pointer'
      });
      button.addEventListener('click', async () => {
        button.disabled = true;
        await client.auth.signOut();
        const local = isLocalStatic();
        location.replace(local ? 'login.html' : '/login');
      });
      document.body.appendChild(button);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach, { once: true });
    else attach();
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',protect,{once:true});else protect();
  window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
})();
