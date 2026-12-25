# Repository Foundation Review

**Repository:** `buyer-web-app-ui-v1`  
**Date:** 2026-07-15  
**Status:** Architecture review — no product features implemented

---

## Current Repository State

Greenfield-adjacent. Governance documentation, environment profiles, partial
configuration code, and Cursor rules exist. No Next.js application scaffold,
no `package.json`, no BFF client layer, no tests, no CI/CD.

---

## Existing Technology and Versions

| Item | Status |
|------|--------|
| Next.js 16.2.10 | Documented — not installed |
| React 19.2.7 | Documented — not installed |
| TypeScript 7.0.2 | `tsconfig.json` present — no app code to compile |
| Tailwind CSS 4.3 | Documented — not configured |
| pnpm 11.13.0 | Documented — no `package.json` |
| Node.js v26.5.0 | Documented |

---

## Existing Folder Structure

```text
buyer-web-app-ui-v1/
├── AGENTS.md, README.md
├── docs/ARCHITECTURE.md, AUTHENTICATION.md, API-CONTRACTS.md,
│       DEVELOPMENT-STANDARDS.md, SECURITY.md, DEPLOYMENT.md,
│       ENVIRONMENTS.md, ADR/README.md, plans/
├── env/local.env, cloud-dev.env, on-prem-dev.env, cloud-prod.env
├── scripts/with-env.sh
├── src/config/env.ts, environments/
├── src/lib/assets.ts
├── public/assets/.gitkeep
├── .cursor/rules/*.mdc
├── tsconfig.json, .env.example, .gitignore
└── (no package.json, no src/app/)
```

---

## Existing Authentication Approach

**None implemented.**

Target model documented: opaque HttpOnly session cookie owned by BFF;
UI reads state via `GET /bff/v1/session` only.

---

## Existing API Integration Approach

**Partial env only.**

- `BUYER_API_BASE_URL` points at local BFF `:8091` (resolved — see `docs/ENVIRONMENTS.md`)
- `src/lib/bff/` clients exist for session/auth
- Mock alignment documented in `buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md`

---

## Existing Tests

**None.**

---

## Existing CI/CD

**None.**

---

## Conflicts With Target Architecture

| # | Conflict | Severity | Resolution |
|---|----------|----------|------------|
| C1 | `BUYER_API_BASE_URL` labelled as generic API/mock, not BFF | **Resolved** | UI → BFF only; mock is BFF downstream |
| C2 | No `src/lib/bff/` — old references to `src/lib/api/` | **Resolved** | `lib/bff/` in place |
| C3 | No same-origin / rewrite strategy for BFF | **Resolved** | ADR 0002 — Next.js rewrites |
| C4 | `buyer-web-app-api-local-mock` may not match BFF contracts | **In progress** | `GATEWAY-CONTRACTS.md` + foundation plan |
| C5 | No health endpoints | Low | Add during scaffold phase |

---

## Security Findings

| # | Finding | Severity |
|---|---------|----------|
| S1 | No application code — no runtime vulnerabilities yet | Info |
| S2 | `env/*.env` contain placeholder hostnames only — acceptable | Info |
| S3 | CSRF strategy undefined before mutating flows | High (future) |
| S4 | No CSP / security headers configuration | Medium (future) |

---

## Missing Foundation Components

- [ ] `package.json` with pinned dependencies
- [ ] Next.js App Router scaffold (`src/app/`)
- [ ] Tailwind CSS v4 setup
- [ ] ESLint + Prettier
- [ ] `src/lib/bff/` base client (correlation ID, error mapping)
- [ ] Session client (`GET /bff/v1/session`)
- [ ] Health route `/api/health`
- [ ] Vitest + RTL setup
- [ ] Playwright setup
- [ ] CI pipeline (lint, typecheck, test, build)
- [ ] `.nvmrc` / `packageManager` field
- [ ] OpenAPI client generation (pending OD-005)

---

## Proposed Target Structure

See `docs/ARCHITECTURE.md` — full `src/app/`, `src/features/`, `src/lib/bff/`.

---

## Files to Create or Modify

### Phase 1 (Documentation) — **Complete**

- AGENTS.md, README.md, docs/*, .cursor/rules/*, docs/plans/*

### Phase 2 (Scaffold) — Pending approval

- `package.json`, `next.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`
- `src/lib/bff/http.ts`, `src/lib/bff/session/client.ts`
- `.nvmrc`, ESLint config, `pnpm-lock.yaml`

---

## Phased Foundation Plan

See [`foundation-plan.md`](./foundation-plan.md).

---

## Assumptions

1. Buyer BFF will expose `/bff/v1/*` OpenAPI spec.
2. UI and BFF can be deployed behind same hostname (pending OD-001).
3. Local dev can use BFF running on a separate port until same-origin proxy exists.
4. Redis/Valkey session store is provisioned by platform team for BFF.
5. Internal API Gateway routes exist per domain (may be stubbed initially).

---

## Decisions Required

| ID | Decision | Owner |
|----|----------|-------|
| OD-001 | Same-origin BFF routing vs separate origin + CORS | Platform architect |
| OD-002 | CSRF mechanism | Security + BFF lead |
| OD-003 | Identity provider | Platform architect |
| OD-005 | OpenAPI codegen vs hand-written clients | UI lead |
| OD-012 | UI hosting (Cloud Run vs GKE) | DevOps |

---

## Acceptance Criteria (Foundation Complete)

- [ ] `pnpm build` succeeds for `local` profile
- [ ] `GET /bff/v1/session` integrated with loading/error/empty states
- [ ] No direct microservice URLs in codebase
- [ ] All docs and cursor rules present and consistent
- [ ] CI runs lint, typecheck, test, build
- [ ] First ADR accepted for OD-001 or OD-003 before auth implementation
