import type { PlpProductCardView } from '@/lib/bff/catalogue/types';
import type { SearchProductHitView } from '@/lib/bff/search/types';
import { resolveMediaUrl } from '@/lib/assets';

/** Adapts a search-index product hit to the shared `ProductCard` view model. */
export function toPlpCard(hit: SearchProductHitView): PlpProductCardView {
  return {
    id: hit.id,
    slug: hit.slug,
    title: hit.title,
    brand: hit.brand,
    thumbnailUrl: resolveMediaUrl(hit.thumbnailUrl),
    priceLabel: hit.priceLabel,
    href: hit.href,
    ratingAverage: hit.ratingAverage,
    ratingCount: hit.ratingCount,
    mrpLabel: '',
    discountLabel: '',
    dealBadge: '',
    badge: '',
    getItByLabel: '',
    shippingLabel: '',
  };
}
