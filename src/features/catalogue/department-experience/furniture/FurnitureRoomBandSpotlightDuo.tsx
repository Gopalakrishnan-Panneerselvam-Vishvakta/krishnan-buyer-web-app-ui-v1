'use client';

import Link from 'next/link';
import { FURNITURE_L1_CODE, FURNITURE_ROOM_BAND_SPOTLIGHT_DUO } from './furniturePremiumLock';
import { furnitureHubHeroSpotUrl } from '../departmentAssets';

type FurnitureRoomBandSpotlightDuoProps = {
  l1Code: string;
};

/** Room-band spotlight pair — landscape room slice with warm wood baseboard stripe (furniture-only). */
export function FurnitureRoomBandSpotlightDuo({ l1Code }: FurnitureRoomBandSpotlightDuoProps) {
  if (l1Code !== FURNITURE_L1_CODE) return null;

  return (
    <section
      className="department-furniture-room-band-spotlight-duo"
      data-furniture-room-band-spotlight-duo
      data-furniture-feel-good-section="room-band-spotlight-duo"
      aria-labelledby="furniture-room-band-spotlight-heading"
    >
      <h2 id="furniture-room-band-spotlight-heading" className="sr-only">
        Featured room picks
      </h2>
      <div className="department-furniture-room-band-spotlight-duo__grid grid gap-3 sm:grid-cols-2">
        {FURNITURE_ROOM_BAND_SPOTLIGHT_DUO.map((spot) => {
          const href = `/categories/${l1Code}/${spot.hrefSlug}`;
          const artSrc = furnitureHubHeroSpotUrl(spot.artAsset);
          return (
            <Link
              key={spot.slug}
              href={href}
              className="department-furniture-room-band-spotlight-duo__card group relative min-h-[200px] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transform-none sm:min-h-[240px]"
              data-furniture-room-band-spotlight={spot.slug}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={artSrc}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div className="department-furniture-room-band-spotlight-duo__veil absolute inset-0" aria-hidden />
              <div
                className="department-furniture-room-band-spotlight-duo__baseboard absolute inset-x-0 bottom-0 h-2.5 sm:h-3"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-4 pb-5 sm:p-5 sm:pb-6">
                <span className="department-furniture-room-band-spotlight-duo__pill inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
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
