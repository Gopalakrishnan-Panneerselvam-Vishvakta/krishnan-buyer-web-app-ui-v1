'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { FURNITURE_L1_CODE, FURNITURE_PREMIUM_DESIGN } from './furniturePremiumLock';
import { collectionChapterIconUrl } from '../departmentAssets';
import type { CollectionTileInput } from '../SubsectionMosaic';

type FurnitureWalkThroughRoomsStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Doorway-portal horizontal icons — arch top with visible side jambs; distinct from other hub strips. */
export function FurnitureWalkThroughRoomsStrip({ l1Code, collections }: FurnitureWalkThroughRoomsStripProps) {
  if (l1Code !== FURNITURE_L1_CODE || collections.length === 0) return null;

  const walkThroughLabel = FURNITURE_PREMIUM_DESIGN.walkThroughRoomsLinkLabel;
  const stripAnchor = FURNITURE_PREMIUM_DESIGN.walkThroughRoomsStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-furniture-walk-through-rooms-strip"
      data-furniture-walk-through-rooms-strip
      data-furniture-feel-good-section="walk-through-rooms-strip"
      aria-labelledby="furniture-walk-through-rooms-heading"
    >
      <p className="department-furniture-walk-through-rooms mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-furniture-walk-through-rooms-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {walkThroughLabel}
        </Link>
      </p>
      <h2 id="furniture-walk-through-rooms-heading" className="sr-only">
        {walkThroughLabel}
      </h2>

      <div className="department-furniture-walk-through-rooms-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={walkThroughLabel}
          className="department-furniture-walk-through-rooms-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-furniture-walk-through-rooms-chapter={collection.slug}
                className="department-furniture-walk-through-rooms-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-furniture-walk-through-rooms-strip__portal relative box-border flex h-[84px] w-[76px] flex-col items-stretch overflow-hidden bg-amber-50/95 shadow-[0_8px_20px_rgba(15,23,42,0.08)] transition duration-300 group-hover:shadow-[0_14px_28px_rgba(180,83,9,0.16)] motion-reduce:transform-none sm:h-[88px] sm:w-[80px]">
                  <span
                    className="department-furniture-walk-through-rooms-strip__arch relative flex min-h-[18px] items-end justify-center rounded-t-[1.75rem] border-x-[3px] border-t-[3px] border-amber-200/95 bg-amber-50/95"
                    aria-hidden
                  />
                  <span className="department-furniture-walk-through-rooms-strip__jamb-left absolute bottom-0 left-0 top-[14px] w-[3px] bg-amber-300/90" aria-hidden />
                  <span className="department-furniture-walk-through-rooms-strip__jamb-right absolute bottom-0 right-0 top-[14px] w-[3px] bg-amber-300/90" aria-hidden />
                  <span className="department-furniture-walk-through-rooms-strip__icon relative mx-auto flex h-[52px] w-[58px] items-center justify-center overflow-hidden sm:h-[56px] sm:w-[62px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={iconSrc}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain object-center transition duration-300 group-hover:scale-105 motion-reduce:transform-none"
                    />
                  </span>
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
