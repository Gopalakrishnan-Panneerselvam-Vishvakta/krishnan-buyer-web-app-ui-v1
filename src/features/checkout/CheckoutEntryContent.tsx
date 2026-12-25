'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { CheckoutMessage } from './CheckoutShell';
import { useCheckout } from './CheckoutProvider';

/**
 * Checkout session bootstrap — called from `/checkout` after the cart interstitial.
 * Resumes an open session or creates one, then routes to shipping / payment / review.
 */
export function CheckoutEntryContent() {
  const router = useRouter();
  const { startOrResume, status, error } = useCheckout();

  useEffect(() => {
    let active = true;
    void (async () => {
      const session = await fetchSession();
      if (!active) return;
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Fcheckout');
        return;
      }
      const checkout = await startOrResume();
      if (!active || !checkout) return;
      if (checkout.status === 'COMPLETED' && checkout.confirmationToken) {
        router.replace(`/checkout/confirmation?token=${encodeURIComponent(checkout.confirmationToken)}`);
        return;
      }
      if (checkout.addressId && checkout.deliveryOptionId) {
        if (checkout.paymentMethodId) {
          router.replace('/checkout/review');
          return;
        }
        router.replace('/checkout/payment');
        return;
      }
      router.replace('/checkout/shipping');
    })();
    return () => {
      active = false;
    };
  }, [router, startOrResume]);

  if (status === 'error') {
    return (
      <CheckoutMessage
        title="Checkout unavailable"
        detail={error ?? 'Please return to your cart and try again.'}
        actionHref="/cart"
        actionLabel="Back to cart"
      />
    );
  }

  return (
    <div className="min-h-[20rem] animate-pulse rounded-3xl bg-slate-100" aria-label="Starting checkout" />
  );
}
