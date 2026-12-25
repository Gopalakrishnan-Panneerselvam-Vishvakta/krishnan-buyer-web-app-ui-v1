# API Contracts

## Scope

Public HTTP API exposed by `buyer-web-app-bff-v1` to `buyer-web-app-ui-v1`.

- Base path: `/bff/v1`
- Format: JSON
- **Machine-readable spec:** `buyer-web-app-bff-v1/openapi/bff-v1.yaml` (canonical)
- **Governance:** [`docs/CONTRACT-GOVERNANCE.md`](./CONTRACT-GOVERNANCE.md)

The UI must implement clients only against contracts documented here and in
the OpenAPI spec. Internal microservice APIs are not frontend concerns.

Breaking changes require `/bff/v2/` and an ADR.

---

## Transport (UI consumer)

| Concern | Rule |
|---------|------|
| Base URL | `BUYER_API_BASE_URL` (server-only env) |
| Browser calls | Same-origin BFF routes only (see ADR 0002) |
| Content-Type | `application/json` unless specified |
| Credentials | `credentials: 'include'` for cookie session |
| Correlation ID | `X-Correlation-Id` on every request (echoed on response) |
| Session cookie | `buyer_session` (HttpOnly, set by BFF — never read in JS) |

---

## Standard Error Envelope

All BFF non-2xx responses use this shape:

```json
{
  "error": {
    "code": "SESSION_EXPIRED",
    "message": "Your session has expired. Please sign in again.",
    "correlationId": "01HX...",
    "details": []
  }
}
```

| Field | Type | Description |
|-------|------|-------------|
| `code` | string | Machine-readable stable code |
| `message` | string | Customer-safe text (may be shown in UI) |
| `correlationId` | string \| null | Support reference |
| `details` | string[] | Optional validation/detail messages |

**Never** surface internal gateway/microservice messages directly on `/bff/v1`.

### Stable error codes (foundation)

| Code | HTTP | When |
|------|------|------|
| `VALIDATION_FAILED` | 400 | Bean validation / malformed input |
| `UNEXPECTED_ERROR` | 500 | Unhandled server error |
| `SESSION_EXPIRED` | 401 | TBD — session invalid (future) |
| `DEPENDENCY_UNAVAILABLE` | 503/504 | UI maps timeouts (client-side) |

---

## Foundation Endpoints

### GET /bff/v1/health

**Consumer:** Load balancer, orchestrator (not called by UI in production)

**Response 200:**

```json
{
  "status": "UP",
  "components": {
    "sessionStore": "UP",
    "apiGateway": "UP"
  }
}
```

`apiGateway` may be `UP` \| `DOWN` \| `NOT_CONFIGURED` \| `SKIPPED`.

---

### GET /bff/v1/session

**Consumer:** Buyer Web UI (header, route guards, SSR)

**Authentication:** Optional `buyer_session` cookie

**Response 200 (authenticated):**

```json
{
  "authenticated": true,
  "customer": {
    "id": "cus_01HX...",
    "displayName": "Alex Buyer",
    "email": "a***@example.com"
  },
  "session": {
    "expiresAt": "2026-07-16T10:00:00Z",
    "authenticationLevel": "standard"
  }
}
```

**Response 200 (anonymous):**

```json
{
  "authenticated": false,
  "customer": null,
  "session": null
}
```

---

### POST /bff/v1/auth/login

**Consumer:** Buyer Web UI login flow

**Request** (body optional):

```json
{
  "returnUrl": "/account"
}
```

| Field | Rules |
|-------|-------|
| `returnUrl` | Optional, max 2048 chars, default `/` |

**Response 200:**

```json
{
  "redirectUrl": "http://localhost:8091/bff/v1/auth/dev/callback?returnUrl=%2Faccount"
}
```

In **dev** mode, `redirectUrl` points to `GET /bff/v1/auth/dev/callback`.  
In **oidc** mode, `redirectUrl` will point to the IdP (OD-003).

---

### GET /bff/v1/auth/dev/callback

**Consumer:** Browser redirect (dev auth only)

**Query:** `returnUrl` (optional, default `/`)

**Response 302:** `Location: <returnUrl>` + `Set-Cookie: buyer_session=...`  
**Response 404:** When `auth.mode` is not `dev`

---

### POST /bff/v1/auth/logout

**Authentication:** `buyer_session` cookie (optional — idempotent clear)

**Response 204:** No body. Clears session cookie via `Set-Cookie`.

---

## Planned Domain Endpoints

Do not implement until added to `openapi/bff-v1.yaml` and this document.

| Domain | Routes | Status |
|--------|--------|--------|
| Catalogue | `GET /bff/v1/categories/tree`, `GET /bff/v1/categories/plp`, `GET /bff/v1/products/{id}`, … | Tree + PLP live; PDP planned |
| Search | `GET /bff/v1/search` | Live |
| Cart | `GET/PUT/DELETE /bff/v1/cart...` | Live (Mongo) |
| Checkout | `POST /bff/v1/checkout/sessions`, `GET /bff/v1/checkout/sessions/{id}`, `PUT .../shipping`, `PUT .../payment`, `POST .../place-order` (`Idempotency-Key`), `GET /bff/v1/checkout/confirmations/{token}`, `GET /bff/v1/checkout/delivery-options?pincode=`, `GET /bff/v1/checkout/payment-methods?totalMinor=` | Live (Phase 1, authenticated) |
| Orders | `GET /bff/v1/orders/...` | Planned |
| Customer wishlist | `GET/PUT/DELETE /bff/v1/customer/wishlist...` | Live |
| Customer addresses | `GET/POST /bff/v1/customer/addresses`, `PATCH/DELETE /bff/v1/customer/addresses/{id}` | Live |
| Customer profile | `GET/PATCH /bff/v1/customer/...` | Planned |

---

## Frontend Client Organisation

```text
src/lib/bff/
  http.ts                 # server fetch + cookie forwarding
  correlation.ts          # X-Correlation-Id
  errors.ts               # maps error envelope → BffError
  session/client.ts       # GET /bff/v1/session
  session/types.ts        # must match OpenAPI schemas
  auth/browser-client.ts  # login / logout
  auth/types.ts
```

Types in `*/types.ts` must match `openapi/bff-v1.yaml` component schemas.

---

## Downstream contracts (BFF → gateway)

Not part of this public API. See
[`buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md`](../../buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md).

The BFF maps gateway responses to buyer-facing `/bff/v1` shapes documented here.

---

## Versioning and Compatibility

- UI and BFF deploy independently
- Backward-compatible changes: additive JSON fields only
- Breaking changes: `/bff/v2/` + ADR + coordinated release

---

## Contract Testing

| Layer | Command / approach |
|-------|-------------------|
| OpenAPI lint | BFF `./scripts/validate-openapi.sh` |
| BFF compliance | `ApiContractComplianceTest` (JUnit) |
| UI types | Manual sync with OpenAPI until codegen (OD-005) |
| E2E | Local BFF + mock downstream |
| Gateway | Mock `GATEWAY-CONTRACTS.md` + BFF `integration/*` |

---

## Open Decisions

| ID | Topic |
|----|-------|
| OD-005 | OpenAPI codegen for UI clients |
| OD-008 | Pagination standard |
| OD-009 | Idempotency-Key header for mutations |
| OD-018 | OAuth production callback path |

**Resolved:** OD-004 — correlation header is `X-Correlation-Id`.
