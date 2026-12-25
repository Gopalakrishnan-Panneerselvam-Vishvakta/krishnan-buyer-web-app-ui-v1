# Responsibility Matrix

**Platform:** Vishvakta / Eythal Buyer Commerce Platform  
**Repositories:** `buyer-web-app-ui-v1` · `buyer-web-app-bff-v1`  
**Related (local dev only):** `buyer-web-app-api-local-mock`  
**Status:** Canonical — keep identical in both repositories  
**Last updated:** 2026-07-15

This document is the **single source of truth** for what each deployable owns.
If responsibility guidance conflicts elsewhere, **this file wins** unless superseded
by an accepted ADR.

When this file changes, update the copy in **both** repositories in the same
change set. See [`DOCUMENTATION-SYNC.md`](./DOCUMENTATION-SYNC.md).

---

## Request flow

```text
Customer Browser
  -> buyer-web-app-ui-v1        (presentation channel)
  -> buyer-web-app-bff-v1        (buyer API boundary)
  -> Internal API Gateway
  -> Domain APIs
  -> Backend Microservices (~150)
```

**Local development** replaces the gateway + domain APIs with the mock service
(see [Local mock](#local-development-mock-buyer-web-app-api-local-mock)):

```text
Customer Browser
  -> buyer-web-app-ui-v1
  -> buyer-web-app-bff-v1
  -> buyer-web-app-api-local-mock   (:8092, local only)
```

The browser must **never** call internal microservices, the API Gateway, or the
local mock directly.

---

## Frontend responsibilities (`buyer-web-app-ui-v1`)

The **Buyer Web UI** is responsible for everything the customer **sees,
interacts with, and experiences** in the browser channel. It does not own
commerce business truth or backend orchestration.

| Responsibility | Owns | Examples |
|----------------|------|----------|
| **UI** | Visual presentation, design system, components, layout | Product cards, header, footer, design tokens |
| **UX** | Interaction design, flows, feedback, perceived performance | Loading skeletons, empty states, error messaging tone |
| **Routing** | Page routes, layouts, navigation, deep links | `/products/[slug]`, `/cart`, `/checkout`, route groups |
| **Forms** | Form UI, client-side input UX, presentation validation | Address form fields, inline field errors (non-authoritative) |
| **Rendering** | SSR, RSC, streaming, hydration boundaries | Server Components, `loading.tsx`, SEO metadata |
| **SEO** | Discoverability, crawlability, rich results | `generateMetadata`, canonical URLs, sitemap, robots, JSON-LD |
| **State management** | Presentation and interaction state only | Cart drawer open/closed, filter UI state, form draft UX |
| **Accessibility** | WCAG compliance, semantics, keyboard, screen readers | Focus management, labels, contrast, ARIA |

### Frontend also owns

- Typed **BFF client** layer (`src/lib/bff/`) — never raw `fetch` in components
- Customer-safe display of errors returned by the BFF
- Static asset resolution (`getAssetUrl`, CDN/local `public/assets/`)
- Frontend analytics via approved instrumentation
- i18n-ready copy structure (when introduced)

### Frontend must never

- Call internal microservices or the API Gateway
- Store OAuth access/refresh/ID tokens (`localStorage`, `sessionStorage`, JS-readable cookies)
- Implement authoritative pricing, inventory, payment, or order business rules
- Own session storage, token refresh, or authorization policy
- Put secrets in `NEXT_PUBLIC_*` variables
- Orchestrate backend workflows across domain services

---

## BFF responsibilities (`buyer-web-app-bff-v1`)

The **Buyer BFF** is the **only** backend the browser channel talks to. It
orchestrates, composes, and secures — but does **not** become the system of
record for commerce entities.

| Responsibility | Owns | Examples |
|----------------|------|----------|
| **API orchestration** | Sequencing and composing calls to domain APIs | Fetch catalogue + pricing + inventory for PDP view model |
| **Data aggregation** | Combining multiple domain responses into one buyer payload | Cart lines + promotions + delivery options |
| **Session management** | Opaque browser session, distributed session store | Redis/Valkey session records, cookie issuance |
| **Authentication** | OIDC/login flow, token exchange, refresh, logout | Authorization code flow, server-side token storage |
| **Authorization** | Resolving buyer permission context for downstream calls | Roles/scopes/tenant propagated to gateway — not from raw browser headers |
| **Response shaping** | Buyer-oriented DTOs — not microservice-shaped APIs | `/bff/v1/*` contracts consumed by the UI |
| **Error normalization** | Stable, customer-safe error envelope | Map internal failures to `error.code` + safe `message` |
| **Rate limiting** | Buyer-channel throttling and abuse controls | Per-session/IP limits on sensitive endpoints |
| **Caching** | Short-lived, non-authoritative aggregation caches | PDP shell cache with explicit TTL — never inventory/pricing SoT |
| **Backend workflow coordination** | Multi-step backend flows initiated by the buyer | Checkout initiation, payment handoff — without owning state machines |

### BFF also owns

- CSRF protection (when defined — see ADR OD-002)
- Correlation ID and trace propagation to the gateway
- Downstream timeouts, retries (idempotent only), circuit breakers
- OpenAPI contract for `/bff/v1/*` public surface

### BFF must never

- Become the system of record for catalogue, orders, payments, or inventory
- Access another microservice's database
- Expose internal service DTOs directly to the browser
- Provide a generic proxy (`/proxy/{service}/{path}`)
- Accept downstream service names or URLs from browser input
- Store sessions only in JVM pod memory
- Return OAuth tokens in API responses
- Log tokens, cookies, credentials, or sensitive PII

---

## Local development mock (`buyer-web-app-api-local-mock`)

**Dev/test only — not deployed to cloud.** Stands in for Internal API Gateway +
Domain APIs when the BFF runs locally. The UI **never** calls this service.

| Responsibility | Mock owns | Mock must not own |
|----------------|-----------|-------------------|
| Gateway-shaped HTTP responses | ✓ | |
| Fixture JSON for domain APIs | ✓ | |
| `/bff/v1` buyer API | | ✓ (BFF) |
| Session / OAuth / CSRF | | ✓ (BFF) |
| UI rendering and routing | | ✓ (UI) |
| Authoritative commerce truth | | ✓ (domain APIs in cloud) |

Full mock ownership: [`buyer-web-app-api-local-mock/docs/RESPONSIBILITY-MATRIX.md`](../../buyer-web-app-api-local-mock/docs/RESPONSIBILITY-MATRIX.md)

**Repointing:** cloud integration changes BFF `GATEWAY_BASE_URL` only — UI and
BFF application code stay the same.

---

## Quick reference — who handles what?

| Concern | UI | BFF | Mock (local) | Domain microservices |
|---------|:--:|:---:|:------------:|:--------------------:|
| Page layout & navigation | ✓ | | | |
| Form rendering & UX validation | ✓ | | | |
| SSR / client interactivity | ✓ | | | |
| Session cookie in browser | | ✓ | | |
| OAuth tokens | | ✓ | | |
| Login / logout orchestration | initiates | ✓ | | |
| Buyer permission policy | displays result | ✓ | | authoritative rules |
| Product price truth | displays | aggregates | | ✓ |
| Inventory truth | displays | aggregates | | ✓ |
| Order / payment state machines | displays progress | coordinates | | ✓ |
| Stable `/bff/v1` API contract | consumes | ✓ publishes | | |
| Internal gateway routes | | ✓ calls | ✓ simulates (local) | ✓ exposes |

---

## Enforcement

- **AI agents:** read this file before planning or implementing features
- **Code review:** reject changes that cross the boundary without an ADR
- **New features:** default question — “does this belong in UI, BFF, or domain?”

---

## Related documents

| Document | Purpose |
|----------|---------|
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Platform topology and integration model |
| [`AUTHENTICATION.md`](./AUTHENTICATION.md) | Session and OIDC detail |
| [`API-CONTRACTS.md`](./API-CONTRACTS.md) | `/bff/v1` public contracts |
| [`DOCUMENTATION-SYNC.md`](./DOCUMENTATION-SYNC.md) | Keeping both repos aligned |

---

## Change control

Changes to this matrix require:

1. Update in **both** `buyer-web-app-ui-v1` and `buyer-web-app-bff-v1`
2. Update `AGENTS.md` in both repos if reading order or rules change
3. ADR if the change alters an approved architecture boundary
