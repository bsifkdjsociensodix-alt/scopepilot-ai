# Product strategy

## Position

**Brand:** ScopePilot AI
**Tagline:** Win Better Clients. Deliver With Confidence.
**Category:** proposal and scope workspace for freelancers and small creative studios.
**One-line description:** turn a client brief into a priced proposal with a protected scope.

ScopePilot is not a chatbot and not a design canvas. It is a structured document system where the
scope, the price and the change rules are first-class data.

## Target customer, first release

Primary:

- **Web designers** building marketing sites, 1–3 people, 4–20 projects a year, price range
  $2,000–$15,000 per project.
- **Video editors** producing recurring or campaign content, 1–2 people, 2–10 active clients, price
  per video or per monthly package.

Secondary, same structure but less depth:

- Graphic designers, logo designers, social media managers, SEO consultants, small branding studios.

Explicitly out of scope for release one:

- Enterprise sales teams, RFP response teams, procurement workflows, construction and field-services
  quoting, real-estate proposals.

## The job to be done

> "I have a client who wants a project. I need to send something this week that shows I am
> professional, states what I will deliver, and stops the scope from growing for free."

The competitor job is often "make my proposal look impressive". Our job is "make the boundary
explicit without an awkward conversation". Presentation still has to be good, but it is table stakes.

## Differentiation, in product terms

| Differentiator | What it is in the product |
| --- | --- |
| Detailed scope generation | Services and deliverables are counted data, not prose. The document renders them as lists. |
| Professional pricing breakdown | Line items, quantities, discount, estimated tax, deposit, milestone split, effective hourly rate. |
| Revision protection | Included rounds, price per extra round, support window, "what a round means" clause. |
| Change-request path | Exclusions list plus a written change-request statement in the document. |
| Milestones | Amount, name, timing per milestone; one-click rebalance to the total. |
| Industry templates | Eight structures with original scope lists, not recolours. |
| Client-ready document | Cover, sections, pricing table, print CSS, three themes. |
| Time saving | Template prefill, example data, rules-based drafting, autosave. |

## What we deliberately do not build

- A general chat assistant. Text generation is scoped to six named tasks.
- Unlimited template volume. Eight real templates beat 260 thin ones.
- Fake social proof. No invented logos, reviews or customer counts.
- A design canvas. Fixed structures reduce time to send and keep print output reliable.
- E-signature and payments in release one. They need legal and payment-provider work.

## Product principles

1. **The boundary is the product.** If a feature does not make the scope clearer or the price more
   honest, it is optional.
2. **No silent AI.** Every generated result is labelled demo or live. Demo mode never pretends.
3. **Editable everything.** Generated text is a draft. The user must be able to change any line.
4. **Honest limits.** The product states what it does not do on the pricing, features and about
   pages.
5. **Print is a feature.** The PDF must match the preview, because that is what many clients read.

## Release slice (built)

1. Marketing site: home, features, how it works, templates, pricing, about, contact, help, resources,
   legal pages, tools.
2. Eight template pages with original content and a real preview.
3. Workspace: overview, proposals list, clients, template library, tools hub.
4. Builder: five steps, validation, example data, live pricing summary.
5. Editor: content, pricing and settings tabs; live preview; autosave; print/PDF; status.
6. Pricing calculator, quote generator and four writing tools.
7. AI route with a demo adapter, optional live adapter, validation and rate limiting.

## Success measures (to collect, not claimed)

We have no usage data yet. These are the measures we will instrument after a deploy with analytics
consent:

- Time to first exported proposal (target: under 15 minutes).
- Percentage of started proposals that reach export.
- Repeat use within 30 days.
- Free-to-paid conversion after paid plans launch (target unknown until tested).
- Organic sessions on template and guide pages, and whether they reach a tool.

No targets are presented as results. The numbers above are hypotheses.

## Risks

| Risk | Why it matters | Mitigation |
| --- | --- | --- |
| Local-only data loss | A user clears browser data and loses work | Clear storage warning, PDF export, shared database milestone |
| Free tier costs (AI) | Live AI calls cost money | Demo mode default, server key required, rate limits, per-request cost logging |
| Crowded category | Buyers compare on price and features | Niche scope position, flat solo price, useful free tier |
| AdSense rejection | Ads are a secondary revenue path | Editorial quality, legal pages, no ads in app, readiness checklist |
| Legal exposure in templates | Users may treat proposals as contracts | Repeated "not legal advice" statements, no guarantees |
| Thin SEO pages | Search penalties and poor trust | Eight deep templates and three long guides instead of hundreds of pages |

## Next product decisions

1. Account and database model, so proposals survive a device change.
2. Client-facing share link with an accept action (no e-signature initially).
3. Logo upload with private storage.
4. Template versioning, so a studio can lock a section.
5. Usage-based AI cost reporting in the workspace settings.
