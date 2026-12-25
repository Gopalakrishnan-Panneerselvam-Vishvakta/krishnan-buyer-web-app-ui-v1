'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CART_HREF } from '@/features/account/config/accountViews';
import { useCart } from '@/features/cart/CartProvider';
import { fetchContinueMerchandising } from '@/lib/bff/checkout/browser-client';
import type { CheckoutContinueMerchandisingResponse } from '@/lib/bff/checkout/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { CheckoutContinueCartBar } from './components/CheckoutContinueCartBar';
import { CheckoutMerchandisingRail } from './components/CheckoutMerchandisingRail';
import { CheckoutShell } from './CheckoutShell';

const CONTINUE_LOGIN_RETURN = '/login?returnUrl=%2Fcheckout%2Fcontinue';

export function CheckoutContinueContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const quickAddProductId = searchParams.get('add');
  const { cart, status: cartStatus, add } = useCart();
  const [merchandising, setMerchandising] =
    useState<CheckoutContinueMerchandisingResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [proceeding, setProceeding] = useState(false);
  const [quickAddMessage, setQuickAddMessage] = useState<string | null>(null);
  const quickAddAttempted = useRef(false);

  useEffect(() => {
    let active = true;

    void (async () => {
      const session = await fetchSession();
      if (!active) return;
      if (!session.authenticated) {
        router.replace(CONTINUE_LOGIN_RETURN);
        return;
      }

      if (cartStatus === 'loading') return;

      if (quickAddProductId && !quickAddAttempted.current) {
        quickAddAttempted.current = true;
        const added = await add(quickAddProductId);
        if (!active) return;
        if (added) {
          setQuickAddMessage('Added to your cart — add more or proceed when ready.');
        } else {
          setQuickAddMessage('That item could not be added. You can still proceed with your cart.');
        }
        return;
      }

      if (cart.items.length === 0) {
        router.replace(CART_HREF);
        return;
      }

      try {
        const response = await fetchContinueMerchandising();
        if (!active) return;
        setMerchandising(response);
        setError(null);
      } catch (cause) {
        if (!active) return;
        if (cause instanceof BffError && cause.status === 401) {
          router.replace(CONTINUE_LOGIN_RETURN);
          return;
        }
        setMerchandising({ buyAgain: [], recentlyViewed: [] });
        setError('We could not load suggestions right now. You can still proceed to checkout.');
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [router, cart.items.length, cartStatus, quickAddProductId, add]);

  async function proceedToCheckout() {
    setProceeding(true);
    try {
      router.push('/checkout');
    } finally {
      setProceeding(false);
    }
  }

  if (cartStatus === 'loading' || loading) {
    return (
      <CheckoutShell
        variant="feel-good"
        title="Need something else?"
        subtitle="Add more before you check out — or continue when ready."
      >
        <div className="checkout-feel-good-loading" aria-label="Loading suggestions" />
      </CheckoutShell>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="checkout-feel-good-loading" aria-label="Redirecting to cart" />
    );
  }

  return (
    <CheckoutShell
      variant="feel-good"
      title="Need something else?"
      subtitle="Add more before you check out — or continue when ready."
    >
      {quickAddMessage ? (
        <p role="status" className="checkout-continue-notice checkout-continue-notice--success">
          {quickAddMessage}
        </p>
      ) : null}

      {error ? (
        <p role="status" className="checkout-continue-notice">
          {error}
        </p>
      ) : null}

      <div className="checkout-continue-sections">
        <CheckoutMerchandisingRail
          headingId="checkout-continue-buy-again"
          title="Buy it again"
          lede="From your delivered orders — add in one tap."
          products={merchandising?.buyAgain ?? []}
          emptyMessage="Nothing to buy again yet — your delivered orders will show up here."
          badge="ordered"
        />

        <CheckoutMerchandisingRail
          headingId="checkout-continue-recently-viewed"
          title="Recently viewed"
          lede="Pick up where you left off."
          products={merchandising?.recentlyViewed ?? []}
          emptyMessage="Nothing here yet — products you browse will appear here."
          badge="viewed"
        />
      </div>

      <CheckoutContinueCartBar
        itemCount={cart.itemCount}
        subtotalLabel={cart.subtotalLabel}
        proceeding={proceeding}
        onProceed={() => void proceedToCheckout()}
      />
    </CheckoutShell>
  );
}
