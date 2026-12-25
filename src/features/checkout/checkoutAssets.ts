import { getAssetUrl } from '@/lib/assets';

/** Static checkout feel-good art under `public/assets/checkout/`. */
export const CHECKOUT_ASSETS = {
  reviewHeroDelivery: '/assets/checkout/review-hero-delivery.svg',
  iconAddressHome: '/assets/checkout/icon-address-home.svg',
  iconPaymentShield: '/assets/checkout/icon-payment-shield.svg',
  iconOrderBox: '/assets/checkout/icon-order-box.svg',
  promiseTracking: '/assets/checkout/promise-tracking.svg',
  promiseReturns: '/assets/checkout/promise-returns.svg',
  promiseSecure: '/assets/checkout/promise-secure.svg',
  stateReviewLoading: '/assets/checkout/state-review-loading.svg',
} as const;

export type CheckoutAssetKey = keyof typeof CHECKOUT_ASSETS;

export function checkoutAssetUrl(key: CheckoutAssetKey): string {
  return getAssetUrl(CHECKOUT_ASSETS[key]);
}
