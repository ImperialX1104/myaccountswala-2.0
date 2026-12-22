# Security and privacy notes

## Public and server-side credentials

- Browser code may contain only the Supabase publishable/anon key and project URL.
- Never place `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY` or `RATE_LIMIT_SALT` in client files, HTML, public repositories or the website ZIP.
- The Supabase lead table has row-level security enabled and public table access revoked in the supplied SQL. Verify the effective policies and grants in the target project before launch.

## Enquiry handling

- The Edge Function validates input, requires consent, applies a basic per-IP hourly limit, stores the enquiry server-side and attempts email delivery through Resend.
- The rate limiter uses a basic count/insert pattern; it is not an atomic high-volume abuse control. Upgrade it and consider CAPTCHA/Turnstile before a broad public launch.
- Configure `ALLOWED_ORIGIN` to the exact production origin and verify the sender domain with Resend.
- Email is not verified until a real test confirms the database record, provider delivery event and both To/CC inbox receipts.

## Privacy and data governance

- The form collects personal contact details and enquiry content. Publish a clear privacy notice before production use.
- The site owner must define the lawful purpose, retention period, authorised staff access, deletion process and any applicable processor arrangements for Supabase and Resend.
- Do not request PAN, Aadhaar, bank credentials or confidential tax documents through the public form.
- Restrict staff access to stored enquiries and ensure operational backups and deletion procedures align with the published policy.

## Scope

The website is a static educational and consultancy-enquiry platform. It is not a financial ledger, tax filing service or booking-management application. No independent penetration test or production security assessment has been completed for this source archive.
