# Authentication

## Principles

Authentication for the buyer web channel follows a **BFF-owned session model**.

The browser must never receive, store or manage OAuth/OIDC access tokens,
refresh tokens or ID tokens.

---

## Session Cookie (Browser)

The Buyer BFF issues an opaque session identifier as an HTTP cookie.

| Attribute | Requirement |
|-----------|-------------|
| HttpOnly | Required — not readable by JavaScript |
| Secure | Required in all non-local deployed environments |
| SameSite | `Lax` minimum; stricter where flows permit |
| Path | `/` |
| Domain | Host-scoped where deployment permits |
| Expiry | Defined by BFF session policy |

The Next.js frontend **must not** read this cookie in client-side code.

---

## Session Store (Server)

Session state is stored in **Redis or Valkey** (shared, distributed).

The BFF must not depend on:

- In-memory session state tied to a single pod
- Sticky sessions at the load balancer

Conceptual session record (server-side only):

```text
session_id
user_id
customer_id
tenant_context
access_token_encrypted
refresh_token_encrypted
access_token_expiry
session_created_at
last_activity_at
authentication_level
device_metadata
session_version
```

---

## Frontend Auth Integration

The UI determines authentication state exclusively through BFF endpoints.

### Approved endpoints (initial)

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/bff/v1/session` | Current session / login state |
| POST | `/bff/v1/auth/login` | Initiate login (redirect or challenge) |
| POST | `/bff/v1/auth/logout` | End session |

Exact request/response shapes: `docs/API-CONTRACTS.md`.

### UI behaviour

| HTTP status | UI interpretation |
|-------------|-------------------|
| 200 | Success — render authenticated or anonymous state per body |
| 401 | Unauthenticated — redirect to login or show public experience |
| 403 | Authenticated but not authorised for resource |
| 419 / 440 (if adopted) | Session expired — re-authenticate |

---

## CSRF Protection

Mutating requests from the browser to the BFF must use the approved CSRF
strategy (mechanism TBD — see Open Decision OD-002 in `docs/ARCHITECTURE.md`).

Until defined:

- Do not implement ad-hoc CSRF bypasses
- Server Components calling BFF server-to-server may use separate auth (TBD)

---

## Prohibited Patterns (Frontend)

| Pattern | Reason |
|---------|--------|
| `localStorage` / `sessionStorage` for tokens | XSS exposure |
| JavaScript-readable auth cookies | Token theft |
| `NEXT_PUBLIC_*` auth secrets | Bundle exposure |
| Direct IdP redirect from UI without BFF | Bypasses session model |
| Parsing JWT in browser | Tokens must not reach browser |

---

## Login Flow (Conceptual)

```mermaid
sequenceDiagram
    participant Browser
    participant UI as Buyer Web UI
    participant BFF as Buyer BFF
    participant IdP as Identity Provider
    participant Store as Redis/Valkey

    Browser->>UI: Navigate to login
    UI->>BFF: POST /bff/v1/auth/login
    BFF->>IdP: Authorization code flow
    IdP->>BFF: Tokens (server-side only)
    BFF->>Store: Create session
    BFF->>Browser: Set-Cookie (opaque session)
    Browser->>UI: Subsequent requests (cookie automatic)
    UI->>BFF: GET /bff/v1/session
    BFF->>Store: Validate session
    BFF->>UI: Customer-safe session response
```

---

## Server-Side BFF Calls (Next.js)

When Server Components fetch from the BFF:

- Forward the browser session cookie from the incoming request
- Do not invent parallel server credentials unless approved by ADR
- Use server-only modules (`import 'server-only'`)

---

## Logout

Logout must:

1. Call `POST /bff/v1/auth/logout` via approved client
2. Invalidate server session (BFF responsibility)
3. Clear cookie (BFF `Set-Cookie`)
4. Reset client UI state without retaining cached PII

---

## Open Decisions

| ID | Topic |
|----|-------|
| OD-002 | CSRF token delivery (header vs double-submit cookie) |
| OD-003 | Identity provider (Google IAP, Auth0, Keycloak, custom) |
| OD-006 | Session idle timeout vs absolute timeout values |
| OD-007 | Step-up authentication for checkout/payment |

Resolve via ADR before implementation.
