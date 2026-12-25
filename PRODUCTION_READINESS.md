\# Production Readiness Checklist — MyAccountsWala 2.0



\## Frontend \& Repository

\- \[x] Production candidate branch identified (`origin/final-website`)

\- \[x] Hardening performed on isolated branch (`security-hardening`)

\- \[x] No hardcoded secrets in active branch

\- \[x] Supabase JS SDK pinned to `2.49.1` with `crossOrigin="anonymous"`

\- \[ ] Optional: remove unreferenced legacy `script.js` (`git rm script.js`)

\- \[ ] Optional: sanitize `console.error` in `site.js` line 73



\## Backend \& Database (Supabase)

\- \[x] RLS enabled and all `anon`/`authenticated` grants revoked in `supabase-leads.sql`

\- \[x] `verify\_jwt = true` confirmed in `supabase/config.toml`

\- \[x] Cleanup function `cleanup\_old\_rate\_limits()` added to `supabase-leads.sql`

\- \[ ] Run updated `supabase-leads.sql` in Supabase SQL Editor and schedule cleanup (e.g., pg\_cron)

\- \[ ] Deploy updated Edge Function: `supabase functions deploy submit-enquiry`

\- \[ ] Set Edge Function secrets: `RATE\_LIMIT\_SALT`, `ALLOWED\_ORIGINS`, `RESEND\_API\_KEY`, `RESEND\_FROM`



\## Email Integration (Resend)

\- \[x] Recipients locked server-side (`rohit@travelqila.com`, CC `GSTT@myaccountswala.com`)

\- \[x] HTML escaping \& control-char stripping implemented

\- \[ ] Confirm sender domain SPF/DKIM verification in Resend

\- \[ ] Test end-to-end submission with an authorized test address before switching production recipients



\## Hosting, HTTPS \& Headers

\- \[ ] Confirm GitHub Pages Source branch matches `final-website` once merged

\- \[ ] Configure HTTP security headers (HSTS, CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options) via CDN/reverse proxy in front of RVH Cloud DNS



\## Rollback Plan

1\. Keep `final-website` untouched until `security-hardening` is reviewed and approved.

2\. To roll back frontend changes: revert the merge commit on `final-website`.

3\. To roll back Edge Function: redeploy previous commit `edd6d3b`'s `supabase/functions/submit-enquiry/index.ts`.

