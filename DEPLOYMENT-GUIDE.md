# Deployment Guide — MyAccountsWala

## 1. Hosting model

The site is a static HTML/CSS/JavaScript project. It does not require a Node build, frontend framework, server-side rendering or database-backed page rendering. Preserve the existing static hosting setup unless the site owner approves a change.

The included `CNAME` identifies `myaccountswala.com`. Do not change DNS, domain settings or hosting configuration as part of a source update.

## 2. Files to publish

Publish the complete website root, including:

- All `.html` pages.
- `style.css` and `site.js`.
- `sitemap.xml` and `robots.txt`.
- `CNAME`.
- Supabase SQL and Edge Function source for deployment/reference.
- Supporting documentation.

Do not publish private credentials or local environment files. The current browser configuration contains placeholders and the enquiry integration will not function until configured.

## 3. Pre-deployment checks

1. Extract the complete ZIP into a clean directory.
2. Confirm all pages, CSS, JavaScript, sitemap and robots files exist.
3. Run `node --test tests/*.test.mjs`.
4. Run the JavaScript syntax checks in `README.md`.
5. Check every page at desktop and mobile widths.
6. Test internal links, anchors, keyboard navigation and the enquiry form.
7. Confirm the canonical domain and HTTPS configuration at the host.
8. Confirm that no service-role key, Resend key or other secret is present in public files.

## 4. Supabase enquiry setup

1. Confirm the correct Supabase project with the site owner.
2. Run `supabase-leads.sql` in that project's SQL editor.
3. Set the project URL and publishable/anon key in `supabase-config.js`.
4. Configure Edge Function secrets listed in `README.md`.
5. Verify the sender domain in Resend.
6. Set `ALLOWED_ORIGIN` to the exact live origin.
7. Deploy the `submit-enquiry` function.
8. Submit a controlled test enquiry and verify the stored lead, delivery status, provider event and both recipient inboxes.

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` or `RATE_LIMIT_SALT` in browser code.

## 5. Search engine setup

After the site is live:

- Submit `https://myaccountswala.com/sitemap.xml` in Google Search Console.
- Verify canonical URLs and indexing directives.
- Inspect representative pages and structured data.
- Monitor crawl errors, duplicate canonical reports and mobile usability.
- Update the sitemap when indexable pages change.

Do not claim ranking improvements from metadata changes alone.

## 6. Rollback

Keep the original ZIP and the currently deployed website backup separately. If a release causes a production issue, restore the previously verified deployment artifact using the hosting provider's normal rollback process. Do not overwrite the only copy of the original source.

## 7. External dependencies and limits

- Supabase project credentials and database state are external.
- Resend account, sender verification and inbox delivery are external.
- DNS, SSL and hosting settings are external.
- The compliance calendar is editorial guidance, not a live due-date integration.
- A successful static source check does not prove production delivery or browser compatibility.
