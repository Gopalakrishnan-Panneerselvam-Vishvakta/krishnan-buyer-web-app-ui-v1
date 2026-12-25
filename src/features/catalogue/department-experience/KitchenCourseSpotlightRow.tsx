'use client';

import Link from 'next/link';
import {
  KITCHEN_COURSE_SPOTLIGHT_TILES,
  KITCHEN_L1_CODE,
} from './kitchen/kitchenPremiumLock';
import { kitchenHubHeroSpotUrl } from './departmentAssets';

type KitchenCourseSpotlightRowProps = {
  l1Code: string;
};

/** Home ShopCardsGrid rhythm — three equal chapter promos below gather hero. */
export function KitchenCourseSpotlightRow({ l1Code }: KitchenCourseSpotlightRowProps) {
  if (l1Code !== KITCHEN_L1_CODE) return null;

  return (
    <section
      className="department-kitchen-course-spotlight"
      data-kitchen-course-spotlight-trio
      data-kitchen-feel-good-section="course-spotlight-trio"
      aria-labelledby="kitchen-course-spotlight-heading"
    >
      <h2 id="kitchen-course-spotlight-heading" className="sr-only">
        Featured kitchen collections
      </h2>
      <div className="department-kitchen-course-spotlight__grid grid gap-3 sm:grid-cols-3">
        {KITCHEN_COURSE_SPOTLIGHT_TILES.map((tile) => {
          const href = `/categories/${l1Code}/${tile.slug}`;
          const artSrc = kitchenHubHeroSpotUrl(tile.artAsset);
          return (
            <Link
              key={tile.slug}
              href={href}
              className="department-kitchen-course-spotlight__card group relative min-h-[168px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[180px]"
              data-kitchen-course-spotlight={tile.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-kitchen-course-spotlight__veil absolute inset-0" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-flex rounded-full bg-[var(--brand-accent)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  Host pick
                </span>
                <h3 className="mt-2 text-lg font-bold leading-tight text-white">{tile.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/90">{tile.blurb}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
