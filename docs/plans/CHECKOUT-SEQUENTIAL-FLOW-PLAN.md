# Checkout sequential flow — cart interstitial, payment, per-item delivery

**Scope:** Buyer channel (UI + BFF + mock gateway)  
**Status:** Plan — ready for phased implementation  
**North star:** An **Amazon-style sequential checkout** — one focused step per screen, plain lightweight chrome, no single-page overload. After cart, give the customer a calm **“Need something else?”** moment (buy again + recently viewed), then walk through **address → payment → review & place order** with **per-product delivery dates** and **COD-only** payment for now.

**Reference:** Amazon.in checkout screenshots (payment method page, review page with “Arriving 31 Jul”, COD fee line, sticky order summary).

---

## 1. Objective

Deliver a complete, sequenced checkout journey:

| Step | URL (target) | Customer sees |
|------|----------------|---------------|
| 0 | `/account?view=cart` | Cart lines + **Proceed to checkout** |
| 1 | `/checkout/continue` | **Need something else?** — buy again + recently viewed rails |
| 2 | `/checkout/shipping` | Deliver-to address + delivery speed |
| 3 | `/checkout/payment` | All payment options listed; **only COD selectable** |
| 4 | `/checkout/review` | Address + payment summary, **delivery date per item**, place order |
| 5 | `/checkout/confirmation?token=…` | Order confirmed |

**Non-goals (this program):**
- Real payment gateway integration (UPI/card/netbanking remain visual-only)
- Guest checkout
- Promo codes / gift cards (copy can say “coming soon”)
- Full Amazon pixel-parity clone

---

## 2. Current state (baseline)

### What already works

| Area | Today |
|------|--------|
| Cart | `/account?view=cart` — lines, qty, summary, **Proceed to checkout** → `/checkout` |
| Checkout entry | `/checkout` — `startOrResume()`, redirects to furthest valid step |
| Shipping | `/checkout/shipping` — address + delivery option, saves → payment |
| Payment | `/checkout/payment` — method list; **all methods eligible**; UPI field UI-only |
| Review | `/checkout/review` — feel-good layout; order-level delivery upgrade; **no per-item dates** |
| Confirmation | `/checkout/confirmation?token=…` |
| BFF + mock | Full session lifecycle, place order, cart clear, Postgres orders |
| Buy again | Order track page adds to cart; account/orders link to **search** (fragile) |
| Recently viewed | Mock search personalization only — **no buyer UI, no view tracking** |

### Gaps vs target

1. **No cart interstitial** — checkout starts immediately after cart CTA.
2. **Buy again / recently viewed** not surfaced at checkout entry.
3. **Payment step** allows UPI/card/netbanking; COD capped at ₹5,000 in mock.
4. **Review step** lists items without **“Arriving &lt;date&gt;”** per line (Amazon pattern).
5. **Flow feel** — review packs address + payment + items + terms on one page; target keeps **payment on its own page** and review focused on **verify & place**.

---

## 3. Target experience (screen by screen)

### Step 0 — Cart (`CartPageContent`)

- Keep existing cart UI.
- Change CTA destination: **Proceed to checkout** → `/checkout/continue` (not `/checkout`).
- Copy tweak: “Review totals before checkout…” unchanged.

### Step 1 — Need something else? (`/checkout/continue`)

**Layout:** Plain `#eaeded` / `--surface-muted` shell (same lightweight direction as review page).

```
┌─────────────────────────────────────────────────────────┐
│  Need something else?                                   │
│  Add more before you check out — or continue when ready.│
├─────────────────────────────────────────────────────────┤
│  [ Buy it again ]  horizontal product rail              │
│  Delivered orders → one-click add to cart               │
├─────────────────────────────────────────────────────────┤
│  [ Recently viewed ]  horizontal product rail           │
│  Last browsed products → link to PDP or quick add       │
├─────────────────────────────────────────────────────────┤
│  Your cart (N items) · ₹subtotal    [Proceed to checkout]│
└─────────────────────────────────────────────────────────┘
```

- **Skip link:** “Continue without adding” → same as primary CTA.
- **Back:** Return to cart.
- **Auth:** Login required (same as today); `returnUrl=/checkout/continue`.
- **Does not** create checkout session yet — session starts when user confirms proceed (Step 2 entry).

### Step 2 — Shipping (`/checkout/shipping`)

- Mostly **keep existing** `ShippingPageContent`.
- Amazon-style tweaks (Phase 4): deliver-to chip at top, “Change” pattern, plain white card.
- CTA: **Continue to payment** → `/checkout/payment`.

### Step 3 — Payment (`/checkout/payment`)

Amazon payment page pattern:

- Grouped sections: **Pay on delivery**, **Credit & debit cards**, **Net banking**, **UPI** (all visible).
- **Only COD** has `eligible: true` and selectable radio.
- Others show with lock/disabled state + hint: *“Available soon — use Cash on Delivery for now.”*
- Optional COD fee line in summary preview (e.g. ₹7 — configurable in mock).
- Sticky sidebar: order summary + **Use this payment method** (yellow/brand-accent CTA).
- CTA saves `paymentMethodId: "cod"` → `/checkout/review`.

**Mock change:** `getPaymentMethods()` returns all methods; set `eligible: false` on non-COD except when feature flag `CHECKOUT_COD_ONLY=false`. Remove ₹5,000 COD cap while in COD-only mode.

### Step 4 — Review & place order (`/checkout/review`)

Amazon review page pattern:

```
Delivering to <name>          [Change]
Pay on delivery (Cash/Card)   [Change]

Arriving 31 Jul 2026
┌──────────────────────────────────────┐
│ [img] Product title                  │
│       ₹price · Qty 1                 │
│       Ships from <seller>            │
│       ○ Friday, 31 Jul — FREE        │
└──────────────────────────────────────┘

[ Place your order ]     Order total ₹256
```

- **Per cart line:** `estimatedDeliveryLabel` + optional shipping tier radio (reuse selected checkout delivery option; upgrades optional v2).
- **Order summary aside:** Items, delivery, **COD fee**, taxes, total.
- **Terms checkbox** + idempotent place order (existing).
- Remove duplicate hero fluff if it fights Amazon clarity — keep lightweight plain background.

### Step 5 — Confirmation

- Keep existing; enhance payment label resolution (show “Pay on delivery” not raw `cod`).

---

## 4. Architecture & contracts

### 4.1 New BFF + mock endpoints

| Endpoint | Purpose |
|----------|---------|
| `GET /bff/v1/checkout/continue-merchandising` | Buy again + recently viewed product cards for interstitial |
| `POST /bff/v1/customer/recently-viewed` (optional) | Record PDP view `{ productId, slug }` |
| `GET /bff/v1/checkout/sessions/{id}/delivery-schedule` | Per-line delivery dates for review step |

**Gateway mirrors:**

- `GET /checkout/v1/continue-merchandising?customerId=`
- `GET /checkout/v1/sessions/{id}/delivery-schedule?customerId=`
- `POST /customer/v1/recently-viewed?customerId=` (body: `{ productId }`)

### 4.2 Types (UI `lib/bff/checkout/types.ts`)

```ts
export type CheckoutMerchandisingProduct = {
  productId: string;
  slug: string;
  title: string;
  brand: string;
  thumbnailUrl: string | null;
  priceLabel: string;
  href: string;
  lastOrderedAt?: string;   // buy again
  lastViewedAt?: string;    // recently viewed
};

export type CheckoutContinueMerchandisingResponse = {
  buyAgain: CheckoutMerchandisingProduct[];
  recentlyViewed: CheckoutMerchandisingProduct[];
};

export type CheckoutLineDeliverySchedule = {
  productId: string;
  estimatedDeliveryDate: string;      // ISO date
  estimatedDeliveryLabel: string;     // "Friday, 31 Jul"
  deliveryOptionId: string;
  deliveryOptionLabel: string;
  feeLabel: string;
};

export type CheckoutDeliveryScheduleResponse = {
  pincode: string;
  selectedDeliveryOptionId: string | null;
  lines: CheckoutLineDeliverySchedule[];
};
```

### 4.3 Mock data sources

| Source | Implementation |
|--------|----------------|
| **Buy again** | `OrdersRepository.listByCustomerId` → delivered orders → resolve `productId` via `MongoProductRepository` → card DTOs with `href: /products/{slug}` |
| **Recently viewed** | New `customer_recently_viewed` Mongo collection or extend shopper profile; seed demo slugs for `usr_demo_buyer`; cap at 12, dedupe by product |
| **View tracking** | PDP server/client calls `POST recently-viewed` on mount (authenticated only) |
| **Per-line delivery** | `getDeliveryOptions(pincode)` + per-line offset (same date for v1; optional +1 day for oversized later) |
| **COD fee** | Add `codFeeMinor` to checkout totals when `paymentMethodId === 'cod'` |

### 4.4 Flow routing (updated)

```mermaid
flowchart LR
  Cart["/account?view=cart"] --> Continue["/checkout/continue"]
  Continue --> Entry["/checkout"]
  Entry --> Shipping["/checkout/shipping"]
  Shipping --> Payment["/checkout/payment"]
  Payment --> Review["/checkout/review"]
  Review --> Confirm["/checkout/confirmation"]
```

**`CheckoutEntryContent` resume logic** (unchanged priority):

1. Completed → confirmation  
2. Has address + delivery + payment → review  
3. Has address + delivery → payment  
4. Else → shipping  

**New guard on `/checkout/continue`:** If cart empty → redirect to cart.

**Optional:** Store `continue_acknowledged_at` in `sessionStorage` to skip interstitial on back-navigation within same session (Phase 5 polish).

---

## 5. Implementation phases

### Phase 0 — Contracts & mock foundation

**Goal:** Backend can serve merchandising + delivery schedule + COD-only payment.

| Task | Owner layer |
|------|-------------|
| Add gateway + BFF types for merchandising & delivery schedule | BFF Java + mock TS |
| Implement `getContinueMerchandising(customerId)` | mock `checkout-data-source` or new service |
| Implement `getDeliverySchedule(sessionId, customerId)` | mock checkout |
| Add `codFeeMinor` to checkout session totals | mock + BFF mapper |
| Payment methods: `CHECKOUT_COD_ONLY=true` → only COD eligible | mock config |
| Record recently viewed on PDP | UI + BFF + mock |
| OpenAPI / `GATEWAY-CONTRACTS.md` + `API-CONTRACTS.md` updates | docs |

**Exit criteria:**
- `curl /checkout/v1/continue-merchandising` returns buyAgain + recentlyViewed arrays  
- `curl /checkout/v1/sessions/{id}/delivery-schedule` returns one row per cart line  
- `GET payment-methods` → only COD eligible when flag on  

---

### Phase 1 — Cart interstitial page

**Goal:** `/checkout/continue` live with rails.

| File (new/changed) | Change |
|--------------------|--------|
| `src/app/checkout/continue/page.tsx` | Route shell |
| `src/features/checkout/CheckoutContinueContent.tsx` | Page content |
| `src/features/checkout/components/CheckoutMerchandisingRail.tsx` | Reusable horizontal rail |
| `src/features/checkout/components/CheckoutContinueCartBar.tsx` | Sticky cart summary + CTA |
| `src/lib/bff/checkout/browser-client.ts` | `fetchContinueMerchandising()` |
| `CartPageContent.tsx` | CTA → `/checkout/continue` |
| `checkout-tokens.css` | Plain interstitial tokens |

**UX details:**
- Product card: image, title, price, **Add to cart** (reuse `useCart().add`)  
- Buy again badge: “Ordered &lt;date&gt;”  
- Empty rails: hide section or show “Nothing here yet” one-liner  
- Primary CTA: **Proceed to checkout** → `router.push('/checkout')`  

**Exit criteria:**
- Authenticated user with cart → interstitial → proceed → shipping  
- Buy again items add to cart without leaving page  
- Smoke: `scripts/smoke-checkout-continue.sh` (new)  

---

### Phase 2 — Payment page (COD-only mode)

**Goal:** Amazon-style payment screen; all options visible; COD only.

| File | Change |
|------|--------|
| `PaymentPageContent.tsx` | Grouped sections, disabled non-COD, deliver-to header |
| `checkout-tokens.css` | Payment step plain layout |
| Mock `getPaymentMethods` | COD-only flag + remove cap |
| BFF | Pass through `codFeeMinor` in checkout view if added |

**UX details:**
- Radio list with section headings matching Amazon screenshot  
- Ineligible methods: greyed + “Unavailable for now”  
- Pre-select COD  
- Sidebar total includes COD fee when COD selected  

**Exit criteria:**
- Payment page shows 4 method groups; only COD selectable  
- Placing flow works for orders &gt; ₹5,000 with COD  
- Smoke extends existing checkout smoke  

---

### Phase 3 — Review page per-item delivery

**Goal:** Each line shows “Arriving &lt;date&gt;” like Amazon.

| File | Change |
|------|--------|
| `CheckoutReviewItemsList.tsx` | Per-line delivery block |
| `CheckoutReviewLineDelivery.tsx` | New — date header + FREE badge |
| `ReviewPageContent.tsx` | Fetch `delivery-schedule`, pass to items list |
| `CheckoutSummaryAside` | COD fee row, delivery row |
| Mock/BFF | `delivery-schedule` endpoint wired |

**UX details:**
- Group items by delivery date optional v2; v1 = same date per order OK  
- “Change” links on address + payment cards → shipping / payment  
- Mobile sticky **Place your order** bar (existing) shows total with COD fee  

**Exit criteria:**
- Review shows date per product line  
- Order total matches mock (items + delivery + COD fee + tax)  
- Place order still idempotent  

---

### Phase 4 — Sequential flow polish & buy-again fix

**Goal:** End-to-end sequence feels coherent; buy again uses product links not search.

| Task | Detail |
|------|--------|
| Update `CheckoutShell` steps | Labels: Cart extras → Address → Payment → Review |
| `CheckoutEntryContent` | Document new entry from continue page |
| Order history buy again | Link to `/products/{slug}` or interstitial with `?add={productId}` |
| Extend `OrderItemView` with optional `productSlug` | BFF orders mapper resolves slug from catalogue |
| Confirmation page | Human-readable payment + delivery summary |
| Plain background pass | Shipping + payment + continue match review lightweight shell |

**Exit criteria:**
- Full happy path smoke: cart → continue → shipping → payment (COD) → review → confirmation  
- Buy again from orders opens PDP or adds from interstitial rail  

---

### Phase 5 — QA, smokes, sign-off ✅

| Deliverable | Detail |
|-------------|--------|
| `scripts/smoke-checkout-sequential-flow.sh` | Full path + place order + confirmation |
| `scripts/smoke-checkout-all.sh` | Runs phase 0–5 smokes in order |
| Update `src/features/checkout/README.md` | URL map, smoke list, manual QA |
| Update `BUYER-STACK.md` | Checkout env flags + smoke commands |
| Manual QA checklist | In README + §8 below |

---

## 6. File map (expected touch set)

```
buyer-web-app-ui-v1/
  src/app/checkout/continue/page.tsx          NEW
  src/features/checkout/CheckoutContinueContent.tsx   NEW
  src/features/checkout/components/CheckoutMerchandisingRail.tsx  NEW
  src/features/checkout/components/CheckoutReviewLineDelivery.tsx NEW
  src/features/cart/CartPageContent.tsx       MODIFY (CTA target)
  src/features/checkout/PaymentPageContent.tsx MODIFY
  src/features/checkout/ReviewPageContent.tsx MODIFY
  src/features/checkout/components/CheckoutReviewItemsList.tsx MODIFY
  src/lib/bff/checkout/types.ts               MODIFY
  src/lib/bff/checkout/browser-client.ts      MODIFY
  docs/plans/CHECKOUT-SEQUENTIAL-FLOW-PLAN.md THIS FILE

buyer-web-app-bff-v1/
  CheckoutController.java                     MODIFY (+ merchandising, delivery-schedule)
  CheckoutService.java / GatewayClient        MODIFY
  CheckoutResponses.java                      MODIFY

buyer-web-app-api-local-mock/
  src/routes/checkout.ts                      MODIFY
  src/services/checkout-data-source.ts        MODIFY
  src/services/checkout-merchandising-service.ts  NEW
  src/services/customer-recently-viewed-service.ts NEW

scripts/
  smoke-checkout-phase0.sh
  smoke-checkout-continue.sh
  smoke-checkout-payment.sh
  smoke-checkout-review.sh
  smoke-checkout-sequential-flow.sh
  smoke-checkout-all.sh                      NEW (umbrella)
```

---

## 7. Configuration

| Flag | Default | Effect |
|------|---------|--------|
| `CHECKOUT_COD_ONLY` | `true` | Only COD payment method eligible |
| `CHECKOUT_COD_FEE_MINOR` | `700` | ₹7 COD fee added when COD selected |
| `CHECKOUT_INTERSTITIAL_MAX_RAIL_ITEMS` | `8` | Cap buy again / recently viewed |

Cart CTA routes to `/checkout/continue` in the UI (not env-gated).

---

## 8. Test plan

### Automated

- [x] Continue merchandising returns products for demo customer with order history  
- [x] Recently viewed populated after PDP visit  
- [x] Payment methods: COD only eligible when flag true  
- [x] Delivery schedule line count === cart line count  
- [x] Place order total includes COD fee  
- [x] Full sequential smoke script passes after `./scripts/buyer-stack-rebuild-apps.sh`

Run: `./scripts/smoke-checkout-all.sh`

### Manual

- [ ] Cart → Continue → add buy-again item → proceed → complete checkout  
- [ ] Payment page: cannot select UPI/card/netbanking  
- [ ] Review: each item shows delivery date  
- [ ] Back from review to payment preserves session  
- [ ] Empty cart cannot reach continue page  
- [ ] Mobile: sticky place-order bar on review  
- [ ] Login redirect preserves `returnUrl` on checkout routes  
- [ ] Version conflict on stale place-order shows recoverable error  

---

## 9. Risks & mitigations

| Risk | Mitigation |
|------|------------|
| Order items lack slug for buy again | Resolve slug in BFF merchandising + orders mapper |
| Recently viewed empty for new users | Seed demo data; hide rail when empty |
| COD fee changes total after payment step | Recompute totals server-side when payment saved; return updated checkout |
| Duplicate checkout sessions | Keep existing `startOrResume` + sessionStorage id |
| Single-page feel on review | Keep payment on separate route; review is verify-only |

---

## 10. Implementation order (recommended sprint split)

| Sprint | Phases | Outcome |
|--------|--------|---------|
| **S1** | Phase 0 + Phase 1 | Interstitial live with real data |
| **S2** | Phase 2 + Phase 3 | COD-only payment + per-item delivery on review |
| **S3** | Phase 4 + Phase 5 | Buy-again links, polish, smokes, sign-off |

---

## 11. Sign-off checklist

- [x] Phase 0 — contracts & mock  
- [x] Phase 1 — `/checkout/continue`  
- [x] Phase 2 — COD-only payment page  
- [x] Phase 3 — per-item delivery on review  
- [x] Phase 4 — flow polish & buy-again slug fix  
- [x] Phase 5 — smokes + docs  

**Program status:** Phases 0–5 complete — manual QA §8 remains for local sign-off
