type CheckoutPaymentMobileStickyBarProps = {
  totalLabel: string;
  submitting: boolean;
  disabled: boolean;
  onContinue: () => void;
};

export function CheckoutPaymentMobileStickyBar({
  totalLabel,
  submitting,
  disabled,
  onContinue,
}: CheckoutPaymentMobileStickyBarProps) {
  return (
    <div className="checkout-payment-mobile-cta" role="region" aria-label="Payment summary">
      <div className="checkout-payment-mobile-cta__summary">
        <span className="checkout-payment-mobile-cta__label">Order total</span>
        <span className="checkout-payment-mobile-cta__total">{totalLabel}</span>
      </div>
      <button
        type="button"
        disabled={disabled || submitting}
        onClick={onContinue}
        aria-busy={submitting}
        className="checkout-payment-mobile-cta__submit"
      >
        {submitting ? 'Saving…' : 'Use this payment method'}
      </button>
    </div>
  );
}
