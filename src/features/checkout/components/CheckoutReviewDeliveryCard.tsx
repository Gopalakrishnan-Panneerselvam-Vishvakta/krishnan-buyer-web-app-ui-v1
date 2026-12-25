import Link from 'next/link';
import type { AddressView } from '@/lib/bff/customer/types';
import { CheckoutAddressHomeIcon } from '@/features/checkout/components/icons';

type CheckoutReviewDeliveryCardProps = {
  address: AddressView | null;
  deliveryLabel?: string | null;
};

export function CheckoutReviewDeliveryCard({
  address,
  deliveryLabel,
}: CheckoutReviewDeliveryCardProps) {
  return (
    <section className="checkout-feel-good-review-card" aria-labelledby="checkout-review-delivery-title">
      <header className="checkout-feel-good-review-card__header">
        <span className="checkout-feel-good-review-card__icon checkout-feel-good-review-card__icon--sky">
          <CheckoutAddressHomeIcon size={36} />
        </span>
        <div className="checkout-feel-good-review-card__heading">
          <h2 id="checkout-review-delivery-title" className="checkout-feel-good-review-card__title">
            Deliver to
          </h2>
        </div>
        <Link href="/checkout/shipping" className="checkout-feel-good-review-card__change">
          Change
        </Link>
      </header>
      <div className="checkout-feel-good-review-card__body">
        {address ? (
          <>
            <p className="checkout-feel-good-review-card__primary">{address.fullName}</p>
            <p className="checkout-feel-good-review-card__detail">{address.summaryLine}</p>
            <p className="checkout-feel-good-review-card__meta">{address.phone}</p>
            {deliveryLabel ? (
              <p className="checkout-feel-good-review-card__badge">{deliveryLabel}</p>
            ) : null}
          </>
        ) : (
          <p className="checkout-feel-good-review-card__detail">Saved delivery address</p>
        )}
      </div>
    </section>
  );
}
