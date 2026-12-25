import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import type { BestsellersRows } from '@/features/catalogue/category-index/loadBestsellersRail';
import type { PlpProductCardView } from '@/lib/bff/catalogue/types';

/** Matches PDP recommendation rails — full-bleed with ~1in side inset on large screens. */
const EDGE_SIDE_PAD = 'px-3 sm:px-5 md:px-8 lg:px-[1in]';

type BestsellersAcrossDepartmentsProps = {
  rows: BestsellersRows;
};

/**
 * Two independently queried + independently scrolled product rails.
 * Row 1 and row 2 never share a carousel or a product pool.
 */
export function BestsellersAcrossDepartments({ rows }: BestsellersAcrossDepartmentsProps) {
  const bands = [
    { key: 'row-one', products: rows.rowOne, label: `${rows.title}, Kitchen and Home` },
    { key: 'row-two', products: rows.rowTwo, label: `${rows.title}, Gifts and Lifestyle` },
  ].filter((band) => band.products.length > 0);

  if (bands.length === 0) return null;

  return (
    <section
      aria-labelledby="bestsellers-across-departments-title"
      className={`relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 space-y-3 ${EDGE_SIDE_PAD}`}
    >
      <div className="ce-section-lead">
        <h2
          id="bestsellers-across-departments-title"
          className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          {rows.title}
        </h2>
        {rows.subtitle ? <p className="mt-1 text-sm text-slate-700">{rows.subtitle}</p> : null}
      </div>

      <div className="flex flex-col">
        {bands.map((band, bandIndex) => (
          <div key={band.key}>
            {bandIndex > 0 ? (
              <div
                role="separator"
                aria-hidden
                className="my-8 h-px w-full bg-[var(--brand-blue)] sm:my-10"
              />
            ) : null}
            <BestsellersRow products={band.products} ariaLabel={band.label} />
          </div>
        ))}
      </div>
    </section>
  );
}

function BestsellersRow({
  products,
  ariaLabel,
}: {
  products: PlpProductCardView[];
  ariaLabel: string;
}) {
  return (
    <ScrollCarousel ariaLabel={ariaLabel} edgeToEdge>
      {products.map((product) => (
        <div key={product.id} className="w-48 shrink-0 sm:w-56" role="listitem">
          <ProductCard product={product} />
        </div>
      ))}
    </ScrollCarousel>
  );
}
