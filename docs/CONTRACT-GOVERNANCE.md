# Contract Governance

**Platform:** Vishvakta / Eythal Buyer Commerce Platform  
**Last updated:** 2026-07-15

This document defines how API contracts are owned, validated, and kept aligned
across `buyer-web-app-ui-v1`, `buyer-web-app-bff-v1`, and
`buyer-web-app-api-local-mock`.

---

## Contract layers

| Layer | Document / artifact | Owner | Consumer |
|-------|---------------------|-------|----------|
| **Buyer public API** | `openapi/bff-v1.yaml` + `docs/API-CONTRACTS.md` | BFF publishes | UI |
| **Gateway / domain API** | `docs/GATEWAY-CONTRACTS.md` | Mock publishes (local) | BFF `integration/*` |
| **UI client types** | `src/lib/bff/**/types.ts` | UI | UI components |

```text
UI  --/bff/v1/*-->  BFF  --gateway paths-->  Mock/Cloud Gateway
       ^                    ^
  API-CONTRACTS        GATEWAY-CONTRACTS
  openapi/bff-v1.yaml
```

---

## Source of truth

1. **Machine-readable:** `buyer-web-app-bff-v1/openapi/bff-v1.yaml`
2. **Human-readable:** `docs/API-CONTRACTS.md` (identical in UI + BFF)
3. **Downstream (local):** `buyer-web-app-api-local-mock/docs/GATEWAY-CONTRACTS.md`

If markdown and OpenAPI disagree, **OpenAPI wins** — update markdown in the same change.

---

## Contract-first workflow

Before implementing a feature:

1. Add or update route in `openapi/bff-v1.yaml`
2. Update `docs/API-CONTRACTS.md` in **both** UI and BFF repos
3. If new gateway call: update mock `GATEWAY-CONTRACTS.md` + DB/fixtures
4. Implement BFF controller/DTO → UI `src/lib/bff/` client + types
5. Add BFF `ApiContractComplianceTest` assertions (or extend existing)
6. Run `./scripts/validate-openapi.sh`

**Do not** ship UI clients for undocumented `/bff/v1` routes.  
**Do not** expose gateway DTOs on `/bff/v1` responses.

---

## Error envelope (BFF public API)

All non-2xx BFF responses use:

```json
{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Customer-safe message",
    "correlationId": "uuid",
    "details": []
  }
}
```

Gateway/mock errors use domain shapes — the BFF maps them to this envelope.

---

## Headers and cookies

| Item | Value |
|------|-------|
| Correlation ID header | `X-Correlation-Id` (required on all BFF calls from UI) |
| Session cookie | `buyer_session` (HttpOnly, `Path=/`, `SameSite=Lax`) |
| Content-Type | `application/json` for request/response bodies |

---

## Validation

```bash
# BFF — lint OpenAPI + run contract tests
./scripts/validate-openapi.sh
./scripts/with-env.sh local ./gradlew test

# UI/BFF shared docs
./scripts/check-doc-sync.sh

# Mock gateway contracts
cd ../buyer-web-app-api-local-mock && ./scripts/check-contract-sync.sh
```

---

## PR checklist

```text
openapi/bff-v1.yaml updated: (y/n/na)
API-CONTRACTS.md updated in UI + BFF: (y/n/na)
GATEWAY-CONTRACTS.md updated (if new downstream route): (y/n/na)
UI src/lib/bff types aligned: (y/n/na)
BFF contract tests pass: (y/n)
```
