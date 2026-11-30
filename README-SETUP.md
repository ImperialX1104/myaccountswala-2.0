# MyAccountsWala multi-page tax knowledge site

## Pages
- index.html: home, lead form, calculators
- gst.html: GST reference guide
- income-tax.html: income tax guide and dated AY 2026-27 slab reference
- tds.html: TDS/TCS and 2026 transition
- business-tax.html: business recordkeeping and compliance
- calendar.html: compliance planning
- style.css / site.js: shared design and behavior

## Connect Supabase leads
1. Create/choose your Supabase project.
2. Run `supabase-leads.sql` in the Supabase SQL editor.
3. Open `supabase-config.js` and replace `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY` with your project's public URL and anon/publishable key.
4. Never put a service role key in frontend files.
5. Deploy this folder to GitHub Pages. Static site hosting is compatible with the Supabase client, subject to internet/CDN availability.
6. Test an enquiry, verify it appears in the table, and verify anonymous users cannot SELECT leads.

## Security caveat
RLS and insert-only policy reduce exposure but public forms can still be abused by bots. For production, consider a server-side/Edge Function endpoint with rate limiting, captcha or challenge, spam filtering, stricter validation and privacy/retention controls. Do not expose personal lead data in a public dashboard. Review policies and permissions in Supabase.

## Contact email
No email is hard-coded as a destination in this version. Form submissions are stored in Supabase once configured.

## Tax content scope
Educational overview, not exhaustive statutory coverage. Tax rules and deadlines change. The AY 2026-27 slab reference and new Act transition information are dated and should be verified against official notifications/portals before reliance. Content needs professional editorial/legal review before commercial use.
