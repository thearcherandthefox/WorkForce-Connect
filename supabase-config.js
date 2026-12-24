
const SUPABASE_URL = "https://orqfeyqsbmnbfujrglsm.supabase.co";
const SUPABASE_KEY = "sb_publishable_lTKL1lpkyDAAZ1W7ZFWOQA_GtdJRo_S";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
