type CheckoutReviewActionsProps = {
  totalLabel: string;
  submitting: boolean;
  disabled: boolean;
  onBack: () => void;
  onPlaceOrder: () => void;
};

export function CheckoutReviewActions({
  totalLabel,
  submitting,
  disabled,
  onBack,
  onPlaceOrder,
}: CheckoutReviewActionsProps) {
  return (
    <div className="checkout-feel-good-review-actions">
      <button
        type="button"
        onClick={onBack}
        className="checkout-feel-good-review-actions__back"
      >
        Back
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={onPlaceOrder}
        aria-busy={submitting}
        className="checkout-feel-good-review-actions__submit checkout-feel-good-review-actions__submit--inline"
      >
        {submitting ? 'Sending your order…' : `Place order · ${totalLabel}`}
      </button>
    </div>
  );
}
