# AdSense readiness checklist

Advertising is **disabled** in this build. `AdSlot` renders nothing unless both
`NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT` are set, and even then the build only
places it on editorial and template pages.

We do not promise approval. Google decides. This checklist records the work under our control.

## Content and trust

- [x] Original, useful content: 8 template pages with unique scope lists, 3 long guides.
- [x] Clear navigation: header, footer with four link groups, breadcrumbs.
- [x] About page with the real project story and stated limits.
- [x] Contact page with a working email address.
- [x] Privacy policy, cookie policy, terms, refund policy.
- [x] No fake reviews, ratings, customer counts or certifications.
- [x] No misleading buttons or fake functionality.
- [x] No thin, near-duplicate pages generated for keywords.
- [x] Advertising labelled where shown.
- [ ] Legal entity name and postal address published. **Required before applying.**
- [ ] A site owner with a verified AdSense account.

## Policy-safe placement

- [x] No ads in the proposal editor, builder or workspace.
- [x] No ads next to primary action buttons.
- [x] No ads in any login or checkout flow (none exist yet).
- [x] No ads styled to look like navigation or content.
- [x] No pop-unders, interstitials or auto-redirect ads.
- [x] Ad slot has `aria-label="Advertisement"` and a visible label.
- [ ] Final placement review after approval, on mobile and desktop.

## Consent and privacy

- [x] A cookie policy exists and states that advertising is off by default.
- [x] No ad script loads unless configured.
- [ ] Consent management platform installed before ad scripts load, for regions that require it.
- [ ] Consent choices recorded and respected on later visits.
- [ ] Privacy policy updated with the ad provider, cookie names and opt-out path.

## Technical

- [x] Mobile layout on every public page.
- [x] Fast first load; no third-party scripts by default.
- [x] Crawlable pages and a sitemap.
- [x] Ads placed away from interactive tools so a click cannot be accidental.
- [ ] Ad performance checked after two weeks; remove placements that hurt usability.

## Traffic quality

- [ ] No paid traffic to ad-bearing pages.
- [ ] No encouragement to click ads.
- [ ] No ad refresh scripts.
- [ ] No traffic from misleading redirects or cloaked pages.

## Go/no-go

Apply only when all of these are true:

1. The legal entity and address are published.
2. Traffic is genuine and mostly organic or direct.
3. Consent handling is live for required regions.
4. No ad appears inside the product.
5. A person has reviewed the site on a phone.

If any item is false, keep advertising off. The product works without ads, and a rejection delays
more than it saves.
