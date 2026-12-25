import Link from 'next/link';
import { CheckoutPaymentShieldIcon } from '@/features/checkout/components/icons';

type CheckoutReviewPaymentCardProps = {
  paymentLabel: string;
};

export function CheckoutReviewPaymentCard({ paymentLabel }: CheckoutReviewPaymentCardProps) {
  return (
    <section className="checkout-feel-good-review-card" aria-labelledby="checkout-review-payment-title">
      <header className="checkout-feel-good-review-card__header">
        <span className="checkout-feel-good-review-card__icon checkout-feel-good-review-card__icon--teal">
          <CheckoutPaymentShieldIcon size={36} />
        </span>
        <div className="checkout-feel-good-review-card__heading">
          <h2 id="checkout-review-payment-title" className="checkout-feel-good-review-card__title">
            Pay with
          </h2>
        </div>
        <Link href="/checkout/payment" className="checkout-feel-good-review-card__change">
          Change
        </Link>
      </header>
      <div className="checkout-feel-good-review-card__body">
        <p className="checkout-feel-good-review-card__primary">{paymentLabel}</p>
      </div>
    </section>
  );
}
