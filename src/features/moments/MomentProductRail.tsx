import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { MomentPageRailView } from '@/lib/bff/catalogue/types';

type MomentProductRailProps = {
  rail: MomentPageRailView;
};

export function MomentProductRail({ rail }: MomentProductRailProps) {
  const { items } = rail.products;

  return (
    <section aria-labelledby={`moment-rail-${rail.id}`} className="space-y-4">
      <div>
        <h2 id={`moment-rail-${rail.id}`} className={ceTokens.sectionHeading}>
          {rail.title}
        </h2>
        {rail.subtitle ? <p className={ceTokens.sectionSubtitle}>{rail.subtitle}</p> : null}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-12 text-center">
          <p className="text-base font-semibold text-slate-900">Picks coming soon</p>
          <p className="mt-2 text-sm text-slate-600">
            We&apos;re refreshing products for this rail — try another chapter or check back shortly.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
