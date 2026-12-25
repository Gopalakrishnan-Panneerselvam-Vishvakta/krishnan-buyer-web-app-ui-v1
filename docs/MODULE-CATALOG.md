# Module & Page Catalog

**Platform:** Vishvakta / Eythal Buyer Commerce Platform  
**Status:** **Pages complete** — use this doc for module IDs and routes; remaining work is **optimization** (see below)  
**Last updated:** 2026-07-21

This document lists **buyer-channel modules, pages, API surfaces, and folders**.
All M01–M21 storefront journeys are **implemented** in `buyer-web-app-ui-v1` with
BFF + local mock parity unless noted.

**Legend:** `done` / `live` = shipped for local stack · `optimize` = post-launch polish

---

## Module map (all repos)

| ID | Module | UI route(s) | UI folders | BFF `/bff/v1` | Mock gateway | Status |
|----|--------|-------------|------------|---------------|--------------|--------|
| **M01** | Foundation | — | `lib/bff/session`, `auth` | `health`, `session`, `auth/*` | `GET /health` | **done** |
| **M02** | Home | `/` | `features/home` | home feed | — | **live** |
| **M03** | Search | `/search` | `features/search` | `GET /search`, `/search/page`, filter catalog | `GET /search/v1/*` | **live** |
| **M04** | Categories | `/categories`, `/categories/[...slug]` | `features/catalogue` | categories tree, PLP, merchandising | catalogue v1 | **live** |
| **M05** | Product (PDP) | `/products/[slug]` | `features/catalogue` | product, reviews, recommendations | catalogue v1 | **live** |
| **M06** | Brands | `/brands/[slug]` | `features/marketplace` | `GET /brands/{slug}` | catalogue v1 | **live** |
| **M07** | Deals | `/deals` | `features/marketplace` | `GET /deals` | promotions v1 | **live** |
| **M08** | Sellers | `/sellers/[slug]` | `features/marketplace` | `GET /sellers/{slug}` | seller v1 | **live** |
| **M09** | Cart | `/cart` → account hub | `features/cart` | `/cart/*` | cart v1 | **live** |
| **M10** | Checkout | `/checkout/*` (5 steps) | `features/checkout` | `/checkout/*` | checkout v1 | **live** |
| **M11** | Orders | `/account/orders`, `[orderId]`, `…/track` | `features/orders` | `/orders/*` | orders v1 | **live** |
| **M12** | Account | `/account`, profile/settings deep links | `features/account` | `/customer/profile`, settings | customer v1 | **live** |
| **M13** | Addresses | `/account/addresses` → hub | `features/customer` | `/customer/addresses` | customer v1 | **live** |
| **M14** | Wishlist | `/account/wishlist`, `/lists/[token]` | `features/wishlist` | wishlist + shared list | customer v1 | **live** |
| **M15** | Returns | `/account/returns`, `[returnId]` | `features/returns` | `/returns/*` | returns v1 | **live** |
| **M16** | Reviews | PDP widgets | `features/reviews` | product reviews | reviews v1 | **live** |
| **M17** | Recommendations | Home + PDP | `features/recommendations` | recommendations | recommendations v1 | **live** |
| **M18** | Delivery | Checkout shipping | `features/delivery` | delivery-options | delivery v1 | **live** |
| **M19** | Support | `/help`, `/help/[topic]`, `/contact`, `/contact/seller` | `features/support` | help, contact | help/support v1 | **live** |
| **M20** | Content / legal | `/privacy`, `/terms`; policies on `/help?policy=…` | `features/content` | `/content/policies/{slug}` | content v1 | **live** |
| **M21** | Login / auth | `/login`, `/reset-password` | `features/authentication` | `auth/*` | — | **done** |

---

## UI page inventory (complete)

Thin `page.tsx` files delegate to `features/`. Several account/cart paths **redirect**
into the `/account?view=…` hub (intentional — one account shell).

### Public browse (indexable in production)

| Route | Page file | Module |
|-------|-----------|--------|
| `/` | `src/app/page.tsx` | M02 |
| `/search` | `src/app/search/page.tsx` | M03 |
| `/categories` | `src/app/categories/page.tsx` | M04 |
| `/categories/[...slug]` | `src/app/categories/[...slug]/page.tsx` | M04 |
| `/products/[slug]` | `src/app/products/[slug]/page.tsx` | M05 |
| `/brands/[slug]` | `src/app/brands/[slug]/page.tsx` | M06 |
| `/deals` | `src/app/deals/page.tsx` | M07 |
| `/sellers/[slug]` | `src/app/sellers/[slug]/page.tsx` | M08 |

### Shop flow (noindex)

| Route | Page file | Module |
|-------|-----------|--------|
| `/cart` | redirect → account cart view | M09 |
| `/checkout` … `/checkout/confirmation` | `src/app/checkout/**` | M10 |

### Account & auth (noindex)

| Route | Page file | Module |
|-------|-----------|--------|
| `/login` | `src/app/login/page.tsx` | M21 |
| `/reset-password` | `src/app/reset-password/page.tsx` | M21 |
| `/account` | `src/app/account/page.tsx` | M12 hub |
| `/account/profile`, `/settings`, `/addresses`, `/orders`, `/wishlist`, `/returns` | redirects or hub | M12–M15 |
| `/account/orders/[orderId]` | `src/app/account/orders/[orderId]/page.tsx` | M11 |
| `/account/orders/[orderId]/track` | `src/app/account/orders/[orderId]/track/page.tsx` | M11 |
| `/account/returns/[returnId]` | `src/app/account/returns/[returnId]/page.tsx` | M15 |
| `/lists/[token]` | `src/app/lists/[token]/page.tsx` | M14 shared list |

### Content & support

| Route | Page file | Module |
|-------|-----------|--------|
| `/help` | `src/app/help/page.tsx` | M19 (+ M20 policies via `?policy=`) |
| `/help/[topic]` | redirects to `/help?…` | M19 |
| `/contact` | `src/app/contact/page.tsx` | M19 |
| `/contact/seller` | `src/app/contact/seller/page.tsx` | M19 |
| `/privacy`, `/terms` | `src/app/privacy`, `terms` | M20 |

**M20 note:** Shipping and returns policy content is rendered on
**`/help?policy=shipping-policy`** and **`/help?policy=returns-policy`** (same BFF
policy slugs as standalone legal pages would use). `/privacy` and `/terms` use
`LegalDocumentPage`.

---

## Optimization backlog (not missing pages)

Track these when preparing **cloud-prod**; local Docker stack does not require them
for feature work.

| Area | Work | Doc |
|------|------|-----|
| **SEO** | Production `NEXT_PUBLIC_SITE_URL`; dynamic **sitemap** (categories + PDPs); Search Console | `docs/SEO.md` |
| **SEO** | Optional `/about`; optional alias routes for policies if marketing wants clean URLs | this doc, M20 |
| **Legal UX** | Optional dedicated “Do not sell / share” preferences page (footer today links to privacy) | — |
| **Performance** | CWV, image `sizes`, bundle review | `docs/DEVELOPMENT-STANDARDS.md` |
| **Contracts** | OpenAPI / contract governance ongoing | `docs/CONTRACT-GOVERNANCE.md` |

---

## UI folder structure

```text
src/
├── app/                    # thin routes (complete)
├── features/               # domain UI (16 modules)
├── components/             # layout, commerce, common
└── lib/bff/                # typed BFF clients per domain
```

---

## Related

- `README.md` — repo status and local stack commands  
- `docs/ARCHITECTURE.md` — platform topology  
- `docs/SEO.md` — indexable vs noindex pages  
- `buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md` — gateway routes  
