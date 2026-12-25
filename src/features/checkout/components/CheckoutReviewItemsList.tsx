import { MediaImage } from '@/components/media/MediaImage';
import type { CartItemView } from '@/lib/bff/cart/types';
import type { CheckoutLineDeliverySchedule } from '@/lib/bff/checkout/types';
import { CheckoutOrderBoxIcon } from '@/features/checkout/components/icons';
import { CheckoutReviewLineDelivery } from './CheckoutReviewLineDelivery';

type CheckoutReviewItemsListProps = {
  items: CartItemView[];
  lineSchedules?: Record<string, CheckoutLineDeliverySchedule>;
  schedulesLoading?: boolean;
  /** Max rows before “+N more” (0 = show all). */
  maxVisible?: number;
};

export function CheckoutReviewItemsList({
  items,
  lineSchedules,
  schedulesLoading = false,
  maxVisible = 0,
}: CheckoutReviewItemsListProps) {
  const visibleItems = maxVisible > 0 ? items.slice(0, maxVisible) : items;
  const hiddenCount = maxVisible > 0 ? Math.max(0, items.length - maxVisible) : 0;

  return (
    <section className="checkout-feel-good-review-card" aria-labelledby="checkout-review-items-title">
      <header className="checkout-feel-good-review-card__header">
        <span className="checkout-feel-good-review-card__icon checkout-feel-good-review-card__icon--amber">
          <CheckoutOrderBoxIcon size={36} />
        </span>
        <div className="checkout-feel-good-review-card__heading">
          <h2 id="checkout-review-items-title" className="checkout-feel-good-review-card__title">
            Items in your order
          </h2>
          <p className="checkout-feel-good-review-card__subtitle">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </header>
      <ul className="checkout-feel-good-items-list">
        {visibleItems.map((item) => (
          <li key={item.productId} className="checkout-feel-good-items-list__row">
            <span className="checkout-feel-good-item-thumb">
              {item.imageUrl ? (
                <MediaImage
                  src={item.imageUrl}
                  alt=""
                  fill
                  className="object-contain p-1.5"
                />
              ) : (
                <span className="checkout-feel-good-item-thumb__fallback" aria-hidden>
                  {item.title.charAt(0).toUpperCase()}
                </span>
              )}
            </span>
            <span className="checkout-feel-good-items-list__copy">
              <span className="checkout-feel-good-items-list__title">{item.title}</span>
              <span className="checkout-feel-good-items-list__meta">
                Qty {item.quantity}
              </span>
              <CheckoutReviewLineDelivery
                schedule={lineSchedules?.[item.productId] ?? null}
                loading={schedulesLoading}
              />
            </span>
            <span className="checkout-feel-good-items-list__price">{item.lineTotalLabel}</span>
          </li>
        ))}
        {hiddenCount > 0 ? (
          <li className="checkout-feel-good-items-list__more">
            +{hiddenCount} more in this order
          </li>
        ) : null}
      </ul>
    </section>
  );
}
