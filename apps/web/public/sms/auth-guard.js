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
    return location.pathname.startsWith('/sms/') || location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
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
      if(scope==='school' && !['parent','student'].includes(role)){
        const school=new URLSearchParams(location.search).get('school');
        let query=client.from(table).select('school_id,role_code').eq('user_id',user.id).eq('status','active').order('id');
        if(school) query=query.eq('school_id',school);
        const {data,error}=await query;
        if(error) throw error;
        const owner=data.find(x=>x.role_code==='owner');
        const direct=data.find(x=>x.role_code===role);
        if(owner && (!direct || direct.school_id===owner.school_id)){
          SMS.schoolId=owner.school_id;
          const access=await client.rpc('sms_owner',{p_school:SMS.schoolId,p_action:'enter',p_data:{role}});
          if(!access.error && access.data?.[role]===true){
            membership=true;
            const label=document.createElement('label');
            label.style.cssText='display:block;margin:12px;padding:10px 12px;background:#eef2ff;color:#3730a3;border-radius:12px;font:600 13px system-ui';
            label.textContent='Mes rôles';
            if(role!=='owner'){
              const schoolInfo=await client.from('schools').select('name').eq('id',SMS.schoolId).single();
              if(schoolInfo.error||!schoolInfo.data?.name)throw Error('École indisponible');
              const name=schoolInfo.data.name;
              const info=document.createElement('div');
              info.style.cssText='margin-top:5px;font-size:12px;font-weight:400;line-height:1.4';
              info.textContent=name+' · Propriétaire · Données de démonstration';
              label.append(info);
              document.querySelectorAll('aside div,main p,header p').forEach(el=>{
                if(!el.childElementCount && el.textContent.length<100)
                  el.textContent=el.textContent.replace(/École Atlas|École · [A-Z]+-001|(?<=Périmètre école : )[A-Z]+-001/g,()=>name);
              });
            }
            const select=document.createElement('select');
            select.setAttribute('aria-label','Mes rôles');
            select.style.cssText='display:block;width:100%;margin-top:6px;background:white;color:#1e293b;padding:7px;border:1px solid #c7d2fe;border-radius:8px';
            for(const [key,def] of Object.entries(SMSRoutes.ROLE_ROUTES)){
              if(!Object.hasOwn(access.data,key))continue;
              const enabled=access.data[key]===true;
              const option=new Option((key==='owner'?'Propriétaire':def.label)+(enabled?'':' · Module inactif'),key);
              option.disabled=!enabled;
              select.add(option);
            }
            select.value=role;
            select.onchange=()=>{
              const dest=new URL(SMSRoutes.hrefForRole(select.value),location.href);
              dest.searchParams.set('school',SMS.schoolId);
              location.assign(dest.href);
            };
            label.append(select);
            const nav=document.querySelector('aside nav');
            if(nav)nav.before(label);
            else {label.style.cssText+=';position:fixed;bottom:55px;right:0;max-width:230px;z-index:99998';document.body.append(label)}
            window.addEventListener('pageshow',()=>select.value=role);
          }
        }else if(direct){SMS.schoolId=direct.school_id;membership=true;}
      }else if(scope==='platform'){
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
