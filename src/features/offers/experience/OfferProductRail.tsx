import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { OfferPageRailView } from '@/lib/bff/catalogue/types';

type OfferProductRailProps = {
  rail: OfferPageRailView;
  /** When true, omit rail title (used inside OfferMoodRail masthead). */
  embedded?: boolean;
  /** SSR smoke marker on primary chapter rail. */
  dataMarker?: 'primary' | 'empty';
};

export function OfferProductRail({ rail, embedded = false, dataMarker }: OfferProductRailProps) {
  const { items } = rail.products;
  const markerProps =
    dataMarker === 'primary'
      ? { 'data-offer-chapter-product-rail': 'primary' as const }
      : dataMarker === 'empty'
        ? { 'data-offer-chapter-product-rail': 'empty' as const }
        : {};

  const body =
    items.length === 0 ? (
      <div
        className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-12 text-center"
        {...markerProps}
      >
        <p className="text-base font-semibold text-slate-900">Picks coming soon</p>
        <p className="mt-2 text-sm text-slate-600">
          We&apos;re refreshing products for this offer — try another subsection or check back shortly.
        </p>
      </div>
    ) : (
      <ul
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4"
        aria-label={rail.title}
        {...markerProps}
      >
        {items.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    );

  if (embedded) {
    return body;
  }

  return (
    <section aria-labelledby={`offer-rail-${rail.id}`} className="space-y-4" data-offer-secondary-rail={rail.id}>
      <div>
        <h2 id={`offer-rail-${rail.id}`} className={ceTokens.sectionHeading}>
          {rail.title}
        </h2>
        {rail.subtitle ? <p className={ceTokens.sectionSubtitle}>{rail.subtitle}</p> : null}
      </div>
      {body}
    </section>
  );
}
