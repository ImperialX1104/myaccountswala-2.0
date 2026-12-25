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



## QA Evidence Update — 2026-12-25

### Verified by static repository inspection

- [x] All 12 requested HTML pages exist on `final-website`.
- [x] All 12 pages contain a title, meta description, canonical URL, and exactly one H1.
- [x] No broken relative-page or fragment links found across the 12-page set.
- [x] No duplicate IDs found within the inspected pages.
- [x] Sitemap contains 12 entries and covers all 12 requested pages.
- [x] robots.txt allows crawling and points to the sitemap.
- [ ] Playwright Chromium/Firefox/WebKit desktop/tablet/mobile run — not executed.
- [ ] Browser console, failed-request, and asset-loading checks — not executed.
- [ ] Form validation, XSS payload, Unicode, oversize, repeat/idempotency, and network-failure matrix — not executed.
- [ ] Lighthouse performance, accessibility, and SEO — not executed.
- [ ] WAVE and WCAG 2.2 AA review — not executed.
- [ ] Core Web Vitals (LCP, INP, CLS) — not measured.

### Remaining source-level cleanup

- [ ] Replace raw exception logging in `site.js` with sanitized diagnostic logging.
- [ ] Decide whether to remove the unreferenced legacy `script.js` after confirming no external/manual consumers.
- [ ] Remove obsolete `RESEND_FROM_EMAIL` only after confirming no deployed function or other project component references it.

### Security and release gates still open

- [ ] Revoke the previously exposed Resend API key; create a replacement Sending key and store it directly in Supabase Edge Function secrets. Never paste the key into chat or repository files.
- [ ] Confirm `notify.myaccountswala.com` SPF/DKIM verification in Resend.
- [ ] Perform one controlled live enquiry and verify the database row has `delivery_status = 'sent'` and both intended recipients receive the message.
- [ ] Configure and verify response security headers at a supported CDN/reverse-proxy layer. GitHub Pages alone does not provide arbitrary custom response headers.
- [ ] Enable and schedule hourly `pg_cron` cleanup only after confirming the extension and function permissions in the target Supabase project.
- [ ] Confirm GitHub Pages publishing source is `final-website`.

**Evidence boundary:** The source-level audit above is not a browser-based QA or penetration test. Do not describe the site as OSCP-certified, OSCP-tested, or fully production-secure based on these checks.
