'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { KIDS_L1_CODE, KIDS_PREMIUM_DESIGN } from './kidsPremiumLock';
import { collectionChapterIconUrl } from '../departmentAssets';
import type { CollectionTileInput } from '../SubsectionMosaic';

type KidsBubbleTrailChapterStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Speech-bubble horizontal icons — rounded bubble body + downward tail; distinct from other hub strips. */
export function KidsBubbleTrailChapterStrip({ l1Code, collections }: KidsBubbleTrailChapterStripProps) {
  if (l1Code !== KIDS_L1_CODE || collections.length === 0) return null;

  const storyTrailLabel = KIDS_PREMIUM_DESIGN.storyTrailLinkLabel;
  const stripAnchor = KIDS_PREMIUM_DESIGN.storyTrailStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-kids-bubble-trail-chapter-strip"
      data-kids-bubble-trail-chapter-strip
      data-kids-feel-good-section="bubble-trail-chapter-strip"
      aria-labelledby="kids-bubble-trail-heading"
    >
      <p className="department-kids-bubble-trail mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-kids-story-trail-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {storyTrailLabel}
        </Link>
      </p>
      <h2 id="kids-bubble-trail-heading" className="sr-only">
        {storyTrailLabel}
      </h2>

      <div className="department-kids-bubble-trail-chapter-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={storyTrailLabel}
          className="department-kids-bubble-trail-chapter-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-kids-bubble-trail-chapter={collection.slug}
                className="department-kids-bubble-trail-chapter-strip__item group flex w-[108px] shrink-0 flex-col items-center gap-2 text-center sm:w-[116px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-kids-bubble-trail-chapter-strip__bubble relative flex h-[88px] w-[84px] flex-col items-center justify-start overflow-visible sm:h-[92px] sm:w-[88px]">
                  <span className="department-kids-bubble-trail-chapter-strip__body relative flex h-[72px] w-full items-center justify-center overflow-hidden rounded-[1.35rem] bg-sky-50/95 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-1 ring-sky-200/80 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(232,89,12,0.14)] motion-reduce:transform-none sm:h-[76px]">
                    <span className="department-kids-bubble-trail-chapter-strip__icon relative flex h-[52px] w-[58px] items-center justify-center overflow-hidden sm:h-[56px] sm:w-[62px]">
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
                  <span
                    className="department-kids-bubble-trail-chapter-strip__tail absolute bottom-0 left-1/2 h-3 w-4 -translate-x-1/2"
                    aria-hidden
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
