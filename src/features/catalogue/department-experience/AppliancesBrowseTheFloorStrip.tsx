'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { APPLIANCES_L1_CODE, APPLIANCES_PREMIUM_DESIGN } from './appliances/appliancesPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type AppliancesBrowseTheFloorStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Spec-chip horizontal icons — distinct from sports lane-capsules, kitchen squircles, decor frames. */
export function AppliancesBrowseTheFloorStrip({ l1Code, collections }: AppliancesBrowseTheFloorStripProps) {
  if (l1Code !== APPLIANCES_L1_CODE || collections.length === 0) return null;

  const browseTheFloorLabel = APPLIANCES_PREMIUM_DESIGN.browseTheFloorLinkLabel;
  const stripAnchor = APPLIANCES_PREMIUM_DESIGN.browseTheFloorStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-appliances-browse-the-floor-strip"
      data-appliances-browse-the-floor-strip
      data-appliances-feel-good-section="browse-the-floor-strip"
      aria-labelledby="appliances-browse-the-floor-heading"
    >
      <p className="department-appliances-browse-the-floor mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-appliances-browse-the-floor-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {browseTheFloorLabel}
        </Link>
      </p>
      <h2 id="appliances-browse-the-floor-heading" className="sr-only">
        {browseTheFloorLabel}
      </h2>

      <div className="department-appliances-browse-the-floor-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={browseTheFloorLabel}
          className="department-appliances-browse-the-floor-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-appliances-browse-the-floor-chapter={collection.slug}
                className="department-appliances-browse-the-floor-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-appliances-browse-the-floor-strip__icon relative box-border flex h-[76px] w-[108px] items-center justify-center overflow-hidden rounded-md bg-blue-50/90 p-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-blue-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(29,78,216,0.14)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[80px] sm:w-[112px] sm:p-2.5">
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
