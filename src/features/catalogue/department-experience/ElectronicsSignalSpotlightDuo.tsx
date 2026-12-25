'use client';

import Link from 'next/link';
import { ELECTRONICS_L1_CODE, ELECTRONICS_SIGNAL_SPOTLIGHT_DUO } from './electronics/electronicsPremiumLock';
import { electronicsHubHeroSpotUrl } from './departmentAssets';

type ElectronicsSignalSpotlightDuoProps = {
  l1Code: string;
};

/** Device-bezel spotlight pair — portrait screen frame with inner sky glow ring (electronics-only). */
export function ElectronicsSignalSpotlightDuo({ l1Code }: ElectronicsSignalSpotlightDuoProps) {
  if (l1Code !== ELECTRONICS_L1_CODE) return null;

  return (
    <section
      className="department-electronics-signal-spotlight-duo"
      data-electronics-signal-spotlight-duo
      data-electronics-feel-good-section="signal-spotlight-duo"
      aria-labelledby="electronics-signal-spotlight-heading"
    >
      <h2 id="electronics-signal-spotlight-heading" className="sr-only">
        Featured signal picks
      </h2>
      <div className="department-electronics-signal-spotlight-duo__grid grid gap-3 sm:grid-cols-2">
        {ELECTRONICS_SIGNAL_SPOTLIGHT_DUO.map((spot) => {
          const href = `/categories/${l1Code}/${spot.hrefSlug}`;
          const artSrc = electronicsHubHeroSpotUrl(spot.artAsset);
          return (
            <Link
              key={spot.slug}
              href={href}
              className="department-electronics-signal-spotlight-duo__card group relative min-h-[220px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[260px]"
              data-electronics-signal-spotlight={spot.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-electronics-signal-spotlight-duo__veil absolute inset-0" aria-hidden />
              <div
                className="department-electronics-signal-spotlight-duo__bezel absolute inset-3 sm:inset-4"
                aria-hidden
              />
              <div
                className="department-electronics-signal-spotlight-duo__glow-ring absolute inset-5 sm:inset-6"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="department-electronics-signal-spotlight-duo__pill inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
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
