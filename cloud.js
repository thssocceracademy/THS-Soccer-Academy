/* Academy cloud client: development only. No local demo data is uploaded. */
(() => {
  "use strict";
  const config = window.ACADEMY_CONFIG;
  if (!config || !window.supabase) throw new Error("Academy cloud dependencies missing");
  const client = window.supabase.createClient(config.url, config.publishableKey,{auth:{storage:AcademySession.storage}});
  async function profile() {
    const {data, error} = await client.auth.getUser();
    if (error || !data.user) throw new Error("Sign in required");
    const result = await client.from("academy_profiles").select("id,full_name,program,role,approval").eq("id",data.user.id).single();
    if (result.error) throw result.error;
    return result.data;
  }
  async function signIn(email) {
    const {error} = await client.auth.signInWithOtp({email:email.trim(),options:{shouldCreateUser:false,emailRedirectTo:new URL("coach.html",location.href).href}});
    if(error) throw error;
  }
  async function signOut() {
    const {error}=await client.auth.signOut();
    if(error) throw error;
  }
  async function readTraining() {
    const p=await profile();
    if(p.approval!=="approved" || p.role!=="player" || p.program==="Future") throw new Error("Approved high school player required");
    const r=await client.from("academy_athlete_records").select("data,updated_at").eq("player_id",p.id).maybeSingle();
    if(r.error) throw r.error;
    return r.data;
  }
  window.AcademyCloud=Object.freeze({profile,signIn,signOut,readTraining});
})();
