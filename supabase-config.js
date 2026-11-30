// Configure these values using your Supabase project's public URL and anon/publishable key.
// Never put a service-role key in client-side code.
const SUPABASE_URL = 'https://qjnyivwqihpvirnobqth.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_bLYWbKh-Pn7lgP1dRqPuMQ_XNLPJsek';
if (!SUPABASE_URL.startsWith('YOUR_') && !SUPABASE_ANON_KEY.startsWith('YOUR_')) { const script = document.createElement('script'); script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'; script.onload = () => { window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) }; document.head.appendChild(script); }