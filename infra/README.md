# Buyer Web App UI — GCP deployment (dev)

Replaces `buyer-portal-old-useless` on the same infrastructure:

| Resource | Value |
|----------|-------|
| Cloud Run service | `buyer-web-app-ui-mumbai` |
| Region | `asia-south1` |
| Artifact Registry | `asia-south1-docker.pkg.dev/cloud-infra-dev/buyer-web-app-ui-mumbai/image` |
| CDN bucket | `gs://vishvakta-frontend` |
| CDN URL prefix | `https://buyer.dev.eythal.com/public` |
| Site URL | `https://buyer.dev.eythal.com` |
| API Gateway | `https://webapi.mumbai-internet.dev.vishvakta.com` |

## Architecture

```text
Browser
  → https://buyer.dev.eythal.com          (HTTPS LB → Cloud Run SSR)
  → https://buyer.dev.eythal.com/public/* (CDN → gs://vishvakta-frontend/public/*)
  → https://webapi.mumbai-internet.dev.vishvakta.com/bff/v1/* (API Gateway → BFF)
```

Cloud Run serves **SSR only**. Static files never ship in the container.

**Critical:** CI runs **one** `next build`. The same output is synced to CDN and packaged into the Cloud Run image (`Dockerfile.cloudrun`). A second build inside Docker would produce different chunk hashes → 404 on JS/CSS.

## CDN layout (GCS bucket)

| Source (repo / build) | GCS destination | Served at |
|------------------------|-----------------|-----------|
| `.next/static/` (each deploy) | `gs://vishvakta-frontend/public/_next/static/` | `{CDN}/_next/static/*` |
| `public/assets/` (release sync) | `gs://vishvakta-frontend/public/assets/` | `{CDN}/assets/*` |

### Do chunks go under `/public/` in the bucket?

**Yes — for this CDN setup.** The load balancer maps `https://buyer.dev.eythal.com/public` to the `public/` prefix in `vishvakta-frontend`. Next.js `assetPrefix` is set to that CDN origin, so JS/CSS chunks must live at:

```text
gs://vishvakta-frontend/public/_next/static/<buildId>/...
```

This is **not** the same as the repo’s `public/` folder. In the repo, only merchandising media lives under `public/assets/`. Build chunks come from `.next/static/` and are uploaded to the bucket path above.

You could host chunks elsewhere only if you change `assetPrefix` **and** LB/CDN routing together.

## Environment variables

| Variable | Scope | Dev value |
|----------|-------|-----------|
| `BUYER_APP_ENV` | Server | `cloud-dev` |
| `NEXT_PUBLIC_BUYER_APP_ENV` | Client | `cloud-dev` |
| `NEXT_PUBLIC_SITE_URL` | Client | `https://buyer.dev.eythal.com` |
| `NEXT_PUBLIC_CDN_BASE_URL` | Client | `https://buyer.dev.eythal.com/public` |
| `BUYER_API_BASE_URL` | Server | `https://webapi.mumbai-internet.dev.vishvakta.com` |

`BUYER_API_BASE_URL` drives server-side BFF calls and the Next.js rewrite `/bff/v1/*` → API Gateway.

## Deploy (GitHub Actions)

**Workflow profile `gcp-dev`** is the CI/CD selector for the shared GCP dev server (`cloud-infra-dev`). It sets the app runtime profile to **`cloud-dev`**, which matches `env/cloud-dev.env` and BFF `BUYER_BFF_ENV=cloud-dev`.

| Workflow input | App `BUYER_APP_ENV` | GCP project | Region / service |
|----------------|---------------------|-------------|------------------|
| `gcp-dev` (default) | `cloud-dev` | `cloud-infra-dev` | `asia-south1` / `buyer-web-app-ui-mumbai` |
| `gcp-prod` | `cloud-prod` | `cloud-infra-prod-456913` | region picker |

1. Add WIF secrets (same as old buyer portal):
   - `app_wif_provider_name` / `APP_WIF_PROVIDER_NAME`
   - `app_wif_service_account_email` / `APP_WIF_SERVICE_ACCOUNT_EMAIL`

2. Run workflow **Deploy Buyer Web App UI** (manual dispatch):
   - Profile: **`gcp-dev`**
   - Region: **`region-1`** (Mumbai)
   - **Upload assets:** off if `public/assets` already in bucket; on when syncing new art
   - Each deploy **always** uploads fresh `_next/static` chunks

## Local cloud-dev build smoke

```bash
./scripts/with-env.sh cloud-dev pnpm build
ls .next/static .next/standalone
```

After deploy, open **https://buyer.dev.eythal.com** and confirm JS/CSS load (Network tab: 200 on `public/_next/static/**`).


```bash
gsutil -m cp -r .next/static/* gs://vishvakta-frontend/public/_next/static/
gsutil -m setmeta -h "Cache-Control:public, max-age=31536000, immutable" \
  gs://vishvakta-frontend/public/_next/static/**
```
