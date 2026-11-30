@'
const SUPABASE_URL = 'https://qjnyivwqihpvirnobqth.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_bLYbKh-Pn7lgP1dRqPuMQ_XNLPJsek';

window.supabaseReady = new Promise((resolve, reject) => {
    if (window.supabaseClient) {
        resolve(window.supabaseClient);
        return;
    }

    const initialize = () => {
        if (!window.supabase) {
            reject(new Error('Supabase SDK unavailable'));
            return;
        }

        window.supabaseClient = window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );
        resolve(window.supabaseClient);
    };

    if (window.supabase) {
        initialize();
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    script.onload = initialize;
    script.onerror = () => reject(new Error('Supabase SDK failed to load'));
    document.head.appendChild(script);
});
'@ | Set-Content -Path .\supabase-config.js -Encoding UTF8
