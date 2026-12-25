# checkout feature module

Domain UI for **M10 Checkout** — sequential Amazon-style flow.

## Routes

| Step | Route | Component |
|------|-------|-----------|
| Cart | `/account?view=cart` | `CartPageContent` → **Proceed to checkout** |
| Extras | `/checkout/continue` | `CheckoutContinueContent` — buy again + recently viewed |
| Bootstrap | `/checkout` | `CheckoutEntryContent` — start/resume session |
| Address | `/checkout/shipping` | `ShippingPageContent` |
| Payment | `/checkout/payment` | `PaymentPageContent` (COD-only mode) |
| Review | `/checkout/review` | `ReviewPageContent` — per-line delivery + place order |
| Done | `/checkout/confirmation` | `ConfirmationPageContent` — `?token=` |

```
Cart → Continue → /checkout → Shipping → Payment → Review → Confirmation
```

## Context

`CheckoutProvider` (mounted in `ConditionalSiteLayout`) holds the active checkout
session and stores the checkout id in `sessionStorage` for resume.

Entry from the cart interstitial: **`/checkout/continue`** → user confirms →
**`/checkout`** (`CheckoutEntryContent` creates or resumes the session).

Buy again without a product slug: **`/checkout/continue?add={productId}`** adds
the line then shows the interstitial.

## BFF clients

Typed browser clients live in `src/lib/bff/checkout/` and
`src/lib/bff/customer/` (addresses). Mutations send `X-CSRF-Token` from
`src/lib/bff/csrf.ts`. Place-order also sends `Idempotency-Key`.

## Shell & tokens

All checkout steps use `CheckoutShell` **`variant="feel-good"`** and
`checkout-feel-good-page` (plain `--surface-muted` canvas).

| Area | Key files |
|------|-----------|
| Tokens | `checkout-tokens.css` (imported in `globals.css`) |
| Shell + summary | `CheckoutShell.tsx` |
| Labels | `checkoutLabels.ts` |
| Components | `components/` (see `components/index.ts`) |

Plan: `docs/plans/CHECKOUT-SEQUENTIAL-FLOW-PLAN.md`

### Smoke scripts

```bash
./scripts/smoke-checkout-all.sh              # all phases (recommended CI/local)
./scripts/smoke-checkout-phase0.sh           # contracts & mock foundation
./scripts/smoke-checkout-continue.sh
./scripts/smoke-checkout-payment.sh
./scripts/smoke-checkout-review.sh
./scripts/smoke-checkout-sequential-flow.sh  # full path + place order + confirmation
```

After UI/BFF/mock changes: `./scripts/buyer-stack-rebuild-apps.sh`

### Manual QA (local)

Use demo buyer with items in cart and at least one saved address.

- [ ] Cart → **Proceed to checkout** → `/checkout/continue` (not `/checkout` directly)
- [ ] Add from buy-again / recently viewed rails; **Proceed to checkout** → shipping
- [ ] Payment: only COD selectable; sidebar shows COD fee when COD selected
- [ ] Review: each line shows **Arriving …**; sidebar shows COD fee row
- [ ] Place order → confirmation shows payment label and deliver-to
- [ ] Orders **Buy it again** → product PDP (not search)
- [ ] Empty cart → `/checkout/continue` redirects to cart
- [ ] Unauthenticated → login with `returnUrl` preserved

See plan §8 for full checklist.

See `docs/MODULE-CATALOG.md` and `docs/API-CONTRACTS.md`.
