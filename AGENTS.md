# AGENTS.md

## Repository Identity

Repository: `buyer-web-app-ui-v1`

System: Vishvakta / Eythal Buyer Commerce Platform

Role: Buyer-facing Next.js frontend.

This repository is one part of a larger distributed commerce platform.
It is not the ecommerce backend and must not directly integrate with the
approximately 150 internal microservices.

Companion deployables:

| Repository | Role |
|------------|------|
| `buyer-web-app-bff-v1` | Buyer Backend for Frontend |
| `buyer-web-app-api-local-mock` | Local gateway stand-in (dev only — BFF calls it, not this UI) |

---

## Mandatory Reading Order

Before planning or modifying code, read:

1. `AGENTS.md`
2. `README.md`
3. `docs/DESIGN-PRINCIPLES.md` — **feel-good design philosophy (mandatory for all UI work)**
4. `docs/RESPONSIBILITY-MATRIX.md` — **canonical UI vs BFF ownership**
5. `docs/DOCUMENTATION-SYNC.md` — keep shared docs aligned with companion repo
6. `docs/ARCHITECTURE.md`
7. `docs/AUTHENTICATION.md`
8. `docs/API-CONTRACTS.md`
9. `docs/CONTRACT-GOVERNANCE.md` — contract-first workflow + OpenAPI
10. `docs/TECH-STACK.md` — approved languages and frameworks (no Bootstrap)
11. `docs/SECURITY.md`
12. `docs/DEVELOPMENT-STANDARDS.md`
13. `docs/SEO.md` — metadata, crawlability, structured data (public routes)
14. `docs/MODULE-CATALOG.md` — **module map + routes (M01–M21 complete; optimization backlog)**
15. `docs/ASSETS.md` — static asset paths, DB-driven images, SSR boundary
16. `docs/DEPLOYMENT.md`
17. Relevant ADRs under `docs/ADR/`
18. Relevant feature plan under `docs/plans/`

Do not begin implementation until the applicable documents have been read.

---

## Architecture Boundary

Approved request flow:

```text
Browser
  -> Google Cloud Load Balancer / Cloud Armor
  -> buyer-web-app-ui-v1
  -> buyer-web-app-bff-v1
  -> Internal API Gateway
  -> Domain APIs / Microservices
```

The UI may communicate only with the Buyer BFF.

The UI must never:

- Call internal microservices directly
- Know the addresses of internal microservices
- Call the internal API Gateway directly from browser code
- Store OAuth access tokens or refresh tokens
- Implement pricing, inventory, payment or order business rules
- Access backend databases
- Expose internal infrastructure details to the browser
- Use `localStorage` or `sessionStorage` for authentication tokens
- Add secrets to `NEXT_PUBLIC_*` environment variables

---

## Technology Baseline

Use:

| Layer | Version |
|-------|---------|
| Next.js (App Router) | 16.2.10 |
| React | 19.2.7 |
| TypeScript (strict) | 7.0.2 |
| Tailwind CSS | 4.3 |
| pnpm | 11.13.0 |
| Node.js | v26.5.0 (Current) |

Also use: ESLint, automated unit, component and end-to-end testing (when configured).

Do not introduce another major framework, state library or styling system
without an approved Architecture Decision Record.

**Styling is Tailwind CSS 4 only.** Do not add Twitter Bootstrap, `react-bootstrap`,
MUI, Ant Design, Chakra, or CSS-in-JS. See `docs/TECH-STACK.md`.

**SEO is mandatory for public routes.** Server-render indexable content, use
`generateMetadata` from `src/lib/seo/`, and follow `docs/SEO.md`. Only
`cloud-prod` may be indexed.

---

## Design Philosophy — Feel Good (mandatory)

All UI work follows the **feel-good design approach** defined in
[`docs/DESIGN-PRINCIPLES.md`](docs/DESIGN-PRINCIPLES.md). In short:

- Warm, premium, friendly, calm — soft pastel gradients, rounded corners
  (`rounded-2xl`+), soft shadows, layered surfaces, generous whitespace.
- Imagery is cute flat cartoon style, served from data (never hardcoded);
  missing media falls back to deterministic gradient + monogram helpers.
- Gentle 150–250ms motion with small delights; **every animation must
  respect `prefers-reduced-motion`**.
- Layouts are data-driven templates — no business names or campaign copy
  hardcoded in components; merchandising can re-skin without deploys.
- Accessibility is part of feeling good: 44px tap targets, visible focus
  rings, contrast overlays, `aria-live` for dynamic results, and friendly
  empty/error states.
- The `/categories` page is the reference implementation and quality bar.

Do not ask the user to restate this philosophy — apply it by default to all
new and modified UI.

---

## Authentication

The browser receives only an opaque secure session cookie.

The cookie is owned and validated by the Buyer BFF.

Frontend JavaScript must not read or manage authentication tokens.

The UI may determine login state only through approved BFF endpoints such as:

- `GET /bff/v1/session`
- `POST /bff/v1/auth/login`
- `POST /bff/v1/auth/logout`

Exact contracts must be defined in `docs/API-CONTRACTS.md` and
`buyer-web-app-bff-v1/openapi/bff-v1.yaml`. See `docs/CONTRACT-GOVERNANCE.md`.

For mutating requests:

- Use the approved CSRF strategy
- Send credentials only to approved same-origin BFF routes
- Never log cookies, authorization data or personal information
- Treat HTTP 401 as unauthenticated
- Treat HTTP 403 as authenticated but unauthorized

---

## Responsibility Boundary (this repository)

**Canonical source:** [`docs/RESPONSIBILITY-MATRIX.md`](docs/RESPONSIBILITY-MATRIX.md)

This repo (`buyer-web-app-ui-v1`) owns the **presentation channel**:

| Owns | Does not own |
|------|--------------|
| UI, UX, routing, forms, rendering | Session storage, OAuth tokens |
| Presentation state management | API orchestration, aggregation |
| Accessibility, SEO, SSR/RSC | Authorization policy, rate limiting |
| Typed BFF clients (`src/lib/bff/`) | Backend workflow coordination |
| Customer-safe error **display** | Error **normalization** (BFF) |

Full matrix: [`docs/RESPONSIBILITY-MATRIX.md`](docs/RESPONSIBILITY-MATRIX.md)

**Companion repo:** `buyer-web-app-bff-v1` — sync shared docs per
[`docs/DOCUMENTATION-SYNC.md`](docs/DOCUMENTATION-SYNC.md).

---

## Next.js Boundaries

Prefer Server Components by default.

Use Client Components only when required for:

- Browser APIs
- Interactive state
- Event handlers
- Client-only libraries

Keep `"use client"` boundaries narrow.

Server-side rendering requests must call the Buyer BFF through approved
server-side clients.

Browser-side requests must use approved same-origin BFF routes.

Do not duplicate API-client logic across components.

---

## API Client Rules

All BFF communication must pass through a typed API-client layer under
`src/lib/bff/`.

Do not call `fetch` directly from arbitrary UI components.

Organize clients by buyer domain:

```text
src/lib/bff/
  session/
  customer/
  catalogue/
  search/
  cart/
  checkout/
  orders/
  delivery/
  reviews/
```

Each client must define:

- Request type, response type, error mapping
- Timeout behaviour
- Correlation ID handling where applicable
- Test coverage

Do not expose BFF wire DTOs unnecessarily throughout the presentation layer.
Map them to UI view models where useful.

Server-only BFF calls use `BUYER_API_BASE_URL` (BFF origin, never `NEXT_PUBLIC_`).

---

## Module & Page Catalog

**Canonical reference:** [`docs/MODULE-CATALOG.md`](docs/MODULE-CATALOG.md)

| Metric | Count |
|--------|-------|
| Commerce modules | **21** (M01–M21) — **storefront complete** |
| UI routes | All catalog journeys under `src/app/` (+ auth/support deep links) |
| Feature modules | **16** under `src/features/` |
| BFF client packages | **14** under `src/lib/bff/` (+ session, auth) |

New feature work should extend an existing module ID unless product adds a new
journey. **Default follow-up:** production **SEO & performance optimization**
(sitemap, canonical site URL, CWV) — not greenfield pages.

---

## Rendering and Assets

| Content | Strategy |
|---------|----------|
| Static assets (images, fonts, icons) | CDN in cloud; `public/assets/` locally via `getAssetUrl()` / `resolveMediaUrl()` |
| Buyer-personalized routes | SSR, no static cache |
| Catalog / PDP | SSR with short revalidate when prices/stock are live |
| Marketing / legal | SSG or ISR where stable |
| Search | SSR + streaming |

See `docs/DEPLOYMENT.md` and `docs/ENVIRONMENTS.md` for profile-specific CDN and BFF URLs.

---

## Error Handling

Every remote-data experience must support:

- Loading, success, empty, validation failure
- Unauthenticated, unauthorized, not found, conflict
- Rate limited, dependency unavailable, unexpected failure

Do not expose stack traces or internal backend messages to customers.

---

## Planning Before Coding

For every non-trivial change:

1. Inspect relevant files
2. Read applicable architecture documentation
3. Create or update a plan under `docs/plans/`
4. Describe scope and out-of-scope work
5. Identify BFF contract changes
6. Identify security implications
7. Define testing and acceptance criteria
8. Obtain approval before implementation

---

## Change Control

Do not alter any of the following without an ADR:

- Frontend framework
- Authentication model
- Session model
- Communication boundary with BFF
- Repository ownership boundary
- State-management baseline
- Rendering strategy
- Package manager
- API contract versioning policy

---

## Quality Gates

Before declaring work complete, run the repository-approved commands for:

- Dependency installation (`pnpm install`)
- Type checking
- Linting
- Unit tests
- Component tests
- Production build
- End-to-end tests when relevant

For buyer feature delivery, deploy and verify the complete local stack from the
workspace root with `./scripts/buyer-stack-up.sh`. This includes UI, BFF,
Redis, local gateway API, and PostgreSQL. Do not delegate Docker restarts to
the user.

Never claim success without reporting the actual command results.

---

## Documentation Maintenance

When architecture or behaviour changes:

- Update docs in the **same** change
- If the change affects the companion repo, update **both** repositories per
  [`docs/DOCUMENTATION-SYNC.md`](docs/DOCUMENTATION-SYNC.md)
- Changes to UI vs BFF ownership require updating
  [`docs/RESPONSIBILITY-MATRIX.md`](docs/RESPONSIBILITY-MATRIX.md) in **both** repos

Documentation is part of the implementation, not optional follow-up work.

---

## Quick Commands

```bash
pnpm install
./scripts/with-env.sh local pnpm dev
./scripts/with-env.sh local pnpm build
./scripts/with-env.sh cloud-dev pnpm build
./scripts/with-env.sh on-prem-dev pnpm build
./scripts/with-env.sh cloud-prod pnpm build
```
