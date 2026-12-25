\# Security Audit — MyAccountsWala 2.0



\## 1. Scope \& Methodology

\- \*\*Repository:\*\* `https://github.com/ImperialX1104/myaccountswala-2.0/`

\- \*\*Hardening Branch:\*\* `security-hardening` (branched from `origin/final-website`, commit `edd6d3b`)

\- \*\*Live Target:\*\* `https://myaccountswala.com/` (GitHub Pages backup: `https://imperialx1104.github.io/myaccountswala-2.0/`)

\- \*\*Standards Referenced:\*\* OWASP WSTG, OWASP ASVS, OWASP Top 10

\- \*\*Assessment Type:\*\* Authorized white-box code review, secret scan, HTTP header inspection, and automated unit test verification. Destructive production testing and real customer email sends were excluded.



\## 2. Tested Assets

\- `supabase/config.toml`

\- `supabase-leads.sql`

\- `supabase-config.js`

\- `supabase/functions/submit-enquiry/index.ts`

\- `site.js`

\- `travel-tools.js`

\- `travel-calculations.mjs`

\- `tests/travel-calculations.test.mjs`

\- `script.js` (unreferenced legacy file)

\- Live HTTP HEAD response from `https://myaccountswala.com/`



\## 3. Summary of Findings



| ID | Severity | Affected Asset | Vulnerability / Issue | Retest Status |

|---|---|---|---|---|

| \*\*F-01\*\* | High (Functional/Security Gap) | `supabase/functions/submit-enquiry/index.ts` | Resend email delivery was not implemented; leads were saved with `delivery\_status: "recorded"` only. | Remediated in code (live email test pending Resend secrets) |

| \*\*F-02\*\* | Medium | `supabase/functions/submit-enquiry/index.ts` | Rate-limit IP lookup trusted leftmost `x-forwarded-for`, allowing bypass via spoofed headers. | Remediated in code (prefers `cf-connecting-ip` / `x-real-ip` / rightmost `x-forwarded-for`) |

| \*\*F-03\*\* | Medium | `supabase/functions/submit-enquiry/index.ts` | `clean()` did not strip ASCII control characters/CRLF or escape HTML for email bodies. | Remediated in code (`clean()`, `cleanMultiline()`, `escapeHtml()`) |

| \*\*F-04\*\* | Medium | `supabase-config.js` | Unpinned CDN import `@supabase/supabase-js@2` without `crossOrigin` or version pinning. | Remediated in code (pinned to `2.49.1` with `crossOrigin="anonymous"`) |

| \*\*F-05\*\* | Low | `supabase/functions/submit-enquiry/index.ts` | Single-origin CORS config lacked `Vary: Origin` and did not support comma-separated backup origins. | Remediated in code (`ALLOWED\_ORIGINS` list + `Vary: Origin`) |

| \*\*F-06\*\* | Low | `supabase-leads.sql` | No TTL cleanup function for `website\_lead\_rate\_limits`. | Remediated in SQL (`cleanup\_old\_rate\_limits()`, revoked from public/anon/authenticated) |

| \*\*F-07\*\* | Informational | `supabase-config.js` | `sb\_publishable\_\_...` key present in frontend. Confirmed as Supabase publishable key format (safe with strict RLS). | Accepted |

| \*\*F-08\*\* | Informational | `script.js` | Three `.innerHTML` sinks found in legacy `script.js`, but zero HTML pages on `final-website` reference it. | Accepted (candidate for deletion) |

| \*\*F-09\*\* | Low | `site.js` | `console.error("Enquiry submission error", error)` logs full error object to browser console. | Open (minor hardening recommended) |

| \*\*F-10\*\* | Medium (Platform Limitation) | GitHub Pages / RVH Cloud | Live response lacks `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options`. | Open (requires CDN/reverse-proxy header configuration) |



\## 4. Residual Risks \& External Blockers

\- Live Supabase RLS verification requires authenticated access to the Supabase dashboard/CLI.

\- Live Resend email delivery requires `RESEND\_API\_KEY` and `RESEND\_FROM` configured as Supabase Edge Function secrets and a verified sender domain.

\- HTTP security headers cannot be set natively on raw GitHub Pages and require a reverse proxy/CDN or edge worker in front of RVH Cloud DNS.

