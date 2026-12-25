'use client';

import Link from 'next/link';
import { KIDS_L1_CODE, KIDS_STORY_SPREAD_SPOTLIGHT_DUO } from './kidsPremiumLock';
import { kidsHubHeroSpotUrl } from '../departmentAssets';

type KidsStorySpreadSpotlightDuoProps = {
  l1Code: string;
};

/** Story-spread spotlight pair — landscape open-book cards with spine gutter + scalloped page top (kids-only). */
export function KidsStorySpreadSpotlightDuo({ l1Code }: KidsStorySpreadSpotlightDuoProps) {
  if (l1Code !== KIDS_L1_CODE) return null;

  return (
    <section
      className="department-kids-story-spread-spotlight-duo"
      data-kids-story-spread-spotlight-duo
      data-kids-feel-good-section="story-spread-spotlight-duo"
      aria-labelledby="kids-story-spread-spotlight-heading"
    >
      <h2 id="kids-story-spread-spotlight-heading" className="sr-only">
        Featured story picks
      </h2>
      <div className="department-kids-story-spread-spotlight-duo__grid grid gap-3 sm:grid-cols-2">
        {KIDS_STORY_SPREAD_SPOTLIGHT_DUO.map((spot) => {
          const href = `/categories/${l1Code}/${spot.hrefSlug}`;
          const artSrc = kidsHubHeroSpotUrl(spot.artAsset);
          return (
            <Link
              key={spot.slug}
              href={href}
              className="department-kids-story-spread-spotlight-duo__card group relative min-h-[200px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[240px]"
              data-kids-story-spread-spotlight={spot.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-kids-story-spread-spotlight-duo__veil absolute inset-0" aria-hidden />
              <div
                className="department-kids-story-spread-spotlight-duo__spread absolute inset-0 pointer-events-none"
                aria-hidden
              >
                <div className="department-kids-story-spread-spotlight-duo__scallop absolute inset-x-0 top-0 h-5 sm:h-6" />
                <div className="department-kids-story-spread-spotlight-duo__spine absolute inset-y-0 left-1/2 w-px -translate-x-1/2" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 pb-5 sm:p-5 sm:pb-6">
                <span className="department-kids-story-spread-spotlight-duo__pill inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {spot.pillLabel}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-tight text-white sm:text-xl">{spot.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/90">{spot.blurb}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
