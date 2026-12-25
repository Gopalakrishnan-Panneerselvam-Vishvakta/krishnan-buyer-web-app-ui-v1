type CheckoutReviewMobileStickyBarProps = {
  totalLabel: string;
  submitting: boolean;
  disabled: boolean;
  onPlaceOrder: () => void;
};

export function CheckoutReviewMobileStickyBar({
  totalLabel,
  submitting,
  disabled,
  onPlaceOrder,
}: CheckoutReviewMobileStickyBarProps) {
  return (
    <div className="checkout-feel-good-mobile-cta" role="region" aria-label="Place order">
      <div className="checkout-feel-good-mobile-cta__summary">
        <span className="checkout-feel-good-mobile-cta__label">Order total</span>
        <span className="checkout-feel-good-mobile-cta__total">{totalLabel}</span>
      </div>
      <button
        type="button"
        disabled={disabled}
        onClick={onPlaceOrder}
        aria-busy={submitting}
        className="checkout-feel-good-mobile-cta__submit"
        title={disabled && !submitting ? 'Accept the terms of sale to place your order' : undefined}
      >
        {submitting ? 'Sending your order…' : 'Place order'}
      </button>
    </div>
  );
}
