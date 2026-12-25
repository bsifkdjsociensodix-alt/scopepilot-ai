# Security plan

## Current posture (this build)

- No user accounts, no server database, no private file storage.
- Proposal and client data live in the user's browser localStorage.
- One server endpoint: `POST /api/ai/generate`.
- No third-party scripts by default.

This is a small attack surface. It is also a limited product: there is no account security because
there are no accounts. The app must not imply otherwise.

## Implemented controls

| Control | Implementation |
| --- | --- |
| Secret handling | Provider key read only in `src/lib/ai/provider.ts` on the server; `.env*` ignored by git; no key in client code |
| Input size | Request body capped at 20 KB before parsing |
| Input shape | Task whitelist; every field typed, truncated and clamped server-side |
| Output validation | Provider JSON re-shaped field by field; unknown fields dropped; array lengths capped |
| Rate limiting | Fixed window, 12 requests/minute per client key, in-memory |
| Error hygiene | Provider errors and status details stay server-side; the client gets a short message |
| Transport | HTTPS on the hosting platform; HSTS to be enabled at the edge |
| Headers | `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `X-DNS-Prefetch-Control`; `poweredByHeader` off |
| XSS | React escapes output by default; the one `dangerouslySetInnerHTML` use is JSON-LD with `<` escaped |
| Injection | No SQL in this build; all local data is parsed as JSON with a try/catch |
| CSRF | The AI route accepts JSON only and no state-changing cookie exists; cookies will require CSRF tokens when accounts arrive |
| Clickjacking | Frame denial header |
| Link safety | No user-supplied URLs are rendered as links |
| Dependency count | Four runtime packages; fewer surfaces to patch |

## Threat model

| Threat | Impact | Current mitigation | Required next |
| --- | --- | --- | --- |
| Cost abuse of the AI route | Provider bill | Rate limit, demo default, key required | Shared-store limits, per-workspace quota, provider spend cap |
| Prompt injection through form fields | Bad output | Input truncation, output validation, no tool use by the model | Add a system-prompt guard and block URL-like instructions |
| XSS via generated text | Session/data theft | React escaping, no raw HTML rendering | Keep; add CSP |
| Data loss in browser | Lost work | Autosave, PDF export, clear warning | Accounts and database, version history |
| Stolen laptop with saved drafts | Client data exposure | Browser storage only | Optional passcode and encrypted storage after accounts |
| Enumeration of proposal ids | Unauthorised read | No server storage, ids are local | Share tokens must be unguessable and revocable |
| Malicious upload | Code execution | Uploads are disabled | Private storage, MIME and size checks, antivirus, signed URLs |
| Secret in git | Full provider access | `.gitignore`, `.env.example` only | Secret scanning in CI, key rotation runbook |

## Production requirements before accounts launch

1. **Authentication:** a vetted provider or a reviewed first-party implementation; email verification;
   password hashing with Argon2id or bcrypt cost ≥ 12; session cookies `HttpOnly`, `Secure`,
   `SameSite=Lax`; rotation on privilege change.
2. **Authorisation:** every read and write scoped by workspace membership, enforced server-side, not
   in the UI. Add automated tests that user A cannot read user B's proposal by id.
3. **Database:** Postgres with row-level security or a mandatory repository-level workspace filter.
   Migrations reviewed; no production data in development.
4. **Files:** private object storage, per-workspace prefix, signed URLs with short expiry, MIME and
   size validation, image re-encoding.
5. **CSRF:** token or double-submit cookie for state-changing requests once cookies exist.
6. **CSP:** start in report-only, then enforce. `default-src 'self'`; allow the font and script
   sources actually used. AdSense requires specific sources when enabled; add them only then.
7. **Rate limits:** shared store, separate buckets for auth, AI and share-link access.
8. **Audit log:** proposal share, delete and role change events, retained for a defined period.
9. **Backups:** automated, encrypted, with a tested restore.
10. **Monitoring:** error tracking without proposal content, uptime checks, provider spend alerts.

## Privacy posture

- No analytics script by default.
- No advertising by default.
- AI requests contain only the submitted fields, never the whole workspace.
- A privacy policy, cookie policy and refund policy are published and linked in the footer.
- Data export is a PDF today. A full JSON export belongs with the accounts milestone.

## What must never ship

- A provider key in client code, a commit, a screenshot or a support reply.
- A user-visible claim of SOC 2, ISO 27001, GDPR certification or "bank-level security". We hold no
  such certification.
- Ads inside the editor, login or checkout.
- A share link that is a guessable sequence.
- A "delete account" button that only hides the record.

## Reporting a vulnerability

Email bilalbuledi778@gmail.com with steps to reproduce. Do not include live client data. We will confirm
receipt and a timeline. No bounty is offered in this build; that is stated plainly rather than
implied.
