# Deployment

## Overview

`buyer-web-app-ui-v1` is deployed independently from `buyer-web-app-bff-v1`.
Both sit behind Google Cloud HTTPS Load Balancer and Cloud Armor.

---

## Deployment Profiles

Four committed profiles under `env/`:

| Profile | File | Target |
|---------|------|--------|
| `local` | `env/local.env` | Developer machine |
| `cloud-dev` | `env/cloud-dev.env` | GCP dev/staging |
| `on-prem-dev` | `env/on-prem-dev.env` | Customer on-prem non-prod |
| `cloud-prod` | `env/cloud-prod.env` | GCP production |

Full variable reference: [`ENVIRONMENTS.md`](./ENVIRONMENTS.md)

```bash
./scripts/with-env.sh <profile> pnpm build
```

---

## Runtime Topology

```text
Internet
  -> GCP HTTPS Load Balancer
  -> Cloud Armor
  -> buyer-web-app-ui-v1 (Cloud Run / GKE — TBD)
  -> buyer-web-app-bff-v1 (same cluster/VPC — TBD)
```

The UI container runs Next.js in production mode (`NODE_ENV=production`).

---

## Static Assets

| Profile | Delivery |
|---------|----------|
| local | `public/assets/` served by Next.js dev server |
| cloud-dev, on-prem-dev, cloud-prod | CDN (`NEXT_PUBLIC_CDN_BASE_URL`) |

Upload static assets to CDN as part of release pipeline (TBD).
Do not serve production static assets only from the Next.js pod origin.

---

## BFF Connectivity

| Profile | `BUYER_API_BASE_URL` points to |
|---------|-------------------------------|
| local | Local Buyer BFF (`http://localhost:8091`) — mock is downstream of BFF only |
| cloud-dev | Cloud dev BFF internal URL or same-origin path |
| on-prem-dev | On-prem BFF URL |
| cloud-prod | Production BFF URL |

**Server-only** — never `NEXT_PUBLIC_`.

Same-origin routing (UI and BFF under one host) vs separate origins is
**Open Decision OD-001** — affects cookie and CORS configuration.

---

## Build and Release (Planned)

| Step | Command / action |
|------|------------------|
| Install | `pnpm install --frozen-lockfile` |
| Build | `./scripts/with-env.sh <profile> pnpm build` |
| Test | `pnpm test` |
| Container | OCI image from Next.js standalone output (TBD) |
| Deploy | CI/CD pipeline (TBD) |

---

## Health Checks

| Endpoint | Purpose |
|----------|---------|
| `/api/health` | Liveness (to be implemented) |
| `/api/ready` | Readiness incl. BFF reachability (TBD) |

---

## Rollback

- Roll back to previous container image revision
- Static assets: CDN versioning by path or hash (TBD)
- No database migrations in UI repo

---

## Secrets Management

Production secrets injected via:

- GCP Secret Manager (cloud)
- Customer secret store (on-prem)

Not stored in git. Replace `*.example.com` placeholders in `env/` before first deploy.

---

## Open Decisions

| ID | Topic |
|----|-------|
| OD-001 | Same-origin vs split-origin BFF routing |
| OD-012 | Cloud Run vs GKE for UI |
| OD-013 | CDN provider and asset publish pipeline |
