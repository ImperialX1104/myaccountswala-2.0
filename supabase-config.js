/* Public browser configuration only. Replace placeholders before enabling lead submission. */
(() => {
  const SUPABASE_URL = "https://quwtjdjttgnitbvdjnas.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable__VxMdZeYILHEvR1G2r1qKw_yJ6o68UU";
  const configured = /^https:\/\//.test(SUPABASE_URL) && !SUPABASE_URL.includes("YOUR_") && !SUPABASE_ANON_KEY.includes("YOUR_");
  if (!configured) { window.supabaseReady = Promise.resolve(null); return; }
  window.supabaseReady = new Promise((resolve, reject) => {
    const init = () => {
      if (!window.supabase) return reject(new Error("Supabase SDK unavailable"));
      window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      resolve(window.supabaseClient);
    };
    if (window.supabase) return init();
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1";
    script.crossOrigin = "anonymous";
    script.onload = init; script.onerror = () => reject(new Error("Supabase SDK failed to load"));
    document.head.appendChild(script);
  });
})();