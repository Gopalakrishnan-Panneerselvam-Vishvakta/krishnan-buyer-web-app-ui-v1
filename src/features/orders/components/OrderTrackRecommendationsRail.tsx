import { ProductCard } from '@/features/catalogue/components/ProductCard';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import type { OrderTrackRecommendationsCopy } from '@/features/orders/orderTrackRecommendationsCopy';

type OrderTrackRecommendationsRailProps = {
  copy: OrderTrackRecommendationsCopy;
  products: PlpProductCardView[];
};

export function OrderTrackRecommendationsRail({ copy, products }: OrderTrackRecommendationsRailProps) {
  if (products.length === 0) return null;

  return (
    <section
      className="account-order-track__recommendations account-order-track__recommendations--edge-to-edge"
      aria-labelledby="order-track-recommendations-heading"
      data-order-track-recommendations
    >
      <header className="account-order-track__recommendations-header">
        <h2 id="order-track-recommendations-heading" className="account-order-track__recommendations-title">
          {copy.title}
        </h2>
        <p className="account-order-track__recommendations-subtitle">{copy.subtitle}</p>
      </header>
      <ul className="account-order-track__recommendations-list">
        {products.map((product) => (
          <li key={product.id} className="account-order-track__recommendations-item">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
