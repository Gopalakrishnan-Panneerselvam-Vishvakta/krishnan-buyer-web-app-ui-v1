import type { CheckoutDeliveryOptionView } from '@/lib/bff/checkout/types';
import { CheckoutPromiseTrackingIcon } from '@/features/checkout/components/icons';

type CheckoutReviewDeliveryScheduleProps = {
  selectedOption: CheckoutDeliveryOptionView | null;
  upgradeOptions: CheckoutDeliveryOptionView[];
  upgradingId: string | null;
  onUpgrade: (optionId: string) => void;
};

export function CheckoutReviewDeliverySchedule({
  selectedOption,
  upgradeOptions,
  upgradingId,
  onUpgrade,
}: CheckoutReviewDeliveryScheduleProps) {
  if (!selectedOption) return null;

  return (
    <section
      className="checkout-feel-good-delivery-schedule"
      aria-labelledby="checkout-review-delivery-schedule-title"
    >
      <header className="checkout-feel-good-delivery-schedule__header">
        <span className="checkout-feel-good-delivery-schedule__icon">
          <CheckoutPromiseTrackingIcon size={32} />
        </span>
        <div>
          <h2
            id="checkout-review-delivery-schedule-title"
            className="checkout-feel-good-delivery-schedule__title"
          >
            Delivery promise
          </h2>
          <p className="checkout-feel-good-delivery-schedule__subtitle">
            {selectedOption.label}
          </p>
        </div>
      </header>

      <div className="checkout-feel-good-delivery-schedule__promise">
        <p className="checkout-feel-good-delivery-schedule__date">
          Arriving by {selectedOption.estimatedDeliveryLabel}
        </p>
        <p className="checkout-feel-good-delivery-schedule__eta">{selectedOption.etaLabel}</p>
        <p className="checkout-feel-good-delivery-schedule__fee">
          Shipping {selectedOption.feeLabel}
        </p>
      </div>

      {upgradeOptions.length > 0 ? (
        <div className="checkout-feel-good-delivery-schedule__upgrades">
          <h3 className="checkout-feel-good-delivery-schedule__upgrades-title">
            Need it sooner?
          </h3>
          <ul className="checkout-feel-good-delivery-schedule__upgrade-list">
            {upgradeOptions.map((option) => {
              const busy = upgradingId === option.id;
              return (
                <li key={option.id}>
                  <button
                    type="button"
                    className="checkout-feel-good-delivery-schedule__upgrade"
                    disabled={busy || upgradingId !== null}
                    onClick={() => onUpgrade(option.id)}
                  >
                    <span className="checkout-feel-good-delivery-schedule__upgrade-copy">
                      <span className="checkout-feel-good-delivery-schedule__upgrade-label">
                        {option.label}
                      </span>
                      <span className="checkout-feel-good-delivery-schedule__upgrade-meta">
                        Get it by {option.estimatedDeliveryLabel}
                      </span>
                    </span>
                    <span className="checkout-feel-good-delivery-schedule__upgrade-fee">
                      {busy ? 'Updating…' : option.feeDeltaLabel}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
