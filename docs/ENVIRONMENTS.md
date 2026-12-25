# Deployment environments

The buyer web app supports **four deployment profiles**. Each profile has a committed env file under `env/` and metadata in `src/config/environments/profiles.ts`.

| Profile | File | Deploy target | Static assets | BFF (`BUYER_API_BASE_URL`) |
|---------|------|---------------|---------------|----------------------------|
| **local** | `env/local.env` | Developer machine | `public/assets/` → `/assets/*` | Local BFF (`:8091`) |
| **cloud-dev** | `env/cloud-dev.env` | Cloud dev/staging | Cloud dev CDN | Cloud dev Buyer BFF |
| **on-prem-dev** | `env/on-prem-dev.env` | On-prem non-prod | On-prem CDN / object store | On-prem dev Buyer BFF |
| **cloud-prod** | `env/cloud-prod.env` | Cloud production | Production CDN | Production Buyer BFF |

**Profile id** must match `BUYER_BFF_ENV` in `buyer-web-app-bff-v1` for the same deployment.
See BFF [`docs/ENVIRONMENTS.md`](../../buyer-web-app-bff-v1/docs/ENVIRONMENTS.md).

---

Use the wrapper script so the correct `env/<profile>.env` is loaded before Next.js runs:

```bash
./scripts/with-env.sh local pnpm dev
./scripts/with-env.sh local pnpm build

./scripts/with-env.sh cloud-dev pnpm build
./scripts/with-env.sh on-prem-dev pnpm build
./scripts/with-env.sh cloud-prod pnpm build
```

CI/CD should either:

1. Run builds through `with-env.sh`, or
2. Inject the same variables from the matching `env/<profile>.env` via platform secrets

---

## Environment variables

| Variable | Scope | Required | Description |
|----------|-------|----------|-------------|
| `BUYER_APP_ENV` | Server | Yes | Profile id: `local` \| `cloud-dev` \| `on-prem-dev` \| `cloud-prod` |
| `NEXT_PUBLIC_BUYER_APP_ENV` | Client | Yes | Same value as `BUYER_APP_ENV` (for client-side env tagging) |
| `NODE_ENV` | Server | Yes | `development` (local) or `production` (deployed profiles) |
| `NEXT_PUBLIC_SITE_URL` | Client | Yes | Canonical site origin (no trailing slash) |
| `NEXT_PUBLIC_CDN_BASE_URL` | Client | Local: empty | CDN origin for static assets (no trailing slash) |
| `BUYER_API_BASE_URL` | Server only | Yes | Buyer BFF base URL (no trailing slash) |
| `LOG_LEVEL` | Server | No | `debug` \| `info` \| `warn` \| `error` |

**Never** prefix `BUYER_API_BASE_URL` with `NEXT_PUBLIC_` — it must not ship to the browser bundle.

For ad-hoc overrides on a developer machine, copy `.env.example` to `.env.local` (gitignored). Next.js merges `.env.local` automatically when present.

---

## Profile details

### local

- **Purpose:** day-to-day development on a laptop
- **Assets:** files in `public/assets/` served at `/assets/*`; leave `NEXT_PUBLIC_CDN_BASE_URL` empty
- **API:** `BUYER_API_BASE_URL=http://localhost:8091` — always the **Buyer BFF**, never the local mock
- **Downstream (BFF only):** BFF `GATEWAY_BASE_URL` points at `buyer-web-app-api-local-mock` on `:8092` for gateway/domain responses — see mock [`docs/DEPLOYMENT.md`](../../buyer-web-app-api-local-mock/docs/DEPLOYMENT.md)
- **NODE_ENV:** `development`
- **LOG_LEVEL:** `debug`

**Full local stack:**

```bash
# Terminal 1 — database + mock
cd ../buyer-web-app-api-local-mock
docker compose up -d postgres    # PostgreSQL 17 :5434 (buyer_channel_local)
cp .env.example .env             # enables DATABASE_URL for dynamic catalogue data
pnpm dev                         # :8092

# Terminal 2 — BFF
cd ../buyer-web-app-bff-v1 && docker compose up -d && ./scripts/with-env.sh local ./gradlew bootRun   # :8091

# Terminal 3 — UI
./scripts/with-env.sh local pnpm dev              # :3000
```

### cloud-dev

- **Purpose:** shared cloud staging for integration and QA
- **Assets:** dev CDN (`NEXT_PUBLIC_CDN_BASE_URL`)
- **API:** cloud dev API gateway
- **NODE_ENV:** `production` (matches deployed runtime)
- Replace `*.example.com` placeholders before first deploy

### on-prem-dev

- **Purpose:** customer-owned infrastructure, non-production
- **Assets:** internal CDN or object store fronted by reverse proxy
- **API:** on-prem dev gateway (often internal DNS)
- **NODE_ENV:** `production`
- URLs typically use internal hostnames (`*.onprem.example.com` placeholders)

### cloud-prod

- **Purpose:** live buyer traffic
- **Assets:** production CDN
- **API:** production gateway
- **NODE_ENV:** `production`
- **LOG_LEVEL:** `warn` (reduce noise)
- Secrets and real hostnames come from CI/CD or secret manager — do not commit production credentials

---

## TypeScript access

```typescript
import { getEnv, getApiBaseUrl, usesCdnForAssets } from '@/config/env';
import { ENV_PROFILES, getProfileDefinition } from '@/config/environments';

const env = getEnv();
// env.profile, env.siteUrl, env.cdnBaseUrl, env.apiBaseUrl, env.logLevel, ...

const apiBase = getApiBaseUrl();
const onCdn = usesCdnForAssets();
```

Static asset URLs:

```typescript
import { getAssetUrl } from '@/lib/assets';

const logo = getAssetUrl('/images/logo.svg'); // → /assets/images/logo.svg (local)
                                              // → https://cdn.../assets/images/logo.svg (CDN profiles)
```

---

## Adding a new variable

1. Add to all four files in `env/`
2. Document in this file and `.env.example`
3. Extend `AppEnv` in `src/config/environments/types.ts` and `getEnv()` in `src/config/env.ts`
4. If client-visible, prefix with `NEXT_PUBLIC_`

---

## Placeholder hostnames

Committed env files use `*.example.com` placeholders. Before deploying:

| Profile | Replace |
|---------|---------|
| cloud-dev | `buyer-dev.example.com`, `cdn-dev.example.com`, `api-dev.example.com` |
| on-prem-dev | `buyer-dev.onprem.example.com`, `cdn-dev.onprem.example.com`, `api-dev.onprem.example.com` |
| cloud-prod | `buyer.example.com`, `cdn.example.com`, `api.example.com` |

Production secrets should be injected by the deployment platform, not edited in git.
