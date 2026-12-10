# Monetization strategy

## Principles

1. **The free product must be useful on its own.** A free tier that exists only to force an upgrade
   damages trust and organic reach.
2. **One clear paid reason.** For ScopePilot, the paid reason is volume, branding and sharing, not
   access to the core idea.
3. **No charge without a working checkout.** This build has no payment provider. Nothing is on sale.
4. **Advertising is secondary and separated from the product.** Ads never appear in the workspace.

## Revenue streams

### 1. Subscriptions (primary)

| Plan | Price | Status | Includes |
| --- | --- | --- | --- |
| Free | $0 | Live in this build | 3 active proposals, all templates, calculator, PDF export, clients |
| Studio | $19/month | Planned | Unlimited proposals, brand and logo, saved sections, live AI, version history |
| Agency | $49/month | Planned | 5 seats, shared and locked templates, roles, share links, priority support |

Positioning against observed prices (10 Dec 2026): Proposify Build is $39–$49/user/month, Qwilr
Starter is $35–$49/user/month, Nusii Freelancer is $29/month, Prospero is $19/month. A flat $19 for
one user with no seat minimum sits below the design-led tools and level with the simplest ones, with
scope protection as the differentiator.

Implementation needs before launch:

- Auth and a workspace database (see technical architecture).
- A payment provider with tax handling in the seller's jurisdiction. Not selected in this build.
- A billing portal, invoices, dunning and a cancellation path.
- A written refund policy that matches the provider's rules.

### 2. Premium templates (secondary)

Single-purchase template packs (for example, a niche pack for video studios) at a low one-off price.
Requires: licence terms, delivery mechanism and a refund position for digital goods. Not built.

### 3. AdSense on editorial pages (secondary)

- Placement: guide pages, template pages below the main content, tool explainer pages.
- Never: inside the editor, next to primary buttons, in login or checkout, or on the home hero.
- Consent: required in regions that mandate it, before ad scripts load. Not implemented; ads are off
  by default.
- Eligibility work: original content, clear navigation, legal pages, contact information, about page,
  no misleading functionality.
- We do not promise approval. AdSense approval is decided by Google, not by this checklist.

See `docs/adsense-readiness.md`.

### 4. Affiliate and partner revenue (not planned yet)

Possible future: accounting, hosting or stock-asset partners. Rules: disclose the relationship,
never place affiliate links inside a client document, and never recommend a partner we would not use.
Not implemented.

## Unit economics to verify before a paid launch

| Item | Status | Note |
| --- | --- | --- |
| Hosting cost per workspace | Unknown | Measure after deploy |
| AI cost per proposal | Estimated from token counts | Demo mode is zero cost; live mode reports tokens and an estimated cost |
| Payment fees | Unknown | Depends on provider and country |
| Support cost per paying user | Unknown | Email-only support planned |
| Free-to-paid conversion | Unknown | Must be measured; no target claimed |

We will not publish a margin model built on guessed numbers. The AI route already returns token
counts and an estimated cost so real data can replace guesses.

## Packaging rules

- Limits are on **active proposals** (draft or sent), not sends. This is friendlier than a monthly
  send cap and easier to explain.
- Accepted and declined proposals do not count against the limit.
- No feature is removed from an existing free draft when a limit is reached. The user can still edit
  and export.
- No fake countdowns, no "offer ends today", no hidden renewal.

## Pricing page honesty requirements

- Every plan shows whether it is live or planned.
- The page states that no card is collected in this build.
- A comparison table lists what differs.
- Refund terms are linked, not buried.
- If a price changes, the change date is added to the page.
