# BFF client — checkout

Typed browser client for `/bff/v1/checkout` endpoints.

- `browser-client.ts` — session start/resume, shipping, payment, place-order,
  confirmation, delivery options, payment methods; CSRF + Idempotency-Key
- `types.ts` — response shapes aligned with BFF `CheckoutResponses`

Contract: `docs/API-CONTRACTS.md` + `buyer-web-app-bff-v1/openapi/bff-v1.yaml`
