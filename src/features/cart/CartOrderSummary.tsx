'use client';

import Link from 'next/link';
import { WISHLIST_HREF } from '@/features/account/config/accountViews';

type CartOrderSummaryProps = {
  itemCount: number;
  lineCount: number;
  subtotalLabel: string;
  currency?: string;
  checkoutLoading: boolean;
  onProceedToCheckout: () => void;
  error?: string | null;
};

export function CartOrderSummary({
  itemCount,
  lineCount,
  subtotalLabel,
  currency = 'INR',
  checkoutLoading,
  onProceedToCheckout,
  error,
}: CartOrderSummaryProps) {
  const itemLabel = itemCount === 1 ? 'item' : 'items';
  const lineLabel = lineCount === 1 ? 'product line' : 'product lines';

  return (
    <aside
      className="cart-order-summary h-fit lg:sticky lg:top-24"
      aria-labelledby="cart-order-summary-heading"
    >
      <header className="cart-order-summary__header">
        <div>
          <h2 id="cart-order-summary-heading" className="cart-order-summary__title">
            Order summary
          </h2>
          <p className="cart-order-summary__subtitle">
            Review totals before checkout. Shipping, tax, and promotions are confirmed on the next
            step.
          </p>
        </div>
        <p className="cart-order-summary__meta">
          <span className="cart-order-summary__badge">{itemCount}</span>
          {itemCount} {itemLabel} · {lineCount} {lineLabel}
        </p>
      </header>

      <div className="cart-order-summary__body">
        <dl className="cart-order-summary__lines">
          <div className="cart-order-summary__line">
            <dt>
              Merchandise subtotal
              <span className="cart-order-summary__line-note"> ({itemCount} {itemLabel})</span>
            </dt>
            <dd className="cart-order-summary__amount">{subtotalLabel}</dd>
          </div>
          <div className="cart-order-summary__line cart-order-summary__line--muted">
            <dt>Shipping &amp; handling</dt>
            <dd>Calculated at checkout</dd>
          </div>
          <div className="cart-order-summary__line cart-order-summary__line--muted">
            <dt>Taxes &amp; fees</dt>
            <dd>Calculated at checkout</dd>
          </div>
          <div className="cart-order-summary__line cart-order-summary__line--muted">
            <dt>Promotions &amp; savings</dt>
            <dd>Applied at checkout</dd>
          </div>
        </dl>

        <div className="cart-order-summary__total" role="group" aria-label="Order total">
          <span className="cart-order-summary__total-label">
            Total ({currency})
          </span>
          <span className="cart-order-summary__total-amount">{subtotalLabel}</span>
          <p className="cart-order-summary__total-note">
            Final amount may change after delivery address and payment method are selected.
          </p>
        </div>

        {error ? (
          <p role="alert" className="cart-order-summary__error">
            {error}
          </p>
        ) : null}

        <div className="cart-order-summary__actions">
          <button
            type="button"
            disabled={checkoutLoading}
            onClick={onProceedToCheckout}
            className="cart-order-summary__primary"
          >
            {checkoutLoading ? 'Starting checkout…' : 'Proceed to checkout'}
          </button>
          <Link href="/categories" className="cart-order-summary__secondary">
            Continue shopping
          </Link>
          <Link href={WISHLIST_HREF} className="cart-order-summary__tertiary">
            View saved items in wishlist
          </Link>
        </div>

        <p className="cart-order-summary__trust">
          <svg viewBox="0 0 20 20" fill="currentColor" className="cart-order-summary__trust-icon" aria-hidden>
            <path
              fillRule="evenodd"
              d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
              clipRule="evenodd"
            />
          </svg>
          Secure checkout · Prices shown in {currency}
        </p>
      </div>
    </aside>
  );
}
