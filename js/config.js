// Supabase project configuration
// Publishable key is intended for browser use. Never put a service_role/secret key here.
window.SUPABASE_URL = "https://dvdoskeekyygawmyyuuo.supabase.co";
window.SUPABASE_ANON_KEY = "sb_publishable_oqnF9tyVwR9A3nKxo5NNdg_zRmMBCl9";

window.supabaseClient = null;
if (window.supabase?.createClient) {
  window.supabaseClient = window.supabase.createClient(
    window.SUPABASE_URL,
    window.SUPABASE_ANON_KEY
  );
}
