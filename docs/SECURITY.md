# Security

## Threat Model (Buyer Web UI)

Primary assets:

- Buyer session (opaque cookie — BFF-owned)
- Personal data displayed in UI
- CSRF integrity of mutating requests

Primary threats:

- XSS leading to session abuse or data exfiltration
- Misconfigured public env vars exposing secrets
- Direct microservice access bypassing BFF controls
- Information disclosure via error messages or logs

---

## Authentication and Session

| Rule | Enforcement |
|------|-------------|
| No tokens in browser storage | Code review + lint rules (TBD) |
| No `NEXT_PUBLIC_` secrets | `src/config/env.ts` validation |
| Cookie not read in JS | No `document.cookie` for auth |
| Session validated by BFF only | UI calls `/bff/v1/session` |

---

## Environment Variables

| Variable | Exposure | Allowed |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Client | Yes |
| `NEXT_PUBLIC_CDN_BASE_URL` | Client | Yes |
| `NEXT_PUBLIC_BUYER_APP_ENV` | Client | Yes (non-secret profile tag) |
| `BUYER_API_BASE_URL` | Server only | Yes |
| OAuth secrets | Server only | **BFF only — never in UI repo** |

Never commit `.env.local`, credentials, or API keys.

---

## Content Security

- Sanitise any rich HTML from backend before render
- Avoid `dangerouslySetInnerHTML` without approved sanitiser
- Subresource Integrity for third-party scripts (if any)
- CSP headers — defined at load balancer / Next.js config (TBD)

---

## CSRF

Mutating browser requests to BFF must follow approved CSRF strategy.
Do not implement state-changing client `fetch` until CSRF is defined.

---

## Logging and Observability

**Never log:**

- Session cookies
- Authorization headers
- Full request/response bodies with PII
- Stack traces shown to customers

Use correlation IDs for support without exposing internal paths.

---

## Dependency Security

- `pnpm audit` in CI (when configured)
- Pin major dependencies; review Renovate/Dependabot (TBD)
- No unvetted client-side analytics SDKs without security review

---

## Secure Development Checklist

Before merging:

- [ ] No secrets in code or `NEXT_PUBLIC_*`
- [ ] BFF-only API access (no internal gateway URLs)
- [ ] Customer-safe error messages
- [ ] Auth state not stored in localStorage/sessionStorage
- [ ] Server-only modules for BFF credentials
- [ ] Security doc updated if threat model changed

---

## Incident Response

Security issues: escalate per organisational policy (contact TBD).
Do not disclose vulnerabilities in public commit messages.

---

## Open Decisions

| ID | Topic |
|----|-------|
| OD-010 | CSP policy definition |
| OD-011 | Client-side analytics allowlist |
| OD-002 | CSRF mechanism |
