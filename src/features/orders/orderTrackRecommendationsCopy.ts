import {
  isCancelledOrder,
  isInTransitOrder,
  isPendingOrder,
  type OrderView,
} from '@/lib/bff/orders/types';

export type OrderTrackRecommendationsCopy = {
  title: string;
  subtitle: string;
};

function shortenProductTitle(title: string, max = 48): string {
  const trimmed = title.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
}

/** Status-aware headlines for the track-page recommendations rail (themes 1 + 2). */
export function getOrderTrackRecommendationsCopy(
  order: OrderView,
  productTitle: string,
): OrderTrackRecommendationsCopy | null {
  if (isCancelledOrder(order)) return null;

  const short = shortenProductTitle(productTitle);

  if (order.status === 'delivered') {
    return {
      title: 'Complete the setup',
      subtitle: `Customers also bought alongside ${short}`,
    };
  }

  if (isInTransitOrder(order)) {
    return {
      title: 'While you wait',
      subtitle: 'Popular add-ons people order before delivery arrives',
    };
  }

  if (isPendingOrder(order)) {
    return {
      title: 'Finish what you started',
      subtitle: `Complements for ${short}`,
    };
  }

  return {
    title: 'Complete the setup',
    subtitle: `Pairs well with ${short}`,
  };
}
