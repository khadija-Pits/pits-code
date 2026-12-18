# PITS Data Recovery – coded demo: final report

Date: 2026-12-18. Production build (`npm run build` + `next start`), Lighthouse 13.9 mobile (default throttling), local machine.

## Pages

| Page | URL | Build output |
|---|---|---|
| Home | `/` | ○ Static |
| Hard Drive Recovery | `/services/hard-drive-recovery/` | ○ Static |
| Locations | `/locations/` | ○ Static |
| About | `/about/` | ○ Static |
| Request Help | `/request-help/` | ○ Static |
| Sitemap / robots | `/sitemap.xml`, `/robots.txt` | ○ Static |

Unknown URLs (including unknown `/services/<slug>/`) return a real **404** with a branded page.

## Lighthouse (mobile)

| Page | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 99 | 100 | 100 | 100 | 1.2 s | 0 | 140 ms |
| Hard Drive Recovery | 100 | 100 | 100 | 100 | 1.2 s | 0 | 60 ms |
| Locations | 100 | 100 | 100 | 100 | 1.1 s | 0 | 40 ms |
| About | 100 | 100 | 100 | 100 | 1.1 s | 0 | 40 ms |
| Request Help | 100 | 100 | 100 | 100 | 1.1 s | 0 | 40 ms |

SEO was measured with `ALLOW_INDEXING=true`, as on the live domain. Without it, `robots.txt` blocks
all crawlers on purpose (dev, preview and demo deployments), and Lighthouse reports SEO 69 for that reason only.

Fixed during this pass: the Hard Drive page's logo-pager dots were 12px touch targets; they are now 24px.

Note: scores are from a local machine against a local server. Expect slightly different numbers on the
hosted deployment (network, CDN, real images instead of placeholders).

## What works

- Admin at `/admin` (Payload): branded login, roles admin/editor, Site Settings, Navigation, Locations,
  Reviews, Leads (new / contacted / closed), Media, Users, dashboard with the latest leads.
- Header, footer and every phone button read the phone number from Site Settings.
- An admin edit refreshes only the affected pages (cache tags + revalidation hooks).
- Lead form (one component, used on Home, the service page, Locations, About and Request Help):
  validation in the browser and on the server, Cloudflare Turnstile loaded only when someone starts
  filling the form, honeypot, every submission saved as a Lead and emailed (email is mocked until a
  Resend key is set; the result is stored on the lead).
- Reviews "Load More" (Google reviews from Payload; the service page shows only that device type).
- Locations: search by state name or code, entirely in the browser.
- Videos (YouTube and customer stories) and the About locator map load only on click.
- Structured data: Organization on every page; WebSite (Home); Service (Hard Drive); AboutPage (About);
  BreadcrumbList on every page except Home; FAQPage where there are FAQs. No AggregateRating anywhere.

## Differences from the live site

### Whole site
- **Images are placeholders** (grey boxes with their size), generated at their final paths in
  `public/images/`. Drop a real file at the same path to replace one. The logo, favicons, certification
  badges and the 12 brand logos are the real assets.
- **Links to pages we have not built render as plain text**, not as links (services other than
  Hard Drive, states, blog posts, legal pages, certifications, reviews, partnership program…).
- **Visible breadcrumbs** were added on every page except Home; the live site has none.
- **No AggregateRating / Product markup** (the live service page has it). The visible "4.9" rating
  text is kept.
- **Header search box** ("Type to start searching…") is not built.
- **"Download App" password modal** in the footer is not built.
- **Reviews**: 10 reviews taken from the live site, seeded in Payload.

### Home
- Same sections and copy. Images are placeholders.

### Hard Drive Recovery
- Brand logos page through 6 at a time (arrows on desktop, dots on mobile) instead of the live
  auto-scrolling carousel.
- Reviews are filtered to hard-drive and external-drive reviews; the live page shows all reviews.
- The "rated 4.9 based on 4049 reviews" line and its markup are left out.
- Drive-type cards, failure cards and blog cards show their text, but their links are plain text.

### Locations
- **Search box added** above the state grid (asked for in the brief; the live page has none).
- State cards are plain text because state pages are not built. `stateHref()` in
  `src/content/en/locations.ts` turns all 51 into links when they are.
- Two columns on mobile instead of one, so the list is shorter.

### About
- The **locator map** shows an image and a "Show interactive map" button; the live page loads the
  third-party map immediately. A "Browse locations by state" link to `/locations/` was added under it.
- The **"Verify Your Data"** section is not built (it is in the live page's code but hidden).
- "Learn About Our Services" and "Certifications Page" are plain text.

### Request Help
- Same layout and copy. Privacy Policy and Terms in the consent text are plain text.

## Before going live

- Set `RESEND_API_KEY`, `LEADS_EMAIL_TO`, `LEADS_EMAIL_FROM` so leads are actually emailed.
- Replace the Turnstile test keys with real ones.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain (canonicals, sitemap and structured data use it) and
  `ALLOW_INDEXING=true` only on that domain.
- Move Payload media uploads to S3-compatible storage (the local `media/` folder does not survive
  serverless deploys).
- Reset the `neondb_owner` database password (it was shared in chat during setup) and use the
  Neon `production` branch only from the deployed app.
- Delete the `[TEST]` leads from the dev database.
