# Global SEO & international growth — implementation notes

Date: 25 December 2026 · Scope: upgrade of the existing site. No existing page,
URL, API or behaviour was removed; the English site stays canonical at the root.

## Architecture in one paragraph

Everything SEO reads from one registry (`src/lib/seo-registry.ts`), fed by the
existing content data (templates, guides, countries, audiences, use cases) plus
the international registry (`src/lib/international.ts`). The sitemap index, the
hreflang cluster, the validation tests and the admin dashboard at `/app/seo`
all derive from it. New content gets canonicals, sitemap inclusion, breadcrumbs
and publish-time validation by adding a data entry — nothing else to wire up.

## International URL structure

- Global English site: unchanged root paths (`/`, `/templates/...`, ...).
- Country & language entry pages: `/{code}/` — `/us/`, `/uk/`, `/ca/`, `/au/`,
  `/de/`, `/fr/`, `/it/`, `/es/`, `/nl/`, `/se/`, `/no/`, `/ch/`, `/dk/`, `/fi/`,
  `/jp/`, `/kr/`, `/sg/`, `/my/`, `/id/`, `/in/`, `/pk/`, `/bd/`, `/ae/`, `/sa/`,
  `/qa/`, `/za/`, `/br/`, `/mx/`, `/nz/`, `/ie/` (30 locales).
  `uk` is the path segment; the locale is `en-GB` (ISO GB).
- Deep country guides keep their existing URLs (`/countries/united-states`, ...).
  Locale pages link to them where one exists, and vice versa. No duplicate
  country content is invented: locale pages localize currency, tax wording,
  conventions, checklists and FAQs; deep guides keep the long-form advice.
- No IP- or geolocation-based redirects. The switcher stores a preference
  cookie only. `/en`, `/en-us` etc. redirect to the canonical equivalent.

A new country costs one registry entry (code, ISO, locale, language, currency,
tax label, conventions, local note, template picks). The page, hreflang
cluster, sitemap entry, selector and footer links follow automatically.

## Languages (13) and RTL

English, Spanish, German, French, Portuguese, Arabic, Hindi, Urdu, Japanese,
Korean, Indonesian, Italian, Dutch. Arabic (`/ae/`, `/sa/`, `/qa/`) and Urdu
(`/pk/`) render `dir="rtl"`. Translated: page titles, descriptions, headings,
checklists, FAQs, CTAs, breadcrumb labels and the switcher chrome. The root
`<html lang>` stays `en` for the canonical English site; locale pages declare
`lang`/`dir` on their content wrapper and carry correct hreflang + og:locale.
Known limit: the workspace app UI remains English (it is noindex product UI,
not search content). Deep-page translations should only ship when a human can
review them — thin machine-translated clones would hurt more than help.

## hreflang

Locale pages and the home page emit the full cluster: every `en-US`, `en-GB`,
... locale self-referencing, plus `x-default` → `/` (the global page). Deep
pages deliberately have no hreflang until a real equivalent exists. The same
cluster is embedded in the sitemap alternates for `/` and locale pages.

## Technical SEO

- Sitemap index at `/sitemap.xml` → `/sitemap/0.xml` (core), `/1.xml`
  (templates/guides/country guides), `/2.xml` (locales, with alternates).
- `robots.txt`: public crawl allowed; `/app/` and `/api/` closed. AI *search*
  crawlers (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot,
  Bingbot) allowed; training-only crawlers (GPTBot, CCBot, Google-Extended,
  anthropic-ai) disallowed by default — indexing permission is not training
  permission, and the lists are one edit in `src/app/robots.ts`. robots.txt is
  a request, not enforcement.
- Custom 404 with recovery links and the locale directory.
- `next.config`: AVIF/WebP formats, compression, `/en/*` redirects.
- Root layout: search verification tokens from env (`GOOGLE_SITE_VERIFICATION`,
  `BING_SITE_VERIFICATION`); GA4 only after consent; the two former site-wide
  third-party popunder scripts were removed (performance/trust). The
  iframe-isolated ad components were left untouched.

## Structured data & GEO

Policy unchanged: schema only where it matches visible content (Organization,
WebSite, SoftwareApplication, BreadcrumbList, Article, FAQPage, HowTo, Product,
CollectionPage, WebPage). Locale pages add WebPage + BreadcrumbList + FAQPage
with `inLanguage`. No ratings, reviews, prices or fake business data anywhere.
Locale pages lead with a direct answer paragraph, a fact table (currency, tax,
language, conventions) and extractable lists — the shape answer engines cite.
`llms.txt` now lists every locale.

## Keyword architecture

Each registry page carries one `primaryKeyword`; the dashboard and tests fail
on duplicates (cannibalization guard — it caught home vs. `/use-cases/freelancers`
on release day). Country guides target English queries
("proposal software for US clients..."), locale pages target their localized
titles, so the pair never competes. No search volumes or difficulties are
stored or claimed: there is no keyword-data connection, and inventing figures
would violate the site's content rules.

## Performance (Core Web Vitals)

The site was already SSG with a self-hosted font and no raster hero images.
This upgrade adds no client JS to marketing pages except the small switcher and
consent components (workspace already ships its own bundle). Removing the
site-wide popunder scripts protects LCP/INP on slow connections. Budgets are
targets (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1), not measurements — run
PageSpeed Insights against the deployed URL; no lab scores are claimed here.

## Admin dashboard (`/app/seo`, noindex workspace)

Health score, page/type/language/country counts, validation issues, duplicate
title/description/keyword lists, broken-internal-link check over all
data-driven links, structured-data inventory, integration status (labelled
"not connected" until env is set), JSON/CSV export, and a metadata editor whose
drafts persist in localStorage only — this build has no accounts or server
database, so publishing overrides requires one. Access control arrives with
real accounts; until then the dashboard inherits the workspace's (none) model
and is kept out of the sitemap and indexes.

## Integrations (env-gated, .env.example)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | GA4, consent-gated |
| `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` | Search Console / Bing meta verification |
| `INDEXNOW_KEY` | Server-only IndexNow key; `/indexnow.txt` + `POST /api/indexnow` |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense; drives the `/ads.txt` seller line |

No key or credential is ever required at build time, and server-only values
are never exposed to the client.

## Monetization & consent

`/ads.txt` emits the Google seller line only when a real `ca-pub-` id is set.
No analytics or ad script loads before consent; the banner appears only when a
tracking stack is configured. Country traffic/revenue analytics are shown only
once a real property reports them.

## Publishing checklist for future pages

1. Add the data entry (template/guide/country/use-case/static path).
2. Give it a unique title, description and primary keyword.
3. Add internal links to/from related pages; keep one H1 and ordered headings.
4. Add schema only if it matches visible content.
5. `npm run test` — registry, duplicate, link and sitemap checks must pass.
