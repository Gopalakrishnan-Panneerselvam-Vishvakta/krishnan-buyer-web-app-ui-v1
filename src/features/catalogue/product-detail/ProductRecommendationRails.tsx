import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import type { ProductRecommendationRailView } from '@/lib/bff/catalogue/types';

type ProductRecommendationRailsProps = {
  rails: ProductRecommendationRailView[];
  /**
   * Full-width rails with ~2in side inset so cards aren’t flush to the viewport.
   * Products continue via arrow scroll.
   */
  edgeToEdge?: boolean;
};

/** Side inset for post-review rails — half of the previous gutters. */
const EDGE_SIDE_PAD = 'px-3 sm:px-5 md:px-8 lg:px-[1in]';

/** Post-review recommendation carousels driven by BFF `recommendationRails`. */
export function ProductRecommendationRails({
  rails,
  edgeToEdge = false,
}: ProductRecommendationRailsProps) {
  const visible = rails.filter((rail) => rail.products.length > 0);
  if (visible.length === 0) return null;

  return (
    <div className="space-y-8">
      {visible.map((rail) => (
        <section
          key={rail.id}
          aria-labelledby={`pdp-rail-${rail.id}-title`}
          className={
            edgeToEdge
              ? `relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 space-y-3 ${EDGE_SIDE_PAD}`
              : 'space-y-3'
          }
        >
          <div>
            <h2
              id={`pdp-rail-${rail.id}-title`}
              className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
            >
              {rail.title}
            </h2>
            {rail.subtitle ? (
              <p className="mt-1 text-sm text-slate-500">{rail.subtitle}</p>
            ) : null}
          </div>
          <ScrollCarousel ariaLabel={rail.title} edgeToEdge={edgeToEdge}>
            {rail.products.map((product) => (
              <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
                <ProductCard product={product} />
              </div>
            ))}
          </ScrollCarousel>
        </section>
      ))}
    </div>
  );
}
