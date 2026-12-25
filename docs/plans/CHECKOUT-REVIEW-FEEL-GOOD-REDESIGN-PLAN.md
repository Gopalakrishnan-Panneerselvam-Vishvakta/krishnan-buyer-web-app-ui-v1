# Checkout review — feel-good enterprise redesign plan

**Page:** `http://localhost:3000/checkout/review`  
**Module:** M10 Checkout (`ReviewPageContent`, `CheckoutShell`)  
**Status:** Complete — all phases shipped (Phase 0–6)  
**North star:** A calm, confident **“almost home”** moment — warm and reassuring like the storefront home page, but still **enterprise-grade** (clear hierarchy, audit-friendly order facts, accessible controls). The customer should feel *happy delivering* this order, not anxious completing a form.

**Reference patterns (align with home, not Amazon clone):**
- Home emotional tone — `docs/DESIGN-PRINCIPLES.md` (warm pastels, rounded surfaces, gentle motion, 44px targets)
- Home composition — `src/features/home/components/HomeSections.tsx` (`EythalStoryBand`, `SavingsBand`, hero veils, promise cards)
- Home canvas — `--surface-muted` (`#eaeded`) + white card shells (`ring-1 ring-slate-200/70`, soft shadow)
- Confirmation bridge — `ConfirmationPageContent.tsx` (emerald/sky gradient success — review should **build toward** that peak)

**Constraints (unchanged):**
- UI → BFF only. No mock/API contract changes for this redesign.
- No hard-coded product names, prices, or addresses — all from `useCheckout()` + BFF fetches.
- Respect `.page-shell` / page gutters (`globals.css`, `.cursor/rules/page-gutters.mdc`). Do not add a second horizontal padding layer inside `ReviewPageContent`.
- Tailwind 4 only — no new CSS frameworks.
- **Decorative / trust illustrations = SVG** under `public/assets/checkout/` (cute flat cartoon style, no text baked in, no people). Product line images continue to use `MediaImage` + cart `imageUrl` with existing fallbacks.

---

## 1. Objective

Redesign `/checkout/review` so it:

1. **Feels good** — optimistic, warm, premium; matches home page emotional quality.
2. **Feels enterprise** — structured sections, scannable facts, explicit consent, clear error recovery.
3. **Feels like delivery is happening** — visual story of “your order is on its way” before the customer taps Place order.
4. **Aligns with home** — same canvas, typography, gradient washes, promise-card rhythm, teal accent CTAs.

---

## 2. Background

Checkout is the highest-intent moment in the buyer journey. Today the review step is the weakest feel-good link:

| Area | Home page | Checkout review (today) |
|------|-----------|-------------------------|
| Canvas | `--surface-muted` full-bleed sections | Plain white main card on default body background |
| Hero / emotional frame | Gradient veils, editorial eyebrow + headline | Single utilitarian H1 + subtitle |
| Trust | `EythalStoryBand` 3-promise grid | Small emerald aside note only (in summary) |
| Items | Product cards with images, hover lift | Text-only list (`title × qty`) in main column |
| Illustration | SVG scenes (`shop-the-look`, department art) | Lock icon only |
| CTA | Rounded-full / rounded-xl brand-accent or brand-blue | Functional but flat |
| Loading | Structured skeleton grids | Single `animate-pulse` slab |

`CheckoutShell` comment still says *“Amazon-inspired”* — this plan **replaces** that direction with **Eythal home-aligned checkout chrome**.

---

## 3. Scope

### In scope

- Visual + UX redesign of `/checkout/review` (`ReviewPageContent.tsx`)
- Shared checkout chrome uplift (`CheckoutShell.tsx`) so shipping/payment/review feel cohesive — **review is the design reference**, then backport minimal chrome tokens to sibling steps in a follow-up if needed
- New checkout SVG assets (static, decorative)
- New presentational components under `src/features/checkout/components/`
- Optional `checkout-tokens.css` for reusable gradient/texture utilities (mirrors category token pattern)
- Loading, empty, and error states with the same warmth as home

### Out of scope

- BFF / mock API changes
- Payment authorization, fraud, or pricing logic
- Shipping/payment step full redesign (can reuse chrome uplift only)
- Confirmation page redesign (already closer to feel-good; minor token alignment only)
- Guest checkout or new checkout steps

---

## 4. Current state

**Route:** `src/app/checkout/review/page.tsx` → `ReviewPageContent`

**Layout today:**
```
CheckoutShell (secure header + 3-step progress + title)
└─ grid lg: [main card | sticky summary aside]
   ├─ Deliver to / Pay with (2× slate-50 boxes)
   ├─ Items (text list, no thumbnails)
   ├─ Terms checkbox
   └─ Back | Place order CTA
```

**Data already available (no new API):**
- `checkout.cart.items[]` — title, qty, lineTotalLabel, imageUrl
- `checkout` totals — subtotalLabel, shippingLabel, taxLabel, totalLabel
- `shippingAddress` via `fetchAddresses()`
- `paymentLabel` via `fetchPaymentMethods()`
- Place order flow + idempotency unchanged

**Gaps to fix in UX:**
- Main column doesn’t show product images (aside does — inconsistent)
- No delivery ETA / delivery option label on review (data exists on checkout: `deliveryOptionId` — surface if label available)
- No pre-submit reassurance band (home-style promises)
- Progress step “Place order” is accurate but emotionally cold
- Page doesn’t use home canvas (`bg-[var(--surface-muted)]`)

---

## 5. Proposed design — page architecture

### 5.1 Overall layout (desktop)

```
┌─────────────────────────────────────────────────────────────────┐
│  CHECKOUT CANVAS  bg-[var(--surface-muted)] + ambient blobs     │
├─────────────────────────────────────────────────────────────────┤
│  CheckoutChrome (upgraded shell)                                 │
│  · Secure checkout eyebrow (teal accent, not Amazon green chip)  │
│  · Step rail — frosted white pills, brand-blue active             │
├─────────────────────────────────────────────────────────────────┤
│  REVIEW HERO BAND (full width within page shell)                 │
│  · Left: eyebrow + “You’re almost there” headline + subtitle     │
│  · Right: SVG — happy delivery scene (box + doorstep + sparkles) │
│  · Soft gradient veil (rose/sky/teal radials like EythalStoryBand)│
├──────────────────────────────┬──────────────────────────────────┤
│  MAIN COLUMN                 │  STICKY SUMMARY (upgraded)        │
│  ┌ Delivery card ──────────┐ │  · Frosted white card             │
│  │ icon + address + Change  │ │  · Item thumbnails (existing)     │
│  └─────────────────────────┘ │  · Totals                         │
│  ┌ Payment card ───────────┐ │  · Mini trust strip               │
│  │ icon + method + Change   │ │  · Place order CTA (primary)      │
│  └─────────────────────────┘ │    duplicated for mobile sticky?  │
│  ┌ Items review ───────────┐ │                                   │
│  │ thumbnail rows + qty     │ │                                   │
│  └─────────────────────────┘ │                                   │
│  ┌ Terms + consent ────────┐ │                                   │
│  └─────────────────────────┘ │                                   │
│  DELIVERY PROMISE BAND (3 cards, home EythalStoryBand pattern)    │
└──────────────────────────────┴──────────────────────────────────┘
```

### 5.2 Mobile

- Single column; summary collapses into **sticky bottom bar** with total + Place order (terms must remain above fold or in sheet — keep checkbox in main flow, sticky bar disabled until accepted)
- Hero SVG scales down or becomes background watermark at 40% opacity
- Promise band stacks 1-column

### 5.3 Home pattern alignment matrix

| Home pattern | Checkout review application |
|--------------|----------------------------|
| `--surface-muted` canvas | Wrap review content in muted section like `HomePageContent` |
| Ambient radial gradients | Hero + promise band backgrounds (copy `EythalStoryBand` inline style) |
| Uppercase tracked eyebrow (`tracking-[0.18em]`, `brand-accent`) | “Secure checkout · Step 3 of 3” / “Almost home” |
| White cards `rounded-2xl/3xl` + `ring-slate-200/70` | Delivery, payment, items, summary |
| Promise cards with colored glyph discs | `CheckoutDeliveryPromises` — Free tracked delivery, Easy returns, Secure payment |
| `rounded-full` primary CTA (`brand-accent`) | Place order button (keep brand-blue as secondary option — **prefer brand-accent for happy delivering CTA** to match home member CTAs) |
| Gentle hover lift | Cards `hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none` |
| SVG illustration | Hero + card header icons (inline SVG components, not emoji) |

---

## 6. SVG asset plan

All new assets live under **`public/assets/checkout/`** (create folder). Style guide matches home department cartoons:

- Flat fills, soft outlines, pastel palette (brand-blue, brand-accent, rose, sky, amber)
- No text, no logos, no people faces
- 4:3 or 16:9 for hero; 1:1 for card icons

| File | Use | Description |
|------|-----|-------------|
| `review-hero-delivery.svg` | Hero band right (desktop) | Friendly package at doorstep, small plants, subtle motion lines — “happy delivering” |
| `icon-address-home.svg` | Delivery card header | Rounded home with location pin |
| `icon-payment-shield.svg` | Payment card header | Shield + check, teal/blue |
| `icon-order-box.svg` | Items section header | Open box with sparkles |
| `promise-tracking.svg` | Promise card 1 | Truck + path dots |
| `promise-returns.svg` | Promise card 2 | Circular arrow + heart |
| `promise-secure.svg` | Promise card 3 | Lock + shield (match shell lock, cuter) |
| `state-review-loading.svg` | Optional skeleton watermark | Low-opacity background during load |

**Implementation note:** Use `resolveMediaUrl('/assets/checkout/review-hero-delivery.svg')` in server-safe static paths, or plain `/assets/checkout/...` in client components. Prefer small inline SVG React components in `src/features/checkout/components/icons/` for card icons (no network) and file-based SVG for hero via `next/image` or `<img>`.

Product thumbnails: **not SVG** — keep `MediaImage` + gradient monogram fallback from cart data.

---

## 7. Component breakdown

| Component | File | Responsibility |
|-----------|------|------------------|
| `CheckoutReviewHero` | `components/CheckoutReviewHero.tsx` | Eyebrow, headline, subtitle, hero SVG, gradient veil |
| `CheckoutReviewDeliveryCard` | `components/CheckoutReviewDeliveryCard.tsx` | Address block + Change link + optional ETA line |
| `CheckoutReviewPaymentCard` | `components/CheckoutReviewPaymentCard.tsx` | Payment method + Change link |
| `CheckoutReviewItemsList` | `components/CheckoutReviewItemsList.tsx` | Thumbnail rows, qty, line totals, `+N more` |
| `CheckoutReviewTerms` | `components/CheckoutReviewTerms.tsx` | Accessible checkbox + terms link |
| `CheckoutReviewActions` | `components/CheckoutReviewActions.tsx` | Back + Place order; loading/disabled states |
| `CheckoutDeliveryPromises` | `components/CheckoutDeliveryPromises.tsx` | 3-column promise band (home `EythalStoryBand` structure) |
| `CheckoutReviewSkeleton` | `components/CheckoutReviewSkeleton.tsx` | Multi-block skeleton matching final layout |
| `CheckoutSummaryAside` | refactor in `CheckoutShell.tsx` | Visual uplift to match new summary spec |

**`ReviewPageContent.tsx`** becomes orchestration only — no large inline JSX blocks.

### 7.1 Copy tone (template strings — not business-specific)

| Element | Copy direction |
|---------|----------------|
| Eyebrow | “Almost home” |
| Title | “Review your order” |
| Subtitle | “Everything looks good — one tap and we’ll get it on its way.” |
| Place order CTA | “Place order · {totalLabel}” / loading: “Sending your order…” |
| Promise band title | “Delivering with care” |
| Error (409) | Keep friendly BFF message; add “We refreshed your cart below.” |

---

## 8. CheckoutShell evolution

Upgrade shared shell to home-aligned chrome (apply on review first):

1. **Remove “Amazon-inspired” framing** — replace secure header with teal-accent eyebrow + softer lock treatment (white frosted chip, not emerald-only).
2. **Step rail** — frosted white containers on muted canvas; completed steps use `brand-accent` check, active uses `brand-blue`.
3. **Max width** — keep `max-w-6xl` for checkout focus (narrower than home is correct for enterprise checkout).
4. **Optional:** add `variant="feel-good"` prop to `CheckoutShell` so shipping/payment can opt in later without big-bang refactor.

---

## 9. Motion & accessibility

Per `DESIGN-PRINCIPLES.md`:

- Transitions 150–250ms ease on cards and buttons
- `motion-reduce:transition-none` / `motion-reduce:transform-none` on hoists
- Place order button: subtle pulse on enable (optional, reduced-motion off only)
- `aria-live="polite"` on error banner after failed place order
- Checkbox + label: proper `htmlFor` / `id`; min 44px tap targets on Change links and CTAs
- Focus rings: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-blue)]`
- Hero SVG: `aria-hidden="true"` (decorative)

---

## 10. Styling tokens

Add **`src/features/checkout/checkout-tokens.css`** (import from `globals.css` or `ReviewPageContent` co-located import):

```css
.checkout-feel-good-canvas {
  background: var(--surface-muted);
}
.checkout-feel-good-veil {
  background-image:
    radial-gradient(circle at 12% 20%, rgba(39, 189, 187, 0.12) 0 14%, transparent 15%),
    radial-gradient(circle at 88% 18%, rgba(10, 90, 168, 0.1) 0 12%, transparent 13%),
    radial-gradient(circle at 50% 90%, rgba(251, 191, 36, 0.08) 0 18%, transparent 19%);
}
```

Reuse existing CSS variables — no new brand colors.

---

## 11. Request flow (unchanged)

```
Browser ReviewPageContent
  → fetchSession / useCheckout.load
  → fetchAddresses (shipping display)
  → fetchPaymentMethods (payment label)
  → placeCheckoutOrder (idempotent)
  → redirect /checkout/confirmation?token=
```

---

## 12. Affected files

| File | Change |
|------|--------|
| `src/features/checkout/ReviewPageContent.tsx` | Compose new components |
| `src/features/checkout/CheckoutShell.tsx` | Chrome + summary uplift |
| `src/features/checkout/components/*` | **Create** presentational components |
| `src/features/checkout/checkout-tokens.css` | **Create** optional tokens |
| `public/assets/checkout/*.svg` | **Create** mock/decorative SVGs |
| `src/app/globals.css` | Import checkout tokens (if used) |
| `src/features/checkout/README.md` | Note feel-good redesign |

**No BFF changes.**

---

## 13. API changes

None.

---

## 14. Authentication & authorization

Unchanged — session required; redirect to login with `returnUrl=/checkout/review`.

---

## 15. Failure handling

| State | Design |
|-------|--------|
| Loading | `CheckoutReviewSkeleton` — multi-card shimmer on muted canvas |
| Checkout load error | Upgrade `CheckoutMessage` with SVG + home gradient |
| Place order 409 | Inline alert + soft amber callout card (not raw red slab) |
| Place order other | Rose alert with retry guidance |
| Missing address/payment | Existing redirects unchanged |

---

## 16. Testing

- Manual: complete happy path cart → shipping → payment → review → place order
- Visual: compare side-by-side with `/` home — canvas, card radius, promise band rhythm
- a11y: keyboard place order flow, checkbox, Change links
- Responsive: 375px, 768px, 1280px
- `prefers-reduced-motion`: no hover lift / pulse
- Existing checkout tests (if any) — run `pnpm test` / lint / build

---

## 17. Rollout

1. Implement review page + SVG assets
2. Rebuild buyer stack (`./scripts/buyer-stack-rebuild-apps.sh`)
3. Smoke `/checkout/review` with seeded cart
4. Optional phase 2: apply `CheckoutShell` feel-good variant to shipping/payment

---

## 18. Rollback

Revert UI-only diff; no schema or API rollback needed.

---

## 19. Acceptance criteria

- [x] Page uses `--surface-muted` canvas and home-style ambient gradients
- [x] Hero band with SVG illustration and warm headline/subtitle
- [x] Delivery + payment shown in elevated white cards with SVG header icons
- [x] Items list shows thumbnails + qty + line totals in main column (not text-only)
- [x] Promise band (3 cards) visible below main content on desktop
- [x] Place order CTA uses feel-good styling (rounded-xl/2xl, brand-accent or brand-blue, min-h-12)
- [x] Terms checkbox accessible; CTA disabled until accepted
- [x] Loading/error states match feel-good tone
- [x] No new BFF calls; no hard-coded order data
- [x] All decorative imagery is SVG under `public/assets/checkout/`
- [x] `prefers-reduced-motion` respected
- [x] Page gutters unchanged (no layout regression vs other checkout steps)

---

## 20. Implementation phases

| Phase | Deliverable | Effort |
|-------|-------------|--------|
| **0 — Assets** | 7 SVG files + icon components | S | ✅ Done |
| **1 — Shell tokens** | `checkout-tokens.css`, `CheckoutShell` chrome uplift | S | ✅ Done |
| **2 — Hero + layout** | Canvas, hero band, grid refactor | M | ✅ Done |
| **3 — Review cards** | Delivery, payment, items, terms, actions | M | ✅ Done |
| **4 — Promise band + summary** | `CheckoutDeliveryPromises`, aside upgrade | S | ✅ Done |
| **5 — States** | Skeleton, error, mobile sticky CTA | S | ✅ Done |
| **6 — Polish** | Motion, a11y pass, README, buyer stack verify | S | ✅ Done |

**Total:** ~2–3 focused sessions.

---

## 21. Assumptions

- Cart item `imageUrl` is populated for most mock products (fallback monogram OK).
- `deliveryOptionId` label can be added in a small follow-up fetch if not on checkout DTO today (optional enhancement — not blocking).
- Confirmation page gradient is acceptable emotional “next step”; review should not fully duplicate success green.

---

## 22. Open decisions

| ID | Question | Recommendation |
|----|----------|----------------|
| OD-1 | Primary CTA color: `brand-blue` vs `brand-accent` | **brand-accent** for Place order (happy delivering); Back stays outline |
| OD-2 | Duplicate Place order in sticky aside on desktop? | **No** — single primary CTA in main column; aside shows summary only on desktop |
| OD-3 | Mobile sticky bottom bar? | **Yes** — total + Place order when terms accepted |
| OD-4 | Upgrade shipping/payment shell in same PR? | **Optional phase 2** — ship review first |
| OD-5 | Inline SVG vs file for card icons | **Inline components** for icons; **file** for hero scene |

---

## 23. Visual reference map (home → checkout)

```
Home EythalStoryBand          →  CheckoutDeliveryPromises
Home SavingsBand gradient     →  Review hero + canvas veils
Home ShopCardsGrid white card →  Delivery / Payment / Items cards
Home member CTA pill          →  Place order button
Home HeroStoryGrid veil       →  CheckoutReviewHero text overlay
```

When implementing, open `/` and `/checkout/review` side-by-side and match **tone**, not pixel-perfect duplication.
