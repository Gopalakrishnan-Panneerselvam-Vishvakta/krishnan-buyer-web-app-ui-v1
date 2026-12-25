import Link from 'next/link';

const TERMS_CHECKBOX_ID = 'checkout-review-terms';

type CheckoutReviewTermsProps = {
  accepted: boolean;
  onAcceptedChange: (accepted: boolean) => void;
};

export function CheckoutReviewTerms({ accepted, onAcceptedChange }: CheckoutReviewTermsProps) {
  return (
    <section
      className="checkout-feel-good-review-card checkout-feel-good-review-card--terms"
      aria-labelledby="checkout-review-terms-title"
    >
      <fieldset className="checkout-feel-good-terms">
        <legend id="checkout-review-terms-title" className="checkout-feel-good-sr-only">
          Terms and consent
        </legend>
        <input
          id={TERMS_CHECKBOX_ID}
          type="checkbox"
          checked={accepted}
          onChange={(event) => onAcceptedChange(event.target.checked)}
          className="checkout-feel-good-terms__input"
          required
        />
        <label htmlFor={TERMS_CHECKBOX_ID} className="checkout-feel-good-terms__copy">
          I agree to the{' '}
          <Link href="/terms" className="checkout-feel-good-terms__link">
            terms of sale
          </Link>{' '}
          and understand that prices and availability were revalidated for this order.
        </label>
      </fieldset>
    </section>
  );
}
