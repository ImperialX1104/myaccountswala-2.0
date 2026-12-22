# MyAccountsWala 3.0 setup

This is a static Indian accounting knowledge and professional consultancy website, with travel business accounting as its specialist subject. It is not accounting software or a calculator-led application.

## Local preview

1. Extract the project.
2. Open `index.html`, or serve the directory using a local static HTTP server.
3. Run `node --test tests/*.test.mjs` to execute the retained legacy calculation-module tests.

## Pages

See [`README.md`](README.md) for the complete page map, knowledge architecture, design tokens and maintenance guidance.

## Enquiry integration

The homepage enquiry form requires a configured Supabase project, the SQL in `supabase-leads.sql`, the browser publishable/anon key, server-only Edge Function secrets and a verified Resend sender. Follow the steps in [`README.md`](README.md) and [`DEPLOYMENT-GUIDE.md`](DEPLOYMENT-GUIDE.md).

The enquiry flow has not been live-tested in this source update. Do not represent it as operational until a controlled test confirms database persistence and delivery to both configured recipient inboxes.

## Production

See [`COMPLETION-REPORT.md`](COMPLETION-REPORT.md) for verified checks and outstanding work. See [`SECURITY.md`](SECURITY.md) for security and privacy considerations. No deployment or DNS changes are included.
