# Development roadmap

## Milestone 0 — Research and repository inspection (done)

- Inspected the repository: a single README on `main`, no application code, no dependencies.
- Read official pricing and help pages for eight competitors (10 Dec 2026).
- Read public reviews and community threads for pain points.
- Wrote market research, competitor analysis, product strategy, architecture, SEO, monetization and
  security documents with sources and dates.

## Milestone 1 — Vertical product slice (done)

**Built**

- Next.js 15 + TypeScript + Tailwind app, design tokens, shared components.
- Marketing pages: home, features, how it works, templates index + 8 template pages, pricing, about,
  contact, help, editorial, resources index + 3 guides, 4 legal pages, 404.
- Tools: pricing calculator, quote generator, scope generator, timeline generator, service
  description, email/follow-up writer.
- Workspace: overview, proposals list with filters and search, clients, template library, tools hub.
- Builder: 5 steps with validation, template prefill, example data, live price summary.
- Editor: content tab with section reorder/edit, pricing tab with line items and milestone rebalance,
  settings tab, live preview, autosave, print/PDF, status.
- AI route with demo adapter, optional OpenAI-compatible adapter, validation, rate limit, cost
  estimate.
- SEO: metadata, canonicals, sitemap, robots, JSON-LD, breadcrumbs.
- Docs, README, `.env.example`, CONTRIBUTING, CHANGELOG.

**Verified**

- `tsc --noEmit` passes.
- `next build` passes; all marketing routes prerender.
- Unit tests cover pricing and generation (see test output in the milestone report).

**Not built**

- Accounts, database, sync, sharing, email delivery, e-signature, payments, logo upload, analytics,
  ads.

## Milestone 2 — Accounts and durable storage

1. Choose auth and database. Create `users`, `workspaces`, `memberships`, `clients`, `proposals`,
   `proposal_versions`.
2. Migrate the workspace store to server actions with membership checks; keep the local store as an
   offline draft layer.
3. Add JSON import/export so existing local drafts survive the change.
4. Write authorisation tests: cross-workspace read and write must fail.
5. Add backups and a restore drill.

Exit criteria: two test users cannot see each other's data; a proposal survives a new browser.

## Milestone 3 — Client delivery

1. Share link with an unguessable token, revoke action and expiry.
2. Accept/decline action recorded with a timestamp (not an e-signature).
3. Optional email delivery through a transactional provider with a verified sending domain.
4. Logo upload to private storage with validation and re-encoding.

Exit criteria: a client can open a link, read the proposal and accept it; the owner sees the change.

## Milestone 4 — Monetization

1. Select a payment provider that handles tax in the seller's jurisdiction.
2. Implement plans, limits and a billing portal. Enforce limits server-side.
3. Publish final prices, refund terms and a cancellation path.
4. Add usage reporting for AI cost per workspace.

Exit criteria: a test purchase, upgrade, downgrade and cancellation all work; limits are enforced in
the API, not only in the UI.

## Milestone 5 — Quality, performance and accessibility

1. Add an accessibility pass on every route: keyboard order, focus states, contrast, form errors,
   reduced motion. Run axe on the main flows.
2. Add Lighthouse runs on mobile for home, template, guide and editor; record real scores.
3. Optimise: split the editor bundle, lazy-load below-the-fold sections.
4. Add integration tests for builder → editor → export and for the AI route.

Exit criteria: no critical accessibility issues; recorded Lighthouse results; tests pass in CI.

## Milestone 6 — SEO and content expansion

1. Connect Search Console and privacy-conscious analytics with consent.
2. Publish the planned guides only when each has original substance.
3. Add internal links from guides to the exact template that solves the reader's task.
4. Review every page for thin content and merge or delete weak pages.

Exit criteria: sitemap submitted; no duplicate titles; no doorway pages.

## Milestone 7 — Advertising readiness (only if approved)

1. Apply to AdSense only when the content and traffic are genuine.
2. If approved, implement consent management before any ad script loads.
3. Place ads on editorial pages only; verify no ad appears in the editor, login or checkout.
4. Monitor invalid-traffic signals and remove placements that perform badly or confuse users.

Exit criteria: consent recorded where required; ads never interfere with core actions.

## Working rules

- One logical change per commit, with a message that says why.
- Run type check and build before every commit.
- Never commit secrets, `.env` files, client data or private documents.
- Update docs when behaviour or limits change.
- Do not mark a feature complete because the UI exists. It is complete when the action works and is
  tested.
