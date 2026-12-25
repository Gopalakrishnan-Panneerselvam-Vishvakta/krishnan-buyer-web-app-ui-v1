'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { ELECTRONICS_L1_CODE, ELECTRONICS_PREMIUM_DESIGN } from './electronics/electronicsPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type ElectronicsBrowseSignalStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Signal-node horizontal icons — rounded-square with corner LED dot; distinct from other hub strips. */
export function ElectronicsBrowseSignalStrip({ l1Code, collections }: ElectronicsBrowseSignalStripProps) {
  if (l1Code !== ELECTRONICS_L1_CODE || collections.length === 0) return null;

  const browseSignalLabel = ELECTRONICS_PREMIUM_DESIGN.browseSignalLinkLabel;
  const stripAnchor = ELECTRONICS_PREMIUM_DESIGN.browseSignalStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-electronics-browse-signal-strip"
      data-electronics-browse-signal-strip
      data-electronics-feel-good-section="browse-signal-strip"
      aria-labelledby="electronics-browse-signal-heading"
    >
      <p className="department-electronics-browse-signal mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-electronics-browse-signal-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {browseSignalLabel}
        </Link>
      </p>
      <h2 id="electronics-browse-signal-heading" className="sr-only">
        {browseSignalLabel}
      </h2>

      <div className="department-electronics-browse-signal-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={browseSignalLabel}
          className="department-electronics-browse-signal-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-electronics-browse-signal-chapter={collection.slug}
                className="department-electronics-browse-signal-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-electronics-browse-signal-strip__icon relative box-border flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-md bg-sky-50/95 p-2 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-sky-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(2,132,199,0.16)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[80px] sm:w-[80px] sm:p-2.5">
                  <span
                    className="department-electronics-browse-signal-strip__led-dot absolute right-1.5 top-1.5 h-2 w-2 rounded-full"
                    aria-hidden
                  />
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
