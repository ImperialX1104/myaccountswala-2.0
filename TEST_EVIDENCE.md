\# Test Evidence — MyAccountsWala 2.0



\## 1. Git Branch \& Diff Discovery

\- `git branch -a`:

&#x20; - `main` (`022e6ab Create CNAME`)

&#x20; - `remotes/origin/final-website` (`edd6d3b Publish current MyAccountsWala website`)

\- `git diff --stat main origin/final-website`: 29 files changed, 1634 insertions(+), 975 deletions(-)



\## 2. Live HTTP HEAD Check

\- Target: `https://myaccountswala.com/`

\- Observed: `Content-Length: 17121`, `Server: GitHub.com`, `Access-Control-Allow-Origin: \*`, `Last-Modified: Tue, 22 Dec 2026 19:52:43 GMT`

\- Missing security headers: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`



\## 3. Secret Scan (`final-website`)

\- Command: `Select-String -Pattern 'service\_role|RESEND\_API\_KEY|re\_\[A-Za-z0-9\_]{20,}|eyJ\[A-Za-z0-9\_-]{10,}|SUPABASE\_SERVICE\_ROLE'`

\- Matches (variable/doc names only, no secret values):

&#x20; - `supabase/functions/submit-enquiry/index.ts` (line 43)

&#x20; - `DEPLOYMENT-GUIDE.md` (line 44)

&#x20; - `README.md` (lines 104, 105)

&#x20; - `SECURITY.md` (line 6)



\## 4. Unsafe DOM Sink Scan (`final-website`)

\- Matches found only in unreferenced legacy file `script.js`:

&#x20; - Line 291: `calculatorContent.innerHTML = markup;`

&#x20; - Line 297: `$("#resultLines").innerHTML = lines.map(...)`

&#x20; - Line 439: `$("#printArea").innerHTML = ...` (uses `escapeHTML()` on user inputs)

\- Zero HTML files reference `script.js`.



\## 5. Automated Unit Test Run

\- Command: `node --test tests/travel-calculations.test.mjs`

\- Output: `tests 11 | suites 0 | pass 11 | fail 0 | cancelled 0 | skipped 0 | todo 0 | duration\_ms 144.089`



## 6. Static Source Audit — 2026-12-25

Branch inspected: `final-website`. Inspection used GitHub file contents; no production files were modified.

- Requested HTML files found: 12/12.
- Each inspected page: title present, description present, canonical URL present, exactly one H1.
- Internal relative links and fragment targets: 0 broken references across the 12-page set.
- Duplicate HTML IDs: 0 detected across individual pages.
- Sitemap: 12 URLs; includes all 12 requested pages.
- robots.txt: `Allow: /` and sitemap declaration present.
- Images: 0 `<img>` tags in these 12 HTML pages.
- Forms: one homepage lead form; 10 label elements.
- Browser runtime, network requests, CSS rendering, external-link destinations, and actual HTTP status of every referenced asset were not tested.

## 7. Live Edge Function Evidence — Handoff Record

The following results are recorded from the project-owner handoff supplied for this audit; they were **not independently re-run in this session**:

| Request condition | Reported result |
|---|---:|
| Missing `apikey` with `verify_jwt = true` | 401 |
| Disallowed origin `https://evil.example` | 403 |
| Allowed origin `https://myaccountswala.com` with empty JSON body | 400 |
| RLS on `public.website_leads` | `rowsecurity = true` |
| RLS on `public.website_lead_rate_limits` | `rowsecurity = true` |

## 8. Outstanding Runtime Evidence

No Playwright, Lighthouse, WAVE, or WCAG 2.2 AA runtime result was generated in this session. No performance score, Core Web Vitals value, browser console result, or real form/email delivery result should be inferred from the static source checks above.
