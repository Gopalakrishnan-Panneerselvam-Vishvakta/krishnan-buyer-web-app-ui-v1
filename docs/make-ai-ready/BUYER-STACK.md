# Buyer Local Stack

The buyer channel is deployed and verified as one local unit:

```text
UI :3000 → BFF :8091 → Local Gateway API :8092 → Cloud SQL Postgres (krishnan-ui-db-testing)
                 ↓              ↓
              Redis :6379   MongoDB Atlas (krishnan-mongo-db)
                              + Elastic Cloud (buyer_products_v1)
```

## Commands

```bash
./scripts/buyer-stack-up.sh          # full stack (infra + all apps)
./scripts/buyer-stack-rebuild-apps.sh # UI + BFF + mock API only (use after code changes)
./scripts/buyer-stack-status.sh
./scripts/buyer-stack-down.sh
```

`buyer-stack-up.sh` builds, starts, and health-checks all five services.

After changes under `buyer-web-app-ui-v1`, `buyer-web-app-bff-v1`, or
`buyer-web-app-api-local-mock`, agents **must** run `buyer-stack-rebuild-apps.sh`
so UI, BFF, and mock API stay in sync. Do not rebuild a single service in
isolation when the change spans the buyer channel. Do not ask the user to
manually restart Docker.

**Moments merchandising (Find Your Moments, 165 pages):** see [`MOMENTS-CATALOG.md`](MOMENTS-CATALOG.md).

**Offers merchandising (Find Your Offers, 67 URLs):** see [`OFFERS-CATALOG.md`](OFFERS-CATALOG.md).

## Checkout sequential flow (M10)

Amazon-style multi-step checkout: cart interstitial → address → payment (COD-only
locally) → review with per-item delivery → confirmation.

| Step | URL |
|------|-----|
| Cart | `/account?view=cart` |
| Extras | `/checkout/continue` |
| Session | `/checkout` |
| Address | `/checkout/shipping` |
| Payment | `/checkout/payment` |
| Review | `/checkout/review` |
| Done | `/checkout/confirmation?token=…` |

Plan and manual QA: [`buyer-web-app-ui-v1/docs/plans/CHECKOUT-SEQUENTIAL-FLOW-PLAN.md`](buyer-web-app-ui-v1/docs/plans/CHECKOUT-SEQUENTIAL-FLOW-PLAN.md)

Module README: [`buyer-web-app-ui-v1/src/features/checkout/README.md`](buyer-web-app-ui-v1/src/features/checkout/README.md)

### Mock checkout env (local gateway only)

Set on **`buyer-web-app-api-local-mock`** (Docker service `mock-api`). Defaults
apply when unset.

| Variable | Default | Effect |
|----------|---------|--------|
| `CHECKOUT_COD_ONLY` | `true` | Only Cash on Delivery eligible at payment |
| `CHECKOUT_COD_FEE_MINOR` | `700` | COD handling fee in paise (₹7) |
| `CHECKOUT_INTERSTITIAL_MAX_RAIL_ITEMS` | `8` | Max buy-again / recently-viewed cards |

The cart **Proceed to checkout** CTA routes to `/checkout/continue` in the UI
(no separate env flag).

### Checkout smoke scripts

After `./scripts/buyer-stack-rebuild-apps.sh`:

```bash
./scripts/smoke-checkout-all.sh              # phase 0–5 (recommended)
./scripts/smoke-checkout-sequential-flow.sh  # full mock path + place order
./scripts/smoke-checkout-phase0.sh           # contracts only
```

## Configuration boundaries

- UI calls only `BUYER_API_BASE_URL=http://bff:8091`.
- BFF session storage uses only `REDIS_URL=redis://redis:6379`.
- BFF downstream calls use only `GATEWAY_BASE_URL=http://mock-api:8092` locally.
- Mock API alone uses `DATABASE_URL` for PostgreSQL (managed Cloud SQL).
- Mock API alone uses `MONGODB_URI` + `MONGODB_TLS_CERT_FILE` for catalogue data (managed Atlas).
- Mock API alone uses `ELASTICSEARCH_URL` + `ELASTICSEARCH_API_KEY` for product search index (Elastic Cloud).

## PostgreSQL (identity, orders, checkout)

See `scripts/postgres-env.example.sh` and `scripts/mongo-dumps/postgresql/README.md`.

## Elasticsearch (product search)

Product search index (`buyer_products_v1`) lives in **Elastic Cloud**, built from Mongo catalogue data.

| Variable | Purpose |
|----------|---------|
| `ELASTICSEARCH_URL` | Elastic Cloud HTTPS endpoint |
| `ELASTICSEARCH_API_KEY` | Base64 API key (id:secret) |
| `SEARCH_INDEX_NAME` | Index name (default `buyer_products_v1`) |

Setup and reindex:

```bash
cp scripts/elastic-env.example.sh scripts/elastic-env.local.sh   # set API key
./scripts/elastic-reindex-cloud.sh
./scripts/elastic-remove-local.sh   # after verify
```

## MongoDB (catalogue)

Catalogue taxonomy, products, offers, moments, search filters, and cart/wishlist aggregates live in **managed MongoDB Atlas**, not local Docker.

| Variable | Purpose |
|----------|---------|
| `MONGODB_URI` | Atlas SRV URI (`krishnan-mongo-db`, X509 auth) |
| `MONGODB_TLS_CERT_FILE` | Host path to X509 PEM (mounted into mock-api container) |
| `MONGODB_TLS_CERT_HOST_PATH` | Host cert path for Docker bind mount (compose) |

Migration scripts (export local → import Atlas → verify):

```bash
cp scripts/mongo-env.example.sh scripts/mongo-env.local.sh   # edit cert path
./scripts/mongo-migrate-to-cloud.sh
./scripts/buyer-stack-rebuild-apps.sh
./scripts/mongo-remove-local.sh   # after verify
```

Dump files: [`scripts/mongo-dumps/README.md`](scripts/mongo-dumps/README.md)
- Cloud deployment replaces endpoint environment variables; application code
  and browser routing remain unchanged.
