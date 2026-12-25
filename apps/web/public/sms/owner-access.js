const byId=id=>document.getElementById(id);
function escapeCell(v){const t=document.createElement('span');t.textContent=v;return t.innerHTML}
const todaySchool=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca'}).format(new Date());
async function rows(query){const {data,error}=await query;if(error)throw error;return data}
async function refreshDelegations(){
 const list=(await rows(SMS.client.rpc('sms_owner',{p_school:SMS.schoolId}))).delegations;
 const today=todaySchool();
 delegationsData=list.filter(x=>(!x.ends_at||x.ends_at>=today)&&(!x.starts_at||x.starts_at<=today)).map(x=>({id:x.id,person:x.user_name,scope:x.scope,date:x.ends_at||'Sans échéance',active:true}));
 renderAll();
 byId('register').textContent='Délégations enregistrées • '+delegationsData.length+' en cours. Les droits applicatifs restent gérés séparément.';
}
document.addEventListener('sms:authenticated',async({detail:{user}})=>{
 byId('identity').textContent=user.email;
 const select=byId('input-del-person');
 select.replaceChildren(new Option('Chargement…',''));
 try{
 if(!SMS.schoolId)throw Error('Aucune école associée');
 const school=await rows(SMS.client.from('schools').select('name,code').eq('id',SMS.schoolId).single());
 document.querySelectorAll('[data-school]').forEach(el=>el.textContent=school.name);
 byId('schoolLabel').value=school.name;
 document.title='SMS PRO · '+school.name;
 await refreshModules();await refreshDelegations();
 const members=await rows(SMS.client.from('school_memberships').select('user_id,role_code').eq('school_id',SMS.schoolId).eq('status','active'));
 const options=members.filter(m=>m.user_id&&m.user_id!==user.id&&!['owner','parent','student'].includes(m.role_code)).map(m=>new Option((SMSRoutes.ROLE_ROUTES[m.role_code]?.label||m.role_code)+' · '+m.user_id.slice(0,8),m.user_id));
 select.replaceChildren(new Option(options.length?'Choisir un collaborateur':'Aucun collaborateur actif',''),...options);
 byId('delStatus').textContent=options.length?'':'Un collaborateur doit être affecté à cette école avant toute délégation.';
 byId('input-del-date').min=todaySchool();
 }catch(e){byId('register').textContent=byId('delStatus').textContent='Lecture impossible · '+e.message;byId('kpi-delegations').textContent='—'}
});
async function handleAddDelegation(e){
 e.preventDefault();
 const f=e.currentTarget,select=byId('input-del-person'),date=byId('input-del-date').value;
 if(f.dataset.busy||!select.value||date<todaySchool())return;
 f.dataset.busy='1';
 try{
 if(await window.ownerExecute('request',{operation:'Delegation',title:'Délégation',recipient:select.value,scope:byId('input-del-scope').value,until:date},'Demande de délégation enregistrée')){
  f.reset();closeDrawer();switchView('validations');
 }
 }catch(err){alert(err.message)}finally{delete f.dataset.busy}
}
async function revokeDelegation(id){
 if(!confirm('Révoquer cette délégation ?'))return;
 if(await window.ownerExecute('revoke',{item:id},'Délégation révoquée'))showToast('Délégation révoquée');
}

async function refreshModules(){
 const heading=byId('moduleCount'),list=byId('moduleNames');list.replaceChildren();
 try{
 const school=await rows(SMS.client.from('schools').select('active_modules').eq('id',SMS.schoolId).single());
 const codes=school.active_modules||[];
 heading.textContent='Modules actifs · '+codes.length;
 for(const code of codes){const li=document.createElement('li');li.textContent=MODULES_CATALOG.find(m=>m.code===code)?.label||code;list.append(li)}
 if(!codes.length)list.textContent='Aucun module activé pour cet établissement.';
 }catch(e){heading.textContent='Modules indisponibles. Actualisez la liste.'}
}

// Les décisions sont autorisées et horodatées en base.
document.addEventListener('sms:authenticated',({detail:{user}})=>{
 const labels={Compte:'Création de compte',Activation:'Activation de compte',Role:'Attribution de rôle',Delegation:'Délégation',Recrutement:'Recrutement',Inscription:'Inscription',Depense:'Dépense',Remise:'Remise',Bulletin:'Bulletin',Autre:'Autre'};
 const notice=byId('owner-notice');
 const node=(tag,text,cls='')=>{const el=document.createElement(tag);el.textContent=text;el.className=cls;return el};
 const button=(text,run)=>{const b=node('button',text,'rounded-lg border border-indigo-300 px-3 py-2 text-xs font-semibold hover:bg-indigo-100 hover:text-indigo-900');b.type='button';b.onclick=run;return b};
 const call=(p_action,p_data={})=>rows(SMS.client.rpc('sms_owner',{p_school:SMS.schoolId,p_action,p_data}));
 let state,busy=false;
 async function execute(action,data,message){
  if(busy)return;
  busy=true;
  try{
   const current=await call(action,data);
   display(current);
   if(action==='decide'||action==='revoke')await refreshDelegations();
   notice.textContent=message||'';
   if(action==='challenge'){
    const url=new URL('owner.html',location.href);
    url.searchParams.set('school',SMS.schoolId);
    url.searchParams.set('validation',data.item);
    const {error}=await SMS.client.auth.signInWithOtp({email:user.email,options:{shouldCreateUser:false,emailRedirectTo:url.href}});
    if(error)throw error;
    notice.textContent='Ouvrez le lien envoyé à votre adresse, puis confirmez votre décision sous 15 minutes.';
   }
   return true;
  }catch(e){
   notice.textContent=e.message||'Opération impossible';
   if(state)display(state);
   if(action!=='read')alert(notice.textContent);
   return false;
  }finally{busy=false}
 }
 window.ownerExecute=execute;
 function display(data){
  state=data;
  validationsData=data.pending;
  const list=byId('owner-modes');list.replaceChildren();
  for(const [op,text] of Object.entries(labels)){
   const line=node('div','','flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-slate-700 py-2 text-sm');
   line.append(node('span',text,'flex-1 min-w-36 font-medium'));
   for(const [key,name] of [['email','Email'],['direct','Directe']]){
    const label=node('label',name,'flex gap-2 items-center cursor-pointer');
    const box=document.createElement('input');box.type='checkbox';box.checked=data.modes[op][key];
    box.setAttribute('aria-label',text+' · '+name);
    box.onchange=()=>{
     const settings={...data.modes[op],[key]:box.checked};
     if(busy||(!settings.email&&!settings.direct)){box.checked=!box.checked;notice.textContent=busy?'Enregistrement en cours':'Conservez au moins un mode actif.';return}
     execute('set',{operation:op,...settings},text+' · modification enregistrée');
    };
    label.prepend(box);line.append(label);
   }
   list.append(line);
  }
  const log=byId('owner-log');log.replaceChildren();
  for(const h of data.history){
   const d=h.details;
   const detail={revoke:'Délégation révoquée',enter:'Espace · '+(SMSRoutes.ROLE_ROUTES[d.role]?.label||d.role),set:'Modes · '+[d.email?'email':'',d.direct?'directe':''].filter(Boolean).join(' + '),request:'Demande enregistrée',challenge:'Confirmation email demandée',decide:(d.decision==='approved'?'Approuvée':'Refusée')+' · '+(d.mode==='direct'?'directe':'email')}[h.event];
   log.append(node('div',[new Date(h.happened_at).toLocaleString('fr-FR'),h.actor===user.id?'Moi':h.actor.slice(0,8),detail,labels[d.operation],d.title].filter(Boolean).join(' · '),'py-3 border-b border-slate-300 break-words'));
  }
  renderAll();
 }
 window.renderOwnerQueue=()=>{
  if(!state)return;
  for(const id of ['dashboard-validations-list','full-validations-list']){
   const list=byId(id);list.replaceChildren();
   if(!validationsData.length)list.append(node('p','Aucune demande en attente.','p-5 text-sm'));
   for(const item of validationsData){
    const mode=state.modes[item.approval_type]||state.modes.Autre;
    const row=node('article','','p-4 space-y-2 break-words');
    row.append(node('h4',item.title,'font-semibold'),node('p',[labels[item.approval_type]||item.approval_type,item.requester,item.amount!=null?item.amount+' MAD':''].filter(Boolean).join(' · '),'text-sm'));
    const actions=node('div','','flex flex-wrap gap-2');
    if(mode.email)actions.append(button('Envoyer le lien par email',()=>execute('challenge',{item:item.id})));
    for(const method of ['direct','email']){
     if(!mode[method])continue;
     for(const [decision,title] of [['approved','Approuver'],['rejected','Refuser']]){
      const name=title+(method==='email'?' après email':' directement');
      actions.append(button(name,()=>{if(confirm(name+' — '+item.title+' ?'))execute('decide',{item:item.id,mode:method,decision},'Décision enregistrée')}));
     }
    }
    row.append(actions);list.append(row);
   }
  }
 };
 for(const [op,text] of Object.entries(labels))if(op!=='Delegation')byId('owner-operation').add(new Option(text,op));
 byId('owner-request').onsubmit=async e=>{
  e.preventDefault();
  if(await execute('request',{operation:byId('owner-operation').value,title:byId('owner-title').value.trim()},'Demande enregistrée'))byId('owner-title').value='';
 };
 const query=new URLSearchParams(location.search);
 if(query.has('validation')||location.hash==='#validations')switchView('validations');
 execute('read');
});
