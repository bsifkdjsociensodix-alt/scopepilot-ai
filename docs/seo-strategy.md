# SEO and GEO strategy

## Goal

Earn organic traffic from freelancers who are actively writing a proposal or pricing a project, and
move them to a template page or a free tool. No ranking promises. No thin pages at scale.

## Search intent map

| Intent | Example query shape | Page | Primary action |
| --- | --- | --- | --- |
| Learn the job | "how to write a freelance proposal" | `/resources/proposal-checklist` | Open builder |
| Solve a specific pain | "how to stop scope creep freelance" | `/resources/scope-creep` | Open builder |
| Price the work | "freelance pricing calculator" | `/tools/pricing-calculator` | Use tool |
| Find a document | "website design proposal template" | `/templates/website-design-proposal` | Use template |
| Compare tools | "proposal software for freelancers" | `/` and `/features` | Compare features |
| Understand cost | "proposal software pricing" | `/pricing` | Read real prices |

Eight template pages exist because eight niches have genuinely different scope lists. We did not
create a page per adjective ("proposal template for freelance web designers in London"). That is the
doorway pattern this strategy rejects.

## Technical SEO implemented

- Server-rendered marketing pages; unique `<title>` and meta description per page.
- Canonical URLs via `alternates.canonical`, with `metadataBase` from `NEXT_PUBLIC_SITE_URL`.
- `/sitemap.xml` generated from routes, templates and guides, with real last-modified dates.
- `/robots.txt` allows public pages and blocks `/app/` and `/api/`.
- `noindex` on the workspace layout.
- Semantic HTML: one `h1` per page, ordered `h2`/`h3`, `nav` landmarks, `main`, lists and tables with
  captions and scope attributes.
- Breadcrumbs on every deep page, with `BreadcrumbList` structured data.
- Open Graph and Twitter metadata at the root and per page.
- Static generation for template and guide pages via `generateStaticParams`.
- Fonts self-hosted through `next/font`; no render-blocking third-party font request.
- Images: the build uses CSS-drawn UI, not large hero images. If images are added, use `next/image`
  with explicit sizes.
- Internal links: home to templates, features, tools; template pages to related templates; guides to
  each other and to the builder.

## Structured data policy

Only these types are used, and only where the content matches:

- `Organization`, `WebSite` on the home page.
- `SoftwareApplication` with a zero-price offer. No ratings or review counts.
- `BreadcrumbList` on template, guide and feature pages.
- `Article` on guides, with author and modified date.
- `FAQPage` only where the page shows the same questions and answers to users (home, help, template
  pages, calculator).
- `HowTo` on how-it-works, matching the visible steps.
- `Product` on pricing, with a free offer.
- `CollectionPage` on template and tool indexes.

Not used: `AggregateRating`, `Review`, `Organization` awards, `MedicalWebPage`, fake `LocalBusiness`.
We have no reviews and no certifications to describe.

## Content plan

Published now:

1. "The freelance proposal checklist" — the nine sections, what to cut, a review pass.
2. "How to stop scope creep before it starts" — four lists, wording, handling the request.
3. "Pricing a project you have not done before" — floor rate, hours, options, discounts, tax.

Planned, only when we can write something original:

- Video editing proposal scope: runtimes, cuts, formats and music licences.
- What a website revision round should include.
- How to write exclusions that do not sound hostile.
- A retainer proposal structure for social media work.

Rules for new content:

- One page per real intent, not per keyword variant.
- Minimum substance: a method, an example, and a limit. No 400-word filler.
- State the updated date and the author group.
- Link to the product only where it is genuinely the next step.
- No AI-generated article farms. A person edits and approves every page.

## GEO: being usable by AI answer systems

Generative engines quote pages that are clear, structured and attributable. Practical steps taken:

- Plain, factual first sentences under descriptive headings.
- Specific numbers with their date and source in research docs, and no unsourced market statistics.
- Consistent entity details: one product name, one description, one contact address, one pricing
  statement across home, about, pricing and footer.
- Author and editorial policy pages; a visible last-updated date on guides.
- Definitions stated inline ("a round means one consolidated set of feedback").
- Direct answers in FAQ blocks that match the visible text.
- A research document with source URLs and dates in the repository.
- No keyword stuffing, cloaking, doorway pages or link schemes.

We do not promise AI citations or rankings. GEO work here means making true statements easy to
quote, not gaming an answer engine.

## Measurement plan

When analytics is enabled with consent, track:

- Organic landing page, then tool or template use.
- Template page to builder clicks.
- Guide to builder clicks.
- Search Console impressions and queries per page group.
- Core Web Vitals by page group.

Search Console and analytics are not connected in this build. Configuration is documented in the
README; no tracking script is included.

## Off-page and distribution (not started)

- Answer specific questions in freelance communities with useful text, not links.
- Publish the research as a standalone reference.
- No paid link building, no guest-post networks, no reciprocal schemes.
