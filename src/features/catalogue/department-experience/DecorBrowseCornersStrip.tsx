'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { DECOR_L1_CODE, DECOR_PREMIUM_DESIGN } from './decor/decorPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type DecorBrowseCornersStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Picture-frame portrait icons — distinct from beds/living circles, kitchen squircles, lighting arches. */
export function DecorBrowseCornersStrip({ l1Code, collections }: DecorBrowseCornersStripProps) {
  if (l1Code !== DECOR_L1_CODE || collections.length === 0) return null;

  const browseCornersLabel = DECOR_PREMIUM_DESIGN.browseCornersLinkLabel;
  const stripAnchor = DECOR_PREMIUM_DESIGN.browseCornersStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-decor-browse-corners-strip"
      data-decor-browse-corners-strip
      data-decor-feel-good-section="browse-corners-strip"
      aria-labelledby="decor-browse-corners-heading"
    >
      <p className="department-decor-browse-corners mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-decor-browse-corners-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {browseCornersLabel}
        </Link>
      </p>
      <h2 id="decor-browse-corners-heading" className="sr-only">
        {browseCornersLabel}
      </h2>

      <div className="department-decor-browse-corners-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={browseCornersLabel}
          className="department-decor-browse-corners-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-decor-browse-corners-chapter={collection.slug}
                className="department-decor-browse-corners-strip__item group flex w-[92px] shrink-0 flex-col items-center gap-2 text-center sm:w-[100px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-decor-browse-corners-strip__icon relative box-border flex h-[108px] w-[84px] items-center justify-center overflow-hidden rounded-sm bg-[#fffdf9] p-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-[3px] ring-[#7c4a3a]/75 ring-offset-2 ring-offset-rose-50/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(190,18,60,0.12)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[116px] sm:w-[92px] sm:p-2.5">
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
