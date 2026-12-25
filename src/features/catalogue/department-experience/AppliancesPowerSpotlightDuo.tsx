'use client';

import Link from 'next/link';
import { APPLIANCES_L1_CODE, APPLIANCES_POWER_SPOTLIGHT_DUO } from './appliances/appliancesPremiumLock';
import { appliancesHubHeroSpotUrl } from './departmentAssets';

type AppliancesPowerSpotlightDuoProps = {
  l1Code: string;
};

/** Spec-sheet spotlight pair — compact duo with left energy-rating stripe (appliances-only). */
export function AppliancesPowerSpotlightDuo({ l1Code }: AppliancesPowerSpotlightDuoProps) {
  if (l1Code !== APPLIANCES_L1_CODE) return null;

  return (
    <section
      className="department-appliances-power-spotlight-duo"
      data-appliances-power-spotlight-duo
      data-appliances-feel-good-section="power-spotlight-duo"
      aria-labelledby="appliances-power-spotlight-heading"
    >
      <h2 id="appliances-power-spotlight-heading" className="sr-only">
        Featured utility picks
      </h2>
      <div className="department-appliances-power-spotlight-duo__grid grid gap-3 sm:grid-cols-2">
        {APPLIANCES_POWER_SPOTLIGHT_DUO.map((spot) => {
          const href = `/categories/${l1Code}/${spot.hrefSlug}`;
          const artSrc = appliancesHubHeroSpotUrl(spot.artAsset);
          return (
            <Link
              key={spot.slug}
              href={href}
              className="department-appliances-power-spotlight-duo__card group relative min-h-[220px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[260px]"
              data-appliances-power-spotlight={spot.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-appliances-power-spotlight-duo__veil absolute inset-0" aria-hidden />
              <div
                className="department-appliances-power-spotlight-duo__spec-stripe absolute inset-y-0 left-0 w-2.5 sm:w-3"
                aria-hidden
              />
              <div className="department-appliances-power-spotlight-duo__frame absolute inset-3 rounded-md ring-1 ring-white/25 sm:inset-4" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-4 pl-5 sm:p-5 sm:pl-6">
                <span className="department-appliances-power-spotlight-duo__pill inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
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
