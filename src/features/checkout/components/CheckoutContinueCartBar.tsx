'use client';

import Link from 'next/link';
import { CART_HREF } from '@/features/account/config/accountViews';

type CheckoutContinueCartBarProps = {
  itemCount: number;
  subtotalLabel: string;
  proceeding: boolean;
  onProceed: () => void;
};

export function CheckoutContinueCartBar({
  itemCount,
  subtotalLabel,
  proceeding,
  onProceed,
}: CheckoutContinueCartBarProps) {
  const itemLabel = itemCount === 1 ? 'item' : 'items';

  return (
    <>
      <div className="checkout-continue-bar" role="region" aria-label="Cart summary">
        <div className="checkout-continue-bar__inner">
          <div className="checkout-continue-bar__summary">
            <p className="checkout-continue-bar__label">Your cart</p>
            <p className="checkout-continue-bar__detail">
              {itemCount} {itemLabel} · {subtotalLabel}
            </p>
            <Link href={CART_HREF} className="checkout-continue-bar__back">
              Return to cart
            </Link>
          </div>

          <div className="checkout-continue-bar__actions">
            <button
              type="button"
              disabled={proceeding}
              onClick={onProceed}
              className="checkout-continue-bar__primary"
            >
              {proceeding ? 'Starting checkout…' : 'Proceed to checkout'}
            </button>
            <button
              type="button"
              disabled={proceeding}
              onClick={onProceed}
              className="checkout-continue-bar__skip"
            >
              Continue without adding
            </button>
          </div>
        </div>
      </div>

      <div className="checkout-continue-bar-spacer" aria-hidden />
    </>
  );
}
