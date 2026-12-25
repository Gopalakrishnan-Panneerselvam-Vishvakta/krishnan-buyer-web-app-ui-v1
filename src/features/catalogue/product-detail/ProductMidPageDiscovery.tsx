import { InterestedCategories } from './InterestedCategories';
import { ProductRecommendationRails } from './ProductRecommendationRails';
import type {
  ProductInterestCategoryView,
  ProductRecommendationRailView,
} from '@/lib/bff/catalogue/types';

type ProductMidPageDiscoveryProps = {
  trending: ProductRecommendationRailView | null | undefined;
  relatedCategoriesRail: ProductRecommendationRailView | null | undefined;
  relatedCategories: ProductInterestCategoryView[];
};

/**
 * Growth bands between social proof and installation:
 * trending products, then related-category products (rich cards) + category tiles.
 */
export function ProductMidPageDiscovery({
  trending,
  relatedCategoriesRail,
  relatedCategories,
}: ProductMidPageDiscoveryProps) {
  const hasTrending = Boolean(trending && trending.products.length > 0);
  const hasRelatedProducts = Boolean(
    relatedCategoriesRail && relatedCategoriesRail.products.length > 0,
  );
  const hasCategoryTiles = relatedCategories.some(
    (item) => (item.products?.length ?? 0) > 0,
  );
  if (!hasTrending && !hasRelatedProducts && !hasCategoryTiles) return null;

  return (
    <div className="space-y-8">
      {hasTrending && trending ? <ProductRecommendationRails rails={[trending]} /> : null}
      {hasRelatedProducts && relatedCategoriesRail ? (
        <ProductRecommendationRails rails={[relatedCategoriesRail]} />
      ) : null}
      {hasCategoryTiles ? (
        <InterestedCategories
          items={relatedCategories}
          title="Browse these collections"
          subtitle="More picks from nearby collections"
        />
      ) : null}
    </div>
  );
}
