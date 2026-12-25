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

