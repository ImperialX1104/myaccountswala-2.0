# MyAccountsWala — Indian Accounting Knowledge & Consultancy

MyAccountsWala is an India-focused accounting knowledge and professional consultancy platform. Its strongest subject focus is **travel business accounting**, including travel agencies, tour operators and destination-management workflows.

> **Product boundary:** This is a static educational website with a consultation enquiry integration. It is not accounting software, a booking-management system, a tax-return filing application or a live financial calculator platform.

## Product positioning

1. Knowledge platform first: beginner-friendly through advanced accounting and finance explanations.
2. Travel accounting speciality: booking lifecycle, advances, package costing, supplier settlement, commissions, refunds, foreign currency, GST considerations and management reporting.
3. Professional consultancy third: enquiry-led discussion of potential accounting, tax-support and travel-finance service areas. Availability and scope must be confirmed separately.

The website complements existing software workflows. Where educational context makes it useful, it may refer to TallyPrime for accounting and Computax for GST, TDS and income-tax work. These are third-party products; no ownership, sponsorship or official affiliation is claimed.

## Design system

The original dark navy / cyan / blue / purple visual identity is preserved. The existing CSS custom properties in `style.css` remain:

| Token | Value |
|---|---|
| `--bg` | `#0d1729` |
| `--bg2` | `#101c31` |
| `--surface` | `#14223a` |
| `--surface2` | `#182842` |
| `--border` | `#263954` |
| `--text` | `#f2f5ff` |
| `--muted` | `#a6b4cc` |
| `--cyan` | `#35d8f5` |
| `--blue` | `#5578f4` |
| `--purple` | `#795cff` |
| `--green` | `#52dfb0` |

New layouts reuse the original typography, surface, border, gradient and spacing language. No replacement framework or second design system has been introduced.

## Page architecture

| Page | Purpose |
|---|---|
| `index.html` | Knowledge-first homepage, travel accounting speciality, learning pathways, featured topics, FAQs and consultation form |
| `knowledge.html` | Beginner, intermediate and advanced accounting learning pathways |
| `accounting.html` | Accounting fundamentals, double entry, ledgers, trial balance, statements and controls |
| `travel-accounting.html` | Flagship travel agency and tour operator accounting guide |
| `calculators.html` | Preserved legacy URL, repurposed as a worked accounting examples hub |
| `gst.html` | GST concepts, registration, invoicing, ITC, returns and travel-sector considerations |
| `income-tax.html` | Income-tax concepts and the 2026 statutory transition |
| `tds.html` | TDS/TCS workflows and the Income-tax Act, 2025 transition |
| `business-tax.html` | Business bookkeeping, records, finance and controls |
| `calendar.html` | Compliance planning and official due-date verification guidance |
| `professional-services.html` | Potential professional support areas and consultation process |
| `about.html` | Platform purpose, travel accounting focus and editorial approach |

The old `calculators.html` address remains live and now serves educational worked examples. Its previous calculator UI and calculator module are no longer loaded by the page. Existing source files and tests are retained for traceability; they are not part of the current user-facing positioning.

## Local development

This project is a static HTML/CSS/JavaScript website. There is no frontend build step and no framework installation is required.

- Open `index.html` for a basic local preview.
- For more realistic local testing, serve the directory over HTTP using any static file server.
- Node.js 18+ is required only for the included Node test suite.

Run the existing tests from the project root:

```bash
node --test tests/*.test.mjs
```

Check JavaScript syntax:

```bash
node --check site.js
node --check script.js
node --check travel-tools.js
node --check travel-calculations.mjs
node --check supabase-config.js
```

`script.js` and `travel-tools.js` are retained legacy source files and are not loaded by the current HTML pages. The legacy travel calculation module and tests remain in the source archive for historical/reference continuity.

## Enquiry infrastructure

The homepage consultation form uses the existing Supabase Edge Function. The form submits to `submit-enquiry`; the Edge Function validates the request, records the lead using a server-side service-role key, and sends a notification email through Resend.

### Database

Run `supabase-leads.sql` in the intended Supabase project. It creates or updates the lead and rate-limit tables and enables row-level security. Public table access is revoked; the Edge Function performs database writes.

### Browser configuration

Set the actual project URL and publishable/anon key in `supabase-config.js`:

- `YOUR_SUPABASE_PROJECT_URL`
- `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY`

Only the publishable/anon key may be placed in browser code. Never put the service-role key, Resend key or rate-limit salt in a public file.

### Edge Function secrets

Configure these secrets in Supabase:

| Secret | Required | Purpose |
|---|---|---|
| `SUPABASE_URL` | Yes | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only database access |
| `RESEND_API_KEY` | Yes | Resend email API |
| `EMAIL_FROM` | Yes | Verified sender identity |
| `ENQUIRY_TO` | No | Defaults to `Rohit@travelqila.com` in the current function |
| `ENQUIRY_CC` | No | Defaults to `GST@myaccountswala.com` in the current function |
| `ALLOWED_ORIGIN` | No | Defaults to `https://myaccountswala.com`; configure exact production origin |
| `RATE_LIMIT_SALT` | Recommended | Separate random salt for IP-hash derivation |

Deploy after SQL and secrets are configured:

```bash
supabase functions deploy submit-enquiry
```

Then submit a real test enquiry and verify the database row, delivery status, Resend event and both recipient inboxes. The code returning provider acceptance is not proof of final inbox delivery. No live Supabase or Resend test has been performed as part of this ZIP update because project credentials and provider access were not supplied.

### Enquiry security and privacy notes

- The function stores contact details and enquiry text. Publish a suitable privacy notice and define access, retention and deletion procedures before launch.
- Do not request PAN, Aadhaar, bank credentials or confidential tax documents through the public form.
- The current IP rate limit is a basic count/insert implementation, not an atomic distributed rate limiter. Upgrade it and consider CAPTCHA/Turnstile before high-volume public launch.
- Confirm the allowed origin and sender-domain verification.
- Test duplicate submissions, validation failures, provider errors and rate-limit behaviour in the live Supabase environment.

## SEO and editorial governance

- Canonical host: `https://myaccountswala.com/` (also reflected by the existing `CNAME`).
- `sitemap.xml` contains the intended public HTML pages.
- `robots.txt` references the sitemap.
- Each indexable page has a unique title, meta description and canonical URL.
- Open Graph metadata is supplied; the homepage includes Organization and WebSite structured data, and the other pages use WebPage structured data.
- Internal navigation is shared across pages and active-page state is applied by `site.js`.
- No fabricated publication dates, review dates, ratings, testimonials, professional credentials or service guarantees are included.

Indian tax laws, forms, thresholds, rates and deadlines can change. Check the official source for the relevant tax period and taxpayer category before publishing updates. Primary reference portals include:

- Income Tax Department: https://www.incometax.gov.in/
- CBIC: https://www.cbic.gov.in/
- GST Portal: https://www.gst.gov.in/
- Ministry of Corporate Affairs: https://www.mca.gov.in/
- ICAI: https://www.icai.org/

The `calendar.html` page is a planning framework, not a live due-date feed. The Income-tax Act, 2025 transition content distinguishes the pre-April 2026 framework from Tax Year 2026–27 onward; confirm specific sections and forms against official guidance.

## Deployment

See [`DEPLOYMENT-GUIDE.md`](DEPLOYMENT-GUIDE.md) for static hosting and Supabase deployment steps. The repository includes a `CNAME` for `myaccountswala.com`; do not change DNS or domain configuration without the site owner's explicit approval.

## Documentation

- [`COMPLETION-REPORT.md`](COMPLETION-REPORT.md) — work completed, QA results and outstanding items.
- [`CONTENT-ROADMAP.md`](CONTENT-ROADMAP.md) — content architecture and publishing priorities.
- [`DEPLOYMENT-GUIDE.md`](DEPLOYMENT-GUIDE.md) — static site and enquiry deployment.
- [`SECURITY.md`](SECURITY.md) — security and privacy notes.
