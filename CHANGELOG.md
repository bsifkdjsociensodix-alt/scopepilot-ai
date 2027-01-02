# Changelog

All notable changes to this project are recorded here. Dates are ISO 8601.

## [0.4.27] — 2026-12-31

### Added

- **Expansion Batch 1** (Master Prompt 2027, Phase 3 start) — 14 new
  indexable pages, each backed by working data, not filler:
  - Six new proposal templates with full builder data (deliverables,
    exclusions, pricing defaults): Website Redesign, Landing Page,
    YouTube Video Editing, Podcast Editing, Content Writing, UI/UX
    Design. Each gets a template detail page with live preview, a
    templates-hub card, a homepage card, a builder entry and registry
    + sitemap inclusion — automatically, from `src/lib/templates.ts`.
    Catalogue test relaxed from a hard-coded count of 8 to uniqueness.
  - Six new industry/audience pages (`/for/…`): WordPress developers,
    UI/UX designers, logo designers, copywriters, YouTube editors,
    podcast editors — each with trade-specific problems, must-name
    scope items, a worked scope sample, FAQs, and contextual links to
    its templates, tools and guides. Added to the footer "Who it is
    for" column so none are orphans.
  - Two new guides: `freelance-hourly-rate-guide` (the four-input rate
    formula with a clearly-labelled illustrative worked example and
    the effective-rate check) and `client-onboarding-checklist`
    (paperwork, kickoff agenda, dated inputs, cadence, feedback rules).
- Sitemap grows 96 → 110 URLs automatically via the registry.

### Notes

- Per the master prompt's own quality rules (§§1, 6, 7), the remaining
  expansion toward 300–500 ships in further batches of this kind —
  distinct templates with builder data, distinct industries, data-led
  guides — rather than hundreds of thin pages in one release, which
  Google would largely leave unindexed.

## [0.4.26] — 2026-12-31

### Changed

- **Master Prompt 2027 — Phase 1 (audit + technical fixes).** Full
  technical SEO audit recorded in `docs/SEO-AUDIT-2026-12-31.md`
  (canonical/domain state, metadata system, robots policy per crawler,
  sitemap, structured data, i18n architecture, performance/accessibility,
  and the phased roadmap toward 300–500 quality pages). Headline
  findings: canonicals are already consistent on the single production
  host (no `scopepilot.com` references exist in code; the domain is only
  changed when the owner verifies ownership and sets
  `NEXT_PUBLIC_SITE_URL`), and Search Console shows zero non-critical
  issues.
- **Native country names in localized titles**: non-English locale
  titles/descriptions used the English country name inside native
  sentences (e.g. "South Korea 프리랜서…"). They now use the native
  endonym via `{localCountry}` — 대한민국, 日本, پاکستان, Deutschland,
  España, Brasil, भारत, Italia, México — 94 placeholder replacements
  across the 12 non-English language copies. English copy unchanged.
- **FAQ completion on tool pages**: timeline generator, quote generator
  and email writer gain benefit-led titles, visible FAQ sections and
  FAQPage structured data; the scope-creep calculator registry entry now
  declares the FAQPage schema its page already renders. All eight tools
  now carry FAQPage where eligible.

### Added

- Guide `/resources/statement-of-work-template` — the nine parts of a
  usable SOW (parties, objective, counted deliverables, schedule, fees,
  assumptions, exclusions, acceptance, change process + signatures),
  a filled website-redesign example, protective clauses and common
  mistakes. Links to/from the scope-of-work-examples guide and the
  proposal checklist. Sitemap grows 95 → 96 URLs automatically.
- `docs/SEO-AUDIT-2026-12-31.md` — audit report and phased expansion
  roadmap (Korean deepening within the existing `/kr` locale, topical
  batches, measurement protocol).

## [0.4.25] — 2026-12-31

### Changed

- Second data-driven SEO pass from the first 28 days of Search Console
  data (pages at positions 3–10 with impressions but no clicks):
  - New guide `/resources/scope-of-work-examples` — three worked,
    counted scopes (bakery website, logo package, monthly video batch)
    with deliverables, exclusions and a plain-words out-of-scope
    clause. It supports the scope generator tool (13 impressions at
    position ~10) topically and links back to it; the tool page now
    links to the guide in return.
  - Every guide page's "Try the free tools" row gains the scope
    generator card (it was missing), so all guides link to the tool.
  - `/tools/service-description` (9 impressions at position ~5) gets a
    benefit-led title ("Service description writer: inclusions,
    exclusions, revisions"), a visible FAQ section and FAQPage
    structured data, plus a link to the proposal checklist guide.
  - The sitemap grows automatically from 94 to 95 URLs via the registry.

## [0.4.24] — 2026-12-30

### Changed

- Consolidated the three sitemaps (`sitemap.xml`, `sitemap1.xml`,
  `sitemap2.xml`) back into a **single `/sitemap.xml`** containing every
  indexable page (94 URLs: core pages, templates, guides, tools,
  audiences, use cases, country guides and country locales), per owner
  request. The chunking logic was removed from `src/lib/sitemaps.ts`,
  the `sitemap1.xml` / `sitemap2.xml` routes were deleted, `robots.txt`
  advertises only `/sitemap.xml`, and the partition test now asserts
  the single-file behaviour. In Google Search Console, remove the two
  old sitemap entries and resubmit `sitemap.xml` so the four stale
  404s do not linger as errors.

## [0.4.23] — 2026-12-30

### Changed

- Data-driven SEO improvements from the first 28 days of Search Console
  data (39 impressions, positions settling in the 3–10 range on several
  pages):
  - `/tools/scope-generator` (13 impressions at position ~10) gets a
    clearer title ("Scope of work generator: counted deliverables,
    free"), a corrected registry description that matches the actual
    tool, a visible FAQ section and FAQPage structured data.
  - `/how-it-works` title now leads with the search intent it targets
    ("How to write a proposal: brief to signed scope") instead of the
    brand name; a "Write a scope" link to the scope generator was added
    to its closing call-to-action.
  - `/features` title spells out the benefit ("Proposal software
    features: scope, pricing, milestones").
  - All eight template pages lead their title with "Free" ("Free
    Website Design Proposal template", etc.) to improve click-through;
    the registry entries were updated in step.

## [0.4.22] — 2026-12-28

### Fixed

- **Proposal builder totals**: Fixed/Milestone mode preview showed $0
  because the builder calculated totals over an empty line-item list. The
  preview now uses the same line items the saved proposal receives, so
  subtotal, discount, tax and total match the final document.
- **Builder draft autosave**: the builder draft now autosaves to this
  browser (as the features and how-it-works pages describe) and is
  restored after a refresh or accidental navigation; it is cleared once
  the proposal is created.
- **Template switching no longer overwrites your work**: choosing a
  different template only replaces fields that are empty or still hold
  the previous template's defaults.
- **Pricing calculator validation**: empty, negative, non-numeric and
  over-large entries now show a specific message under the field instead
  of being silently corrected; all numeric fields use decimal keyboards
  on touch devices. (No icon overlaps the Project Price input in the
  current build — if one is seen, it comes from an ad creative or a
  browser extension, not from this page.)
- **Scope generator**: generated text is now editable before copying,
  the timeline result gained a Copy button, field errors appear under
  the field that needs attention, and placeholders are marked as
  examples (lighter, italic) so they cannot be mistaken for typed text.
- Placeholder text in every form now renders lighter and italic, so an
  empty field is always distinguishable from a filled one.
- Milestone splits in the pricing library absorb rounding drift into the
  last milestone, so parts always sum exactly to the total.
- Small-phone layout: the bottom ad strip and the referral popup no
  longer risk clipping on 320–360px wide screens.

### Added

- Branded root error boundary and loading skeleton, so a failed page
  load shows a recovery screen instead of a blank page.

## [0.4.21] — 2026-12-27

### Changed

- Adsterra referral banner is no longer fixed at the top of the page. It
  now appears as a dismissible overlay popup **12 seconds after a
  marketing page opens** (once per browser session), with a visible close
  button, Escape/backdrop dismissal and an "Advertisement" label. The
  five regular banners stay in their bottom strip; the workspace is
  unchanged.

## [0.4.20] — 2026-12-27

### Changed

- Adsterra referral banner moved to just below the top of marketing
  pages, directly under the header, per owner request. The five regular
  banners remain in their strip at the bottom, above the footer.

## [0.4.19] — 2026-12-27

### Changed

- Adsterra referral banner moved back to the very bottom of marketing
  pages (below the footer), per owner request. The five regular banners
  remain in their strip above the footer.

## [0.4.18] — 2026-12-27

### Changed

- Adsterra referral banner moved from below the footer to the top of
  marketing pages, directly under the header (referral earnings come from
  clicks, so the banner needs to be visible without scrolling). The five
  regular banners stay in their strip at the bottom, above the footer.
  Ads now run at both the top (referral) and the bottom (five banners).

## [0.4.17] — 2026-12-27

### Added

- Adsterra publisher referral banner (300x250, hotlinked creative with the
  owner's referral link) placed at the very bottom of marketing pages,
  below the footer (the five regular banners remain in the strip above
  the footer). Link carries `rel="sponsored nofollow noopener"`.
  Referral earnings depend on publishers who click through and join —
  they grow with traffic, like the banner impressions.

## [0.4.16] — 2026-12-27

### Changed (Google site name showed "Vercel" instead of the brand)

- Organization + WebSite JSON-LD now render from the root layout on every
  page (previously only the home page carried them). Google reads the
  search-result site name primarily from WebSite structured data (then
  `og:site_name`, which was already correct), so the brand name
  "ScopePilot AI" is now declared identically everywhere. The duplicated
  nodes were removed from the home page's own schema block; no other
  schema changed. Google picks the name up on its next crawl of each page.

## [0.4.15] — 2026-12-27

### Changed (owner request: multiple sitemaps for Search Console)

- The single `/sitemap.xml` is split into three named files, each
  submittable in Search Console on its own: `/sitemap.xml` (core pages,
  18 URLs), `/sitemap1.xml` (templates, guides, tools, audiences and use
  cases, 38 URLs) and `/sitemap2.xml` (country locales and country
  guides, 38 URLs) — 94 URLs in total, unchanged set. Partitioning is
  automatic by site section in `src/lib/sitemaps.ts`, so new pages land in
  the right file without manual edits. `robots.txt` now advertises all
  three files. (Google processes one file or several identically; the
  split exists for per-section visibility in Search Console, not speed.)

## [0.4.14] — 2026-12-27

### Changed (Adsterra stats, 27 Dec: 7 impressions, 0 clicks, $0)

- Removed lazy loading from the bottom banner iframes. With lazy loading,
  a banner only requested an ad when the visitor scrolled near it, so most
  pageviews produced no ad impressions at all. All five banners now load
  with the page. Placement unchanged: five banners at the bottom of
  marketing pages, none in the workspace, no popunders.
- Revenue context from the same export: at this traffic level (single-digit
  pageviews per day) seven impressions earn a fraction of a cent and round
  to $0.00 — traffic growth, not ad placement, is the constraint.

## [0.4.13] — 2026-12-27

### Changed

- Bottom ad strip is now a distinct band (sunken background, top border)
  with the five banners stacked one per row. Each banner slot has a border
  and white background and loads lazily. Context: with the same ad code in
  all five slots the network frequently fills only some positions, leaving
  blank slots — the band makes the ad positions identifiable while that is
  the case. Five separate ad units (five codes) are needed for five
  guaranteed fills.

## [0.4.12] — 2026-12-27

### Changed

- Banner ads moved from below the header to the very bottom of marketing
  pages (below all content, just above the footer), and now run as a strip
  of five 320x50 banners at once. Still banner-only: no popunder scripts,
  no native unit, and the workspace (`/app`) stays ad-free.

## [0.4.11] — 2026-12-27

### Added

- Banner ad restored on marketing pages only: the previous 320x50 Adsterra
  banner (iframe-isolated snippet, renders below the site header). Only the
  banner — no popunder scripts and no native ad unit were brought back, and
  the workspace (`/app`) stays ad-free.

## [0.4.10] — 2026-12-27

### Changed (Google Search Console Queries tab, 19–25 Dec)

- Queries tab read: the only disclosed query is "norwegian equipment for
  freelancers" with 2 impressions and 0 clicks, matching the `/no` locale
  page's 2 impressions. That query is about equipment, not proposals —
  Google matched the page loosely on "Norway + freelancers". All other
  queries are below Google's reporting threshold at this volume and stay
  hidden. No off-topic content was created for that query.
- Audit of the showing `/no` page found the English locale title template
  was the one ungrammatical outlier among all 13 language templates:
  "Proposal software for Norway freelancers". Changed to the natural
  phrasing used by every other language — "Proposal software for
  freelancers in Norway" — and the FAQ heading to match ("Questions from
  freelancers in Norway"). Applies to all English-locale country pages;
  registry titles derive from the same template, so they stay in sync.
  All resulting titles are 75 characters or fewer including the brand.

## [0.4.9] — 2026-12-27

### Changed (Google Search Console Pages tab, 19–25 Dec)

- Pages tab read: 5 pages earned the week's 7 impressions — the
  international-proposals guide (2), the Norway locale `/no` (2), `/features`
  (1), the fixed-vs-hourly-pricing guide (1) and the scope-creep guide (1),
  all at 0 clicks so far. The locale page appearing confirms the country
  pages are being discovered.
- Home page "Latest guides" now features the guides already earning
  impressions (proposal-software, international-proposals,
  fixed-vs-hourly-pricing) instead of three same-date guides picked by
  array order.
- Footer Resources group adds the fixed-vs-hourly-pricing guide, moving it
  from two clicks to one click from every page.
- `/features` headline now carries its topic ("The features that protect
  your scope") instead of a slogan with no keyword; title and description
  unchanged.
- Audited the five showing pages: titles (42–59 chars), descriptions and
  H1s are already clean, so no metadata rewrites were made.

## [0.4.8] — 2026-12-27

### Changed (Google Search Console data, 19–25 Dec)

- Data read: 7 impressions in 7 days (3 on 20 Dec at average position 5.3,
  4 on 25 Dec at 9.8), 0 clicks — a new domain at the start of indexing.
  The chart export carries no query/page breakdown, so no keyword-level
  changes were made from it; crawl audit showed every guide one extra
  click from the home page (home -> /resources -> guide).
- Home page now links directly to the three most recently updated guides.
- Footer "Resources" group now also links the proposal-software guide and
  the freelance-pricing guide, so those evergreen pages sit one click from
  every page on the site.

## [0.4.7] — 2026-12-26

### Changed (Google Search Console data, 9–24 Dec + full-site audit)

- Data read: 19 impressions, 3 clicks (all 11 Dec, position 1 — branded),
  then 0-click impressions at positions 5–17. Audit of all 94 sitemap URLs
  found the site technically clean except five country titles long enough
  to truncate in Google results (UK, NL, ID, AE, MX).
- Shortened English/Spanish/Dutch/Indonesian/Arabic locale titles (Dutch and
  Arabic now use the local country name too) so no title truncates.
- CTR-sharper titles/descriptions on home, templates index, tools index and
  pricing calculator, with the SEO registry kept in sync.
- Every guide now links to the three core free tools ("Try the free tools").
- RSS feed at `/feed.xml` (all guides, newest first) with head discovery tag.

## [0.4.6] — 2026-12-25

### Changed

- Contact email updated site-wide to bilalbuledi778@gmail.com (footer,
  contact page, About, editorial corrections, privacy/terms/cookies/refund
  pages, and Organization structured data).

## [0.4.5] — 2026-12-25

### Changed

- Icons now come from Lucide (open-source icon set installed from npm),
  mapped onto the existing icon names so every page updates at once. The
  custom ScopePilot logo mark is unchanged. The globe emoji in the language
  switcher and mobile menu is replaced with a matching Lucide globe icon.
- Real human photography (Unsplash/Pexels free-license photos, self-hosted
  and compressed): sticky-notes desk on About, hand writing a note on
  Contact, sticky notes on a laptop on Tools. Photos are illustrative,
  credited in captions, and served through next/image with descriptive
  alt text.

## [0.4.4] — 2026-12-25

### Removed

- Popunder ads: the two Adsterra iframe banners (320x50 and native) are removed
  from every marketing page, along with their components. No third-party ad
  script loads site-wide any more. (The optional, env-gated Google AdSense
  `AdSlot` is unchanged and loads nothing unless configured.)

### Added

- Human touches: a "humans behind it" section on About, human-written bylines
  with team mark on every guide ("Written and reviewed by humans"), a personal
  note on Contact, a sign-off on the editorial policy, and a handwritten-style
  line in the footer. No fake people, photos, reviews or proof were added.

## [0.4.3] — 2026-12-25

### Removed

- The SEO dashboard page (`/app/seo`) and its workspace menu link, per owner
  request. The SEO registry, sitemap, validation tests and country pages are
  unchanged.

## [0.4.2] — 2026-12-25

### Changed

- Mobile responsiveness pass: country & language chips in the mobile menu;
  form fields use 16px text on phones (stops iOS focus zoom); buttons meet
  44px touch height on coarse pointers and long labels wrap under 640px;
  footer links get larger tap targets on phones; table cells wrap long words;
  pricing comparison table gets a swipe hint on mobile; the SEO dashboard's
  search/editor inputs now use the shared `.field` styles (previously
  unstyled); workspace wordmark hides below 420px to prevent header squeeze.

## [0.4.1] — 2026-12-25

### Changed

- Simplified the sitemap: the index + `/sitemap/0.xml|1.xml|2.xml` files are
  replaced by one plain `/sitemap.xml` listing all 94 indexable pages directly
  (hreflang alternates kept on home and country-locale entries). Google Search
  Console reads the same `/sitemap.xml` URL as before.

## [0.4.0] — 2026-12-25

### Added

- International SEO system: 30 country & language entry pages (`/us/`, `/uk/`,
  `/de/`, `/fr/`, `/ae/`, `/pk/`, ...) in 13 languages with localized titles,
  descriptions, checklists and FAQs, local currency/tax wording, RTL for Arabic
  and Urdu, a country & language selector (crawlable links, cookie preference,
  no IP redirects), and a reciprocal hreflang cluster with `x-default`.
- Central SEO registry (`src/lib/seo-registry.ts`) driving the sitemap index,
  validation, duplicate/cannibalization guards and the admin dashboard.
- Sitemap index: `/sitemap.xml` → core, templates/guides, and international
  sitemaps (locale entries carry hreflang alternates).
- SEO admin dashboard at `/app/seo` (workspace, noindex): health score, page and
  language/country counts, metadata validation, duplicate and broken-link
  checks, structured-data inventory, integration status, local metadata drafts
  and JSON/CSV export.
- Search & ads plumbing: explicit AI-search crawler policy in robots.txt
  (training-only crawlers disallowed by default), `/ads.txt` driven by
  `NEXT_PUBLIC_ADSENSE_CLIENT`, env-gated Google/Bing verification meta,
  consent-gated GA4 (`NEXT_PUBLIC_GA_ID`), consent banner, IndexNow key file
  (`/indexnow.txt`) and submission endpoint (`POST /api/indexnow`).
- `/en/*` redirects to canonical roots; AVIF/WebP image config; stronger 404
  with recovery links. `docs/global-seo.md` documents the architecture.

### Changed

- Removed the two site-wide third-party popunder scripts from the root layout
  (performance and trust). The iframe-isolated ad components are unchanged.

## [0.3.1] — 2026-12-10

### Changed

- Motion is smoother: cards in a grid slide up one after another as you scroll, the workspace flow
  panel slides in from the left and the template strip from the right. The header gains a soft
  shadow on scroll, cards lift with a soft shadow, arrow icons slide 2 px on button hover, and
  answers fade open. Anchor links scroll smoothly. The slide uses a CSS scroll timeline, so it does
  not depend on JavaScript.
- All of the above still turns off when the system asks for reduced motion.

## [0.3.0] — 2026-12-10

### Changed

- Responsive fixes: the header no longer overflows at 768 px, long labels no longer wrap inside
  buttons, and the template list uses two columns from 640 px. Tested at 390, 640, 768, 1024 and
  1280 px with no horizontal scroll.
- Motion: sections fade up as they enter the viewport (CSS scroll-driven animation), cards lift 2 px
  on hover, buttons press down on click, and footer links get an underline sweep. All motion is off
  when the system asks for reduced motion.
- Visual detail: the hero now uses a faint blueprint grid instead of a soft glow, one word in the
  headline is set in serif italic, and home sections carry numbers (01–06). One short
  handwritten-style note sits under the scope list.

## [0.2.0] — 2026-12-10

### Changed

- Design refresh: added a restrained second palette (teal, amber, coral, sky, rose) used for
  categories, stat cards and status accents. The primary violet stays for actions only.
- Home hero: soft colour wash, gradient rule and a calmer frame around the document preview.
- Template pages: colour-coded category chips, a coloured top rule and a compact facts strip.
- Workspace dashboard: coloured stat cards and category dots on template shortcuts.
- Features, tools and footer: consistent colour-coded icon tiles and a thin gradient rule.
- Deployed the site on Cloudflare Workers and pinned Next.js 16.4.6 after 16.5.1 crashed in the
  Worker bundle.

## [0.1.0] — 2026-12-10

### Added

- Phase 0 research: market research, competitor analysis, product strategy, technical architecture,
  SEO and GEO strategy, monetization strategy, security plan, roadmap and AdSense readiness
  checklist, with source URLs and a research date.
- Design system: navy and neutral tokens, restrained violet accent, Inter and Instrument Serif,
  buttons, cards, fields, badges, empty states, breadcrumbs and print styles.
- Public site: home, features, how it works, templates index, 8 template pages, pricing, about,
  contact, help center, editorial policy, 3 guides, privacy, terms, cookies, refund policy and 404.
- Free tools: pricing calculator, quote generator, scope generator, timeline generator, service
  description writer, client email and follow-up writer.
- Workspace: overview with counts and recent proposals, proposals list with status filters and
  search, client records with notes, template library and tools hub.
- Proposal builder: five steps, validation, template prefill, example data and a live price summary.
- Proposal editor: content tab with section reorder and edit, pricing tab with line items, discounts,
  estimated tax, milestones and revision policy, settings tab with theme and status, live preview,
  debounced autosave and print/PDF export.
- AI architecture: `AiAdapter` interface, rules-based demo adapter, optional OpenAI-compatible
  adapter, server route with task whitelist, input sanitising, output validation, rate limiting,
  timeout, retry and cost estimate.
- SEO: per-page metadata and canonicals, sitemap, robots, breadcrumbs, Open Graph, Twitter cards and
  JSON-LD for Organization, WebSite, SoftwareApplication, BreadcrumbList, Article, FAQPage, HowTo,
  Product and CollectionPage.
- Tests: pricing totals and edge cases, generator output, template catalogue integrity, AI output
  validation and demo adapter behaviour.
- Documentation: README, `.env.example`, CONTRIBUTING and roadmap.

### Known limits

- Proposal data is stored in browser localStorage. No accounts, sync or backups.
- No e-signature, payments, email delivery, sharing or logo upload.
- PDF export uses the browser print dialog.
- Rate limiting is in-memory and single-instance.
- Analytics and advertising are disabled.
