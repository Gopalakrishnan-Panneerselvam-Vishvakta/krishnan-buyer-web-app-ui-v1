'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  fetchCheckoutDeliveryOptions,
  fetchCheckoutDeliverySchedule,
  fetchPaymentMethods,
  placeCheckoutOrder,
  setCheckoutShipping,
} from '@/lib/bff/checkout/browser-client';
import type {
  CheckoutDeliveryOptionsResponse,
  CheckoutDeliveryScheduleResponse,
} from '@/lib/bff/checkout/types';
import { fetchAddresses } from '@/lib/bff/customer/browser-client';
import type { AddressView } from '@/lib/bff/customer/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { useCart } from '@/features/cart/CartProvider';
import { CheckoutDeliveryPromises } from './components/CheckoutDeliveryPromises';
import { CheckoutReviewActions } from './components/CheckoutReviewActions';
import { CheckoutReviewDeliveryCard } from './components/CheckoutReviewDeliveryCard';
import { CheckoutReviewDeliverySchedule } from './components/CheckoutReviewDeliverySchedule';
import { CheckoutReviewHero } from './components/CheckoutReviewHero';
import { CheckoutReviewItemsList } from './components/CheckoutReviewItemsList';
import { CheckoutReviewMobileStickyBar } from './components/CheckoutReviewMobileStickyBar';
import { CheckoutReviewPaymentCard } from './components/CheckoutReviewPaymentCard';
import { CheckoutReviewSkeleton } from './components/CheckoutReviewSkeleton';
import { CheckoutReviewTerms } from './components/CheckoutReviewTerms';
import { CheckoutMessage, CheckoutShell, CheckoutSummaryAside } from './CheckoutShell';
import { useCheckout } from './CheckoutProvider';

export function ReviewPageContent() {
  const router = useRouter();
  const { refresh: refreshCart } = useCart();
  const { checkout, load, setCheckout, clear, status, error } = useCheckout();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isConflictError, setIsConflictError] = useState(false);
  const [shippingAddress, setShippingAddress] = useState<AddressView | null>(null);
  const [deliverySchedule, setDeliverySchedule] =
    useState<CheckoutDeliveryOptionsResponse | null>(null);
  const [lineDeliverySchedule, setLineDeliverySchedule] =
    useState<CheckoutDeliveryScheduleResponse | null>(null);
  const [deliveryLoading, setDeliveryLoading] = useState(false);
  const [lineDeliveryLoading, setLineDeliveryLoading] = useState(false);
  const [upgradingDeliveryId, setUpgradingDeliveryId] = useState<string | null>(null);
  const [paymentLabel, setPaymentLabel] = useState<string | null>(null);
  const idempotencyKey = useRef<string | null>(null);

  function getIdempotencyKey() {
    if (!idempotencyKey.current) {
      idempotencyKey.current = `place-order-${crypto.randomUUID()}`;
    }
    return idempotencyKey.current;
  }

  const loadDeliverySchedule = useCallback(async (checkoutId: string) => {
    setDeliveryLoading(true);
    setLineDeliveryLoading(true);
    try {
      const [optionsResponse, linesResponse] = await Promise.all([
        fetchCheckoutDeliveryOptions(checkoutId),
        fetchCheckoutDeliverySchedule(checkoutId),
      ]);
      setDeliverySchedule(optionsResponse);
      setLineDeliverySchedule(linesResponse);
      return { optionsResponse, linesResponse };
    } catch {
      setDeliverySchedule(null);
      setLineDeliverySchedule(null);
      return null;
    } finally {
      setDeliveryLoading(false);
      setLineDeliveryLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!checkout?.addressId) return;
    let active = true;
    void fetchAddresses()
      .then((response) => {
        if (!active) return;
        const address =
          response.items.find((item) => item.id === checkout.addressId) ?? null;
        setShippingAddress(address);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [checkout?.addressId]);

  useEffect(() => {
    if (!checkout?.id || !checkout.addressId) return;
    let active = true;
    void loadDeliverySchedule(checkout.id).then(() => {
      if (!active) return;
    });
    return () => {
      active = false;
    };
  }, [checkout?.id, checkout?.addressId, checkout?.deliveryOptionId, loadDeliverySchedule]);

  useEffect(() => {
    if (!checkout?.paymentMethodId) return;
    let active = true;
    void fetchPaymentMethods(checkout.totalMinor)
      .then((response) => {
        if (!active) return;
        setPaymentLabel(
          response.items.find((item) => item.id === checkout.paymentMethodId)?.label ?? null,
        );
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [checkout?.paymentMethodId, checkout?.totalMinor]);

  const lineSchedules = useMemo(() => {
    const map: Record<string, CheckoutDeliveryScheduleResponse['lines'][number]> = {};
    for (const line of lineDeliverySchedule?.lines ?? []) {
      map[line.productId] = line;
    }
    return map;
  }, [lineDeliverySchedule]);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Fcheckout%2Freview');
        return;
      }
      const current = await load();
      if (!current) {
        router.replace('/checkout');
        return;
      }
      if (!current.addressId) {
        router.replace('/checkout/shipping');
        return;
      }
      if (!current.paymentMethodId) {
        router.replace('/checkout/payment');
      }
    })();
  }, [load, router]);

  async function onUpgradeDelivery(optionId: string) {
    if (!checkout?.addressId) return;
    setUpgradingDeliveryId(optionId);
    setLocalError(null);
    setIsConflictError(false);
    try {
      const updated = await setCheckoutShipping(
        checkout.id,
        checkout.addressId,
        optionId,
        checkout.version,
      );
      setCheckout(updated);
      await loadDeliverySchedule(checkout.id);
      const methods = await fetchPaymentMethods(updated.totalMinor);
      setPaymentLabel(
        methods.items.find((item) => item.id === updated.paymentMethodId)?.label ?? null,
      );
    } catch (err) {
      if (err instanceof BffError && err.status === 409) {
        await load();
        setIsConflictError(true);
        setLocalError(
          `${err.message || 'Your checkout changed. Please review and try again.'} We refreshed your order below.`,
        );
      } else {
        setLocalError(
          err instanceof BffError
            ? `${err.message} Please try again.`
            : 'Delivery could not be updated. Please try again.',
        );
      }
    } finally {
      setUpgradingDeliveryId(null);
    }
  }

  async function onPlaceOrder() {
    if (!checkout || !acceptedTerms) return;
    setSubmitting(true);
    setLocalError(null);
    setIsConflictError(false);
    try {
      const result = await placeCheckoutOrder(
        checkout.id,
        checkout.version,
        getIdempotencyKey(),
      );
      setCheckout(result.checkout);
      clear();
      await refreshCart();
      if (result.checkout.confirmationToken) {
        router.push(
          `/checkout/confirmation?token=${encodeURIComponent(result.checkout.confirmationToken)}`,
        );
      }
    } catch (err) {
      if (err instanceof BffError && err.status === 409) {
        await load();
        setIsConflictError(true);
        setLocalError(
          `${err.message || 'Your checkout changed. Please review and try again.'} We refreshed your cart below.`,
        );
      } else {
        setLocalError(
          err instanceof BffError
            ? `${err.message} Please review your details and try again.`
            : 'Order could not be placed. Please review your details and try again.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (status === 'loading' || !checkout) {
    return (
      <CheckoutShell
        variant="feel-good"
        activeStep="review"
        hideHeading
        title="Review your order"
        subtitle="Everything looks good — one tap and we'll get it on its way."
      >
        <CheckoutReviewSkeleton />
      </CheckoutShell>
    );
  }

  if (status === 'error') {
    return (
      <CheckoutShell
        variant="feel-good"
        activeStep="review"
        hideHeading
        title="Review your order"
        subtitle="Everything looks good — one tap and we'll get it on its way."
      >
        <CheckoutMessage
          variant="feel-good"
          title="Review unavailable"
          detail={error ?? 'We could not load your order. Please try again in a moment.'}
          actionHref="/checkout/payment"
          actionLabel="Back to payment"
        />
      </CheckoutShell>
    );
  }

  const selectedDeliveryOption =
    deliverySchedule?.items.find((item) => item.selected) ?? null;
  const upgradeDeliveryOptions =
    deliverySchedule?.items.filter((item) => item.isUpgrade) ?? [];
  const deliveryLabel = selectedDeliveryOption
    ? `${selectedDeliveryOption.label} · Arriving ${selectedDeliveryOption.estimatedDeliveryLabel}`
    : null;
  const codFeeLabel = checkout.codFeeMinor > 0 ? checkout.codFeeLabel : null;
  const resolvedPaymentLabel =
    paymentLabel ?? checkout.paymentMethodId ?? 'Selected payment method';
  const placeOrderDisabled = submitting || !acceptedTerms || upgradingDeliveryId !== null;

  return (
    <>
      <div className="checkout-feel-good-review-with-mobile-cta">
        <CheckoutShell
          variant="feel-good"
          activeStep="review"
          hideHeading
          title="Review your order"
          subtitle="Everything looks good — one tap and we'll get it on its way."
        >
          <CheckoutReviewHero />

          <div className="checkout-feel-good-review-grid">
            <div
              className="checkout-feel-good-review-main"
              aria-label="Order review"
            >
              <div className="checkout-feel-good-review-card-row">
                <CheckoutReviewDeliveryCard
                  address={shippingAddress}
                  deliveryLabel={deliveryLabel}
                />
                <CheckoutReviewPaymentCard paymentLabel={resolvedPaymentLabel} />
              </div>

              {!deliveryLoading ? (
                <CheckoutReviewDeliverySchedule
                  selectedOption={selectedDeliveryOption}
                  upgradeOptions={upgradeDeliveryOptions}
                  upgradingId={upgradingDeliveryId}
                  onUpgrade={(optionId) => void onUpgradeDelivery(optionId)}
                />
              ) : null}

              <CheckoutReviewItemsList
                items={checkout.cart.items}
                lineSchedules={lineSchedules}
                schedulesLoading={lineDeliveryLoading}
              />

              <CheckoutReviewTerms
                accepted={acceptedTerms}
                onAcceptedChange={setAcceptedTerms}
              />

              {localError ? (
                <p
                  role="alert"
                  aria-live="polite"
                  className={`checkout-feel-good-review-alert ${
                    isConflictError
                      ? 'checkout-feel-good-review-alert--conflict'
                      : 'checkout-feel-good-review-alert--error'
                  }`}
                >
                  {localError}
                </p>
              ) : null}

              <CheckoutReviewActions
                totalLabel={checkout.totalLabel}
                submitting={submitting}
                disabled={placeOrderDisabled}
                onBack={() => router.push('/checkout/payment')}
                onPlaceOrder={() => void onPlaceOrder()}
              />
            </div>

            <CheckoutSummaryAside
              variant="feel-good"
              subtotalLabel={checkout.subtotalLabel}
              shippingLabel={checkout.shippingLabel}
              taxLabel={checkout.taxLabel}
              codFeeLabel={codFeeLabel}
              totalLabel={checkout.totalLabel}
              itemCount={checkout.cart.itemCount}
              items={checkout.cart.items}
              deliverTo={shippingAddress?.summaryLine ?? null}
              deliveryLabel={deliveryLabel}
              paymentLabel={resolvedPaymentLabel}
            />
          </div>

          <CheckoutDeliveryPromises />
        </CheckoutShell>
      </div>

      <CheckoutReviewMobileStickyBar
        totalLabel={checkout.totalLabel}
        submitting={submitting}
        disabled={placeOrderDisabled}
        onPlaceOrder={() => void onPlaceOrder()}
      />
    </>
  );
}
