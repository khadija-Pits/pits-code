# PITS Data Recovery – web

A coded rebuild of pitsdatarecovery.com (formerly WordPress/Elementor). It is
currently a 5-page demo. The same codebase will later serve .com, .co.uk, .ca,
.de and .az; only English (.com) is built.

Also read `AGENTS.md`, which Next.js generates: Next 16 has breaking changes,
and the docs are in `node_modules/next/dist/docs/`.

## Stack
- Next.js 16 (App Router, Turbopack, `cacheComponents` + `partialPrefetching`), TypeScript strict
- Tailwind CSS 4 (tokens in `src/app/(frontend)/globals.css`) + shadcn/ui (`components.json`)
- Payload CMS 3 in the same app (`/admin`, `/api`), Postgres on Neon
- next-intl, `[locale]` routing, `localePrefix: 'as-needed'` (no `/en` in URLs)
- Forms: Server Actions + Zod + React Hook Form, Cloudflare Turnstile, Resend (mocked without a key)
- Node: `^22.23.5 || ^24.22.3 || >=26.13.1` (Payload's engine requirement)

## Scope of the demo
Five public pages are generated, and nothing else:
`/`, `/services/hard-drive-recovery/`, `/about/`, `/locations/`, `/request-help/`.
- No state or city pages are generated. Locations data exists only for the state grid on `/locations/`.
- A link to any page we haven't built has an **empty href** and renders as plain text, not as `<a>`.
  Never invent internal URLs. When a page gets built, set its href in Navigation (admin or seed).

## URLs
These match the live site exactly, and every URL has a trailing slash (`trailingSlash: true`).
- Services: `/services/<slug>/`
- States (future): `/locations/<state>/`; DC is `/locations/washington-dc/`
- Cities (future): `/locations/<state>/data-recovery-<city>/`, with the full segment stored in `slug`

## Rendering rules
- Every public page is static (SSG). Never read `cookies()`, `headers()` or `searchParams` in public pages.
- Payload data is read through the getters in `src/lib/payload-data.ts`, which use `'use cache'` +
  `cacheLife('max')` + `cacheTag(...)`. Pages never call Payload directly.
- Payload `afterChange`/`afterDelete` hooks call `revalidateTag` with the tags in `tags`, so an
  admin edit refreshes only the affected pages. Seeds and bulk jobs pass `context.disableRevalidate`.
- The only dynamic parts are the lead form (Server Action), the Locations search (client-side
  filter) and Reviews "Load More" (client fetch from `/api/reviews`).
- Header, footer and every phone CTA read the phone number from SiteSettings. Build `tel:` links with `telHref()`.

## Content
- Copy for Home, About and the service pages lives in typed files in `src/content/en/`.
  One service template renders every service from its data file.
- SiteSettings, Navigation, Locations, Reviews and Leads live in Payload.
- UI strings (labels, buttons) go in `messages/en.json`.
- Device types come from one list, `src/lib/devices.ts` (form, Reviews, Leads).

## Styling
- Use the token utilities (`bg-brand-red`, `text-ink`, `text-muted`, `bg-brand-navy`, `rounded-card`,
  `container-site`, `bg-hero-dark`, ...). Don't hard-code hex values in components.
- Font: Open Sans via `next/font` (400/600/700), exposed as `--font-open-sans`.
- Tailwind CSS is imported only in the frontend layout. Payload admin styles stay separate
  (`src/app/(payload)/custom.scss`).

## Images
- Static images live in `public/images/<area>/...`. Placeholders are generated at their final
  paths by `npm run images:placeholders` (manifest in `scripts/make-placeholders.mjs`).
  To use a real image, drop the file in at the same path. The script never overwrites a file without `--force`.
- Logo, favicons and certification badges are the real assets from the live site.
- Always use `next/image` with width/height (or `fill` + `sizes`). Only the LCP image gets `priority`.

## Quality bar
- Lighthouse mobile 95+ on every page, with no layout shift. Load Turnstile only on form interaction, and use
  a facade for YouTube.
- Semantic HTML, a label for every input, visible focus states, alt text on all content images.
- SEO: `generateMetadata` + canonical on every page, plus `sitemap.ts` and `robots.ts`. JSON-LD: Organization
  everywhere, BreadcrumbList, FAQPage where there are FAQs, LocalBusiness on city pages (future).
  **No AggregateRating markup.**

## Database
- Schema changes go through migrations: change the config, run `npm run migrate:create -- <name>`,
  then `npm run migrate`. `push` is off.
- After a schema change, also run `npm run generate:types` (and `generate:importmap` if admin components changed).
- `npm run seed` is idempotent (it upserts by slug or name).

## Commands
- `npm run dev`: dev server on :3000
- `npm run build`: production build (check that public routes show ○ Static)
- `npm run typecheck`, `npm run lint`

## Workflow
The build happens in steps, and we stop after each one for review: setup + Payload + seed → admin
→ layout → Home → Service template → Locations → About → Request Help (with Leads).
