'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  fetchPaymentMethods,
  setCheckoutPayment,
} from '@/lib/bff/checkout/browser-client';
import type { CheckoutResponse, PaymentMethodView } from '@/lib/bff/checkout/types';
import { fetchAddresses } from '@/lib/bff/customer/browser-client';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { CheckoutMessage, CheckoutShell, CheckoutSummaryAside } from './CheckoutShell';
import { CheckoutPaymentMobileStickyBar } from './components/CheckoutPaymentMobileStickyBar';
import { useCheckout } from './CheckoutProvider';

const PAYMENT_SECTIONS = [
  { id: 'cod', title: 'Pay on delivery', types: ['COD'] as const },
  { id: 'card', title: 'Credit & debit cards', types: ['CARD'] as const },
  { id: 'netbanking', title: 'Net banking', types: ['NETBANKING'] as const },
  { id: 'upi', title: 'UPI', types: ['UPI'] as const },
] as const;

type PaymentMeta = {
  codFeeMinor: number;
  codFeeLabel: string;
  codOnly: boolean;
};

const EMPTY_PAYMENT_META: PaymentMeta = {
  codFeeMinor: 0,
  codFeeLabel: '',
  codOnly: true,
};

/**
 * Amazon-inspired payment step — grouped method sections, COD-only mode with all
 * options visible, deliver-to chip, and sticky order summary with COD fee preview.
 */
export function PaymentPageContent() {
  const router = useRouter();
  const { checkout, load, setCheckout, status, error } = useCheckout();
  const [methods, setMethods] = useState<PaymentMethodView[]>([]);
  const [paymentMeta, setPaymentMeta] = useState<PaymentMeta>(EMPTY_PAYMENT_META);
  const [selectedMethodId, setSelectedMethodId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [deliverTo, setDeliverTo] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Fcheckout%2Fpayment');
        return;
      }
      const current = await load();
      if (!current) {
        router.replace('/checkout');
        return;
      }
      if (!current.addressId) {
        router.replace('/checkout/shipping');
      }
    })();
  }, [load, router]);

  useEffect(() => {
    if (!checkout?.addressId) return;
    let active = true;
    void fetchAddresses()
      .then((response) => {
        if (!active) return;
        const address = response.items.find((item) => item.id === checkout.addressId);
        if (!address) return;
        setDeliverTo(
          [address.fullName, address.summaryLine].filter(Boolean).join(' · '),
        );
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [checkout?.addressId]);

  useEffect(() => {
    if (!checkout) return;
    void fetchPaymentMethods(checkout.totalMinor)
      .then((response) => {
        const items = response.items.map((item) => ({
          ...item,
          description: item.description ?? '',
          badge: item.badge ?? '',
          hint: item.hint ?? '',
          ineligibleReason: item.ineligibleReason ?? '',
        }));
        setMethods(items);
        setPaymentMeta({
          codFeeMinor: response.codFeeMinor ?? 0,
          codFeeLabel: response.codFeeLabel ?? '',
          codOnly: response.codOnly ?? true,
        });
        const eligible = items.filter((item) => item.eligible);
        const saved = checkout.paymentMethodId
          ? eligible.find((item) => item.id === checkout.paymentMethodId)
          : undefined;
        const preferred =
          eligible.find((item) => item.id === 'cod') ??
          saved ??
          eligible[0];
        setSelectedMethodId(preferred?.id ?? '');
      })
      .catch(() => setLocalError('Payment methods could not be loaded.'));
  }, [checkout]);

  const selected = useMemo(
    () => methods.find((method) => method.id === selectedMethodId) ?? null,
    [methods, selectedMethodId],
  );

  const summaryTotals = useMemo(() => {
    if (!checkout) {
      return { codFeeLabel: null as string | null, totalLabel: '' };
    }
    return buildPaymentSummaryTotals(checkout, selectedMethodId, paymentMeta);
  }, [checkout, paymentMeta, selectedMethodId]);

  const groupedSections = useMemo(
    () =>
      PAYMENT_SECTIONS.map((section) => ({
        ...section,
        methods: methods.filter((method) =>
          section.types.includes(method.type.toUpperCase() as (typeof section.types)[number]),
        ),
      })).filter((section) => section.methods.length > 0),
    [methods],
  );

  async function onContinue() {
    if (!checkout || !selectedMethodId) return;
    setSubmitting(true);
    setLocalError(null);
    try {
      const updated = await setCheckoutPayment(
        checkout.id,
        selectedMethodId,
        checkout.version,
      );
      setCheckout(updated);
      router.push('/checkout/review');
    } catch (err) {
      setLocalError(err instanceof BffError ? err.message : 'Payment could not be saved.');
    } finally {
      setSubmitting(false);
    }
  }

  if (status === 'loading' || !checkout) {
    return (
      <div className="checkout-feel-good-loading" aria-label="Loading payment" />
    );
  }

  if (status === 'error') {
    return (
      <CheckoutMessage
        title="Payment unavailable"
        detail={error ?? 'Please try again.'}
        actionHref="/checkout/shipping"
        actionLabel="Back to shipping"
        variant="feel-good"
      />
    );
  }

  const primaryCta = (
    <button
      type="button"
      disabled={submitting || !selectedMethodId || !selected?.eligible}
      onClick={() => void onContinue()}
      className="checkout-payment-cta"
    >
      {submitting ? 'Saving…' : 'Use this payment method'}
    </button>
  );

  return (
    <CheckoutShell
      activeStep="payment"
      variant="feel-good"
      title="Select a payment method"
      subtitle="All options are shown for clarity. Cash on Delivery is available now — other methods are coming soon."
    >
      <div className="checkout-payment-layout">
        <div className="checkout-payment-main">
          {deliverTo ? (
            <div className="checkout-payment-deliver-to">
              <div>
                <p className="checkout-payment-deliver-to__label">Delivering to</p>
                <p className="checkout-payment-deliver-to__value">{deliverTo}</p>
              </div>
              <Link href="/checkout/shipping" className="checkout-payment-deliver-to__change">
                Change
              </Link>
            </div>
          ) : null}

          {paymentMeta.codOnly ? (
            <p className="checkout-payment-cod-banner" role="status">
              Cash on Delivery is enabled for this order. Card, net banking, and UPI will be
              available soon.
            </p>
          ) : null}

          <div className="checkout-payment-sections">
            {groupedSections.map((section) => (
              <section
                key={section.id}
                className="checkout-payment-section"
                aria-labelledby={`payment-section-${section.id}`}
              >
                <div className="checkout-payment-section__header">
                  <h2 id={`payment-section-${section.id}`} className="checkout-payment-section__title">
                    {section.title}
                  </h2>
                </div>

                <ul className="checkout-payment-section__list">
                  {section.methods.map((method) => {
                    const active = selectedMethodId === method.id;
                    const disabled = !method.eligible;
                    return (
                      <li key={method.id}>
                        <label
                          className={`checkout-payment-option${
                            disabled
                              ? ' checkout-payment-option--disabled'
                              : active
                                ? ' checkout-payment-option--active'
                                : ''
                          }`}
                        >
                          <div className="checkout-payment-option__row">
                            <input
                              type="radio"
                              name="payment"
                              className="checkout-payment-option__radio"
                              disabled={disabled}
                              checked={active}
                              onChange={() => {
                                if (!disabled) {
                                  setSelectedMethodId(method.id);
                                  setLocalError(null);
                                }
                              }}
                            />
                            <span
                              className={`checkout-payment-option__icon ${methodIconClass(method.type)}`}
                              aria-hidden
                            >
                              {methodGlyph(method.type)}
                            </span>
                            <span className="checkout-payment-option__copy">
                              <span className="checkout-payment-option__title-row">
                                <span className="checkout-payment-option__title">{method.label}</span>
                                {method.badge ? (
                                  <span className="checkout-payment-option__badge">{method.badge}</span>
                                ) : null}
                                {disabled ? (
                                  <span className="checkout-payment-option__unavailable">
                                    Unavailable for now
                                  </span>
                                ) : null}
                              </span>
                              {method.description ? (
                                <p className="checkout-payment-option__description">{method.description}</p>
                              ) : null}
                              {disabled && method.ineligibleReason ? (
                                <p className="checkout-payment-option__reason">{method.ineligibleReason}</p>
                              ) : null}
                            </span>
                          </div>

                          {active && !disabled && !paymentMeta.codOnly && method.type.toUpperCase() === 'UPI' ? (
                            <div className="checkout-payment-option__panel">
                              <p className="checkout-payment-option__hint">
                                {method.hint || 'Enter your UPI ID to continue'}
                              </p>
                            </div>
                          ) : active && !disabled ? (
                            <div className="checkout-payment-option__panel">
                              <p className="checkout-payment-option__hint">
                                {method.hint ||
                                  'You will complete payment securely after reviewing your order.'}
                              </p>
                              {method.id === 'cod' && paymentMeta.codFeeLabel ? (
                                <p className="checkout-payment-option__fee">
                                  A {paymentMeta.codFeeLabel} COD handling fee applies at review.
                                </p>
                              ) : null}
                            </div>
                          ) : null}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          {localError ? (
            <p role="alert" className="checkout-payment-error">
              {localError}
            </p>
          ) : null}

          <div className="checkout-payment-footer">
            <button
              type="button"
              onClick={() => router.push('/checkout/shipping')}
              className="checkout-payment-footer__back"
            >
              Back
            </button>
            <div className="checkout-payment-footer__cta">{primaryCta}</div>
          </div>
        </div>

        <CheckoutSummaryAside
          variant="feel-good"
          subtotalLabel={checkout.subtotalLabel}
          shippingLabel={checkout.shippingLabel}
          taxLabel={checkout.taxLabel}
          codFeeLabel={summaryTotals.codFeeLabel}
          totalLabel={summaryTotals.totalLabel}
          itemCount={checkout.cart.itemCount}
          items={checkout.cart.items}
          deliverTo={deliverTo}
          paymentLabel={selected?.label ?? null}
          cta={<div className="hidden lg:block">{primaryCta}</div>}
        />
      </div>

      <CheckoutPaymentMobileStickyBar
        totalLabel={summaryTotals.totalLabel}
        submitting={submitting}
        disabled={!selectedMethodId || !selected?.eligible}
        onContinue={() => void onContinue()}
      />
    </CheckoutShell>
  );
}

function buildPaymentSummaryTotals(
  checkout: CheckoutResponse,
  selectedMethodId: string,
  paymentMeta: PaymentMeta,
) {
  const codSelected = selectedMethodId === 'cod';

  if (codSelected && checkout.paymentMethodId === 'cod') {
    return {
      codFeeLabel: checkout.codFeeMinor > 0 ? checkout.codFeeLabel : null,
      totalLabel: checkout.totalLabel,
    };
  }

  if (codSelected) {
    const codFeeMinor = paymentMeta.codFeeMinor;
    const totalMinor =
      checkout.subtotalMinor + checkout.shippingMinor + checkout.taxMinor + codFeeMinor;
    return {
      codFeeLabel: codFeeMinor > 0 ? paymentMeta.codFeeLabel : null,
      totalLabel: formatInrMinor(totalMinor),
    };
  }

  return {
    codFeeLabel: null,
    totalLabel: checkout.totalLabel,
  };
}

function formatInrMinor(minor: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: minor % 100 === 0 ? 0 : 2,
  }).format(minor / 100);
}

function methodGlyph(type: string) {
  switch (type.toUpperCase()) {
    case 'UPI':
      return 'UPI';
    case 'CARD':
      return 'CARD';
    case 'NETBANKING':
      return 'BANK';
    case 'COD':
      return 'COD';
    default:
      return 'PAY';
  }
}

function methodIconClass(type: string) {
  switch (type.toUpperCase()) {
    case 'UPI':
      return 'checkout-payment-option__icon--upi';
    case 'CARD':
      return 'checkout-payment-option__icon--card';
    case 'NETBANKING':
      return 'checkout-payment-option__icon--bank';
    case 'COD':
      return 'checkout-payment-option__icon--cod';
    default:
      return 'checkout-payment-option__icon--default';
  }
}
