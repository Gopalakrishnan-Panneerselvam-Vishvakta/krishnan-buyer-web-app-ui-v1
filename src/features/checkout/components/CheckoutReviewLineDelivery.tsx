import type { CheckoutLineDeliverySchedule } from '@/lib/bff/checkout/types';

type CheckoutReviewLineDeliveryProps = {
  schedule: CheckoutLineDeliverySchedule | null;
  loading?: boolean;
};

function isFreeDelivery(feeLabel: string): boolean {
  const normalized = feeLabel.trim().toLowerCase();
  return normalized === 'free' || normalized === '₹0' || normalized === 'rs. 0' || normalized === 'rs 0';
}

export function CheckoutReviewLineDelivery({
  schedule,
  loading = false,
}: CheckoutReviewLineDeliveryProps) {
  if (loading) {
    return (
      <p className="checkout-review-line-delivery checkout-review-line-delivery--loading">
        Checking delivery date…
      </p>
    );
  }

  if (!schedule) return null;

  const free = isFreeDelivery(schedule.feeLabel);

  return (
    <div className="checkout-review-line-delivery">
      <p className="checkout-review-line-delivery__date">
        Arriving {schedule.estimatedDeliveryLabel}
      </p>
      <p className="checkout-review-line-delivery__meta">
        {schedule.deliveryOptionLabel}
        {free ? (
          <span className="checkout-review-line-delivery__badge">FREE delivery</span>
        ) : (
          <span className="checkout-review-line-delivery__fee">{schedule.feeLabel}</span>
        )}
      </p>
    </div>
  );
}
