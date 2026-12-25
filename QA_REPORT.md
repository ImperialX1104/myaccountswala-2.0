\# Functional QA Report — MyAccountsWala 2.0



\## 1. Automated Unit Testing

\- \*\*Command:\*\* `node --test tests/travel-calculations.test.mjs`

\- \*\*Result:\*\* 11 passed, 0 failed, 0 skipped (144.089ms)

\- \*\*Verified Behaviors:\*\*

&#x20; - Package costing (fixed + per-person)

&#x20; - Markup vs. margin calculation

&#x20; - Commission base calculation and integer transaction count check

&#x20; - Break-even rounding to whole travellers and non-positive contribution rejection

&#x20; - Non-negative refund floor

&#x20; - FX settlement difference calculation

&#x20; - Supplier balance reconciliation

&#x20; - Daily expense multiplication

&#x20; - Rejection of negative and invalid quantity inputs



\## 2. Static \& Code-Level Checks

\- \*\*Secret Scan (`main` \& `final-website`):\*\* No hardcoded `service\_role` keys, `RESEND\_API\_KEY` values, or JWTs found. Matches in `index.ts`, `DEPLOYMENT-GUIDE.md`, `README.md`, and `SECURITY.md` were environment variable/documentation references only.

\- \*\*DOM Safety (`site.js`, `travel-tools.js`):\*\* Both active scripts use `textContent` instead of `innerHTML`.

\- \*\*Dead Code:\*\* `script.js` is not referenced by any `.html` file on `final-website`.



\## 3. Not Run / Blocked in This Environment

The following require a local Playwright setup, staging Supabase environment, or authorized test mailbox:

\- Multi-browser visual \& responsive checks (Chromium, Firefox, WebKit across desktop/tablet/mobile)

\- End-to-end form submission matrix (empty, invalid email/phone, oversized, XSS payloads, repeated submissions, network interruption)

\- Live Resend email receipt verification



## 4. Static Source Audit — 2026-12-25 (Read-only)

Scope: the 12 requested HTML files on `final-website`, fetched from GitHub and inspected without changing production.

- **Page inventory:** all 12 requested files exist.
- **Document metadata:** all 12 have a non-empty title, meta description, canonical URL, and exactly one H1.
- **Internal navigation:** 0 broken relative-page links and 0 broken fragment links found across the 12-page set.
- **Duplicate IDs:** 0 duplicate IDs detected within the inspected pages.
- **Sitemap:** 12 entries; all 12 requested pages are represented, with no unexpected sitemap paths in this scope.
- **robots.txt:** permits crawling and declares `https://myaccountswala.com/sitemap.xml`.
- **Image markup:** no `<img>` elements were found in the inspected pages; image-alt coverage is therefore not applicable to this source set.
- **Form markup:** the homepage contains one lead form with 10 labels; no forms were found on the other 11 pages.
- **Shared local assets:** pages reference `style.css` and `site.js`; the homepage additionally references `supabase-config.js`. This static pass did not fetch every asset over HTTP or verify browser loading.

### Not executed — do not treat as passed

Playwright functional/browser testing (Chromium, Firefox, WebKit), live responsive rendering, browser console/network monitoring, form submission/security matrix, Lighthouse performance/SEO/accessibility audits, WAVE, and WCAG 2.2 AA evaluation were **not executed**. The available GitHub repository access in this session provides source retrieval and branch writes, not a local browser/runtime or Lighthouse runner. No scores or browser-pass claims are asserted.

### Static findings requiring follow-up

- `site.js` still logs the raw caught exception using `console.error("Enquiry submission error", error)`. Replace with a fixed, non-sensitive diagnostic message or a sanitized error category; do not log submitted form values, response bodies, tokens, or provider errors.
- The enquiry handler uses browser `crypto.randomUUID()` to create the idempotency key. Verify support in the actual production browser matrix and over HTTPS; provide a safe fallback only if required.
- The homepage uses native browser validation and has a mobile navigation toggle. Keyboard, screen-reader, focus, zoom, and small-viewport behavior still require runtime testing.
- A source-level check cannot establish actual Core Web Vitals, rendered contrast, focus visibility, tap-target dimensions, or whether third-party scripts/assets load successfully.
