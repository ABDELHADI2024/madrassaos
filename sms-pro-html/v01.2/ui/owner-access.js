const byId=id=>document.getElementById(id);
function escapeCell(v){const t=document.createElement('span');t.textContent=v;return t.innerHTML}
const todaySchool=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Casablanca'}).format(new Date());
async function rows(query){const {data,error}=await query;if(error)throw error;return data}
async function refreshDelegations(){
 const list=await rows(SMS.client.from('gov_delegations').select('id,user_name,scope,ends_at,starts_at').eq('school_id',SMS.schoolId).eq('delegation_type','Delegation').eq('status','active').order('created_at',{ascending:false}));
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
 await rows(SMS.client.from('gov_delegations').insert({school_id:SMS.schoolId,delegate_user_id:select.value,user_name:select.selectedOptions[0].text,scope:byId('input-del-scope').value,starts_at:todaySchool(),ends_at:date,delegation_type:'Delegation',status:'active'}).select('id').single());
 f.reset();closeDrawer();await refreshDelegations();showToast('Délégation enregistrée')
 }catch(err){alert(err.message)}finally{delete f.dataset.busy}
}
async function revokeDelegation(id){
 if(!confirm('Révoquer cette délégation ?'))return;
 try{await rows(SMS.client.from('gov_delegations').update({status:'revoked'}).eq('id',id).eq('school_id',SMS.schoolId).eq('delegation_type','Delegation').eq('status','active').select('id').single());await refreshDelegations();showToast('Délégation révoquée')}catch(err){alert(err.message)}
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
