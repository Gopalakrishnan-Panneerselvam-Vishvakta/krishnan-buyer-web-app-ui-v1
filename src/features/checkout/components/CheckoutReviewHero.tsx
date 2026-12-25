/**
 * Review step hero — lightweight headline block.
 * Page title lives here (shell heading hidden on review).
 */
export function CheckoutReviewHero() {
  return (
    <section
      className="checkout-feel-good-hero"
      aria-labelledby="checkout-review-hero-title"
    >
      <p className="checkout-feel-good-hero__eyebrow">Almost home · Step 3 of 3</p>
      <h1 id="checkout-review-hero-title" className="checkout-feel-good-hero__title">
        You&apos;re almost there
      </h1>
      <p className="checkout-feel-good-hero__subtitle">
        Everything looks good — one tap and we&apos;ll get it on its way.
      </p>
    </section>
  );
}
