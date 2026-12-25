'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  fetchDeliveryOptions,
  setCheckoutShipping,
} from '@/lib/bff/checkout/browser-client';
import { fetchAddresses } from '@/lib/bff/customer/browser-client';
import type { AddressView } from '@/lib/bff/customer/types';
import type { DeliveryOptionView } from '@/lib/bff/checkout/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import { CheckoutMessage, CheckoutShell, CheckoutSummaryAside } from './CheckoutShell';
import { useCheckout } from './CheckoutProvider';

export function ShippingPageContent() {
  const router = useRouter();
  const { checkout, load, setCheckout, status, error } = useCheckout();
  const [addresses, setAddresses] = useState<AddressView[]>([]);
  const [deliveryOptions, setDeliveryOptions] = useState<DeliveryOptionView[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [selectedDeliveryId, setSelectedDeliveryId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const session = await fetchSession();
      if (!session.authenticated) {
        router.replace('/login?returnUrl=%2Fcheckout%2Fshipping');
        return;
      }
      const current = await load();
      if (!current) {
        router.replace('/checkout');
      }
    })();
  }, [load, router]);

  useEffect(() => {
    if (!checkout) return;
    void fetchAddresses()
      .then((response) => {
        setAddresses(response.items);
        // Resume the address already saved on the checkout, else fall back to default.
        const savedAddress = checkout.addressId
          ? response.items.find((item) => item.id === checkout.addressId)
          : undefined;
        const initialAddress =
          savedAddress ??
          response.items.find((item) => item.isDefault) ??
          response.items[0] ??
          null;
        if (initialAddress) {
          setSelectedAddressId(initialAddress.id);
          return fetchDeliveryOptions(initialAddress.postalCode);
        }
        return { items: [] as DeliveryOptionView[] };
      })
      .then((response) => {
        setDeliveryOptions(response.items);
        const savedOption = checkout.deliveryOptionId
          ? response.items.find((item) => item.id === checkout.deliveryOptionId)
          : undefined;
        setSelectedDeliveryId(savedOption?.id ?? response.items[0]?.id ?? '');
      })
      .catch(() => setLocalError('Addresses could not be loaded.'));
  }, [checkout]);

  async function onAddressChange(addressId: string) {
    setSelectedAddressId(addressId);
    const address = addresses.find((item) => item.id === addressId);
    if (!address) return;
    try {
      const response = await fetchDeliveryOptions(address.postalCode);
      setDeliveryOptions(response.items);
      setSelectedDeliveryId(response.items[0]?.id ?? '');
    } catch {
      setLocalError('Delivery options could not be loaded for this pincode.');
    }
  }

  async function onContinue() {
    if (!checkout || !selectedAddressId || !selectedDeliveryId) return;
    setSubmitting(true);
    setLocalError(null);
    try {
      const updated = await setCheckoutShipping(
        checkout.id,
        selectedAddressId,
        selectedDeliveryId,
        checkout.version,
      );
      setCheckout(updated);
      router.push('/checkout/payment');
    } catch (err) {
      setLocalError(err instanceof BffError ? err.message : 'Shipping could not be saved.');
    } finally {
      setSubmitting(false);
    }
  }

  if (status === 'loading' || !checkout) {
    return <div className="checkout-feel-good-loading" aria-label="Loading shipping" />;
  }

  if (status === 'error') {
    return (
      <CheckoutMessage
        variant="feel-good"
        title="Shipping unavailable"
        detail={error ?? 'Please try again.'}
        actionHref="/checkout/continue"
        actionLabel="Back to cart extras"
      />
    );
  }

  return (
    <CheckoutShell
      activeStep="shipping"
      variant="feel-good"
      title="Delivery details"
      subtitle="Choose where we should deliver and how fast you need it."
    >
      <div className="checkout-shipping-layout">
        <section className="checkout-shipping-panel space-y-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-950">Delivery address</h2>
              <Link href="/account/addresses" className="text-sm font-semibold text-[var(--brand-link)] hover:underline">
                Manage addresses
              </Link>
            </div>
            {addresses.length === 0 ? (
              <CheckoutMessage
                title="Add an address to continue"
                detail="Save a delivery address in your account before checkout."
                actionHref="/account/addresses"
                actionLabel="Add address"
              />
            ) : (
              <ul className="space-y-3">
                {addresses.map((address) => (
                  <li key={address.id}>
                    <label className="flex cursor-pointer gap-3 rounded-2xl border border-slate-200 p-4 hover:border-[var(--brand-blue)]">
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddressId === address.id}
                        onChange={() => void onAddressChange(address.id)}
                        className="mt-1"
                      />
                      <span>
                        <span className="font-semibold text-slate-900">{address.fullName}</span>
                        <span className="ml-2 text-xs font-bold uppercase text-slate-400">{address.tag}</span>
                        <p className="mt-1 text-sm text-slate-600">{address.summaryLine}</p>
                        <p className="text-sm text-slate-500">{address.phone}</p>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {deliveryOptions.length > 0 ? (
            <div>
              <h2 className="mb-3 text-lg font-bold text-slate-950">Delivery speed</h2>
              <ul className="space-y-3">
                {deliveryOptions.map((option) => (
                  <li key={option.id}>
                    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-slate-200 p-4 hover:border-[var(--brand-blue)]">
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="delivery"
                          checked={selectedDeliveryId === option.id}
                          onChange={() => setSelectedDeliveryId(option.id)}
                        />
                        <span>
                          <span className="font-semibold text-slate-900">{option.label}</span>
                          <p className="text-sm text-slate-500">{option.etaLabel}</p>
                        </span>
                      </span>
                      <span className="text-sm font-bold text-slate-900">{option.feeLabel}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {localError ? <p role="alert" className="text-sm font-semibold text-rose-600">{localError}</p> : null}

          <button
            type="button"
            disabled={submitting || !selectedAddressId || !selectedDeliveryId}
            onClick={() => void onContinue()}
            className="min-h-12 w-full rounded-xl bg-[var(--brand-blue)] px-4 text-sm font-bold text-white disabled:opacity-60"
          >
            {submitting ? 'Saving…' : 'Continue to payment'}
          </button>
        </section>

        <CheckoutSummaryAside
          variant="feel-good"
          subtotalLabel={checkout.subtotalLabel}
          shippingLabel={checkout.shippingLabel}
          taxLabel={checkout.taxLabel}
          totalLabel={checkout.totalLabel}
          itemCount={checkout.cart.itemCount}
          items={checkout.cart.items}
        />
      </div>
    </CheckoutShell>
  );
}
