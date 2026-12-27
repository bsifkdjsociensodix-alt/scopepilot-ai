# ScopePilot AI

Win Better Clients. Deliver With Confidence.

A proposal and scope workspace for freelancers and small creative studios. It turns a short client
brief into a priced proposal with counted deliverables, exclusions, milestones, a revision limit and
a written change-request path.

Built for web designers and video editors first, with templates for WordPress, graphic design, logo
design, social media, SEO and branding.

## What works in this build

- Public site: home, features, how it works, 8 template pages, pricing, about, contact, help,
  editorial policy, 11 guides, 8 country guides, 8 use-case pages, privacy, terms, cookies,
  refund policy, 404.
- Free tools: proposal health check, scope creep calculator, pricing calculator, quote generator,
  scope generator, timeline generator, service description writer, client email and follow-up
  writer.
- Workspace at `/app`: overview, proposals list, clients, templates, tools.
- International: 30 country & language entry pages (`/us/`, `/uk/`, `/de/`, ...) in 13 languages
  with hreflang cluster, three sitemap files (`sitemap.xml`, `sitemap1.xml`, `sitemap2.xml`) and localized currency/tax wording. See `docs/global-seo.md`.
- Builder at `/app/proposals/new`: five steps, validation, template prefill, example data.
- Editor at `/app/proposals/[id]`: section editing and reordering, line items, discounts, estimated
  tax, milestones, revision policy, three themes, live preview, autosave, status, print/PDF.
- AI route at `/api/ai/generate`: demo adapter by default, optional live provider, validation, rate
  limit, token and cost estimate.

## What this build does not do

- No accounts, server database, sync or team seats. Data is stored in your browser.
- No e-signature, payments, email sending or client share links.
- No logo upload. It needs private file storage.
- No analytics or advertising. Both are off by default.

Do not describe these as available.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run test       # vitest
npm run build      # production build
```

Node 20 or newer. Dependencies install from `package-lock.json`; do not upgrade them as part of an
unrelated change.

## Configuration

Copy `.env.example` to `.env.local`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL base for metadata and sitemap |
| `AI_API_KEY` | Server-only provider key. Absent means demo mode |
| `AI_BASE_URL` | OpenAI-compatible base URL |
| `AI_MODEL` | Model name. Cost estimates exist for known models |
| `NEXT_PUBLIC_ADSENSE_CLIENT` / `NEXT_PUBLIC_ADSENSE_SLOT` | Ads, off unless both set; drives `/ads.txt` |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement id; loads only after cookie consent |
| `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` | Search Console / Bing verification meta |
| `INDEXNOW_KEY` | Server-only IndexNow key (`/indexnow.txt`, `POST /api/indexnow`) |

Never put a provider key in a `NEXT_PUBLIC_` variable. It would ship to the browser.

## Project structure

```
src/app/(marketing)   public pages
src/app/app           workspace (noindex)
src/app/api/ai        AI route handler
src/components        design system, document renderer, tools
src/lib               pricing, generator, templates, guides, store, AI adapters
src/lib/__tests__     vitest unit tests
docs/                 research, strategy, architecture, security, roadmap
```

## Data and privacy

Proposal and client records are stored in `localStorage` under `scopepilot.workspace.v1`. They never
leave the browser. Clearing site data deletes them. Export a PDF to keep a copy.

AI tool requests send only the submitted form fields to the server route. In demo mode no external
call is made. Read `docs/security-plan.md` before adding accounts or file upload.

## Documentation

- [Market research](docs/market-research.md)
- [Competitor analysis](docs/competitor-analysis.md)
- [Product strategy](docs/product-strategy.md)
- [Technical architecture](docs/technical-architecture.md)
- [SEO and GEO strategy](docs/seo-strategy.md)
- [Global SEO & international growth](docs/global-seo.md)
- [Monetization strategy](docs/monetization-strategy.md)
- [Security plan](docs/security-plan.md)
- [Development roadmap](docs/development-roadmap.md)
- [AdSense readiness](docs/adsense-readiness.md)

Research claims carry a source URL and a date. Prices were read on 10 December 2026.

## Content rules

No invented statistics, reviews, customer counts, certifications or trust badges. Showcase content
uses sample data and says so. Proposal templates are commercial writing aids, not legal advice.

## Licence

Not yet chosen. Treat the repository as all rights reserved until a licence file is added.
