export function CheckoutReviewSkeleton() {
  return (
    <div className="checkout-feel-good-skeleton" aria-busy="true" aria-label="Loading review">
      <div className="checkout-feel-good-skeleton__hero checkout-feel-good-skeleton-block" />
      <div className="checkout-feel-good-skeleton__grid">
        <div className="checkout-feel-good-skeleton__main">
          <div className="checkout-feel-good-skeleton__card-row">
            <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--short" />
            <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--short" />
          </div>
          <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--tall" />
          <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--medium" />
          <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--actions" />
        </div>
        <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--aside" />
      </div>
      <div className="checkout-feel-good-skeleton-block checkout-feel-good-skeleton-block--promises" />
    </div>
  );
}
