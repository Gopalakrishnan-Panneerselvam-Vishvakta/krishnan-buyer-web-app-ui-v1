'use client';

import Link from 'next/link';
import { ScrollCarousel } from '@/components/commerce/ScrollCarousel';
import { LIGHTING_L1_CODE, LIGHTING_PREMIUM_DESIGN } from './lighting/lightingPremiumLock';
import { collectionChapterIconUrl } from './departmentAssets';
import type { CollectionTileInput } from './SubsectionMosaic';

type LightingChooseGlowStripProps = {
  l1Code: string;
  collections: CollectionTileInput[];
};

/** Lantern-arch portrait icons — distinct from beds/living circles and kitchen squircles. */
export function LightingChooseGlowStrip({ l1Code, collections }: LightingChooseGlowStripProps) {
  if (l1Code !== LIGHTING_L1_CODE || collections.length === 0) return null;

  const chooseGlowLabel = LIGHTING_PREMIUM_DESIGN.chooseGlowLinkLabel;
  const stripAnchor = LIGHTING_PREMIUM_DESIGN.chooseGlowStripAnchor;

  return (
    <section
      id={stripAnchor}
      className="department-lighting-choose-glow-strip"
      data-lighting-choose-glow-strip
      data-lighting-feel-good-section="choose-glow-strip"
      aria-labelledby="lighting-choose-glow-heading"
    >
      <p className="department-lighting-choose-glow mb-3 text-center">
        <Link
          href={`#${stripAnchor}`}
          data-lighting-choose-glow-link
          className="text-sm font-medium text-[var(--brand-link)] hover:underline"
        >
          {chooseGlowLabel}
        </Link>
      </p>
      <h2 id="lighting-choose-glow-heading" className="sr-only">
        {chooseGlowLabel}
      </h2>

      <div className="department-lighting-choose-glow-strip__shell rounded-sm bg-white px-4 pb-4 pt-5 shadow-sm ring-1 ring-black/5 sm:px-5 sm:pb-5 sm:pt-6">
        <ScrollCarousel
          ariaLabel={chooseGlowLabel}
          className="department-lighting-choose-glow-strip__carousel"
        >
          {collections.map((collection) => {
            const href = `/categories/${l1Code}/${collection.slug}`;
            const iconSrc = collectionChapterIconUrl(l1Code, collection.slug);
            return (
              <Link
                key={collection.slug}
                href={href}
                role="listitem"
                data-lighting-choose-glow-chapter={collection.slug}
                className="department-lighting-choose-glow-strip__item group flex w-[92px] shrink-0 flex-col items-center gap-2 text-center sm:w-[100px] lg:w-auto lg:min-w-0 lg:max-w-none lg:flex-1 lg:shrink"
              >
                <span className="department-lighting-choose-glow-strip__icon relative box-border flex h-[108px] w-[84px] items-center justify-center overflow-hidden rounded-t-[2.25rem] rounded-b-lg bg-amber-50/90 p-1.5 shadow-[0_8px_20px_rgba(15,23,42,0.08)] ring-2 ring-amber-100/90 transition duration-300 group-hover:shadow-[0_14px_28px_rgba(217,119,6,0.16)] group-hover:ring-[var(--brand-accent)] motion-reduce:transform-none sm:h-[116px] sm:w-[92px] sm:p-2">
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
