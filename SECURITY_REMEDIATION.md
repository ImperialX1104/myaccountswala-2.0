\# Security Remediation Log — MyAccountsWala 2.0



\*\*Branch:\*\* `security-hardening` (created from `origin/final-website`)



\## Changed Files



\### 1. `supabase/functions/submit-enquiry/index.ts`

\- \*\*Issues Addressed:\*\* F-01, F-02, F-03, F-05

\- \*\*Changes Made:\*\*

&#x20; - Pinned `@supabase/supabase-js` import to `2.49.1`.

&#x20; - Added `ALLOWED\_ORIGINS` (comma-separated) with default support for `https://myaccountswala.com` and `https://imperialx1104.github.io`, plus `Vary: Origin`.

&#x20; - Added `clean()` and `cleanMultiline()` to strip ASCII control characters/CRLF, and `escapeHtml()` for email body rendering.

&#x20; - Hardened IP resolution in `getClientIp()` to prefer `cf-connecting-ip`, then `x-real-ip`, then the rightmost entry of `x-forwarded-for`.

&#x20; - Added server-side Resend API integration gated on `RESEND\_API\_KEY` and `RESEND\_FROM`, with hardcoded `TO: rohit@travelqila.com` and `CC: GSTT@myaccountswala.com`.

&#x20; - Preserved DB-first persistence so email failures set `delivery\_status: "email\_failed"` without dropping the lead.



\### 2. `supabase-leads.sql`

\- \*\*Issues Addressed:\*\* F-06

\- \*\*Changes Made:\*\*

&#x20; - Appended `public.cleanup\_old\_rate\_limits()` (`security definer`, `set search\_path = public`) to delete rate-limit entries older than 2 hours.

&#x20; - Revoked execution privileges from `public`, `anon`, and `authenticated`.



\### 3. `supabase-config.js`

\- \*\*Issues Addressed:\*\* F-04

\- \*\*Changes Made:\*\*

&#x20; - Pinned Supabase JS SDK CDN script to `@supabase/supabase-js@2.49.1`.

&#x20; - Added `script.crossOrigin = "anonymous"`.



\## Regression Verification

\- Re-ran `node --test tests/travel-calculations.test.mjs`: 11/11 passed.

