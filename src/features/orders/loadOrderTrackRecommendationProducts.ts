import 'server-only';

import { toPlpCard } from '@/features/marketplace/product-hit';
import { resolveMediaUrl } from '@/lib/assets';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import type { OrderItemView, OrderView } from '@/lib/bff/orders/types';
import { getRecommendations } from '@/lib/bff/recommendations/client';
import { searchProducts } from '@/lib/bff/search/client';
import type { SearchProductHitView } from '@/lib/bff/search/types';

function mapHits(
  hits: SearchProductHitView[],
  excludeIds: Set<string>,
  limit: number,
): PlpProductCardView[] {
  return hits
    .filter((hit) => !excludeIds.has(hit.id))
    .slice(0, limit)
    .map((hit) => {
      const card = toPlpCard(hit);
      return {
        ...card,
        thumbnailUrl: resolveMediaUrl(card.thumbnailUrl),
      };
    });
}

/** Resolve complement rail products for any order line — catalogue neighbours, then search fallbacks. */
export async function loadOrderTrackRecommendationProducts(
  order: OrderView,
  item: OrderItemView,
  limit = 16,
): Promise<PlpProductCardView[]> {
  const excludeIds = new Set(order.items.map((entry) => entry.productId));

  try {
    const response = await getRecommendations(item.productId, limit, item.productTitle);
    const fromRecommendations = mapHits(response.items, excludeIds, limit);
    if (fromRecommendations.length > 0) {
      return fromRecommendations;
    }
  } catch {
    // Unknown product id or gateway error — fall through to search.
  }

  const titleQuery = item.productTitle.trim();
  if (titleQuery.length > 0) {
    try {
      const byTitle = await searchProducts({
        q: titleQuery,
        page: 1,
        pageSize: Math.min(40, limit + excludeIds.size + 4),
      });
      const fromTitle = mapHits(byTitle.items, excludeIds, limit);
      if (fromTitle.length > 0) {
        return fromTitle;
      }
    } catch {
      // continue
    }
  }

  try {
    const browse = await searchProducts({ q: '', page: 1, pageSize: Math.min(40, limit + excludeIds.size + 4) });
    return mapHits(browse.items, excludeIds, limit);
  } catch {
    return [];
  }
}
