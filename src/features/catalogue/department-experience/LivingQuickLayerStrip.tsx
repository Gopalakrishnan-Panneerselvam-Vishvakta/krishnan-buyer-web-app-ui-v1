'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { LIVING_L1_CODE, LIVING_PREMIUM_DESIGN } from './living/livingPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type LivingQuickLayerStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Home DepartmentStrip pattern — circular chapter icons for living feel-good hub. */
export function LivingQuickLayerStrip({ l1Code, collections }: LivingQuickLayerStripProps) {
  if (l1Code !== LIVING_L1_CODE || collections.length === 0) return null;

  const chooseLayersLabel = LIVING_PREMIUM_DESIGN.chooseLayersLinkLabel;

  return (
    <section
      id="living-quick-layer-strip"
      className="department-living-quick-layer-strip"
      data-living-quick-layer-strip
      data-living-feel-good-section="quick-layer-strip"
      aria-labelledby="living-quick-layer-heading"
    >
      <p className="department-living-choose-layers mb-3 text-center">
        <Link
          href="#living-quick-layer-strip"
          data-living-choose-layers-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {chooseLayersLabel}
        </Link>
      </p>
      <h2 id="living-quick-layer-heading" className="sr-only">
        {chooseLayersLabel}
      </h2>

      <div className="department-living-quick-layer-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={chooseLayersLabel}
          className="department-living-quick-layer-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-living-quick-layer-chapter={collection.slug}
                className="department-living-quick-layer-strip__item group flex w-[104px] shrink-0 flex-col items-center gap-2 text-center sm:w-[112px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-living-quick-layer-strip__icon relative box-border flex h-[92px] w-[92px] items-center justify-center overflow-hidden rounded-[1.75rem] bg-teal-50/90 p-1.5 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-teal-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(39,189,187,0.18)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[100px] sm:w-[100px] sm:p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={iconSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain object-center transition duration-300 group-hover:scale-105 motion-reduce:transform-none"
                  />
                </span>
                <span className="line-clamp-2 min-h-[2.4rem] text-xs font-bold leading-snug text-slate-800 group-hover:text-[var(--brand-blue)]">
                  {collection.name}
                </span>
              </Link>
            );
          })}
        </ScrollCarousel>
      </div>
    </section>
  );
}
