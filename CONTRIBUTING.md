# Contributing

## Before you start

- Read `README.md` and `docs/technical-architecture.md`.
- Check the roadmap to see which milestone is active.
- Keep changes inside one milestone.

## Local checks

Run these before every commit:

```bash
npm run typecheck
npm run test
npm run build
```

Fix failures. Do not skip a test or weaken an assertion to make a check pass.

## Code rules

- TypeScript strict. No `any` in new code unless a library forces it, and then comment why.
- Money logic lives in `src/lib/pricing.ts` and is unit tested. Do not duplicate it in components.
- Server-only code must not import client APIs. Keys are read only in `src/lib/ai/provider.ts`.
- Every AI result must keep the demo/live label.
- Forms need a label, an error message and a keyboard path.
- Do not add a dependency for something the platform already does.

## Content rules

- No invented statistics, reviews, logos, customer counts or certifications.
- A new template must have original deliverables and exclusions, not a recolour.
- A new guide needs a method, an example and a stated limit. Thin pages are rejected.
- Keep the "not legal or tax advice" note on anything that looks like a contract clause.

## Commits

- One logical change per commit.
- Message says why, not just what.
- Never commit `.env` files, keys, tokens, client data or private documents.

## Security

Report a vulnerability to hello@scopepilot.ai. Do not open a public issue with reproduction steps
that include real data.
