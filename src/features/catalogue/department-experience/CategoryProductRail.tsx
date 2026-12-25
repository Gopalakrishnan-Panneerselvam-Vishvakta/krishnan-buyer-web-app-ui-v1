import Link from 'next/link';
import { ProductCard } from '@/features/catalogue/components/ProductCard';
import { ceTokens } from '@/features/catalogue/category-experience/tokens';
import type { CategoryExperienceRailView } from './chapterTypes';

type CategoryProductRailProps = {
  rail: CategoryExperienceRailView;
  /** When true, omit rail title (used inside CategoryMoodRail masthead). */
  embedded?: boolean;
  /** SSR smoke marker on primary chapter rail. */
  dataMarker?: 'primary' | 'empty';
  premium?: boolean;
  l1Href?: string;
  emptyTitle?: string;
  emptyBody?: string;
};

export function CategoryProductRail({
  rail,
  embedded = false,
  dataMarker,
  premium = false,
  l1Href,
  emptyTitle = 'Picks coming soon',
  emptyBody = "We're refreshing products for this collection — try another one or check back shortly.",
}: CategoryProductRailProps) {
  const { items } = rail.products;
  const markerProps =
    dataMarker === 'primary'
      ? { 'data-department-chapter-product-rail': 'primary' as const }
      : dataMarker === 'empty'
        ? { 'data-department-chapter-product-rail': 'empty' as const }
        : {};

  const gridClass = premium
    ? 'department-chapter-product-rail__grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
    : 'grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4';

  const body =
    items.length === 0 ? (
      <div
        className={`department-chapter-product-rail__empty rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-12 text-center${premium ? ' department-chapter-product-rail__empty--premium' : ''}`}
        {...markerProps}
      >
        <p className="text-base font-semibold text-slate-900">{emptyTitle}</p>
        <p className="mt-2 text-sm text-slate-600">{emptyBody}</p>
        {premium && l1Href ? (
          <Link
            href={l1Href}
            className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[var(--brand-link)] hover:underline"
            data-department-chapter-empty-hub-link
          >
            Back to department hub →
          </Link>
        ) : null}
      </div>
    ) : (
      <ul className={gridClass} aria-label={rail.title} {...markerProps}>
        {items.map((product) => (
          <li key={product.id} className={premium ? 'department-chapter-product-rail__item' : undefined}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    );

  if (embedded) {
    return body;
  }

  return (
    <section
      aria-labelledby={`department-rail-${rail.id}`}
      className="space-y-4"
      data-department-secondary-rail={rail.id}
    >
      <div>
        <h2 id={`department-rail-${rail.id}`} className={ceTokens.sectionHeading}>
          {rail.title}
        </h2>
        {rail.subtitle ? <p className={ceTokens.sectionSubtitle}>{rail.subtitle}</p> : null}
      </div>
      {body}
    </section>
  );
}
