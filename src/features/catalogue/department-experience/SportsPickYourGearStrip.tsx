'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { SPORTS_L1_CODE, SPORTS_PREMIUM_DESIGN } from './sports/sportsPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type SportsPickYourGearStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Lane-capsule horizontal icons — distinct from beds/living circles, kitchen squircles, lighting arches, decor frames. */
export function SportsPickYourGearStrip({ l1Code, collections }: SportsPickYourGearStripProps) {
  if (l1Code !== SPORTS_L1_CODE || collections.length === 0) return null;

  const pickYourGearLabel = SPORTS_PREMIUM_DESIGN.pickYourGearLinkLabel;
  const stripAnchor = SPORTS_PREMIUM_DESIGN.pickYourGearStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-sports-pick-your-gear-strip"
      data-sports-pick-your-gear-strip
      data-sports-feel-good-section="pick-your-gear-strip"
      aria-labelledby="sports-pick-your-gear-heading"
    >
      <p className="department-sports-pick-your-gear mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-sports-pick-your-gear-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {pickYourGearLabel}
        </Link>
      </p>
      <h2 id="sports-pick-your-gear-heading" className="sr-only">
        {pickYourGearLabel}
      </h2>

      <div className="department-sports-pick-your-gear-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={pickYourGearLabel}
          className="department-sports-pick-your-gear-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-sports-pick-your-gear-chapter={collection.slug}
                className="department-sports-pick-your-gear-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-sports-pick-your-gear-strip__icon relative box-border flex h-[76px] w-[108px] items-center justify-center overflow-hidden rounded-full bg-teal-50/90 p-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-teal-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(13,148,136,0.16)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[80px] sm:w-[112px] sm:p-2.5">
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
