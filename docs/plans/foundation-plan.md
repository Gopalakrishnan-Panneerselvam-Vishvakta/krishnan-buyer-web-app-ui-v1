# Foundation Plan — Buyer Web UI

**Repository:** `buyer-web-app-ui-v1`  
**Status:** Proposed — awaiting approval  
**Related:** [`repository-foundation-review.md`](./repository-foundation-review.md)

---

## Objective

Establish governance, project scaffold, BFF client foundation, and first
architecture-valid vertical slice (`GET /bff/v1/session`) without
implementing full ecommerce features.

---

## Background

The buyer platform splits UI and BFF into separate deployable repositories.
~150 microservices sit behind an internal API Gateway. The UI must never
call them directly.

---

## Scope

- Documentation and Cursor rules (Phase 1)
- Next.js + Tailwind scaffold
- Typed BFF HTTP layer
- Session probe vertical slice
- Health endpoint
- Test and CI foundation
- Environment profile alignment with BFF

---

## Out of Scope

- Catalogue, search, cart, checkout, orders UI
- Payment integration
- Production CDN upload pipeline
- Direct microservice integration
- BFF implementation (separate repo)

---

## Current State

See repository foundation review. Documentation Phase 1 complete.
No runnable Next.js app.

---

## Proposed Design

### Request flow (first slice)

```text
Browser -> UI (SSR page)
       -> src/lib/bff/session/client.ts (server-side)
       -> GET /bff/v1/session (Buyer BFF)
       -> Redis session lookup (BFF)
       -> Customer-safe JSON response
```

---

## Affected Files (upcoming phases)

| Phase | Files |
|-------|-------|
| 2 | `package.json`, `next.config.ts`, `src/app/**` |
| 3 | `src/lib/bff/http.ts`, `src/lib/bff/session/**` |
| 4 | `docs/API-CONTRACTS.md` (finalize session contract) |
| 5 | `src/lib/observability/**`, error boundaries |
| 6 | `vitest.config.ts`, `playwright.config.ts`, `.github/workflows/**` |

---

## API Changes

- Consumes `GET /bff/v1/session` (BFF repo must implement)
- No new UI-exposed API routes except `/api/health`

---

## Authentication and Authorization

- Forward session cookie on server-side BFF calls
- Render authenticated vs anonymous header state
- No token handling in browser

---

## Failure Handling

| Condition | UI behaviour |
|-----------|--------------|
| BFF unreachable | Degraded anonymous + retry message |
| 401 | Show login link |
| 500 | Generic error, correlation ID for support |

---

## Observability

- Propagate `X-Correlation-Id` on BFF requests
- Log server errors without PII

---

## Testing

| Type | Coverage |
|------|----------|
| Unit | BFF client error mapping, `getAssetUrl` |
| Component | Session-aware header states (mocked BFF) |
| E2E | Home page loads; session probe (with local BFF) |

---

## Rollout

1. Merge scaffold to `main`
2. Deploy to `cloud-dev` behind LB (no traffic until BFF ready)
3. Enable session slice when BFF `GET /bff/v1/session` is live

---

## Rollback

Revert container image / deployment revision. No data migrations.

---

## Acceptance Criteria

- [ ] Documentation complete and consistent
- [ ] `pnpm build` passes all profiles
- [ ] Session slice works against local BFF
- [ ] No architecture boundary violations in code review
- [ ] CI green

---

## Assumptions

Listed in repository foundation review.

---

## Open Decisions

OD-001, OD-002, OD-003, OD-005 — resolve before Phase 3.

---

## Phased Implementation

### Phase 1 — Documentation and Governance ✅

- AGENTS.md, README.md, docs/*, .cursor/rules/*, plans

### Phase 2 — Project Scaffolding ✅

- Next.js 16, React 19, TypeScript 7, Tailwind v4
- Layout shell, `/api/health`, env-wired pnpm scripts

### Phase 3 — Authentication Foundation ✅

- BFF: Redis sessions, `GET /bff/v1/session`, login/logout, dev callback
- UI: `src/lib/bff/http.ts`, session probe in header, `/login`, Next.js rewrites

### Phase 4 — API Contract Foundation

- Finalise OpenAPI for session endpoints
- Optional codegen into `src/lib/bff/types/`
- Contract test against BFF mock

### Phase 5 — Observability and Error Handling

- Correlation ID middleware
- `error.tsx`, `loading.tsx` patterns
- Customer-safe error component

### Phase 6 — Testing Foundation

- Vitest + RTL
- Playwright smoke test
- GitHub Actions / Cloud Build (TBD)

### Phase 7 — First Vertical Feature Slice

**Session probe only** — then sequentially:

1. Search results (read-only)
2. Product details (read-only)
3. Cart
4. Checkout
5. Orders

Do not skip ahead without approved plan per feature.
