'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { fetchCheckoutConfirmation } from '@/lib/bff/checkout/browser-client';
import type { CheckoutResponse } from '@/lib/bff/checkout/types';
import { fetchAddresses } from '@/lib/bff/customer/browser-client';
import type { AddressView } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { formatCheckoutPaymentLabel } from './checkoutLabels';
import { CheckoutMessage, CheckoutShell } from './CheckoutShell';

export function ConfirmationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [checkout, setCheckout] = useState<CheckoutResponse | null>(null);
  const [shippingAddress, setShippingAddress] = useState<AddressView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError('Confirmation link is missing or invalid.');
      return;
    }
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace(`/login?returnUrl=${encodeURIComponent(`/checkout/confirmation?token=${token}`)}`);
        return;
      }
      try {
        const response = await fetchCheckoutConfirmation(token);
        setCheckout(response);
      } catch (err) {
        setError(err instanceof BffError ? err.message : 'Confirmation could not be loaded.');
      }
    })();
  }, [router, token]);

  useEffect(() => {
    if (!checkout?.addressId) return;
    let active = true;
    void fetchAddresses()
      .then((response) => {
        if (!active) return;
        setShippingAddress(
          response.items.find((item) => item.id === checkout.addressId) ?? null,
        );
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [checkout?.addressId]);

  if (error) {
    return (
      <CheckoutMessage
        variant="feel-good"
        title="Confirmation unavailable"
        detail={error}
        actionHref="/account?view=orders"
        actionLabel="View orders"
      />
    );
  }

  if (!checkout) {
    return (
      <CheckoutShell variant="feel-good" title="Order confirmed" subtitle="Loading your confirmation…">
        <div className="checkout-feel-good-loading" aria-label="Loading confirmation" />
      </CheckoutShell>
    );
  }

  const paymentLabel = formatCheckoutPaymentLabel(checkout.paymentMethodId);
  const deliverySummary = checkout.shippingLabel
    ? `${checkout.shippingLabel} shipping`
    : 'Delivery confirmed';

  return (
    <CheckoutShell
      variant="feel-good"
      title="Thank you for your order"
      subtitle="We’ve received your order and will keep you updated by email and in Your orders."
    >
      <section className="checkout-confirmation-card">
        <div className="checkout-confirmation-card__hero" aria-hidden>
          ✓
        </div>
        <p className="checkout-confirmation-card__lead">
          Order{' '}
          <span className="checkout-confirmation-card__order-id">{checkout.orderId}</span> is
          confirmed.
        </p>

        <dl className="checkout-confirmation-card__summary">
          <div className="checkout-confirmation-card__row">
            <dt>Order total</dt>
            <dd>{checkout.totalLabel}</dd>
          </div>
          <div className="checkout-confirmation-card__row">
            <dt>Payment</dt>
            <dd>{paymentLabel}</dd>
          </div>
          {checkout.codFeeMinor > 0 ? (
            <div className="checkout-confirmation-card__row">
              <dt>COD fee</dt>
              <dd>{checkout.codFeeLabel}</dd>
            </div>
          ) : null}
          <div className="checkout-confirmation-card__row">
            <dt>Delivery</dt>
            <dd>{deliverySummary}</dd>
          </div>
          {shippingAddress ? (
            <div className="checkout-confirmation-card__row checkout-confirmation-card__row--stacked">
              <dt>Delivering to</dt>
              <dd>
                {shippingAddress.fullName}
                <span className="checkout-confirmation-card__address">
                  {shippingAddress.summaryLine}
                </span>
              </dd>
            </div>
          ) : null}
          <div className="checkout-confirmation-card__row">
            <dt>Items</dt>
            <dd>
              {checkout.cart.itemCount} {checkout.cart.itemCount === 1 ? 'item' : 'items'}
            </dd>
          </div>
        </dl>

        <div className="checkout-confirmation-card__actions">
          <Link
            href={checkout.orderId ? `/account/orders/${checkout.orderId}` : '/account?view=orders'}
            className="checkout-confirmation-card__primary"
          >
            View order details
          </Link>
          <Link href="/categories" className="checkout-confirmation-card__secondary">
            Continue shopping
          </Link>
        </div>
      </section>
    </CheckoutShell>
  );
}
