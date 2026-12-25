'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { KITCHEN_L1_CODE, KITCHEN_PREMIUM_DESIGN } from './kitchen/kitchenPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type KitchenPickCourseStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Squircle plate icons — distinct from beds/living circular chapter strip. */
export function KitchenPickCourseStrip({ l1Code, collections }: KitchenPickCourseStripProps) {
  if (l1Code !== KITCHEN_L1_CODE || collections.length === 0) return null;

  const chooseCourseLabel = KITCHEN_PREMIUM_DESIGN.chooseCourseLinkLabel;
  const stripAnchor = KITCHEN_PREMIUM_DESIGN.pickCourseStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-kitchen-pick-course-strip"
      data-kitchen-pick-course-strip
      data-kitchen-feel-good-section="pick-a-course-strip"
      aria-labelledby="kitchen-pick-course-heading"
    >
      <p className="department-kitchen-pick-a-course mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-kitchen-pick-a-course-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {chooseCourseLabel}
        </Link>
      </p>
      <h2 id="kitchen-pick-course-heading" className="sr-only">
        {chooseCourseLabel}
      </h2>

      <div className="department-kitchen-pick-course-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={chooseCourseLabel}
          className="department-kitchen-pick-course-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-kitchen-pick-course-chapter={collection.slug}
                className="department-kitchen-pick-course-strip__item group flex w-[104px] shrink-0 flex-col items-center gap-2 text-center sm:w-[112px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-kitchen-pick-course-strip__icon relative box-border flex h-[92px] w-[92px] items-center justify-center overflow-hidden rounded-[1.35rem] bg-amber-50/90 p-1.5 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-green-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(21,128,61,0.16)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[100px] sm:w-[100px] sm:p-2">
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
