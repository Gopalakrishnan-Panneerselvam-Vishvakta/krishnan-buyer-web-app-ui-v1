# ADR 0002: Local Same-Origin BFF Routing via Next.js Rewrites

## Status

Accepted (local development)

## Context

The Buyer Web UI (`localhost:3000`) and Buyer BFF (`localhost:8091`) run on different
origins in local development. Session cookies issued by the BFF must be sent on
subsequent browser requests. Cross-origin cookie flows require `SameSite=None; Secure`
and complicate CSRF.

Open Decision OD-001 considered:

- Same-origin via reverse proxy / Next.js rewrites
- Separate origins with CORS + credentials

## Decision

For **local development**, the UI uses **Next.js rewrites** to proxy
`/bff/v1/*` to `BUYER_API_BASE_URL`.

- Browser calls same-origin `/bff/v1/...` (client-side auth actions)
- Server Components call `BUYER_API_BASE_URL` directly and forward the `Cookie` header

Production routing (shared hostname via load balancer vs split origins) remains
an open platform decision.

## Consequences

### Positive

- HttpOnly session cookies work with `SameSite=Lax` on `localhost:3000`
- Browser `credentials: 'include'` works without CORS complexity for BFF calls
- Aligns with architecture: UI talks only to BFF paths

### Negative

- Rewrite destination is configured at Next.js build/start time from `BUYER_API_BASE_URL`
- Production may require a different ingress pattern (document in DEPLOYMENT.md)

## Alternatives considered

### CORS on BFF with separate origins

Valid for production split-origin deploys. Deferred until OD-001 is resolved for cloud.
