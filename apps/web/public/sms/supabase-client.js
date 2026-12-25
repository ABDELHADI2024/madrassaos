(()=>{
 const env=window.ENV;
 const client=window.supabase && env ? supabase.createClient(env.SUPABASE_URL,env.SUPABASE_ANON_KEY):null;
 window.SMS={client,isDemoMode:false,isConfigured:!!client,schoolId:null,
 async getSession(){return (await client.auth.getSession()).data.session},
 async getUser(){return (await client.auth.getUser()).data.user},
 async signOut(){await client.auth.signOut({scope:'local'})}};
})();