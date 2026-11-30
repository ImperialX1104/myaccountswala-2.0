# ⚡ MYACCOUNTSWALA 2.0
### THE ULTIMATE FINANCIAL COMMAND CENTRE FOR INDIAN BUSINESSES

<div align="center">

# 💸 THINK BIGGER. CALCULATE SMARTER. GROW FASTER. 💸

**A new-age financial and tax-tools platform by IMPERIAL TECHNOLOGIES.**

![Version](https://img.shields.io/badge/VERSION-2.0-8B5CF6?style=for-the-badge&logo=github&logoColor=white)
![Market](https://img.shields.io/badge/MARKET-INDIA-FF6B35?style=for-the-badge)
![Frontend](https://img.shields.io/badge/FRONTEND-HTML%20%7C%20CSS%20%7C%20JS-06B6D4?style=for-the-badge)
![Hosting](https://img.shields.io/badge/HOSTING-GITHUB%20PAGES-22C55E?style=for-the-badge&logo=github)
![Backend](https://img.shields.io/badge/BACKEND-SUPABASE-3ECF8E?style=for-the-badge&logo=supabase)

<br>

### 🌐 [LAUNCH MYACCOUNTSWALA](https://imperialx1104.github.io/myaccountswala-2.0/)

### 💻 [EXPLORE THE SOURCE CODE](https://github.com/ImperialX1104/myaccountswala-2.0/)

### 🏢 [IMPERIAL TECHNOLOGIES](https://github.com/ImperialX1104)

</div>

---

# 🔥 THE VISION

**Financial management shouldn't feel like fighting a hundred spreadsheets.**

MyAccountsWala 2.0 is an India-focused financial tools platform designed to bring useful tax calculations, business utilities and financial workflows into one accessible digital experience.

Built under **Imperial Technologies**, the project aims to simplify financial tasks through a combination of practical tools, clean interfaces and scalable technology.

Our vision is bigger than calculators.

We want to build a unified digital ecosystem where businesses and professionals can manage financial workflows with greater clarity, confidence and control.

> **Less confusion. More control. Smarter business decisions.**

---

# 🚀 WHAT'S INSIDE?

| Module | Purpose |
|---|---|
| 🏠 Home | Main MyAccountsWala landing page |
| 🧾 GST Calculator | GST addition and inclusive calculations |
| 💼 Business Tax | Business taxation tools and information |
| 📊 Income Tax | Income-tax tools and information |
| 📑 TDS | TDS-related tools and information |
| 📅 Calendar | Calendar interface |
| 📈 Profitability | Booking revenue, cost, profit and margin calculations |
| 📩 Lead Capture | Enquiry submission through Supabase configuration |

*Feature availability and calculation coverage depend on the current implementation. Refer to the actual application before relying on a particular workflow.*

---

# 💥 THE TOOLKIT

## 🧮 GST CALCULATOR

Calculate GST without unnecessary complexity.

Current JavaScript functionality includes:

- Add GST calculation mode.
- GST-inclusive calculation mode.
- GST amount calculation.
- Final amount calculation.
- Indian currency formatting.

## 📊 BUSINESS PROFITABILITY

Understand the numbers behind your business.

The existing profitability calculator supports:

- Traveller count.
- Price per traveller.
- Total revenue.
- Total cost.
- Profit calculation.
- Profit-margin calculation.

## 📩 SMART ENQUIRY SYSTEM

The website includes a lead form configured to submit enquiry information to Supabase.

The configured lead fields include:

- Name
- Email
- Phone
- Business type
- Topic
- Message
- Consent
- Source page

Database permissions, SDK initialization and successful end-to-end submissions must be verified before relying on this feature in production.

---

# 🎨 DESIGN PHILOSOPHY

We don't believe financial tools need to look boring.

MyAccountsWala is being developed around a design philosophy that combines:

- ⚡ Bold visual identity
- 💎 Premium fintech aesthetics
- 🎯 Clear information hierarchy
- 📱 Responsive layouts
- 🧠 Practical user experiences
- 🚀 Fast and lightweight interfaces

**The objective:** Make financial utilities feel like a modern digital product rather than an outdated spreadsheet.

---

# 🧬 TECHNOLOGY STACK

<div align="center">

| TECHNOLOGY | ROLE |
|---|---|
| HTML5 | Application structure |
| CSS3 | Visual design and responsiveness |
| JavaScript | Application logic and interactions |
| Supabase | Backend service and lead database integration |
| GitHub | Source control |
| GitHub Pages | Static website hosting |

</div>

### WHY THIS STACK?

The current release uses a lightweight static architecture.

This allows the project to be deployed without a complex build pipeline, while retaining the option to expand its backend and application architecture as requirements evolve.

No unnecessary framework migration. No unnecessary infrastructure expenses.

**Build intelligently. Scale when necessary.**

---

# 📁 PROJECT ARCHITECTURE

```text
myaccountswala-2.0/
│
├── index.html
│
├── business-tax.html
├── calendar.html
├── gst.html
├── income-tax.html
├── tds.html
│
├── style.css
├── site.js
├── script.js
│
├── supabase-config.js
├── supabase-leads.sql
│
├── README.md
└── .gitignore
```

**Important:** `script.js` is retained from the earlier GitHub Pages project. Inspect its usage before modifying or deleting it.

---

# ⚙️ GETTING STARTED

## Requirements

- Windows, macOS or Linux
- A modern browser
- Git (optional, for cloning)
- Internet access for external dependencies and Supabase functionality

## Clone the repository

```powershell
git clone https://github.com/ImperialX1104/myaccountswala-2.0.git
```

```powershell
cd myaccountswala-2.0
```

## Open the website

On Windows:

```powershell
Start-Process .\index.html
```

Alternatively, open `index.html` directly in your browser.

The current static frontend does not require a Node.js build process.

---

# 🔐 SECURITY FIRST

Security is not an optional feature.

The project uses Supabase for backend integration. Any production expansion must be supported by appropriate database security and access controls.

### Security principles

- Never expose service-role keys in frontend code.
- Never commit private API keys or database credentials.
- Use Row Level Security (RLS) wherever applicable.
- Validate all user-submitted data.
- Protect customer information.
- Restrict database permissions to the minimum required.
- Review third-party dependencies.
- Use HTTPS.
- Avoid exposing sensitive financial information.

### Supabase configuration

The browser configuration uses a Supabase publishable key.

Publishable keys are intended for frontend use, but they do not replace database security.

The actual database schema, RLS policies and lead-submission functionality must be verified before production use.

---

# 🌍 LIVE DEPLOYMENT

## Current hosting

**Platform:** GitHub Pages

**Repository:**  
https://github.com/ImperialX1104/myaccountswala-2.0/

**Branch:** `main`

**Publishing directory:** `/`

### 🚀 CURRENT PUBLIC PREVIEW

https://imperialx1104.github.io/myaccountswala-2.0/

## Custom domain

**Target domain:** https://myaccountswala.com

<sub>Custom-domain DNS configuration and HTTPS verification are pending. The GitHub Pages URL remains the current public deployment address.</sub>

The domain currently uses these nameservers:

```text
cloudohio-ns1.serversfarm.com
cloudohio-ns2.serversfarm.com
```

DNS changes must preserve existing email routing, including MX, SPF, DKIM and DMARC records.

Custom-domain activation will be considered complete only after DNS resolution, GitHub domain verification and HTTPS have been tested.

---

# 🛣️ THE ROADMAP — WHAT'S NEXT?

MyAccountsWala 2.0 is an evolving product.

The following are development priorities, not claims of already completed functionality.

## PHASE 01 — FOUNDATION

- [x] Establish GitHub repository.
- [x] Publish the current static website.
- [x] Preserve existing repository history.
- [x] Configure GitHub Pages.
- [ ] Verify all pages and navigation.
- [ ] Verify responsive layouts.
- [ ] Complete calculator regression testing.

## PHASE 02 — BACKEND & SECURITY

- [ ] Verify Supabase SDK initialization.
- [ ] Audit lead database schema.
- [ ] Review RLS policies.
- [ ] Test lead submission end-to-end.
- [ ] Improve input validation.
- [ ] Add appropriate spam protection.
- [ ] Review privacy and data-handling requirements.

## PHASE 03 — DOMAIN & PRODUCTION

- [ ] Connect `myaccountswala.com`.
- [ ] Verify DNS configuration.
- [ ] Enable HTTPS.
- [ ] Verify canonical domain behaviour.
- [ ] Complete production deployment QA.

## PHASE 04 — PRODUCT EXPANSION

Potential future development:

- [ ] Advanced GST tools.
- [ ] Advanced income-tax calculators.
- [ ] Business financial dashboards.
- [ ] Income and expense management.
- [ ] Invoice and billing workflows.
- [ ] Financial reports.
- [ ] Business profitability analytics.
- [ ] Secure user authentication.
- [ ] Customer dashboards.
- [ ] AI-assisted financial insights.

---

# ⚠️ IMPORTANT DISCLAIMER

MyAccountsWala is an independent financial-tools project developed by Imperial Technologies.

It is not an official government website, tax department or statutory filing portal.

Calculations and information are intended for general assistance. Tax rates, financial-year rules and statutory requirements may change.

Always verify important financial and tax decisions against current official government guidance or a qualified professional.

---

# 🤝 DEVELOPMENT PRINCIPLES

Every contribution and update should follow these principles:

1. Inspect the latest source code before making changes.
2. Preserve existing working functionality.
3. Maintain consistent design across pages.
4. Avoid unnecessary architectural changes.
5. Validate calculations and user inputs.
6. Protect customer and business information.
7. Test changes before deployment.
8. Never commit credentials or private data.
9. Document implemented functionality accurately.

---

# 🏢 OWNERSHIP & PROJECT INFORMATION

| Detail | Information |
|---|---|
| Product | MyAccountsWala 2.0 |
| Owner | Imperial Technologies |
| Industry | Financial Technology / Business Tools |
| Primary Market | India |
| Repository | ImperialX1104/myaccountswala-2.0 |
| Hosting | GitHub Pages |
| Backend Service | Supabase |
| Target Domain | myaccountswala.com |

---

<div align="center">

# ⚡ IMPERIAL TECHNOLOGIES ⚡

## WE DON'T JUST BUILD TOOLS.
## WE BUILD BETTER WAYS TO WORK.

**MYACCOUNTSWALA 2.0**

### 💸 CALCULATE. CONTROL. CONQUER. 💸

[![GitHub](https://img.shields.io/badge/GITHUB-EXPLORE%20PROJECT-181717?style=for-the-badge&logo=github)](https://github.com/ImperialX1104/myaccountswala-2.0/)

<sub>Built with ambition by Imperial Technologies.</sub>

</div>
