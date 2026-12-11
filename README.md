<div align="center">

# Allied Plumbing, Heating & Air Conditioning

**Production marketing and lead-generation platform for a British Columbia mechanical contractor.**

[![Live site](https://img.shields.io/badge/live-alliedplumbing.ca-D62828?style=for-the-badge)](https://www.alliedplumbing.ca/)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?logo=cloudflare&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Apps_Script-4285F4?logo=google&logoColor=white)

**[www.alliedplumbing.ca →](https://www.alliedplumbing.ca/)**

<img src="docs/screenshots/allied-desktop.jpg" alt="Allied Plumbing home page" width="100%" />

</div>

---

## Overview

Allied Plumbing is a commercial and residential mechanical contractor (plumbing, heating, HVAC, boilers, preventive maintenance) serving British Columbia. This repository is the company's public website: the main channel for quote requests, emergency calls, project references and hiring.

The site is built like a product, not a brochure. Every route is prerendered for search engines, every form has a server-side backend with file validation and retention rules, analytics are consent-gated, and each release is checked against production by an automated script.

## Highlights

| | |
|---|---|
| **51 prerendered routes** | React SSR at build time produces static HTML with a title, canonical, meta description and structured data for each page. The sitemap comes from the same route list, with `lastmod` taken from each content file's last commit. |
| **One native enquiry form** | A single React form branches by enquiry type (quote, service call, maintenance, tender, other) and posts to a Google Apps Script backend: dedupe by idempotency key, human-readable reference numbers, attachments in a private Drive with 90/180-day retention. Careers keeps its own résumé flow. |
| **Server-side file checks** | Quote accepts up to 4 PDF/JPG/PNG (10 MB total); Careers accepts one PDF up to 5 MB. Count, size, extension, MIME type and file signature are verified. |
| **Privacy-first analytics** | Consent Mode v2 defaults to denied; GA4 loads only after an explicit opt-in, and then on idle. Lead, call and email events carry only parameters on an allowlist — a name, email or file name cannot reach a report. |
| **Performance** | Lighthouse on the four baseline URLs: desktop 100 across performance, accessibility, SEO and best-practices; mobile performance 91–97 with accessibility, SEO and best-practices at 100. CLS 0 everywhere. |
| **Production verification** | `npm run test:production` checks every live route (HTTP status, title, canonical, prerendered h1), asset hashes against the local build, and the sitemap. |

## Screenshots

<table>
  <tr>
    <td width="70%"><img src="docs/screenshots/allied-services.jpg" alt="Services page" /></td>
    <td width="30%" rowspan="2"><img src="docs/screenshots/allied-mobile.jpg" alt="Mobile home page" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/allied-projects.jpg" alt="Projects page" /></td>
  </tr>
</table>

## What's on the site

- **Services**: residential plumbing, commercial and institutional plumbing, HVAC, boilers, preventive maintenance and 24/7 emergency response, each with its own landing page.
- **Projects**: case studies of school ventilation, boiler plant and residential heating work.
- **Get a quote / RFP**: structured request forms with drawing and photo uploads.
- **Careers**: open roles with a résumé upload flow.
- **Blog**: planning guides and editorial content for property managers and homeowners.

## Architecture

```
Browser ──► Cloudflare Pages (static, prerendered HTML + hashed assets)
   │
   ├─► Cloudinary         images (f_auto, responsive sizes)
   ├─► GA4                only after consent
   └─► Google Apps Script forms backend
          ├─ validation, dedupe, reference numbers
          ├─ MailApp notifications
          └─ private Drive storage with scheduled cleanup
```

## Tech stack

- **Frontend:** React 19, TypeScript, React Router 7, Tailwind CSS, Framer Motion
- **Build:** Vite with an SSR prerender pass and sitemap generation
- **Backend:** Google Apps Script (`apps-script/`)
- **Hosting:** Cloudflare Pages, rebuilt from `main` on every merge; headers in `public/_headers`, redirects generated into `dist/_redirects`
- **Quality:** ESLint, Prettier, Node test runner (content, SEO, analytics, forms, Apps Script), a head check over every built page, a production check against the live site, and Lighthouse CI on every PR

## Getting started

```bash
npm install
npm run dev              # local dev server
npm run build            # type-check, build, prerender, sitemap
npm test                 # unit and content tests
npm run check:head       # every built page: one canonical, title, description, h1, valid JSON-LD
npm run test:production  # verify the live site against this build
npm run lighthouse       # performance budget (needs a build first)
```

Requires Node 18.17 – 22.

## Deployment

The site is hosted on **Cloudflare Pages**, project `alliedplumbing`, connected
to this GitHub repository. Every merge into `main` triggers a build there with
`npm run build`; there is nothing to deploy by hand and no deploy credentials in
the repository.

| Concern | Where it lives |
|---|---|
| Cache and security headers | `public/_headers`, copied into `dist/` by the build. Each `Cache-Control` override is preceded by `! Cache-Control`, because Cloudflare joins same-named headers with a comma instead of replacing them. |
| Redirects | `dist/_redirects`, generated by `src/scripts/generate-sitemap.mjs` during the build. Never written by hand. |
| Apex → `www` | A Cloudflare Dynamic Redirect rule (301), configured in the dashboard, not in this repository. |
| TLS | Cloudflare Universal SSL. |
| DNS and mail | Cloudflare. |

The site ran on AWS Amplify until December 2026; that account is closed and its
configuration has been removed from the repository.

## Project structure

```
src/
  pages/        route components (services, projects, careers, blog, quote)
  components/   shared UI, analytics consent, CTAs
  data/         projects, team, blog posts, SEO metadata (JSON)
  components/ui/    Button, shared by the enquiry form
  styles/tokens.css colour, type and motion tokens used by the form
  lib/          enquiry schema and transport, Cloudinary helper, schema.org
                builders, LCP preloads, analytics consent
  scripts/      sitemap generation, head check, production checks
  entry-server.tsx  SSR entry used for prerendering
apps-script/    Google Apps Script forms backend (doGet serves the careers
                form, doPost receives the native enquiry form)
tests/          automated tests
docs/           audits, performance reports, deployment notes
docs/audit/open-items.md   audit follow-up: what is done, what needs an answer
public/_headers  cache and security headers, read by Cloudflare Pages
lighthouserc.json  performance budget enforced in CI
```

## Audit follow-up

A full UX, performance, accessibility and conversion audit was carried out in
November 2026. Its non-visual tickets shipped — the native enquiry form,
structured data, the favicon, sitemap `lastmod`, titles and descriptions, cache
headers, the head check and CI. Its visual redesign was built and then rolled
back at Allied's request, so the original design is what you see — with four
defects that the rollback re-exposed fixed in place: three colour-contrast
failures and a heading that read "What We ProvideIn Our Services" on phones.

**[docs/audit/open-items.md](docs/audit/open-items.md)** tracks every ticket:
what shipped, what went back, what is waiting on information from Allied, and
the measured before/after.

---

<div align="center">

Designed and built by [@Martikk](https://github.com/Martikk) · Live at **[alliedplumbing.ca](https://www.alliedplumbing.ca/)**

</div>
