# Changelog

All notable changes to this project are recorded here. Dates are ISO 8601.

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
