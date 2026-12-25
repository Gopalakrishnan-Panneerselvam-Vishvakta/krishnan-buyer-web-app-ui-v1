# Checkout SVG assets (Phase 0)

Feel-good checkout illustrations live under `public/assets/checkout/`. Path constants and CDN resolution: `checkoutAssets.ts`.

## Files

| Asset | Path constant |
|-------|----------------|
| Review hero | `CHECKOUT_ASSETS.reviewHeroDelivery` |
| Address icon | `CHECKOUT_ASSETS.iconAddressHome` |
| Payment icon | `CHECKOUT_ASSETS.iconPaymentShield` |
| Order box icon | `CHECKOUT_ASSETS.iconOrderBox` |
| Promise — tracking | `CHECKOUT_ASSETS.promiseTracking` |
| Promise — returns | `CHECKOUT_ASSETS.promiseReturns` |
| Promise — secure | `CHECKOUT_ASSETS.promiseSecure` |
| Loading watermark | `CHECKOUT_ASSETS.stateReviewLoading` |

## React icons

Inline SVG components (no extra network for card/promise glyphs):

```tsx
import {
  CheckoutAddressHomeIcon,
  CheckoutHeroIllustration,
} from '@/features/checkout/components/icons';
```

Hero uses `CheckoutHeroIllustration` (`next/image` + `checkoutAssetUrl`).

See `docs/plans/CHECKOUT-REVIEW-FEEL-GOOD-REDESIGN-PLAN.md`.
