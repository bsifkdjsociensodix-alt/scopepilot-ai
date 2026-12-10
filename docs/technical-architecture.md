# Technical architecture

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router) | Server-rendered marketing pages, route handlers for the AI route, one deploy target |
| Language | TypeScript strict | Type errors on money fields are cheaper than refunds |
| Styling | Tailwind CSS 3 with CSS variables | Design tokens in one place, no runtime CSS-in-JS |
| Fonts | `next/font` (Inter, Instrument Serif) | Self-hosted at build, no layout shift, no third-party request |
| Data (this build) | Browser localStorage | No account, no database, honest privacy story |
| AI | Provider adapter behind `AiAdapter` | Swap provider without touching UI |
| Tests | Vitest | Fast unit tests for money and generation logic |

No additional runtime dependencies are used. There is no analytics script, no ad script and no
component library in the default build.

## Route map

```
/                                  marketing home
/features /how-it-works /pricing
/templates                         template index
/templates/[slug]                  8 static template pages
/tools                             tools hub
/tools/pricing-calculator          client calculator
/tools/quote-generator             client quote builder
/tools/scope-generator             AI route (demo by default)
/tools/timeline-generator
/tools/service-description
/tools/email-writer
/resources                         guide index
/resources/[slug]                  3 static guides
/about /contact /help /editorial
/privacy /terms /cookies /refund-policy
/app                               workspace shell (noindex)
/app/proposals
/app/proposals/new                 builder
/app/proposals/[id]                editor
/app/clients
/app/templates
/app/tools
/api/ai/generate                   POST, rate limited
/sitemap.xml /robots.txt
```

`/app/*` and `/api/*` are disallowed in `robots.txt` and the app layout sets `noindex`.

## Data model

```ts
Proposal {
  id, status, templateId, theme, createdAt, updatedAt
  brief: Brief          // client, project, scope lists, timeline, price inputs
  sections: Section[]   // ordered, editable blocks + bullets
  lineItems: LineItem[] // counted, priced
  milestones: Milestone[]
  paymentSchedule: { label, percent }[]
  revisionPolicy: { includedRounds, extraRoundPrice, supportDays }
  notes                 // private, never rendered in the document
  generatedBy: "demo-rules" | "provider"
}
```

Money is stored as a number in the selected currency. There is no multi-currency conversion: a
proposal has one currency, and the dashboard does not sum across currencies (it states this).

### Why scope is data, not text

If deliverables are plain text, the product cannot count them, reorder them, or show an exclusion
list next to them. The editor edits arrays of strings, and the document renderer turns each array
into a list. This is the structural difference from a generic document editor.

## Pricing logic

`src/lib/pricing.ts` is pure and unit-tested:

- `calculateTotals()` — subtotal from line items or rate × hours, applies item discounts and a
  percentage discount, clamps to zero, then applies the tax estimate.
- `suggestMilestones()` — 40/35/25 split for fixed pricing, 40/30/30 for hourly.
- `impliedRate()` — effective hourly rate plus a plain-language warning under 25/hour.
- `formatMoney()` — currency symbol plus tabular formatting.

Tax is an estimate on a user-entered rate. The code does not contain any country tax table. This is
deliberate: a wrong tax table is worse than none.

## AI architecture

```
Browser form
   │ POST { task, input }         (same-origin, JSON, 20 KB cap)
   ▼
/api/ai/generate                 task whitelist, field-level sanitising, rate limit
   │
   ▼
getAdapter()  ── no AI_API_KEY ──▶ demoAdapter (rules, no network)
   │
   └── AI_API_KEY ──▶ OpenAI-compatible adapter
                      timeout 25s, one retry, JSON mode,
                      output shape validation, token and cost estimate
```

- Keys are read with `process.env` in a server-only module. Nothing is exposed to the client.
- Every response returns `mode: "demo" | "live"` and the UI labels it.
- Model output is parsed and re-shaped field by field. Unknown fields are dropped; strings are
  truncated; arrays are capped.
- A failed live call returns a generic error to the browser and the provider error stays server-side.
- Cost estimation uses a small rate table; an unknown model reports zero rather than a wrong number.

### Changing provider

Implement `AiAdapter` and return it from `getAdapter()`. The UI, route and schemas do not change.

## Rendering and state

- Marketing pages are server components. They are static where no user data is involved.
- The workspace shell, builder and editor are client components.
- Workspace state is a module store read with `useSyncExternalStore`. Browser storage is hydrated
  once, and writes are explicit (`saveProposal`, `saveClient`).
- The editor keeps a local copy and writes a debounced save (600 ms). It does not re-read the store
  while editing, which avoids save/render loops.
- The editor offers Print/PDF. The print stylesheet hides everything except `#print-root`, so the
  exported file matches the preview.

## Known limits of this build

1. No server database, no auth, no multi-device sync.
2. No file upload: logo upload needs a private object store.
3. No email sending or client share links.
4. Rate limiting is in-memory per instance. Multi-instance deploys need a shared store.
5. PDF export uses the browser print dialog, not a server-side PDF renderer.
6. No i18n. Currency formatting uses `en-US` grouping.

## Path to production data

The next milestone replaces localStorage with Postgres and row-level access:

- `users`, `workspaces`, `memberships`, `clients`, `proposals`, `proposal_versions`.
- Every table carries `workspace_id`; every query is scoped by an authorised membership.
- Proposals are private by default; a share token is a separate, revocable record.
- Draft autosave writes a version row, not the live document, until explicit save.

Until that exists, the app must not claim account security, sharing or backup.
