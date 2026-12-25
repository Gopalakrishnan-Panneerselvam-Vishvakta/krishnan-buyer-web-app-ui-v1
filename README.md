# Eythal Buyer Web UI

## Overview

`buyer-web-app-ui-v1` is the buyer-facing web application for the Eythal
commerce platform.

It is a separately deployable Next.js application responsible for rendering
the customer experience across product discovery, search, cart, checkout,
orders, customer accounts and post-purchase journeys.

This repository is not the ecommerce backend.

All protected ecommerce operations are performed through
`buyer-web-app-bff-v1`.

---

## System Context

```mermaid
flowchart LR
    A[Customer Browser]
    B[Cloud Load Balancer]
    C[Cloud Armor]
    D[Buyer Web UI]
    E[Buyer BFF]
    F[Internal API Gateway]
    G[Domain APIs]
    H[Backend Microservices]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
```

---

## Core Architecture Rules

- The frontend calls only the Buyer BFF.
- The frontend does not call internal microservices.
- The frontend does not store OAuth access or refresh tokens.
- Authentication is represented in the browser by an opaque secure session cookie.
- Core ecommerce business logic remains in backend domain services.
- API access must pass through typed BFF clients.
- Architecture changes require an ADR.

---

## Technology

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 16.2.10 |
| UI | React | 19.2.7 |
| Language | TypeScript | 7.0.2 |
| Styling | Tailwind CSS | 4.3 |
| Runtime | Node.js (Current) | v26.5.0 |
| Package manager | pnpm | 11.13.0 |

Exact supported versions are documented in the package manifest and
`docs/DEVELOPMENT-STANDARDS.md`.

---

## Repository Responsibilities

This application owns:

- Buyer-facing pages, responsive presentation, accessibility, SEO
- Server-side rendering, customer interactions, BFF request invocation
- Presentation-level state, customer-safe error experiences

It does not own:

- Authentication tokens, session storage, payment decisions
- Pricing calculations, inventory truth, order orchestration
- Direct microservice integrations

---

## Design Philosophy — Feel Good

The entire UI follows a **feel-good design approach**: warm, premium,
friendly, and calm. Soft pastel gradients, generously rounded corners,
cartoon-style illustrations, gentle motion (always reduced-motion safe),
data-driven composition, and accessibility built in.

**Canonical reference:** [`docs/DESIGN-PRINCIPLES.md`](./docs/DESIGN-PRINCIPLES.md)
— read it before building or restyling any UI surface. The `/categories`
page is the reference implementation of this philosophy.

---

## Required Documentation

Read before contributing:

- [`AGENTS.md`](./AGENTS.md)
- [`docs/DESIGN-PRINCIPLES.md`](./docs/DESIGN-PRINCIPLES.md) — **feel-good design philosophy (all UI work)**
- [`docs/RESPONSIBILITY-MATRIX.md`](./docs/RESPONSIBILITY-MATRIX.md) — **canonical UI vs BFF ownership**
- [`docs/DOCUMENTATION-SYNC.md`](./docs/DOCUMENTATION-SYNC.md) — keep both repos aligned
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- [`docs/AUTHENTICATION.md`](./docs/AUTHENTICATION.md)
- [`docs/API-CONTRACTS.md`](./docs/API-CONTRACTS.md)
- [`docs/SECURITY.md`](./docs/SECURITY.md)
- [`docs/DEVELOPMENT-STANDARDS.md`](./docs/DEVELOPMENT-STANDARDS.md)
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)
- [`docs/ADR/README.md`](./docs/ADR/README.md)

---

## Deployment Profiles

| Profile | Env file | Use case |
|---------|----------|----------|
| `local` | `env/local.env` | Developer machine |
| `cloud-dev` | `env/cloud-dev.env` | Cloud staging / integration |
| `on-prem-dev` | `env/on-prem-dev.env` | On-prem non-production |
| `cloud-prod` | `env/cloud-prod.env` | Cloud production |

```bash
./scripts/with-env.sh local pnpm dev
```

See [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) and [`docs/ENVIRONMENTS.md`](./docs/ENVIRONMENTS.md).

---

## Companion repositories

| Repository | Role |
|------------|------|
| `buyer-web-app-bff-v1` | Buyer BFF — see its `AGENTS.md` and shared [`docs/RESPONSIBILITY-MATRIX.md`](../buyer-web-app-bff-v1/docs/RESPONSIBILITY-MATRIX.md) |
| `buyer-web-app-api-local-mock` | Local gateway/domain mock — **BFF consumer only**; see [`docs/GATEWAY-CONTRACTS.md`](../buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md) |

---

## Status

**Storefront pages: complete.** All commerce modules (M01–M21) have live routes under
`src/app/` — browse, search (including dynamic filters), cart, checkout, account,
orders, returns, help, and legal content. Deep links (reset password, seller contact,
shared lists, package tracking) are implemented where the journeys need them.

**Next focus: optimization** (not net-new page modules):

- **Production SEO** — correct `NEXT_PUBLIC_SITE_URL`, expand `sitemap.ts` with
  indexable category/PDP URLs, Search Console submission (`docs/SEO.md`)
- **Performance & UX polish** — Core Web Vitals, asset tuning, ongoing feel-good
  refinements per `docs/DESIGN-PRINCIPLES.md`
- **Optional content URLs** — e.g. `/about`, dedicated `/shipping-policy` aliases;
  only if marketing/legal asks for them (shipping/returns policy already lives on
  `/help?policy=…`)

Canonical route list: [`docs/MODULE-CATALOG.md`](./docs/MODULE-CATALOG.md).  
**Find Your Moments (15×10 chapters):** [`MOMENTS-CATALOG.md`](../MOMENTS-CATALOG.md) at workspace root. Smoke: `./scripts/smoke-moments.sh` from repo root (requires buyer stack). Full chapter crawl: `MOMENTS_BFF_CRAWL=all ./scripts/smoke-moments.sh`.

### Local run (full buyer stack)

Prefer the workspace buyer stack (UI :3000 → BFF :8091 → mock API):

```bash
# From repo root (cursor-workspace)
./scripts/buyer-stack-up.sh
# After UI/BFF/mock changes:
./scripts/buyer-stack-rebuild-apps.sh
```

Open [http://localhost:3000](http://localhost:3000) for the storefront or
[http://localhost:3000/login](http://localhost:3000/login) for sign-in.

Standalone UI + BFF dev (without Docker stack) remains supported via
`./scripts/with-env.sh local pnpm dev` and `buyer-web-app-bff-v1` `bootRun`.
