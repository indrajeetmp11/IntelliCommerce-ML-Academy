export async function connect(config,load=()=>import('https://esm.sh/@supabase/supabase-js@2.120.0?bundle')){
  if(!config?.supabaseUrl||!config?.publishableKey)return null;
  const url=new URL(config.supabaseUrl);
  if(url.protocol!=='https:'||!/^[a-z0-9-]+\.supabase\.co$/.test(url.hostname)||url.pathname!=='/'||url.username||url.password||url.search||url.hash||!config.publishableKey.startsWith('sb_publishable_'))throw new Error('Invalid public configuration');
  const {createClient}=await load();
  return createClient(url.origin,config.publishableKey,{auth:{flowType:'pkce',detectSessionInUrl:true}});
}
export function login(client,provider,redirectTo){if(!['google','github','azure'].includes(provider))throw new Error('Unsupported provider');return client.auth.signInWithOAuth({provider,options:{redirectTo}});}
