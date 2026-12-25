'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { SPIRITUAL_L1_CODE, SPIRITUAL_PREMIUM_DESIGN } from './spiritual/spiritualPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type SpiritualExploreOfferingsStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Toran-seal horizontal icons — distinct from appliances spec-chips, sports lane-capsules, decor frames. */
export function SpiritualExploreOfferingsStrip({ l1Code, collections }: SpiritualExploreOfferingsStripProps) {
  if (l1Code !== SPIRITUAL_L1_CODE || collections.length === 0) return null;

  const exploreOfferingsLabel = SPIRITUAL_PREMIUM_DESIGN.exploreOfferingsLinkLabel;
  const stripAnchor = SPIRITUAL_PREMIUM_DESIGN.exploreOfferingsStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-spiritual-explore-offerings-strip"
      data-spiritual-explore-offerings-strip
      data-spiritual-feel-good-section="explore-offerings-strip"
      aria-labelledby="spiritual-explore-offerings-heading"
    >
      <p className="department-spiritual-explore-offerings mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-spiritual-explore-offerings-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {exploreOfferingsLabel}
        </Link>
      </p>
      <h2 id="spiritual-explore-offerings-heading" className="sr-only">
        {exploreOfferingsLabel}
      </h2>

      <div className="department-spiritual-explore-offerings-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={exploreOfferingsLabel}
          className="department-spiritual-explore-offerings-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-spiritual-explore-offerings-chapter={collection.slug}
                className="department-spiritual-explore-offerings-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-spiritual-explore-offerings-strip__icon relative box-border flex h-[76px] w-[108px] items-center justify-center overflow-hidden bg-orange-50/90 p-2 shadow-[0_8px_20px_rgba(67,20,7,0.08)] ring-2 ring-orange-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(194,65,12,0.14)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[80px] sm:w-[112px] sm:p-2.5">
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
