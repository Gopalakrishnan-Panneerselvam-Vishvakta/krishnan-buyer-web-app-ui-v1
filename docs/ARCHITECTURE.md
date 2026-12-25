# Architecture

## Platform Overview

The Vishvakta / Eythal Buyer Commerce Platform is a distributed system
comprising two independently deployed buyer-channel applications and an
internal ecommerce platform of approximately 150 microservices in Google Cloud.

This document describes the **shared platform architecture**. Repository-specific
responsibilities are defined in each repo's `AGENTS.md`.

---

## Approved Request Flow

```text
Customer Browser
  -> Google Cloud HTTPS Load Balancer
  -> Cloud Armor / WAF
  -> buyer-web-app-ui-v1          (Next.js — presentation)
  -> buyer-web-app-bff-v1         (Spring Boot — session & aggregation)
  -> Internal API Gateway
  -> Domain APIs
  -> Backend Microservices
```

```mermaid
flowchart TB
    Browser[Customer Browser]
    LB[GCP HTTPS Load Balancer]
    WAF[Cloud Armor / WAF]
    UI[buyer-web-app-ui-v1]
    BFF[buyer-web-app-bff-v1]
    Redis[(Redis / Valkey)]
    IdP[Identity Provider]
    GW[Internal API Gateway]
    Domain[Domain APIs]
    MS[Microservices ~150]

    Browser --> LB --> WAF --> UI --> BFF
    BFF --> Redis
    BFF --> IdP
    BFF --> GW --> Domain --> MS
```

---

## Repository Boundaries

**Canonical ownership:** [`RESPONSIBILITY-MATRIX.md`](./RESPONSIBILITY-MATRIX.md)

The tables below summarise each repository's role. The matrix is identical in
both repos.

### buyer-web-app-ui-v1 (this repository)

| Owns | Does not own |
|------|--------------|
| UI, UX, routing, forms, rendering, a11y | Session storage, OAuth tokens |
| Presentation state, typed BFF clients | API orchestration, domain truth |
| Customer-safe error display | Error normalization (BFF) |

### buyer-web-app-bff-v1 (companion)

| Owns | Does not own |
|------|--------------|
| Orchestration, aggregation, sessions, auth | System of record |
| Response shaping, error normalization | Pricing / inventory truth |
| Rate limiting, workflow coordination | Generic proxy, internal DTOs |

---

## Documentation sync

Keep platform docs aligned with companion repositories —
see [`DOCUMENTATION-SYNC.md`](./DOCUMENTATION-SYNC.md).

### Local development stack

```text
buyer-web-app-ui-v1          :3000   (browser entry)
buyer-web-app-bff-v1         :8091   (UI BUYER_API_BASE_URL)
buyer-web-app-api-local-mock :8092   (BFF GATEWAY_BASE_URL — local only)
PostgreSQL                   :5434   (mock DATABASE_URL only — not UI/BFF)
```

The UI never calls the mock or PostgreSQL. Cloud deploys replace `:8092` with the real
Internal API Gateway via BFF configuration.

---

## Backend Integration Model

The BFF must not integrate with 150 microservices in an uncontrolled manner.

Backend capabilities are grouped into **domain-facing APIs**:

| Domain | Examples |
|--------|----------|
| Identity and Customer | Profile, addresses, preferences |
| Catalogue | Products, categories, attributes |
| Search and Discovery | Search, browse, facets |
| Pricing | List price, buyer price |
| Promotions | Coupons, offers |
| Cart | Cart lines, merge |
| Checkout | Checkout sessions |
| Orders | Order history, status |
| Payments | Payment initiation (BFF orchestrates, does not own state machine) |
| Inventory | Availability signals |
| Delivery | Shipping options, tracking |
| Reviews | Product reviews |
| Recommendations | Personalised suggestions |
| Seller Information | Seller storefront data |
| Customer Support | Tickets, chat handoff |
| Returns and Refunds | Return initiation |

The BFF aggregates domain responses for frontend consumption.
The frontend consumes **BFF contracts only** (`/bff/v1/...`).

---

## Authentication Architecture

```text
Browser  <— opaque HttpOnly session cookie —>  Buyer BFF  <— OAuth tokens —>  IdP
                                                      |
                                                      v
                                              Redis / Valkey
```

- Browser receives **only** an opaque session cookie
- OAuth access/refresh/ID tokens remain server-side in the BFF session store
- Frontend determines auth state via `GET /bff/v1/session`
- See `docs/AUTHENTICATION.md`

---

## Data and Caching Boundaries

| Layer | Caching allowed | Notes |
|-------|-----------------|-------|
| UI (Next.js) | ISR/SSG for public marketing only | No caching of personalised cart/checkout |
| BFF | Short-lived aggregation caches (TBD per domain) | Must not become inventory/pricing SoT |
| Domain APIs | Owned by backend teams | Source of business truth |

---

## Static Asset Delivery (UI)

| Environment | Static assets |
|-------------|---------------|
| Local | `public/assets/` → `/assets/*` |
| Cloud / on-prem deployed | CDN origin via `NEXT_PUBLIC_CDN_BASE_URL` |

Commerce image **paths** are stored in the database and returned via the BFF.
The UI resolves them with `resolveMediaUrl()` — see `docs/ASSETS.md`.

### SSR boundary

```text
Browser  →  Next.js Server Components (SSR HTML)  →  BFF (JSON)  →  Gateway / DB
```

- **SSR happens in the UI** (Next.js App Router, Server Components).
- **BFF returns JSON only** — it does not render HTML or perform SSR.

Dynamic buyer experiences are SSR via Next.js.
See `docs/DEPLOYMENT.md` and `docs/ASSETS.md`.

---

## Target Folder Structure (UI)

```text
src/
├── app/
│   ├── (public)/
│   ├── (authenticated)/
│   ├── account/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   ├── products/
│   └── search/
├── components/
│   ├── common/
│   ├── commerce/
│   ├── forms/
│   └── layout/
├── features/
│   ├── authentication/
│   ├── catalogue/
│   ├── search/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   └── customer/
├── lib/
│   ├── bff/                  # typed BFF clients (mandatory)
│   ├── configuration/        # env, feature flags
│   ├── observability/
│   ├── security/
│   └── validation/
├── types/
└── tests/
```

**Current state:** **storefront pages complete** (M01–M21) — 16 feature modules,
14 BFF client packages, local stack via workspace `docker-compose.buyer-local.yml`.
Remaining UI work is **optimization** (SEO sitemap, prod URL, performance). See
`docs/MODULE-CATALOG.md` and `README.md`.

---

## Observability (cross-cutting)

| Concern | UI | BFF |
|---------|----|----|
| Correlation ID | Propagate to BFF on every request | Generate/propagate to gateway |
| Tracing | Server-side OpenTelemetry (TBD) | OpenTelemetry |
| Logging | Structured, no PII/tokens | Structured, no tokens/credentials |
| Metrics | Web vitals, RSC timing | Latency, error rate, circuit breakers |

---

## Architecture Change Control

Changes to boundaries, authentication, session model, gateway integration,
or technology baseline require an ADR under `docs/ADR/`.

---

## Open Decisions

| ID | Topic | Status |
|----|-------|--------|
| OD-001 | Same-origin BFF routing vs Next.js rewrite proxy | Open |
| OD-002 | CSRF token delivery mechanism | Open |
| OD-003 | Identity provider selection | Open |
| OD-004 | Correlation ID header name | Open |
| OD-005 | OpenAPI spec location and codegen strategy | Open |

Track resolution in ADRs.
